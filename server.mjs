import {createDecipheriv,publicEncrypt} from 'node:crypto'
const pcKeys={"58d7ca6cbda9a2a9c8061de9d80c2352ba3ebf74176fae4450e64728ca31d1fe":"2NXi6q9y26Qd6oOYYTxCy+9QPwmV7iu/sVEuhaDvnWZFsEsCqtOGR23gr6EDw0U4XtE0jIkGgBIqB4aR","34510a5902a6694001bfa5271b1ae82b14b8fea938c0b2623df3eac4023e62ab":"Fj1hVg1Y7ZmOpfyig6dZa+hJNEieFAg3adxelvc/cATzTyPvJcUHicA+aOc/DxTNDLVf9cPKIPQUBbMh","fa067e0a28958c5a40e8d1dc9a908bb33ca2c448a02b45f3dd1d48cfd9b1751b":"JakI06imDghhyO9fQ4RUdXMnuxklVZ+5P4TXLMS2crHzWjgNQk99eF+suN6MpHC2TfX/uRTe7FdHheEy","97b1450a027f0bd9f4e1c1326805b3d2231dcc880e92fe1b33610de053f9c5cb":"mDK4DTCExB43ExM/XLnw6+1clVBZqbEjigafozHFyhwpaefGYv7yJ0SYfzu2ypctSN2q/4bYs1SBoxIj","168d61dbdddc3722c0eb83d215f80819d048c958eda0775aedc04edb40d59a94":"Rqf4Lyqf7Bg9SFbGgPqTTo2ryUWqIpLWzBhKvhuds4XRSX2NZKkc0b21wj69/4J9MsGXgZrC9G9QOYvO","affe0b9343293a17533df03b66aa04365b399445e3e48c6db0b8c115cd9e87a0":"LDTf3sZ4DvQm4ZAR65N85GJyr58zPRK7L+p2ZbAs6ItmroEVRcE/Q6xZWZ4p4JPOcX+7Lu+U1oMpViTI","cea7a50e2513e9ac2232e33205ddf5020acb703e407dbe39003ba2609ad6ba8f":"hj4d9BgU1s62kWablsQFyOU2aZc9dqZifHga4RBb+UNPeAIq5hPyx1UmqVO4hGlikKhIN80htRa4siwM","652be19cfe62cc5712a5941d6817d28777d10b57955b3b6dcc73ca88a954e515":"ujW674v53YzzU08CajXCeWEiHCO1gmuqZRQW/pazFXCr4dxju6QHZ6iLQmqlY5Ia8QfTrHxkjqgypLry","e711944787c10c0147664b1353a80081707c36906dfd0a95807d5abcc9dbb7e9":"mGAvs99rgod/bkDypUPMmdQaLjEsrKiCMmroyA4IbRGkcl1DRCIMtV1sl/VCBSwOXv4+vusF/PlqBPtC","b7ee0d657c6414b1cfc7c41f2ca6d3b7fc5d34c222bc2c18bb4d8d5bc80544a7":"6LVdSf6L9FRpRzzW4/UwsEr1bYHc3N27cI86PY/XKF+rZ2tuAHvEcqSRC+IyP54n34gTT3Nz65J15UFC","62b76fafb07f62bdabfefca7f4e23c006db119f5a3385ecf527dc6167ee8716a":"ZFkSaEZ4lzHSQj2ACITPtTREnK+XAfmx8zlylpgqe2uiF218jhsuHiOrz3W/rw/atj3Tjmbj5fTMgXSI","f4495e9793198d74fa6d1a0cb42130eb346af05a98febda4c9e8bc3ee01fc4e4":"f5JQ9WDTJpI7uYiEasbe3fXhVbFepin6thKVshporiWc35yATfBBUjluRpdYcvsNj+U4MVoQbCR67vxc","519790900c6727268aa7e8ea04a2b782476b251acef830048441c2845d29bc0f":"cMxTNIQTTjOmaOAbQeho2A+k+V39ENQ6GbD3Zsibin8F3Ni7ZJ+8CNNCONRmNBS+9zVXaZExcDcSEF3u","9e413ec0a2c5bc136e45142dace624ea27728ed0f9bb8a828214fee667721a81":"07AOyrGX7waIShYuc/NBwQlowN4mUofWOmIG6j5OKxC9WBCBRbkCy4aV25IejhuxzcmCa6UAYJP6Sxd4","d7f51080102fea393e8e969074770e1de7b04cba8ca4bab28fc4b8cca83f9eef":"FBaUdMK97TQvUJLMmvozGiCHOYAhNW0x/cn0qVdsg2oQG8AgLwBV4gmYS6ibwmpzIaVj1azdMRbNqEPL","bdc85b244ba95e1945b9044116f2c5995a7195c586f52c43890704c6d16a1ee0":"JBozW4HqA6APzabaS91LQMpi622/CbuKo1uzhuv0lf9wozlSepxpsH8xoh7kIa60nz2UxHICEEj3j57g","0ddaa585bf86371e15cffa8ea1b2c1b4bb07920057c774a55b25a636fe6a9b18":"W+O8f+l+C6qYr8K+/kSeTWgVGwFqRGlKzrl88eRefrLt+HLBCapgLqvwAQuGsGpD4jpEP0olm1X2JwIs","ce56c79ff3a8bfac2dd27fabf2456520c65a84496c09de6a1b4c7d99b4db386c":"W5Vj+08ElCkrGiLsT/69devOruCSuf5DhE7nT8oHAtLp/NFoMyI456LSkRpwQQjdlXs4Uu20/OGsvKnj","adae40c401317e8806f2f77ab5aa5fe6644040fb413c5f3b1ed162b127147097":"ZC2QuSRp1ZYcOyJhKH9F0SIuo4npClR1b5bH0cayHve7vblPR6td0ZATMaQrK5AN1RJ6S9vqHCXzarNO","f86c8067244c0f72970e6a7c85bc076df66e373d342038a0c9e80610791e2b57":"3qAL7U8GTBiWw61f0UZNYmHbIN+Vbar2G177rPF0o/KKcjBXK7oIV3iiUWRWz2GlJU9/9OFz7Guonkkb","2a18f1dfe1af23e152ed2b8935acb2189feb2fef7b2b8fdadbfc751b7326d80a":"0fMksoDdHRJNbZBsKddMJwwOd/EC22qwyzcYLtaFAcogR7EfaWMrOQ0OOytJNii3xZYr56BaOICCehQt","78f4c0bab12ba0666a24689c0ecc416ddb0e7ed5f2f02a1b9f3f512092dbb03c":"kepS5bxz6zdes1gL2EXrJgKdlABO39tvgsM2UDU0kdENefrD6hAE/IuhgkzqUonkU32U/hAAP3x9SRol","8785b3a107600b9b9ac5f3297a50f58ebea783cbe46aec1368f6ce42b9f4e9f6":"dr3wh8/43h4vSia/S3O0RjkuNo6Ij26buSrVo/YDVpCJTDgOPlxGLnGG89kJWxbURC2PLpVpuJIERmh4","3f27394741da3287fe04d51448bca187d03b147f812ef62984333202b609f37f":"ls11KSTi7+duagrYPZ2A60c8ObHV+YDRM/focmXFPXe68iVoXiYCSNirbB4D82ZbdhiJInLfvrkuVhNu","120732012606f1a9e64d327b421ac84404738ec77695160a8ef83170a7bd6c40":"wxPnVJQeKF6DL/RWFO1+X5w72XcXhJVo39Mwf8UWgLsH/3vLS44x+M9+6tZ1zJI6dBd+3FLQLNenUCGd","71b2867ad5fc82c79619a55d8cac57cac90da1296c0120789132ec548fe5c97b":"f9JA1abTJHzaltAhftkplpLAT7YXWkuay8SlwEf3jVdgTDFBsqfAG4YBi+1Kd98QTTu+bLqqnCujjqlm","2370530e2b39618af3caaf90b88b8d87b57bc2a23f9fe5b8488f68e2fbc5a198":"jLJRgpe1oCT4cYvUVCV5E1hCH+qPvHkgXzmEpF9IGzjLfFJZ0AclF/aq5DCiDO8FVB+sJggm2dtynr9l","4c75a23866399acef7072e9dada4f242408bbd7375540a3f5865224d364b6699":"QQPLO4I2VxxR34+E2ct1fJDvatpRnjPSQXxXla6lK3y7lwCumZTHnR4CGXk1iojfHrRrJOrrq2W2aN64","bbd9f7f91d04c97bea965dc71a640a79bea412c50234423abc49a0f719c5a6de":"GuO6nXVrwVYJEpL7UHq19Y/+SBnCKvoPwvWcHxwBkUe5PpBHHkAImd4R1BlXqrzfDWEbH9/E7VSif4Bt","102b0258a56e202bef34d1d02f3f837bd82b38c5d9edc6e8fb282280726a28ea":"b8w4QH51DOTjuztJ9ptIv/pqNfEC2h03eB/TKi6aa+PZ/T5NhUR15KQDFhpQNxlhCD8VT0M9/zT0v7j3","802e5cd62c7be16c8a2e54264e60918e69869e2ba21a8b2833b677d02f71a671":"w4nPFh46AZDGqmYtK+KgfY7vMMEre8s9Md9HpHFwjr85zkJrM3TFBjdd4ftNQc/FIOh2PKwzHQh41xmE","2495c5d7ff09baa8879fd78147ae554f0ed1a6bd9cb6d4417785afba27e3f1cb":"SmXF+4TEvnCziu8Kw0QioiOsTCg2ezQ01gz6vRIt72KHwvJ8NguwIvyUe+UYrToRh3MH/d+YshrGaw4Z","e5cfaa265fdf8acbab1c88ab3c27de4b2634c3bb72b54bc62415160ff6bb0c81":"zNKF9x4GoHdMbXgcA631Gz//K1LcZiMB0C0+WUevQmRf8HkRjJ5qqYe/1zSQEVbxyz23DZ4ZS9tbSUVZ","294df9af20eb327e505d150602d197a5a5179337444ec4716530e127a4a9a5da":"3/jBgahaqgvYu08roCDIUJ9jr8vBjZQMYErq5u+GbpMUTjIBtsBTzX4IxHNdElC652LXKF7X9IiNVJeQ","b6d18aa90d452fa7e3229d4fc03bee19d1f145788f0b2d4a0362626bf47b2716":"dUUImGvUWlrXuEwi47kdMQ4CS3YBbvG6kwgri7JF4OckLXUmt9XaR3wARReJayLlnH2Jy0hcJ1FBCUuy","2abc838be8ae9d058cf8c42fba42e43926ab588f8ddc9812b25d7273fc34bd8e":"75IhhnxkhbiuoHCu5YJndBFWpRIZlGWih38HqcGu7ZKJ7kjV/QCamyw8weJx+R5VxQ/yzhdl5jLDj0Hn","3a6af4a216f048d5cfbf8ed7364f15146d89d0763952630dee55f5111dc64060":"af25Ql+V/yXCF3XqfBcxB5Yt2ZjehAZMJIKwA/OU7uX4uL9oLy53sszCXVjP8YiIWHCQesCuDSevRNWa","f6bbbc3ad3304d4fb862a57911be3f39329b1175da7f6a82a11580af3dec9b2a":"WEj7qhtH3tqa3P+mFgcabHEykv/p7tJTGppaRd8b+eENj3gnHctXlMiYpaTEyCau2byuB1Z7+KH0ujCZ","62b347f4dc272f6764a103bae461cee956c8b832a42196c2e4ebf9b1486d1241":"aMY4Ba6VxaR0BUkN80TTIiX3JxD46YMJMgDqW6UB3u3F0WCrxcNkPnae3lIdtxBHIpqk8JvJyNH9oa0l","03fb52cdeb0b7b5aa1d889b2fd366d91fa22f17aea72e8ee23514abd433bebca":"Mc1s5brbfg+/tbv1iMnu8H7Lz0n+yg+QM+W8OXueFD572AmU9usUEX3jDoiANi+7gPiU/4fFhWutbJc2","504a1dd2a67a2847103291b020a3c77e5ca43b62a0ab20432bed3a6c2c6288a0":"CBJBuxKcEWZbxifhoH3oI92jAdcSLmnZKTP1WIOgXpGY8+dpJfqKmovAqM7+gL5ohCVda9+UFnPpZk6m","db38925c0cd53c3a4d7d11169095e2d3eed6c997e3c385fadde3321af9ae5595":"saJVr24MJ3jYIQ0OS0btnrDnzvlQb2Vdr3tzkO4cTk/Q2E29Aa9dqk5Dp7A8O0OEHE9B0DbCuawVnJXI","56e4fdd713b374fbf5d13d08b2787e9759e1a64c779ad981abb9b257d92b8a79":"HaxUxVg2J/1lSySPbIOF11zYMXV4po66kcb8hDjlSuExyX3tDksp56TFI2YjWrTdmrGSzEe4zD2JvQ5S","9e6abdff4f3fa008ac906935826370b8dd697e017ae405479265868b90abbeaa":"H6e/9VpeAMq5OJazlbqZmgggLMaXqO9l6gJJjRVLXHg11fjQ0cr7WIREpJ9r4e+OZii2ojEaxFekPhqW","6d025377988aad9221db0100a2d7110cbac96a6a818f2ee7073a57fed75afb26":"/e7r1leme+qnbZrZYMnejmIPGJMkaHW97GGcKd1TKBjaTD272IBzr5JevxZfbzltC5kuQVM6eDQAn/F6","0cea3ab1f4f898adf5c2b30d9d2b10f593482abe68a0c6a7e04969a24194851e":"Vf2twj2zr36d6mT3oQS1qxqKzbFj4piMB91IkZjTt0zDmYRCBlIlPN7Qz9qzAqAtCyYyrnFWt9gwRBTS","4c5d01d4c358af29463dcba07562c12d79bd43d700c00ce365563732b2457c67":"fW086X1PKtUOI5q/1nqtg9sCZD9Ar+TfjJYxD4mVjf9fKlDdLwo783ZUxsyOWadvD4Rir5ggWuOQ+jYZ","9c2f1293f5920d964373fd41bdaed59941101186f9f6cc04914471a128ac032f":"Kip+nAL2ZJyA7eOnl5NzauFIhrrjUgogCI9cJpSoVkZG3p/6TdZtFsvRmqhwlv3K7xWYLbfwiuNDMCyC","9802d8c596a513700957a87424af10690fb94dcb8c180aa1562b01dfb4f17445":"cYgNhjSJ9VVIFIqEGHCrnIYU8XJa+OhFbU8W2vjIaF2MypJdxun7w2nEq4IoRvJtuHTnszuvw+DCAlPC","fe51e475a15ac97c0c00b6e1659dc44741227113e6305239d24206a72e7c326b":"S5rTmFL/c4uPwC6fbOhlUMP4K8H8Qiz0KfXdMwm9KaQXZX0LYya/pwp07tZFoQTrY37wxJpSLrl5gzXn","84b3e5902d0577e5e5da99b211e9288219286df2ecf058b8b0895d978ffe6193":"WA8fMS+UOUvyOwnSD7p9Nzc9nI2iwlv6OfwJcOyf05csE3ChV/zf265k0aLPUYch1s8G71kn+Lgl/ZM8","38d9c0d7fd698aebc71719975d5434553ceda6ad1501cb3742b02f40ec8dbd45":"Sf0/84frnO5aQeRcmgXS6+rnwrBq4jqZ+mfNRyTxtE71Q3W/nJLThsoFWT6xFq+rD1/4+5aIG+yof1Kr","c1c9a81c8c62e52918a8e6c94b1a18cff648894aab0ec9f2e3cd31c84d13e8d1":"3Elp/+o9RruTXVUYYI1hXMoheQXrZMU0gCgj1Eu/g2u8vq8DN+WUXq1xEQiD+AR8uW1b1nXGGLhHggYM","5cd65c04f510c0b3d7dc4bad7edebf79a22426f9baa33c08b5b64feeee9175b3":"kzN80lLrFYE7pi9fRKVBIi0crFYf76UNO7mxPX4bya3HR1eooQianMe21Eccp0xNpz6nMZMXe5tzv4yU","df36a6ccede491e8785606a4510e170720e60f67ace444b589384d71e16feef3":"iFnzm9tdC/SdoCzEGz6FyQiYU25pFnuamLTdLIRIK70IPov5uRoWRxnCIIlgOCM28dM+vTInch0P5Z6m","28b82a338d4803b7c268b4e92fbde15fa54e4a7ce0749844a8a5cfee5544e169":"6XhJaDOAnMbl443YVzPfpdZbTkIX3iLuNavg4hRM08ukha0Ygl8CDYK3PXn0Bi2rxlCRL7cQpixn6GYq","3457ab8e4a7b4b78b53ddbce2a850bd668d851b8527f560bbca8a61a5a92809a":"yY/jq6XplKtCSWqjbmbx3yCUCDl4+Ti6xIyYzkQ/sbCw4DqA4CFjasukmG5+CBLJ0gOtNB4gyFEJZ8kk","0f66e5befe882137ded538b796dcb3332b0cbfbf22d5c2f366a449e807a502e8":"MT2ZzLCeH5oWfh/EqAKVSqJvUwaERNIvUzOlSvMBNXrUtUm0nEbUJpJaH3/sUSYHMXG3gECdXoBSb0DK","9d98863e552be9ce202cb59e2166b12d07c13b757f685d1c28083477c0f4f6dd":"GS7vg4NrQc5CPb6f+nKo2I7F/vvSNG2PLBDtkmutCQbhmy887MxYEkaI2Y/f0DJjiVDHh1PtPtxKAwix","b85e29ec6fb5c9c60e4b98d96f48a65e3c77824c9d8788a6f7ec3638ce106ba9":"XXsZ95P9E1+AtLrUHdJHTQHOrMgpYAuPzmygd86cQT9Fwiol0CPm8kiRlE1Y6qvl6WfYj83Z74pP9efL","67c94f4a07ec0157c5751c1254583599f1003b9d9faa18378b742dd35081dd8e":"+zdkKznR6s7ARyWs3cKq5kuiYc4mntuV99Z3fu+6sxDlXGzIu0I114mdpmwPo32czUh6BLSWCGtO7Bn+","d50fd50387c015411e336de9e46997a9ba60d3da3cb4dc48e2b2a3f47b1d928b":"kzKSimLB/LYHSX9+GkluwHM/sCwSCpE/9DJaXGMe1wJvGk8QA3EpOvhT1Tw4VpGPA3NLWdKBTvaHgQBY","18670c7517a35c9fc764a8d73b3954013d559fc8c4af39053145fb98fbf04999":"SBNL8scmxncC58Ink9Q36x0CFIIKL2+HrOckKMmUuEGOJHYVe+qU/LQkIRgh/78dfWdlzbezKtVhirIU","c397b5df456b1e0efb93ccc025b7b59b4cce0065d37fda6c65eed5e9a19314f2":"bzZWyajfWlxeJJ1h3+pkvGec4fdIuHxkOpVPznikj813+I5ZJgT6xUCOqAMwb+BxkDK61yjX2RxjxxI9","b35cf3aed660ae9793bfae5f314eb68d5038ac8ab6b90a8aa91980ba076507af":"RK+9CBR37o1VZxW8kz9COV6Q9ura7ZdCv2cfLYv9RsSzhIiUGnp06Kio2XFCYWrM7zQaMFDIe0tr7gbU","992bffdef84e3ed0afaffdba179d16cc22d5a59e7ba9a449e22b3675678ab63e":"L+a4OQ0CgTqlWe8j8oGO/5cMBQnkKF1XRfChZKEDtTyolXHK3vPk48shRWDh6zr6Q9uzgCClvTqwdkAX","0f442a5eb18cc3bad3a24d7c5c4f42d75f6dd2e8be28b7e3395d49cda4546a6f":"ZNLUaZHtv7zBL4c6uwVQkQ5dmHLfau2cS90Uw/HqVTIhxMvitZ/2PuHyE9H4s6veyNmyGRlShzlizS7D","5bd4160d128f7b605855f6aee4d7014fc7cb22181458b38eb12e667b9f8ace84":"ireb1vNj2tB7UUtFE2poxmicxvMo/RQmTuWqk5rPVBaA+dReepqZimegZuSdGRQ9FiCURgzn+o+2BU7u","d3997de245a8677d11daade1a501500ebc7b83b68cec2b9eb5db8431d0b570c9":"UmfLRbR562PXigT1wx3TiCcUoNdsLcThhWOAVF7MW+UoEm6w2DmZ2uMMWlRckuovAF+MvkyhVa9IXchj","e6ae92eb95396a232d40c99395e5d1a289966ea18594f0b968aa28aef4c30257":"qYsPOjH2PeX8Yw9vPxmY4wVundd2ee0+PWu0W+DI52DdnuyrLdSH0CF02ohKkazbG+9NyvKTSaUB+zJN","40abb55551c8d32e15c2ebfd24e092051686b25b78225dd91f4f3bb51cd84c5e":"U0RJ0c15VMi94OCcZftwCOiUs1rG9snScZjq+RS5YWvlXIocvZxWDqWToYrvrxOzjN4aRZS6Uvr+Tdpq","83cc1a7494e9d62e1a54480e425c3d6f62999857460d75273fe8ac73de05d15e":"tQq7sZwt2ZrjgIYwnuJInZ6OPJsZkCqVmjczD9HfFr6ue2JMeXVp161vpLuUTXMVcPo3BW6Z3dn3iB4+","5b235fa070bc4f28e7016f0d3fd44e285f4611f365cd8169ce3eed1676372b8d":"j9GLFf22jSkk4r9EFAHNg8j76D1XedRifugPcvB6Dpb5d/uzelCuaAUkjBRN3WFdyG8QHhqmFhPB7vPO","d28feefb179756545292534d7ed884aa31ca45d9bd662ac8ba49af18a9c2aef3":"Pp2EoktxuSF0fGHlX4tGkJcFklg25xXZVdE7YV2aQe/hsJGJitfbUTHsau0jaRndGCjG0O0e3qNydV9I","a3392c5cc5f6f3e49bd64b4fd328d1ef60dc9d96ba9bebfd7250a62ba6314f6c":"OItNSnIwSA1M1nZeLhl8aaz/dn7fTcVZfW36IgPsDiZ10o6LvW1RS6bYC28MwX9PFfCxcYcub4j2jEBt","65e8ce82c00a8c582a8b548d268c4db2fc9fca3c2573b2356993d567db202888":"u1F5gdp7NsR4zsK8HUR7Rz7oihYF1LxmMvDUvBu/ZcP8KgJIbvn3jmH69LO1kU7pLjHyLesoCD+q6jZO","f4269dced27197537fef33d6834acb1e7678ad04c5c119518a66fac3468c1af1":"AJFGVZkcvErFW6dB3x92Rn5aJ9+3Rx8JJbgXg2pMePOhU/ZK6MSO6Siq8JBTwsDRQc6DLT1iFYCnKSq7","af39ce1606b508b4e9fe8e4a92c98f8051a37c9202243dac6ddcfd144e35b1a5":"mqObQdHkhd7kQ2JtLg6xraZ1WJ5/5flL8AwNtWdjWcOA1uj2BrPxBmC+wy4IZ9350FaKjBe2Rj3orYpP","5a30dd396e0cd330cfc1fe8d904d1902eacc7127675f42320bf8bb92d9bc196e":"iZNUFAF7cWi3kdIxKwPZRE8cQjF2b8Y4a5jcA6kRWlbukIBx9Mu5Vck9Lw4rmsdjFkiLaPvOYmsS3n/5","2ac23bd07cc85f6cedc20f0b9cd8159d20bb2982b7f3ac0a9c32e46f02a44724":"tglvdX0/M+qxTz1x3XaKFAkGi/AswXWLiru1kwjU884GZWjqvuQ6IxwsfgRwe+I/frOQ7jSow3wrMY8R","e42324a92242ff566d479c945852f6b8e2a827f17e97ea9abc444682407d0969":"qaxKzECt30qpSzWHiF50i0PcKkL/6WFgtvt3Z3fzb1xaOTnTe1++JbtBQ61VbTXW8RJPijMy5AI7/eyG","b1aca9716610cf7495ae6dc4c0c96a2a5e85f975f2e2d48d224d40bb58060a79":"avhLHP7YF4PTjP91xLoC6J3jcrYFCsGRj16vQTdyP1QS3DSpLCDfkNc0nzLOC0uH6c7lDPf7nyeeDlyC","2ff1816af0e0ab7e8ecfcf050e8b1c2ad9f8ece7f208d69222017e93fc29102a":"yqijz69TNvLwAPvH4DI7ZE5q4OGskRL+uk5NmzGXqTc8uR/8rqhdZvCJ8qN4S91TuDIMH3AOeKwzCSKY","4a2da89941a380a33532bc01d7dc3764e94a2d04435b168fbbebb7f4f856cdb1":"60WwI2IVf0j3zXPkk4cBCmBmXZZq22KLIxFCgFvBIa8EJzFP5ed/sCwyfDRXg6PjaPIVhMMPG3pL9NiI","319d5b8c0b730b3bec750bc729ce20b29b373a764f94060080191bac19a54b73":"uElp8a3tPCfesFTq0zZ+kPg7KyI2whFtmLOpVpmy7UX/eNomGuCDf8Hk5uoi4c+4/LzjN9JEoUdzyna8","aef52db92672563542b2e81cc5cb1ce46e9d005147d2f6ec4d51cfad3d036e10":"sV6QxLbd948YsZ35CLv0PTtuN8p+A7+uQ+k47+qYIkWbQLFDLI5woATZefwAxecwLXo95zoFF6Nq/ypS","d0bb56c7521bbde06f293412190bcd5db9a83c7d63b1ad27d95337f348e71080":"EE/bGdM1TJvIgkCKXQ9pfif7srCSadPtQ7LZbASePJ4xpvmdBHgNK/aLzosn7fFl1INKBkFrMBvRk25m","45a91254cf5c0461737ad486b4cbc873f8507d6b1d7ab5f9bdbccf5e48715e3f":"3pIuLZq4nDFdRexd+yzPcMHkDHLmR4kHJBOqEeDAI0pCkeZkQGSPEAAssPHH1Rrk6lJLLwjADVTLDCeQ","03b0ee31ec6b9a7728b811f50239d47d53662378945ca5a4d15b3a85e288d894":"cZrQ61GwHBMSCggjElBzgq+Rr/z7fdpxWLUHIZF5+Z0zrNuBlh2WvIcx4MZpoxqtlaA2A2XXVTOXCKlg","ccc9cb59a1218b1bfd0b799f7148366b3e5feb8b54eccb1da026123a6ff7ccc2":"trSD67qVLwEn0jIt8Ms5waclPnbCr/sI0Xh75o5TyXPzqTIN3JfWi76WvYwCe0/5I753QCZzqN7WIDjI","72c683116b95396228dc4872e2ad58693624582137466633558e62f10dd0526e":"B7yfSg+Inc3BAqvNrnuvRFfwRA4uC25VTG3dy/HRbRjQMw2nzGE5+f1961incJE7GYVZ3dv+7OyuVg5T","f710f5e2487279b354c7dab556e6bb9ba1ab81dcb09139e19edef8fc748f77bf":"pc+5lyB5YlzUlp54JE/B9MnKzARstBx3rlANv46kWTb5z9eXrfCucFhDX4UlzmkclSleHCwpxYfU2iEW","954b948122ac3e5c4cc153697cfb71a4c4bc70c63d0e2e374116416799c3ac7d":"Xf5rWi5UgCQ92Iupo16WtIZpXMIVfPipm/jNx8Ebo9Tb10Witw490BV7OYalDlUCBFazwqSMdfPhhDfh","f183097ff013b952021bf8ee585eea59f496f533f8fdb862caa68e4f6e7d0b69":"aQKhVhR4R7PrlbaLWIcJpulGbukabFPxTDrGtiFTbrKRFPqQ4nkZ20zqrpYS9w4/udteE8v0ayMLio3J","f1b79c621e5cf8b52bb5ea841b097a9e92a1ea99823be6da2062a2102aa3cc22":"OQ+STIiQ+pF74QK75q4vnAWezK2dYiNe84lM0kH21vjpgpFupw37cz0ZG+4gDYfRudu9ihLzJDetwHSM","5c053bffb864c9154d403621dd9a984f8ab4576a832cbdf63b637421fb1da2ea":"KIOk+01rpPRuR73woQRMt2Js2Xr6/0FTMIHytg8zFmTtXRqv25aI2RtFB2UvP4dqVfZqP7Aba48UnS24","2748c34d3f267d74e7e71b454457e8ebea0603319ec1c466ce12ac63e7788890":"o9lKAPivkX935V1eU8zk3gQ/qcAkxxSXAjG792gE1t/Gew1a8emM7gOtF269FbLiiE2AjMSIYorvjRA7","557ca0c448d32ec123510b00a554e5093e6a90339e29daf1bc7e646771935da4":"uF8AshCCZa0eT5XiV1iXEcUgp4EBCn4ySk8w38Ou5kvavoLrvW6Zf+LZfWZPCen+zpWaq65UTdr0ZWer","9d3a19387f707090fb59c7d3e52b141485d30d8278442a0b398c551e22d13bbf":"I2htTaWDdIfVTmHJf7blfp4yWxhjtH/Qfl1csr2gf4wQ4djf8D+pIMjIMBpL/YGZmipn5fKnoInk7vH5","7a4060480ec117ed509d2be72a31d10ab666c58fd74b868a372b90344887b916":"2x0co5F9FHpd7xqNZ+A3Tvudgu2mlxpxSMBOMYYMr46WydA2V+qaBxmRevZ2U8+yyS31o6dvbaGMoxiH","6756ebcc481b97203cc4b4e4df9ad5bafc392e3118fd0fd99865a38b4646f1a6":"WbLBrhTQZValP3JMJH3MtD7xPzPdOMFpeS/X6GfSxqntDM7NY9bozrDG+weeGMWUcIKMjthKPLiU0IkM"}
async function chemistry(req,res,db,fail){
 res.setHeader('Access-Control-Allow-Origin','*')
 if(req.method==='GET')return res.end('{"course":"chemistry"}')
 if(req.method!=='POST')return fail(405,'仅支持 POST')
 try{
 let data=''
 for await(const chunk of req){data+=chunk;if(data.length>2000)return fail(400,'请求过长')}
 const {code,pub}=JSON.parse(data)
 if(!/^[A-F0-9]{30}$/.test(code)||typeof pub!=='string'||pub.length!==392)return fail(400,'请检查激活码和设备申请串')
 const id=hash('pc1:'+code),key=pcKeys[id]
 if(!key)return fail(403,'物化激活码无效，请核对')
 const der=Buffer.from(pub,'base64'),pk=createPublicKey({key:der,format:'der',type:'spki'})
 if(pk.asymmetricKeyType!=='rsa'||pk.asymmetricKeyDetails.modulusLength!==2048||pk.export({format:'der',type:'spki'}).toString('base64')!==pub)return fail(400,'设备申请串错误')
 const buf=Buffer.from(key,'base64'),dec=createDecipheriv('aes-256-gcm',Buffer.from(hash('wrap:'+code),'hex'),buf.subarray(0,12))
 dec.setAuthTag(buf.subarray(-16))
 const cipher=publicEncrypt({key:pk,oaepHash:'sha256'},Buffer.concat([dec.update(buf.subarray(12,-16)),dec.final()])).toString('base64')
 const device=hash(id+pub)
 await db.query('CREATE TABLE IF NOT EXISTS pc_licenses_v1 (id TEXT PRIMARY KEY, devices TEXT[] NOT NULL)')
 const {rows}=await db.query('INSERT INTO pc_licenses_v1 AS l VALUES ($1,ARRAY[$2::text]) ON CONFLICT(id) DO UPDATE SET devices=CASE WHEN $2=ANY(l.devices) THEN l.devices ELSE array_append(l.devices,$2) END WHERE $2=ANY(l.devices) OR cardinality(l.devices)<2 RETURNING array_position(devices,$2) AS slot',[id,device])
 if(!rows.length)return fail(403,'该码已绑定两个终端，请联系发码人')
 res.end(JSON.stringify({ticket:cipher,slot:rows[0].slot}))
 }catch{fail(400,'无法完成验证，请核对申请串或稍后重试')}
}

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
 if(url==='/pc-bind')return chemistry(req,res,db,fail)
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
