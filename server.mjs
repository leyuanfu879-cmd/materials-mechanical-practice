import http from 'node:http'
import {randomBytes,createHash,createPublicKey,verify} from 'node:crypto'
import fs from 'node:fs'
import pg from 'pg'
const seed='f0b6c572e6acc04db423e05608105c3c56f90d879aba9f6676874f7a2c7b9937'
const gate=fs.readFileSync('index.html'),page=fs.readFileSync('quiz.html','utf8')
const {admin,records}=JSON.parse(fs.readFileSync('records.json'))
const hash=s=>createHash('sha256').update(s).digest('hex')
const fingerprint=(id,device)=>hash(id+':'+device)
const origin='https://leyuanfu879-cmd.github.io'
async function tx(db,fn){
 const c=await db.connect()
 try{await c.query('BEGIN');const r=await fn(c);await c.query('COMMIT');return r}
 catch(e){await c.query('ROLLBACK');throw e}finally{c.release()}
}
async function init(db){
 await tx(db,async c=>{
 await c.query('CREATE TABLE IF NOT EXISTS licenses (id TEXT PRIMARY KEY,label TEXT,blocked INTEGER)')
 await c.query('CREATE TABLE IF NOT EXISTS bindings (id TEXT REFERENCES licenses(id), slot INTEGER CHECK(slot IN (1,2)),device TEXT,nickname TEXT,created BIGINT,PRIMARY KEY(id,slot), UNIQUE(id,device))')
 await c.query('LOCK TABLE licenses IN SHARE ROW EXCLUSIVE MODE')
 for(const [id,label,b,devices] of [...records,[hash(seed),'Render',0,[]]]){
 const inserted=await c.query('INSERT INTO licenses VALUES ($1,$2,$3) ON CONFLICT DO NOTHING RETURNING id',[id,label,b])
 if(!inserted.rows.length)continue
 if(id===hash(seed))for(const r of (await c.query('SELECT slot,device FROM devices')).rows)devices.push([r.slot,fingerprint(seed,r.device)])
 for(const [slot,device] of devices)await c.query('INSERT INTO bindings VALUES($1,$2,$3,$4,0)',[id,slot,device,'原绑定终端'])
 }
 })
}
async function manage(db,p){
 if(typeof p.owner!=='string'||hash(hash(p.owner.replace(/[-\s]/g,'').toUpperCase()))!==admin)return {error:'管理密钥不正确'}
 if(p.task==='list')return {rows:(await db.query('SELECT l.*,b.device,b.slot,b.nickname,b.created::float8 AS created FROM licenses l LEFT JOIN bindings b ON l.id=b.id ORDER BY l.label,b.slot')).rows}
 if(p.task==='create'){
 const code=randomBytes(15).toString('hex').toUpperCase()
 await db.query('INSERT INTO licenses VALUES($1,$2,0)',[hash(hash(code)),code.slice(-6)])
 return {issued:code.match(/.{6}/g).join('-')}
 }
 if(p.task==='remove')await db.query('DELETE FROM bindings WHERE id=$1 AND device=$2 AND slot=$3',[p.id,p.device,p.slot])
 else if(['block','enable'].includes(p.task))await db.query('UPDATE licenses SET blocked=$1 WHERE id=$2',[Number(p.task==='block'),p.id])
 else return {error:'操作无效'}
 return {ok:true}
}

