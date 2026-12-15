/* =========================================================
   common.js — 모든 페이지 공통 스크립트
   1. 현재 페이지 메뉴 굵게 표시
   2. 모바일 햄버거 메뉴 열기/닫기
   3. 이미지 파일이 없을 때 깨진 아이콘 숨기기
   4. 메인 페이지 헤더 : 스크롤하면 어두운 배경 넣기
   5. data-transition 링크 : 화면이 서서히 어두워진 뒤 페이지 이동
   6. data-reveal : 화면에 들어오면 아래에서 떠오르기
   ========================================================= */

// 자바스크립트가 켜져 있다는 표시 (data-reveal 효과에 사용)
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  /* ---------- 1. 현재 페이지 메뉴 표시 ----------
     <body data-page="world"> 처럼 적어 두면
     같은 data-page 값을 가진 메뉴에 is-active 클래스를 붙입니다. */
  var currentPage = document.body.dataset.page;
  document.querySelectorAll('.gnb__link').forEach(function (link) {
    if (link.dataset.page === currentPage) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });

  /* ---------- 2. 모바일 메뉴 ---------- */
  var header = document.querySelector('.header');
  var toggleBtn = document.querySelector('.header__toggle');
  var gnb = document.querySelector('.gnb');

  function openMenu() {
    gnb.classList.add('is-open');
    header.classList.add('is-menu-open');
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.setAttribute('aria-label', '메뉴 닫기');
  }

  function closeMenu() {
    gnb.classList.remove('is-open');
    header.classList.remove('is-menu-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', '메뉴 열기');
  }

  if (toggleBtn && gnb) {
    // 버튼 클릭 : 열려 있으면 닫고, 닫혀 있으면 엶
    toggleBtn.addEventListener('click', function () {
      if (gnb.classList.contains('is-open')) closeMenu();
      else openMenu();
    });

    // 메뉴 안의 링크를 누르면 닫기
    gnb.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });

    // ESC 키로 닫기
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    // 화면을 태블릿 이상으로 넓히면 자동으로 닫기
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768) closeMenu();
    });
  }

  /* ---------- 3. 이미지 대체 처리 ----------
     아직 assets 폴더에 이미지를 넣지 않았을 때
     깨진 이미지 아이콘 대신 배경색만 보이게 합니다. */
  document.querySelectorAll('img').forEach(function (img) {
    function markMissing() { img.classList.add('is-missing'); }
    // 레이드 난이도 배지 : 사진이 뜨면 대체 그라데이션 색을 끔
    function markLoaded() {
      if (img.classList.contains('level__img')) img.parentElement.classList.add('has-img');
    }
    if (img.complete) {
      if (img.naturalWidth === 0) markMissing(); else markLoaded();
    } else {
      img.addEventListener('error', markMissing);
      img.addEventListener('load', markLoaded);
    }
  });

  /* ---------- 4. 메인 페이지 헤더 스크롤 ----------
     사진 위에 겹친 헤더(header--overlay)는 처음엔 투명하다가
     조금이라도 스크롤하면 is-scrolled 클래스로 어두운 배경을 넣습니다. */
  if (header && header.classList.contains('header--overlay')) {
    function checkScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    }
    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
  }

  /* ---------- 5. 부드러운 페이지 이동 ----------
     <a data-transition> 를 누르면 화면을 0.5초 동안 서서히 지운 뒤 이동합니다. */
  document.querySelectorAll('a[data-transition]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      // 새 탭으로 열기(Ctrl/⌘ 클릭)는 그대로 둠
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      document.body.classList.add('is-leaving');
      setTimeout(function () { location.href = link.href; }, 500);
    });
  });

  // 뒤로 가기로 돌아왔을 때 화면이 지워진 채로 남지 않게
  window.addEventListener('pageshow', function () {
    document.body.classList.remove('is-leaving');
  });

  /* ---------- 6. 떠오르기 효과 ----------
     data-reveal 요소가 화면에 15% 이상 보이면 is-visible 을 붙입니다.
     data-reveal="repeat" 로 쓰면 화면을 벗어날 때마다 다시 숨겨서, 스크롤할 때마다 떠오릅니다.
     (지우는 건 각 페이지에서 필요할 때만 : 예) 레이드 모달을 닫을 때) */
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else if (entry.target.dataset.reveal === 'repeat') {
          // data-reveal="repeat" : 화면 밖으로 나가면 다시 숨김 → 다시 들어올 때 또 떠오름
          entry.target.classList.remove('is-visible');
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // 아주 오래된 브라우저 : 그냥 보여주기
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
});
