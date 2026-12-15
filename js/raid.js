/* =========================================================
   raid.js — RAID 페이지 상세 모달
   1. 상단 사진을 누르면 data-modal 에 적힌 id 의 <dialog> 를 엽니다.
   2. 닫기 : X 버튼 / 어두운 배경 클릭 / ESC 키 (ESC 는 브라우저 기본 기능)
   3. 한 줄씩 나타나기
      - 모달 안에서 class="reveal-line" 이 붙은 요소(보스 이름·설명 줄·문구·배지·
        관문 글·전투 장면)가 화면에 들어오면, 순서대로 한 줄씩 나타납니다.
      - 열었을 때 화면에 보이는 줄은 바로 한 줄씩, 나머지는 스크롤해서 보일 때 한 줄씩.
      - 한 번 나타난 줄은 계속 보입니다. (모달을 닫으면 처음 상태로 돌아가서,
        다시 열면 또 한 줄씩 나타납니다.)
   4. 다른 페이지에서 raid.html#raid-serka 처럼 들어오면 그 모달을 바로 엽니다.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  var LINE_GAP = 140;   // ★ 줄과 줄 사이 나타나는 간격 (밀리초, 작을수록 빠르게)

  /* ---------- 3. 한 줄씩 나타나기 ---------- */
  // 화면에 들어온 줄을 차례대로 줄 세워 두었다가 LINE_GAP 간격으로 하나씩 보여줌
  var queue = [];
  var timer = null;

  function showNext() {
    var line = queue.shift();
    if (!line) { timer = null; return; }
    line.classList.add('is-visible');
    timer = setTimeout(showNext, LINE_GAP);
  }

  function enqueue(line) {
    if (line.classList.contains('is-visible') || queue.indexOf(line) !== -1) return;
    queue.push(line);
    // 화면 위쪽 줄부터 나오도록 HTML 순서대로 정렬
    queue.sort(function (a, b) {
      return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
    if (!timer) showNext();
  }

  // 모달마다 '화면에 들어왔는지' 감시 (한 번 보이면 다시 숨기지 않음)
  var observers = {};
  function watchLines(modal) {
    if (!('IntersectionObserver' in window)) {
      // 아주 오래된 브라우저 : 그냥 다 보여주기
      modal.querySelectorAll('.reveal-line').forEach(function (l) { l.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          enqueue(entry.target);
          observer.unobserve(entry.target);   // 한 번 나타나면 더 이상 감시하지 않음
        }
      });
    }, { root: modal, rootMargin: '0px 0px -8% 0px', threshold: 0.1 });

    modal.querySelectorAll('.reveal-line').forEach(function (line) {
      observer.observe(line);
    });
    observers[modal.id] = observer;
  }

  function resetLines(modal) {
    if (observers[modal.id]) observers[modal.id].disconnect();
    queue = queue.filter(function (l) { return !modal.contains(l); });
    modal.querySelectorAll('.reveal-line').forEach(function (l) { l.classList.remove('is-visible'); });
  }

  /* ---------- 1. 모달 열기 ---------- */
  function openModal(modal) {
    if (!modal || modal.open) return;
    modal.showModal();                        // 화면 가운데에 띄우고 뒤를 막음
    modal.scrollTop = 0;                      // 항상 맨 위부터 보이게
    document.body.classList.add('is-modal-open');
    watchLines(modal);                        // 한 줄씩 나타나기 시작
    history.replaceState(null, '', '#' + modal.id);   // 주소창에 #raid-xxx 표시
  }

  document.querySelectorAll('.raid-intro__link').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(document.getElementById(btn.dataset.modal));
    });
  });

  /* ---------- 2. 모달 닫기 ---------- */
  document.querySelectorAll('.raid-modal').forEach(function (modal) {
    // X 버튼
    modal.querySelector('.raid-modal__close').addEventListener('click', function () {
      modal.close();
    });

    // 어두운 배경(모달 바깥) 클릭 : 배경을 누르면 클릭 대상(e.target)이 dialog 자신
    modal.addEventListener('click', function (e) {
      if (e.target === modal) modal.close();
    });

    // 어떤 방법으로 닫히든(ESC 포함) 뒷정리
    modal.addEventListener('close', function () {
      document.body.classList.remove('is-modal-open');
      resetLines(modal);                                   // 다음에 열 때 다시 한 줄씩
      history.replaceState(null, '', location.pathname);  // 주소창의 # 지우기
    });
  });

  /* ---------- 4. 주소에 #raid-xxx 가 있으면 바로 열기 ---------- */
  var target = document.getElementById(location.hash.slice(1));
  if (target && target.classList.contains('raid-modal')) openModal(target);
});
