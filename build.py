#!/usr/bin/env python3
"""src/ 의 파일들을 order.json 순서대로 이어 게임 두 개를 만든다.
  dist/claude/index.html       클로드에서 하는 게임
  dist/web/public/index.html   Firebase Hosting 에 올리는 게임
  docs/index.html              같은 게임. GitHub Pages 가 이 파일을 보여 준다
  쓰는 법: python3 build.py"""
import hashlib,json,re,pathlib,subprocess,sys,tempfile,shutil
D=pathlib.Path(__file__).resolve().parent;S=D/'src';order=json.loads((D/'order.json').read_text())
lost={str(p.relative_to(S)) for p in S.rglob('*.js')}-set(order)-{'net/link-firebase.js','net/account.js','net/install.js','net/rank.js','maps/real.js','maps/landmarks.js','ui/place.js','maps/lords.js','net/land.js','net/resume.js','net/friends.js','net/landduel.js','net/looks.js','web/sw.js'}
if lost:sys.exit('order.json 에 없는 파일: '+', '.join(sorted(lost)))
rd=lambda f:(S/f).read_text()
page=rd('page.html').replace('/*STYLE*/\n',rd('style.css'))
def check(code,name):
    # 엄격하게 읽어서 함수 이름이 겹치는 것도 찾는다
    # 이름이 겹치거나 괄호가 틀리면 여기서 멈춘다
    with tempfile.NamedTemporaryFile('w',suffix='.js',delete=False) as t:t.write('"use strict";{\n'+code+'}\n')
    q=subprocess.run(['node','--check',t.name],capture_output=True,text=True);pathlib.Path(t.name).unlink()
    if q.returncode:sys.exit(name+' 에 잘못된 곳이 있어요:\n'+q.stderr)
def ids(t):
    # 화면 부품 이름이 겹치는지 본다
    a=re.findall(r'<[a-z0-9]+[^<>]*? id="([^"$]+)"',t);d=sorted({i for i in a if a.count(i)>1})
    if d:sys.exit('화면 부품 이름이 겹쳐요: '+', '.join(d))
def put(f,t):ids(t);f.parent.mkdir(parents=True,exist_ok=True);f.write_text(t);print('만들었어요',f.relative_to(D),len(t))
def claude():
    code=''.join(map(rd,order));check(code,'클로드용');put(D/'dist/claude/index.html',page.replace('/*CODE*/\n',code))
