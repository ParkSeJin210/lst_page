/* =========================================================
   content.js — CONTENT 페이지 탭 전환
   - 탭 버튼을 누르면 같은 번호의 패널만 보여줍니다.
   - 키보드 ← → 로도 탭을 이동할 수 있습니다 (접근성).
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs__btn'));

  // 특정 탭을 선택하는 함수
  function selectTab(selectedTab) {
    tabs.forEach(function (tab) {
      var isSelected = tab === selectedTab;
      var panel = document.getElementById(tab.getAttribute('aria-controls'));

      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      tab.tabIndex = isSelected ? 0 : -1;   // 선택된 탭만 Tab 키로 이동 가능
      panel.hidden = !isSelected;           // 선택 안 된 패널은 숨김
    });
  }

  tabs.forEach(function (tab, index) {
    // 클릭
    tab.addEventListener('click', function () {
      selectTab(tab);
    });

    // 키보드 좌우 화살표
    tab.addEventListener('keydown', function (e) {
      var nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (nextIndex !== null) {
        e.preventDefault();
        selectTab(tabs[nextIndex]);
        tabs[nextIndex].focus();
      }
    });
  });
});
