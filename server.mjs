import http from 'node:http'
import {createHash,createPublicKey,verify} from 'node:crypto'
import fs from 'node:fs'
import pg from 'pg'
const seed='f0b6c572e6acc04db423e05608105c3c56f90d879aba9f6676874f7a2c7b9937'
const gate=fs.readFileSync('index.html'),page=fs.readFileSync('quiz.html','utf8')
export async function start(db){
 await db.query('CREATE TABLE IF NOT EXISTS devices (device TEXT PRIMARY KEY,slot INTEGER UNIQUE CHECK(slot IN (1,2)))')
 const server=http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Content-Type','application/json; charset=utf-8')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Content-Security-Policy',"frame-ancestors 'none'")
 const fail=(status,error)=>{res.writeHead(status);res.end(JSON.stringify({error}))}
 const url=req.url.split('?')[0]
 if(req.method==='GET'){
  if(url==='/health')return res.end('{"ok":true}')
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
 if(req.headers['sec-fetch-site']==='cross-site')return fail(403,'请从本站登录')
 try{
  let chunks=[],length=0
 for await(const buf of req){length+=buf.length;if(length>4096)return fail(413,'数据过长');chunks.push(buf)}
 const {action,id,device,time,signature,code,load}=JSON.parse(Buffer.concat(chunks))
 if(!['check','bind'].includes(action)||!/^[a-f0-9]{64}$/.test(id)||device?.length!==88||signature?.length!==88||!Number.isSafeInteger(time)||Math.abs(Date.now()-time)>180000)return fail(400,'请刷新后重试')
 const raw=Buffer.from(device,'base64')
 if(raw.length!==65||raw[0]!==4||raw.toString('base64')!==device)return fail(400,'终端信息无效')
 const key=createPublicKey({format:'jwk',key:{kty:'EC',crv:'P-256',x:raw.subarray(1,33).toString('base64url'),y:raw.subarray(33).toString('base64url')}})
 if(!verify('sha256',Buffer.from([action,id,device,time].join(':')),{key,dsaEncoding:'ieee-p1363'},Buffer.from(signature,'base64')))return fail(403,'签名无效')
 if(action==='bind'&&(!/^[A-F0-9]{30}$/.test(code)||createHash('sha256').update(code).digest('hex')!==id))return fail(403,'激活码无效')

 if(id!==seed)return fail(403,'请输入独立镜像测试码')
 const client=await db.connect()
 try{
 await client.query('BEGIN')
 await client.query('LOCK TABLE devices IN SHARE ROW EXCLUSIVE MODE')
 const {rows}=await client.query('SELECT slot, device FROM devices')
 let slot=rows.find(x=>x.device===device)?.slot,used=rows.length
 if(!slot&&action==='bind'&&used<2){
 slot=rows.some(x=>x.slot===1)?2:1
 await client.query('INSERT INTO devices(device,slot) VALUES($1,$2)',[device,slot])
 used++
 }
 await client.query('COMMIT')
 if(!slot)return fail(403,action==='check'?'请重新激活':'已绑定两个终端')
 res.end(JSON.stringify({slot,used,label:'镜像测试',page:load===true?page:undefined}))
 }catch{await client.query('ROLLBACK');fail(503,'验证服务暂不可用')}finally{client.release()}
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
