# LOSTARK 반응형 웹사이트 (Figma Education 포트폴리오)

## 실행 방법
`index.html`을 브라우저로 열면 됩니다. VS Code의 Live Server 확장 기능을 쓰는 것을 권장합니다.
이미지를 아직 넣지 않았다면 이미지 자리에 배경색만 보입니다.

## 파일 구조
```
lostark-site/
├─ index.html        메인 (헤더 + 메인 배너 + 푸터)
├─ world.html        WORLD  : 세계관 스토리 5개 섹션
├─ raid.html         RAID   : 레이드 목록 + 상세 4개 + 난이도 배지
├─ content.html      CONTENT: 콘텐츠 길잡이 (탭 + 카드)
├─ class.html        CLASS  : 클래스 비주얼 + 소개 카드
├─ css/
│  ├─ variables.css  Figma 변수 (Desktop/Tablet/Mobile 모드)
│  ├─ common.css     리셋, 헤더, 버튼, 푸터
│  ├─ main.css / world.css / raid.css / content.css / class.css
├─ js/
│  ├─ common.js      현재 메뉴 표시, 모바일 메뉴, 이미지 대체 처리
│  ├─ content.js     탭 전환
│  └─ class.js       초상화 클릭 → 카드 이동/강조
└─ assets/
   ├─ fonts/         HeirofLightRegular.woff2 (또는 .ttf)
   ├─ images/        아래 목록 참고
   └─ icons/class/   클래스 아이콘
```

## 반응형 기준
| 모드 | 화면 폭 | Figma 시안 |
|---|---|---|
| Desktop | 1200px 이상 | 1920px |
| Tablet | 768 ~ 1199px | 768px |
| Mobile | 767px 이하 | 390px |

## Figma에서 내보낼 이미지 파일 이름
파일 이름을 아래와 똑같이 맞춰 넣으면 바로 적용됩니다. (경로를 바꾸려면 HTML/CSS의 `src`, `url()`을 수정하세요)

**assets/images/main/**
- hero-bg.jpg (메인 배경), hero-logo.png (LOSTARK 로고, 투명 배경)

**assets/images/world/**
- story-01.jpg ~ story-05.jpg (세계관 섹션 배경 5장)

**assets/images/raid/**
- intro-kazeros.jpg, intro-serka.jpg, intro-arsenos.jpg, intro-belgardin.jpg (상단 4칸)
- kazeros-bg.jpg, serka-bg.jpg, arsenos-bg.jpg, belgardin-bg.jpg (상세 배경)
- kazeros-shot-01~03.jpg, serka-shot-01~03.jpg, arsenos-shot-01~03.jpg, belgardin-shot-01~04.jpg
- kazeros-the-first.png (The FIRST 엠블럼)

**assets/images/content/**
- guide-bg.jpg
- shadow-belgardin.jpg, shadow-serka.jpg
- kazeros-final.jpg, kazeros-act4.jpg, kazeros-act3.jpg, kazeros-act2.jpg, kazeros-act1.jpg, kazeros-prologue.jpg
- legion-kamen.jpg, legion-illiakan.jpg, legion-abrelshud.jpg, legion-kouku.jpg, legion-biackiss.jpg, legion-valtan.jpg
- abyss-cathedral.jpg, abyss-ivory-tower.jpg, abyss-kayangel.jpg
- core-chaos-rift.jpg, core-guardian.jpg, core-trial.jpg, core-hourglass.jpg

**assets/images/class/** (초상화)
- portrait-warrior-m, portrait-warrior-f, portrait-fighter-m, portrait-fighter-f, portrait-assassin,
  portrait-specialist-m, portrait-hunter-m, portrait-hunter-f, portrait-specialist-f, portrait-mage,
  portrait-guardianknight (모두 .jpg)

**assets/icons/class/** (모두 흰색 .png, 투명 배경)
- 직업군 아이콘: warrior-m, warrior-f, fighter-m, fighter-f, assassin, specialist-m, hunter-m, hunter-f, specialist-f, mage, guardianknight
- 전직 아이콘: sub-berserker, sub-warlord, sub-destroyer, sub-holyknight, sub-slayer, sub-valkyrie,
  sub-soulfist, sub-wardancer, sub-scrapper, sub-glaivier, sub-bard, sub-summoner, sub-arcana, sub-sorceress,
  sub-striker, sub-breaker, sub-deadeye, sub-artillerist, sub-sharpshooter, sub-machinist, sub-gunslinger,
  sub-deathblade, sub-shadowhunter, sub-reaper, sub-souleater, sub-artist, sub-aeromancer, sub-wildsoul,
  sub-guardianknight, sub-dimension

## 자주 하는 수정
- 색상·글자 크기·간격 → `css/variables.css` 한 곳만 수정
- 레이드별 색 → `css/raid.css`의 `.raid--kazeros { --raid-title: ... }` 부분
- 메뉴 추가 → 각 HTML의 `.gnb__list`에 `<li>` 추가 후 `data-page` 값 지정
