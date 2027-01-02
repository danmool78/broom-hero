/* ───────── 제작자가 꾸민 무기: 고를 수 있는 것 ─────────
   꾸민 모습은 여섯 글자다: 몸통, 날, 무늬, 몸 색, 장식 색, 빛 색 (36진수 한 자리씩).
   LOOKS = {무기: {강화 단계: 여섯 글자}}. 웹사이트에서는 서버(broomwar/looks)에서 받는다 (net/looks.js).
   모두의 게임에 똑같이 보이고, 모습만 바뀌며 힘은 그대로다 */
// 무기마다 고를 수 있는 [몸통, 날, 날을 바꿔도 그대로인 몸통]. 번호는 forms.js 의 V 와 F
const DA='0123456789ab',DB='01234567',DSP={broom:['0123456',DA,'5'],pan:['0123456',DA],dagger:['0',DA],fist:['01234','0124579ab'],shield:[DA,DA],rod:['01234','012346789ab'],katana:['012345',DA],umb:['0123456','012346789ab'],boom:['012345678','01','5678'],spear:['01237b',DA],axe:[DB,DA],mjol:[DB,DA],hammer:[DB,DA],whip:['012345','01246789ab'],bow:['0123456789','0'],xbow:['012345','01'],fan:[DB,'02','27'],scythe:['0123456','012457b','36'],glass:[DB,'0123'],flail:['0123456','0478a','345'],lute:['0123456','07a','3456'],cannon:[DB,'02478a'],work:['0123456','07'],staff:[DB,'01457a'],book:['0123456','02478a'],club:[DB,'01478b','6'],gun:[DA,DB]};
const DTH=['용','불사조','얼음','바다','기계','꽃','해골','별','번개','호랑이','천사','용암'],
 DCM=[['은빛',0xc3ccd8],['먹빛',0x2b2d3c],['상아',0xefe6d2],['진홍',0x962338],['주홍',0xc8562e],['황금',0xd6a23f],['숲',0x2f6b4a],['옥',0x4fa596],['하늘',0x6fa9d6],['남색',0x27407f],['보라',0x5f3f94],['벚꽃',0xe3a0bb]],
 DCK=[['금',0xe3b552],['은',0xd6dee9],['흑철',0x3a3f4e],['구리',0xb8743c],['백금',0xf2ecdc],['장미금',0xd99a86]],
 DCG=[['하양',0xfdfdff],['금빛',0xffd86b],['불빛',0xff7a3b],['빨강',0xff4a5f],['분홍',0xff9ad5],['보라',0xb98cfe],['하늘',0x7ad8fe],['풀빛',0x86f0a1]];
const dsOk=(id,c)=>{const d=DSP[String(id).split('+')[0]];return!!d&&typeof c=='string'&&/^[0-9ab]{6}$/.test(c)&&d[0].includes(c[0])&&d[1].includes(c[1])&&parseInt(c[4],36)<DCK.length&&parseInt(c[5],36)<DCG.length};
// 받은 것 가운데 쓸 수 있는 것만 남긴다
const DSTOP=60,looksFix=o=>{const r={};for(const id in DSP){const q=Object.entries(o?.[id]||{}).filter(([k,c])=>/^\d{1,2}$/.test(k)&&k<=DSTOP&&dsOk(id,c));if(q.length)r[id]=Object.fromEntries(q)}return r};
// 게임 파일에 넣어 둔 모습. 제작자가 복사해 준 글(무기/단계=여섯 글자)을 여기에 옮겨 적는다. 서버에 있는 모습이 먼저다
const LOOK0={
mjol:{28:'458026',50:'452001',60:'458021'}};
const looksMix=v=>{const a=looksFix(LOOK0),b=looksFix(v);for(const id in b)a[id]={...a[id],...b[id]};return a};