export async function start(db){
 await db.query('CREATE TABLE IF NOT EXISTS devices (device TEXT PRIMARY KEY,slot INTEGER UNIQUE CHECK(slot IN (1,2)))')
 await init(db)
 const server=http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Content-Type','application/json; charset=utf-8')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Content-Security-Policy',"frame-ancestors 'none'")
 const fail=(status,error)=>{res.writeHead(status);res.end(JSON.stringify({error}))}
 if(req.headers.origin===origin){
  res.setHeader('Access-Control-Allow-Origin',origin)
  res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers','Content-Type')
  if(req.method==='OPTIONS'){res.writeHead(204);return res.end()}
 }
 const url=req.url.split('?')[0]
 if(req.method==='GET'){
  if(url==='/health')return res.end('{"ok":true,"release":"multi-v1"}')
  if(url==='/time')return res.end(JSON.stringify({time:Date.now()}))
  if(url==='/'||url==='/index.html'){
   res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(gate)
  }
  if(/^\/pages\/[1-9][0-9]?\.webp$/.test(url)&&fs.existsSync('.'+url)){
   res.setHeader('Content-Type','image/webp');res.setHeader('Cache-Control','public,max-age=86400')
   return fs.createReadStream('.'+url).pipe(res)
  }
 }
 if(req.method!=='POST'||url!=='/access')return fail(404,'无此接口')
 if(req.headers.origin!==origin&&req.headers['sec-fetch-site']==='cross-site')return fail(403,'请从本站登录')
 try{
  let chunks=[],length=0
 for await(const buf of req){length+=buf.length;if(length>4096)return fail(413,'数据过长');chunks.push(buf)}
 const input=JSON.parse(Buffer.concat(chunks))
 const {action,id,device,time,signature,code,load}=input
 if(action==='admin'){
 const result=await manage(db,input)
 if(result.error)return fail(403,result.error)
 return res.end(JSON.stringify(result))
 }
 if(!['check','bind'].includes(action)||!/^[a-f0-9]{64}$/.test(id)||device?.length!==88||signature?.length!==88||!Number.isSafeInteger(time)||Math.abs(Date.now()-time)>180000)return fail(400,'请刷新后重试')
 const raw=Buffer.from(device,'base64')
 if(raw.length!==65||raw[0]!==4||raw.toString('base64')!==device)return fail(400,'终端信息无效')
 const key=createPublicKey({format:'jwk',key:{kty:'EC',crv:'P-256',x:raw.subarray(1,33).toString('base64url'),y:raw.subarray(33).toString('base64url')}})
 if(!verify('sha256',Buffer.from([action,id,device,time].join(':')),{key,dsaEncoding:'ieee-p1363'},Buffer.from(signature,'base64')))return fail(403,'签名无效')
 if(action==='bind'&&(!/^[A-F0-9]{30}$/.test(code)||createHash('sha256').update(code).digest('hex')!==id))return fail(403,'激活码无效')

 const result=await tx(db,async c=>{
 const lid=hash(id),did=fingerprint(id,device)
 const row=(await c.query('SELECT * FROM licenses WHERE id=$1 FOR UPDATE',[lid])).rows[0]
 if(!row||row.blocked)return {error:row?'激活码已停用':'激活码无效'}
 const {rows}=await c.query('SELECT slot, device FROM bindings WHERE id=$1',[lid])
 let slot=rows.find(x=>x.device===did)?.slot,used=rows.length
 if(!slot&&action==='bind'&&used<2){
 slot=rows.some(x=>x.slot===1)?2:1
 await c.query('INSERT INTO bindings VALUES($1,$2,$3,$4,$5)',[lid,slot,did,String(input.label||'浏览器').slice(0,24),Date.now()]);used++
 }
 if(!slot)return {error:action==='check'?'请重新激活':'已绑定两个终端，请联系管理员解绑。'}
 return {slot,used,label:row.label,page:load===true?page:undefined}
 })
 if(result.error)return fail(403,result.error)
 res.end(JSON.stringify(result))

 }catch{fail(400,'无效请求')}
 })
 return server
}
if(process.env.NODE_ENV!=='test'){
 const pool=new pg.Pool({connectionString:process.env.DATABASE_URL,max:4})
 pool.on('error',()=>console.error('Database connection interrupted'))
 const app=await start(pool)
 app.listen(Number(process.env.PORT||8080),'0.0.0.0')
}
