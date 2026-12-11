/* =====================================================
   main.js
   - 모바일 메뉴 열기/닫기
   - 스크롤 시 헤더 그림자
   초보자도 수정할 수 있도록 단계별로 주석을 달았습니다.
   ===================================================== */

(function () {
  'use strict';

  // ---------- 1) 필요한 요소 찾기 ----------
  var header = document.getElementById('header');       // 헤더 전체
  var menuToggle = document.getElementById('menuToggle'); // 햄버거 버튼
  var gnb = document.getElementById('gnb');             // 메뉴 패널

  // 모바일 메뉴가 바뀌는 화면 너비 (css/style.css 의 767px 과 같아야 합니다)
  var MOBILE_MAX = 767;

  // ---------- 2) 모바일 메뉴 열기/닫기 ----------
  // open 이 true 면 열고, false 면 닫습니다.
  function setMenu(open) {
    if (!menuToggle || !gnb) return;
    gnb.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }

  if (menuToggle && gnb) {
    // 버튼을 누르면 열림/닫힘 전환
    menuToggle.addEventListener('click', function () {
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenu(!isOpen);
    });

    // 메뉴 안의 링크를 누르면 메뉴 닫기
    gnb.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });

    // ESC 키를 누르면 메뉴 닫기
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });

    // 메뉴 바깥을 누르면 메뉴 닫기
    document.addEventListener('click', function (e) {
      if (!header.contains(e.target)) setMenu(false);
    });

    // 화면을 PC/태블릿 크기로 늘리면 메뉴 상태 초기화
    window.addEventListener('resize', function () {
      if (window.innerWidth > MOBILE_MAX) setMenu(false);
    });
  }

  // ---------- 3) 스크롤하면 헤더에 그림자 ----------
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // 처음 로드될 때도 한 번 실행
})();
