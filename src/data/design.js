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
/* 갑옷은 열 글자: 투구, 가슴, 어깨, 허리, 등, 팔다리, 상징, 몸 색, 테 색, 빛 색. 이름은 ar + 갑옷 이름(arodin). 조각은 models/armor-kit.js
   상징은 그 갑옷의 몇 단계 상징을 달지(0~a), b 는 없음. 색의 c 는 그 단계의 원래 색 */
const DSA=['base','turtle','rabbit','hedge','tiger','pumpkin','ice','robe','fire','cloud','dragon','loki','thor','odin','steel'],isAr=id=>String(id).startsWith('ar')&&DSA.includes(id.slice(2));
const DAP=[['투구',['없음','두건','반구','볼가리개','장군','입가리개','가면','왕관','챙 모자','깊은 두건']],['가슴',['없음','조끼','겹판','흉갑','영웅','긴 자락','비늘','엇깃']],['어깨',['없음','둥근','겹어깨','층층','솟은','깃털','큰 공']],['허리',['없음','띠','짧은 판','앞뒤 천','판 치마','긴 치마','잎 치마']],['등',['없음','짧은 망토','긴 망토','새 날개','용 날개','날개+망토','용+망토']],['팔다리',['없음','장화','받이','무릎까지']],['상징',['+0','+1','+2','+3','+4','+5','+6','+7','+8','+9','+10','없음']]];
/* 펫과 말은 일곱 글자: 모습(0~b), 모자, 목, 등, 털 색, 쇠붙이 색, 천 색. 이름은 pt + 펫 이름(ptdog). 모자, 목, 등의 0 은 원래대로, 색의 c 는 원래 색 */
const DPP=[['모습',[...Array(12)].map((_,i)=>'모습 '+(i+1))],['모자',['원래대로','없음','왕관','깃털','날개','마법 모자','리본','꽃','뿔','새싹']],['목',['원래대로','없음','방울','스카프','나비넥타이','별 목걸이','목도리']],['등',['원래대로','없음','망토','새 날개','용 날개','가방']]],isPt=id=>String(id).startsWith('pt')&&PETS.some(p=>p.id==id.slice(2));
const dsOk=(id,c)=>isPt(id)?typeof c=='string'&&/^[0-9a-c]{7}$/.test(c)&&DPP.every(([,n],i)=>parseInt(c[i],36)<n.length)&&[DCM,DCK,DCM].every((L,i)=>c[4+i]=='c'||parseInt(c[4+i],36)<L.length):isAr(id)?typeof c=='string'&&/^[0-9a-c]{10}$/.test(c)&&DAP.every(([,n],i)=>parseInt(c[i],36)<n.length)&&[DCM,DCK,DCG].every((L,i)=>c[7+i]=='c'||parseInt(c[7+i],36)<L.length):dsOkW(id,c);
const dsOkW=(id,c)=>{const d=DSP[String(id).split('+')[0]];return!!d&&typeof c=='string'&&/^[0-9ab]{6}$/.test(c)&&d[0].includes(c[0])&&d[1].includes(c[1])&&parseInt(c[4],36)<DCK.length&&parseInt(c[5],36)<DCG.length};
// 강철남자는 우리만의 슈트다: 붉은 몸은 쓰지 않고 보라로 바꾼다. 단계마다의 원래 몸 색에는 금빛 테 대신 은 테를 두른다
const dsOwn=(id,c)=>id!='arsteel'?c:/^.{7}[34]/.test(c)?c.slice(0,7)+'a'+c.slice(8):/^.{7}c[035]/.test(c)?c.slice(0,8)+'1'+c[9]:c;
// 받은 것 가운데 쓸 수 있는 것만 남긴다
const DSTOP=60,looksFix=o=>{const r={};for(const id of[...Object.keys(DSP),...DSA.map(a=>'ar'+a),...PETS.map(p=>'pt'+p.id)]){const q=Object.entries(o?.[id]||{}).filter(([k,c])=>/^\d{1,2}$/.test(k)&&k<=DSTOP&&dsOk(id,c)).map(([k,c])=>[k,dsOwn(id,c)]);if(q.length)r[id]=Object.fromEntries(q)}return r};
// 게임 파일에 넣어 둔 모습. 제작자가 복사해 준 글(무기/단계=여섯 글자)을 여기에 옮겨 적는다. 서버에 있는 모습이 먼저다
const LOOK0={
mjol:{28:'458026',34:'03b933',50:'452001',60:'458021'},
arsteel:{50:'6340038a34',51:'0710036944'}};
const looksMix=v=>{const a=looksFix(LOOK0),b=looksFix(v);for(const id in b)a[id]={...a[id],...b[id]};return a};