def web():
    files=[f for f in order if f!='net/link-claude.js'];cfg=json.loads((D/'firebase/config.json').read_text())
    code=''.join(map(rd,files[:-1]))+rd('net/link-firebase.js').replace('__FIREBASE_CONFIG__',json.dumps(cfg))+rd('net/account.js')+rd('net/install.js')+rd('net/rank.js')+rd('maps/real.js')+rd('maps/landmarks.js')+rd('ui/place.js')+rd('maps/lords.js')+rd('net/land.js')+rd('net/resume.js')+rd('net/friends.js')+rd('net/landduel.js')+rd('net/looks.js')+'webStart();\n'+rd(files[-1]);check(code,'웹사이트용')
    s=page.replace('/*CODE*/\n',code)
    def r(a,b):
        nonlocal s
        if s.count(a)!=1:sys.exit('웹사이트용으로 바꿀 곳을 못 찾았어요: '+a[:80])
        s=s.replace(a,b)
    # 웹사이트에서만 다른 화면과 글
    s=re.sub(r'<meta name="claude:search"[^>]*>\n','<meta name="description" content="낡은 빗자루로 시작하는 3D 무기 강화 게임. 친구와 같이 싸워요!">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" type="image/png" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-180.png">\n<meta name="apple-mobile-web-app-title" content="빗자루용사">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="theme-color" content="#4a1024">\n<meta property="og:image" content="https://danmool78.github.io/broom-hero/icon-512.png">\n<meta property="og:title" content="빗자루용사">\n<meta property="og:description" content="낡은 빗자루로 시작하는 3D 무기 강화 게임. 친구와 같이 싸워요!">\n',s,count=1)
    r('HZ=.08','HZ=.14')
    r("$('mi').textContent=t}","$('mi').textContent=t;webParty()}")
    r("\nfunction startTogether(){","\n{const leave=leaveRoom;leaveRoom=t=>{leave(t);NET.link?.exit()}}\nfunction startTogether(){")
    r("친구와 연결하는 중이에요. 계속 안 되면, 게임 페이지의 공유 버튼으로 초대한 친구와 claude.ai에 로그인해서 들어와 주세요. 혼자 하기는 그대로 돼요.","연결하는 중이에요…")
    i=s.index("else if(!NET.pt){t=(t?t+' ':'')"); j=s.index("\n else{for(const p of mates(NET.pt))",i)
    s=s[:i]+"else if(!NET.pt)t=t||'방을 만들거나 친구 방에 들어가요.';"+s[j:]
    r('<ul id="mu" class="pl"></ul>','<label id="wl2">별명 (진짜 이름은 안 돼요)<input id="wn2" maxlength="10" placeholder="용사" autocomplete="off"></label><div id="wr2" hidden><span>방 번호 <b id="wc"></b></span><button id="wi2" class="s">친구 초대하기</button></div><ul id="mu" class="pl"></ul>')
    r('<button id="mm">방 만들기</button>','<button id="mm">방 만들기</button><div id="wj"><input id="wq" maxlength="6" placeholder="방 번호" aria-label="방 번호" autocomplete="off" autocapitalize="characters" spellcheck="false"><button id="wg" class="s">들어가기</button></div>')
    r('</style>','#party input{width:100%;min-height:46px;font:inherit;font-size:17px;color:#fff;background:var(--deep);border:2px solid #7a3a52;border-radius:12px;padding:8px 12px;user-select:text;-webkit-user-select:text;touch-action:pan-x pan-y}#party input:focus{outline:0;border-color:var(--gold)}#wl2{font-size:14px;color:var(--pale);display:grid;gap:4px}#wj{display:flex;gap:8px}#wj input{flex:1;letter-spacing:.15em}#wj button{flex:none}#wr2{display:flex;align-items:center;gap:10px;justify-content:space-between;background:var(--deep);border-radius:14px;padding:8px 10px 8px 14px}#wr2 b{display:block;font-size:24px;letter-spacing:.12em;color:var(--gold);user-select:text;-webkit-user-select:text}#wi2{overflow-wrap:anywhere}\n</style>')
    r("$('start').disabled=false;$('start').textContent=S.met?'이어서 하기':'게임 시작';$('reset').hidden=!S.met;","titleBtn();")
    # 글꼴은 게임과 함께 둔다. 굵기를 모두 맡아서 흉내 낸 굵은 글자가 나오지 않는다
    r('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Jua&display=swap">',''.join(f'<link rel="preload" href="{f}.woff2" as="font" type="font/woff2" crossorigin>' for f in('jua','bagel')))
    r('</style>',''.join(f'@font-face{{font-family:"{n}";src:url({f}.woff2) format("woff2");font-weight:100 900;font-display:block}}' for n,f in(('Jua','jua'),('Bagel Fat One','bagel')))+'\n</style>')
    # 게임이 새 버전을 알아차리는 번호
    v=hashlib.sha256(s.encode()).hexdigest()[:10];r('__VERSION__',v)
    for d in('dist/web/public','docs'):(D/d/'v.json').write_text(json.dumps({'v':v}))
    put(D/'dist/web/public/index.html',s)
    put(D/'docs/index.html',s)
    # 앱 아이콘과 설치 정보
    for f in(S/'web').iterdir():
        for d in('dist/web/public','docs'):shutil.copy(f,D/d/f.name)
    for f in('firebase.json','.firebaserc'):shutil.copy(D/'firebase'/f,D/'dist/web'/f)
claude();web()
