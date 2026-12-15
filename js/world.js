/* =========================================================
   world.js — WORLD 페이지 스크롤 밝기 효과
   섹션이 화면에 조금만 들어와 있으면 어둡게,
   화면을 꽉 채울 만큼 들어오면 밝게 보여줍니다.
   (실제 어둡기는 world.css 의 .story::after 가 --dim 값으로 표시)
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  var MAX_DIM = 0.7;   // ★ 가장 어두울 때의 진하기 (0 ~ 1, 클수록 어두움)
  var sections = document.querySelectorAll('.story');
  var ticking = false;

  // (밝기만 바뀌고 화면이 움직이지는 않는 효과라서, 컴퓨터의 '애니메이션 효과'가 꺼져 있어도 사용합니다)

  function updateDim() {
    var viewH = window.innerHeight;
    var headerH = document.querySelector('.header').offsetHeight;

    sections.forEach(function (section) {
      var rect = section.getBoundingClientRect();
      // 헤더 아래 보이는 영역과 섹션이 겹치는 높이
      var visible = Math.min(rect.bottom, viewH) - Math.max(rect.top, headerH);
      // 섹션이 화면보다 크면 화면 높이만큼 보이면 '완전히 들어온 것'
      var full = Math.min(rect.height, viewH - headerH);
      var ratio = Math.max(0, Math.min(1, visible / full));   // 0 ~ 1

      // 85% 이상 들어오면 완전히 밝게, 그 아래는 비율만큼 어둡게
      var dim = ratio >= 0.85 ? 0 : MAX_DIM * (1 - ratio / 0.85);
      section.style.setProperty('--dim', dim.toFixed(2));
    });
    ticking = false;
  }

  // 스크롤할 때마다 너무 자주 계산하지 않도록 화면 그릴 때 한 번만 실행
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateDim);
      ticking = true;
    }
  }

  updateDim();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
});
