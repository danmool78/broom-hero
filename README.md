# 빗자루용사

빗자루로 시작해 무기를 강화하며 전쟁을 하는 3D 게임. 친구와 방을 만들어 같이 할 수도 있다.

**게임 하기: https://danmool78.github.io/broom-hero/**

## 고치는 방법

`src/` 안의 파일을 고치고 `python3 build.py` 를 하면 `dist/` 에 게임 두 개가 만들어진다.

| 폴더 | 들어 있는 것 |
|---|---|
| `data/` | 무기, 진화, 악당, 펫, 업적의 이름과 숫자 |
| `models/` | 3D 모양, 갑옷 |
| `maps/` | 맵마다 파일 하나, 길 찾기, 맵의 재미와 선물 상자 |
| `battle/` | 싸움, 스킬, 악당 움직임, 펫 |
| `ui/` | 대장간, 상점, 왕의 방, 버튼, 시점 |
| `sound/` | 효과음과 음악 |
| `net/` | 같이 하기. `link-claude.js` 는 클로드용, `link-firebase.js` 는 웹사이트용, `account.js` 는 아이디와 비밀번호 계정 (웹사이트용), `rank.js` 는 순위표 (웹사이트용) |
| `web/` | 앱 아이콘과 설치 정보 (웹사이트용) |
| `save/` | 저장과 불러오기 |
| `core/` | 화면 준비와 시작 |

## 새 맵 넣기
1. `src/maps/village.js` 를 복사해 이름을 바꾸고 `MAPS.이름`, `BUILD.이름` 을 고친다.
2. `order.json` 에서 다른 맵 옆에 파일 이름을 적는다.
3. 대장간의 맵 버튼, 첫 승리 보너스, 같이 하기는 저절로 된다.

## 알아 둘 것
- 파일들은 `order.json` 순서대로 이어져 한 덩어리가 된다. 그래서 `import` 없이 서로 쓸 수 있고, 맨 바깥 이름은 겹치면 안 된다 (겹치면 만들 때 알려 준다).
- 저장 이름 `broom-hero-v1` 을 바꾸면 사람들의 무기가 사라진다.
- `firebase/rules-broomwar.json` 은 Realtime Database 규칙이다. 만들기만 해서는 올라가지 않는다.
- `main` 에 올리면 `docs/index.html` 이 게임 주소에 나온다. 올리기 전에 꼭 `python3 build.py` 를 한다.
- `src/net/land.js` 는 땅따먹기다. 깃발은 `broomwar/land` 에 있고, 땅 번호는 `src/maps/real.js` 의 `PLACES` 차례와 같다. 새 땅은 꼭 맨 뒤에 더한다. 땅마다 꽂을 수 있는 레벨은 `LANDLV` 와 `LANDOF` 에 있다(기기에서만 지킨다). 주인이 접속해 있을 때의 진짜 대결은 `src/net/landduel.js` 다. 막아낸 횟수는 `broomwar/guard` 에 있고, 진 사람의 기기가 하나씩 올린다.
- 제작자는 대장간의 `꾸미기`에서 무기와 갑옷마다, 강화 단계마다 모습을 조립할 수 있다. 무기는 여섯 글자, 갑옷은 열 글자(`ar`+갑옷 이름), 펫과 말은 일곱 글자(`pt`+펫 이름, 장식은 `models/pet-look.js`)다. 화면은 `src/ui/design.js`, 고를 수 있는 부품은 `src/data/design.js`, 모습은 `src/models/design.js`, 나누기는 `src/net/looks.js` 다. 모습은 `broomwar/looks` 에 있고, 제작자 번호는 `looks.js` 의 `MAKER` 와 규칙 파일 두 곳에 같게 적는다.
- 무기 모양은 +3까지 `models/shop-weapons.js`, 그 위는 `models/forms.js` 가 만든다. 단계마다 윤곽이 달라야 하고, 다른 종류의 무기로 변하면 안 된다 (빗자루만 예외). 총은 `models/gun.js` 에서 총 → 연발총(+4) → 기관총(+8)으로 커지고, 쏘기는 `battle/gun.js` 에 있다.
- 상점 갑옷 모양은 `models/armor-sets.js`(단계마다 조각과 상징), 조각은 `models/armor-kit.js`, 싸울 때의 능력은 `battle/armor-powers.js` 에 있다.
- 웰시코기와 말의 모습은 `models/corgi-horse.js`, 말 타기와 빠르기는 `battle/ride.js` 에 있다. 말은 펫과 따로여서(`S.ride`) 함께 데려간다. 공정한 대결에서는 말을 타지 않는다.
- 행성과 아스가르드는 `maps/planets.js` 에 있다. 날아가는 차례는 `maps/space.js` 의 `PLS` 다.
- 난이도 숫자는 `data/wars.js` 에 있다. `tough` 는 졸병이 얼마나 튼튼한지, `soft` 는 한 방이 얼마나 약해지는지다.

글씨체: [Jua](https://fonts.google.com/specimen/Jua), [Bagel Fat One](https://fonts.google.com/specimen/Bagel+Fat+One) (SIL Open Font License). 3D: [three.js](https://threejs.org) (MIT).
