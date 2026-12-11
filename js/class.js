/* =====================================================
   class.js
   CLASS 페이지: 직업 타일을 클릭하면 설명 모달을 보여줍니다.

   ▶ 직업 설명을 고치고 싶다면 아래 CLASS_DATA 만 수정하세요.
     - name : 모달 제목
     - icon : 직업 아이콘 이미지 경로
     - desc : 설명 (\n 은 줄바꿈)
     - subs : 전직(세부 직업) 목록 → name(이름), icon(아이콘 경로)
   ===================================================== */

(function () {
  'use strict';

  // ---------- 1) 직업 데이터 ----------
  // 키(예: 'warrior-m')는 class.html 타일의 data-class 값과 같아야 합니다.
  var CLASS_DATA = {
    'warrior-m': {
      name: '전사 (남)',
      icon: 'images/class/icon-warrior-m.png',
      desc: '전사 계열은 화끈한 파괴력과 안정적인 방어력을 가진 공수밸런스가 좋은 클래스 입니다.\n' +
            '강력한 파괴력을 가진 버서커나 탱키한 방어능력을 가진 워로드, 묵직한 한방의 디스트로이어, ' +
            '신앙의 힘을 이용해 적을 공격하며 동료를 서포트하는 홀리나이트로 전직할 수 있습니다.',
      subs: [
        { name: '버서커', icon: 'images/class/sub-berserker.png' },
        { name: '워로드', icon: 'images/class/sub-warlord.png' },
        { name: '디스트로이어', icon: 'images/class/sub-destroyer.png' },
        { name: '홀리나이트', icon: 'images/class/sub-holyknight.png' }
      ]
    },
    'warrior-f': {
      name: '전사 (여)',
      icon: 'images/class/icon-warrior-f.png',
      desc: '전사 계열은 화끈한 파괴력과 안정적인 방어력을 가진 공수밸런스가 좋은 클래스 입니다.\n' +
            '강력한 파괴력으로 전장을 휩쓰는 슬레이어, 신앙의 힘으로 전장을 수호하며 아군을 치유하는 발키리로 전직할 수 있습니다.',
      subs: [
        { name: '슬레이어', icon: 'images/class/sub-slayer.png' },
        { name: '발키리', icon: 'images/class/sub-valkyrie.png' }
      ]
    },
    'fighter-m': {
      name: '무도가 (남)',
      icon: 'images/class/icon-fighter-m.png',
      desc: '무도가 계열은 빠른 스피드를 바탕으로 적들을 쉴새 없이 몰아치는 클래스입니다.\n' +
            '질풍처럼 빠른 움직임으로 전장의 판도를 뒤집는 스트라이커, 파괴력과 기동성을 모두 겸비한 브레이커로 전직할 수 있습니다.',
      subs: [
        { name: '스트라이커', icon: 'images/class/sub-striker.png' },
        { name: '브레이커', icon: 'images/class/sub-breaker.png' }
      ]
    },
    'fighter-f': {
      name: '무도가 (여)',
      icon: 'images/class/icon-fighter-f.png',
      desc: '무도가 계열은 빠른 스피드를 바탕으로 적들을 쉴새 없이 몰아치는 클래스입니다.\n' +
            '내공에너지로 능력을 극대화 시키는 기공사, 기동성이 좋고 화려한 콤보 공격이 일품인 배틀마스터, ' +
            '묵직한 한 방의 파괴력으로 적들을 몰아치는 인파이터, 또는 두 개의 스탠스를 상황에 맞게 변경하며 단숨에 적을 제압하는 창술사로 전직할 수 있습니다.',
      subs: [
        { name: '기공사', icon: 'images/class/sub-soulmaster.png' },
        { name: '배틀마스터', icon: 'images/class/sub-battlemaster.png' },
        { name: '인파이터', icon: 'images/class/sub-infighter.png' },
        { name: '창술사', icon: 'images/class/sub-lancemaster.png' }
      ]
    },
    'assassin': {
      name: '암살자',
      icon: 'images/class/icon-assassin.png',
      desc: '암살자는 재빠른 움직임과 다채로운 공격을 통해 적들을 습격하는 근거리 클래스입니다.\n' +
            '세 개의 검을 사용해 숨 쉴 틈 없는 공격을 난사하는 블레이드, 내면의 악마성을 해방해 무참히 적들을 휩쓸어버리는 데모닉, ' +
            '단검과 그림자 스킬을 사용해 적에게 극한의 공포를 선사하는 리퍼, 사신의 힘으로 적들의 영혼을 수확하는 소울이터로 전직할 수 있습니다.',
      subs: [
        { name: '블레이드', icon: 'images/class/sub-blade.png' },
        { name: '데모닉', icon: 'images/class/sub-demonic.png' },
        { name: '리퍼', icon: 'images/class/sub-reaper.png' },
        { name: '소울이터', icon: 'images/class/sub-souleater.png' }
      ]
    },
    'specialist-m': {
      name: '스페셜리스트 (남)',
      icon: 'images/class/icon-specialist-m.png',
      desc: '스페셜리스트는 자연과 소통하여 고유 기술로 적을 제압하는 클래스입니다.\n' +
            '강력한 환영술을 기반으로 시, 공간을 다루는 차원술사로 전직할 수 있습니다.',
      subs: [
        { name: '차원술사', icon: 'images/class/sub-dimensionist.png' }
      ]
    },
    'hunter-m': {
      name: '헌터 (남)',
      icon: 'images/class/icon-hunter-m.png',
      desc: '헌터는 거리를 두고 다양한 기술로 적들을 제압하는 원거리 클래스입니다.\n' +
            '기계 활과 특수 화살로 적을 공격하는 호크아이, 세 가지 무기를 사용하여 상황에 따라 효과적인 전투를 만들어낼 수 있는 데빌헌터, ' +
            '막강한 화력으로 화끈하게 적들을 제압하는 블래스터, 또는 첨단 기술의 집약체, 드론을 이용해 협동 전투를 수행하는 스카우터로 전직할 수 있습니다.',
      subs: [
        { name: '호크아이', icon: 'images/class/sub-hawkeye.png' },
        { name: '데빌헌터', icon: 'images/class/sub-devilhunter.png' },
        { name: '블래스터', icon: 'images/class/sub-blaster.png' },
        { name: '스카우터', icon: 'images/class/sub-scouter.png' }
      ]
    },
    'hunter-f': {
      name: '헌터 (여)',
      icon: 'images/class/icon-hunter-f.png',
      desc: '헌터는 거리를 두고 다양한 기술로 적들을 제압하는 원거리 클래스입니다.\n' +
            '스타일리쉬한 전투를 즐길 수 있는 건슬링어로 전직할 수 있습니다.',
      subs: [
        { name: '건슬링어', icon: 'images/class/sub-gunslinger.png' }
      ]
    },
    'specialist-f': {
      name: '스페셜리스트 (여)',
      icon: 'images/class/icon-specialist-f.png',
      desc: '스페셜리스트는 자연과 소통하여 고유 기술로 적을 제압하는 클래스입니다.\n' +
            '환영의 힘으로 신수를 불러내고 전략적으로 파티원을 지원해 주는 도화가, 변덕스러운 날씨를 다루고 우산을 이용하여 전장을 제압하는 기상술사, ' +
            '다양한 환수의 힘을 이용해 전장의 판도를 바꾸는 환수사로 전직할 수 있습니다.',
      subs: [
        { name: '도화가', icon: 'images/class/sub-artist.png' },
        { name: '기상술사', icon: 'images/class/sub-aeromancer.png' },
        { name: '환수사', icon: 'images/class/sub-wildsoul.png' }
      ]
    },
    'mage': {
      name: '마법사',
      icon: 'images/class/icon-mage.png',
      desc: '마법사는 신비로운 마법 스킬로 적들을 공격하는 원거리 클래스입니다.\n' +
            '다양한 정령과 함께 강력한 마법으로 적을 제압하는 서머너, 화려한 마법과 신비로운 카드를 사용하며 현란한 움직임을 가진 아르카나, ' +
            '성스러운 하프로 적을 공격하고 파티원을 치유하며 서포트하는 바드, 세 가지 원소와 신비한 마력을 자유자재로 구사하는 소서리스로 전직할 수 있습니다.',
      subs: [
        { name: '바드', icon: 'images/class/sub-bard.png' },
        { name: '서머너', icon: 'images/class/sub-summoner.png' },
        { name: '아르카나', icon: 'images/class/sub-arcana.png' },
        { name: '소서리스', icon: 'images/class/sub-sorceress.png' }
      ]
    },
    'guardian-knight': {
      name: '가디언나이트',
      icon: 'images/class/icon-guardian-knight.png',
      desc: '가디언나이트는 엠버레스의 힘을 계승하여 가디언의 날개와 화염의 힘을 사용할 수 있습니다.\n' +
            '거대한 할버드로 묵직하고 강력한 공격을 하는 가디언나이트로 전직할 수 있습니다.',
      subs: [
        { name: '가디언나이트', icon: 'images/class/sub-guardianknight.png' }
      ]
    }
  };

  // ---------- 2) 필요한 요소 찾기 ----------
  var modal = document.getElementById('classModal');
  var modalIcon = document.getElementById('modalIcon');
  var modalTitle = document.getElementById('modalTitle');
  var modalDesc = document.getElementById('modalDesc');
  var modalSubs = document.getElementById('modalSubs');
  var closeButton = modal ? modal.querySelector('.modal__close') : null;
  var lastTile = null; // 모달을 닫으면 눌렀던 타일로 포커스를 돌려줍니다

  if (!modal) return;

  // ---------- 3) 모달 열기 ----------
  function openModal(id, tile) {
    var data = CLASS_DATA[id];
    if (!data) return; // 데이터가 없는 직업이면 아무것도 하지 않음

    // 내용 채우기
    modalIcon.style.display = ''; // 이전에 숨겨졌다면 다시 보이게
    modalIcon.src = data.icon;
    modalTitle.textContent = data.name;
    modalDesc.textContent = data.desc;

    // 전직 아이콘 목록 다시 만들기
    modalSubs.innerHTML = '';
    data.subs.forEach(function (sub) {
      var li = document.createElement('li');
      li.className = 'modal__sub';
      li.title = sub.name; // 마우스를 올리면 이름이 보임

      var img = document.createElement('img');
      img.src = sub.icon;
      img.alt = sub.name;
      img.onerror = function () { img.style.display = 'none'; };

      li.appendChild(img);
      modalSubs.appendChild(li);
    });

    // 보이기
    lastTile = tile;
    modal.hidden = false;
    document.body.classList.add('is-modal-open');
    closeButton.focus();
  }

  // ---------- 4) 모달 닫기 ----------
  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('is-modal-open');
    if (lastTile) lastTile.focus();
  }

  // ---------- 5) 이벤트 연결 ----------
  // 타일 클릭 → 해당 직업 모달 열기
  document.querySelectorAll('.class-tile').forEach(function (tile) {
    tile.addEventListener('click', function () {
      openModal(tile.getAttribute('data-class'), tile);
    });
  });

  // X 버튼 또는 바깥(어두운 영역) 클릭 → 닫기
  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) closeModal();
  });

  // ESC 키 → 닫기
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
})();
