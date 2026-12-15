/* =========================================================
   class.js — CLASS 페이지 소개 팝업
   - PC     : 이름(아이콘+이름)에 마우스를 올리면 팝업 표시
   - 모바일 : 초상화를 누르면 팝업 열기 / 다시 누르거나 바깥을 누르면 닫기
   - 키보드 : Tab 으로 초상화에 이동하면 팝업 표시
   팝업 내용은 class.html 아래쪽 숨김 데이터(.class-data)에서 가져옵니다.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  var GAP = 12;   // 팝업과 이름 / 화면 가장자리 사이 간격(px)
  var links = document.querySelectorAll('.class-visual__link');
  var activeLink = null;   // 지금 팝업이 열린 초상화

  // 팝업 상자는 하나만 만들어 두고 내용만 바꿔 씁니다.
  var pop = document.createElement('div');
  pop.className = 'class-pop';
  pop.id = 'class-pop';
  pop.setAttribute('role', 'tooltip');
  document.body.appendChild(pop);

  // 숨김 데이터의 내용을 팝업에 채우기
  function fillPopup(card) {
    var icon = card.querySelector('.class-card__icon');
    var name = card.querySelector('.class-card__name').textContent;
    var desc = card.querySelector('.class-card__desc').innerHTML;
    var subs = card.querySelector('.class-subs').cloneNode(true);
    subs.removeAttribute('aria-label');

    pop.innerHTML =
      '<div class="class-pop__head">' +
        '<img class="class-pop__icon" src="' + icon.getAttribute('src') + '" alt="">' +
        '<strong class="class-pop__name">' + name + '</strong>' +
      '</div>' +
      '<p class="class-pop__desc">' + desc + '</p>';
    pop.appendChild(subs);

    // 아이콘 파일이 없으면 숨김 (common.js 와 같은 처리)
    pop.querySelectorAll('img').forEach(function (img) {
      img.addEventListener('error', function () { img.classList.add('is-missing'); });
    });
  }

  // 팝업 위치 : 이름 위쪽에 띄우고, 화면 밖으로 나가지 않게 조정
  function placePopup(label) {
    var rect = label.getBoundingClientRect();
    var popW = pop.offsetWidth;
    var popH = pop.offsetHeight;
    var headerH = document.querySelector('.header').offsetHeight;

    var left = rect.left + rect.width / 2 - 40;   // 이름 가운데쯤에서 시작
    var top = rect.top - popH - GAP;              // 이름 바로 위

    left = Math.min(left, window.innerWidth - popW - GAP);  // 오른쪽 밖 방지
    left = Math.max(left, GAP);                             // 왼쪽 밖 방지
    top = Math.max(top, headerH + GAP);                     // 헤더에 가리지 않게

    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
  }

  function showPopup(link) {
    var card = document.querySelector(link.getAttribute('href'));
    if (!card) return;

    hidePopup();
    fillPopup(card);
    pop.classList.add('is-visible');
    placePopup(link.querySelector('.class-visual__label'));

    activeLink = link;
    link.classList.add('is-active');
    link.setAttribute('aria-describedby', 'class-pop');
  }

  function hidePopup() {
    pop.classList.remove('is-visible');
    if (activeLink) {
      activeLink.classList.remove('is-active');
      activeLink.removeAttribute('aria-describedby');
      activeLink = null;
    }
  }

  // 마우스를 쓸 수 있는 기기(PC)인지 확인
  var canHover = window.matchMedia('(hover: hover)').matches;

  links.forEach(function (link) {
    var label = link.querySelector('.class-visual__label');

    // PC : 이름에 마우스 올리기 / 내리기
    if (canHover) {
      label.addEventListener('mouseenter', function () { showPopup(link); });
      label.addEventListener('mouseleave', hidePopup);
    }

    // 클릭(터치) : 페이지 이동 대신 팝업 열기/닫기
    link.addEventListener('click', function (e) {
      e.preventDefault();
      if (activeLink === link) hidePopup();
      else showPopup(link);
    });

    // 키보드(Tab)로 이동했을 때
    // (:focus-visible 은 키보드 이동일 때만 참 → 마우스 클릭과 겹치지 않음)
    link.addEventListener('focus', function () {
      if (link.matches(':focus-visible')) showPopup(link);
    });
    link.addEventListener('blur', hidePopup);
  });

  // 초상화 바깥을 누르면 닫기 (모바일)
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.class-visual__link')) hidePopup();
  });

  // 스크롤하거나 ESC 를 누르면 닫기
  window.addEventListener('scroll', hidePopup, { passive: true });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') hidePopup();
  });
});
