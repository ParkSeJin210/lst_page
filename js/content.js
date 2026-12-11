// 탭마다 표시할 카드 이미지와 설명
// 이미지 파일은 assets 폴더에 있으며, 문구는 필요에 따라 수정할 수 있습니다.
const endContent = [
  {
    label: "그림자 레이드",
    cards: [
      ["tab-1-card-1.jpg", "죽음의 계율자, 벨가르틴"],
      ["tab-1-card-2.jpg", "고통의 마녀, 세르카"]
    ]
  },
  {
    label: "카제로스 레이드",
    cards: [
      ["tab-2-card-1.jpg", "1막 : 세르카의 시험"],
      ["tab-2-card-2.jpg", "2막 : 마녀의 성채"],
      ["tab-2-card-3.jpg", "3막 : 종말, 최후의 날"],
      ["tab-2-card-4.jpg", "4막 : 붉은 달의 심판"],
      ["tab-2-card-5.jpg", "종막 : 카제로스"],
      ["tab-2-card-6.jpg", "카제로스의 군세"]
    ]
  },
  {
    label: "군단장 레이드",
    cards: [
      ["tab-3-card-1.jpg", "군단장 레이드 : 기만"],
      ["tab-3-card-2.jpg", "군단장 레이드 : 욕망"],
      ["tab-3-card-3.jpg", "군단장 레이드 : 몽환"],
      ["tab-3-card-4.jpg", "군단장 레이드 : 광기"],
      ["tab-3-card-5.jpg", "군단장 레이드 : 질병"],
      ["tab-3-card-6.jpg", "군단장 레이드 : 어둠"]
    ]
  },
  {
    label: "어비스 던전",
    cards: [
      ["tab-4-card-1.jpg", "지평의 성당"],
      ["tab-4-card-2.jpg", "심연의 공간"],
      ["tab-4-card-3.jpg", "카양겔"]
    ]
  }
];

const tabs = [...document.querySelectorAll(".tab")];
const cardContainer = document.querySelector("#end-cards");
const panel = document.querySelector("#panel-end");

// 선택된 탭에 맞춰 카드 목록을 다시 그립니다.
function renderTab(index) {
  const selected = endContent[index];

  tabs.forEach((tab, tabIndex) => {
    const active = tabIndex === index;
    tab.setAttribute("aria-selected", String(active));
    tab.setAttribute("tabindex", active ? "0" : "-1");
  });

  panel.setAttribute("aria-labelledby", tabs[index].id);
  cardContainer.replaceChildren();

  selected.cards.forEach(([image, title]) => {
    const card = document.createElement("a");
    card.className = "end-card";
    card.href = "#core-content";
    card.setAttribute("aria-label", `${title} 관련 콘텐츠`);

    const img = document.createElement("img");
    img.src = `assets/${image}`;
    img.alt = title;
    img.loading = "lazy";

    const caption = document.createElement("span");
    caption.textContent = title;

    card.append(img, caption);
    cardContainer.append(card);
  });
}

// 마우스 클릭으로 탭 변경
tabs.forEach((tab) => {
  tab.addEventListener("click", () => renderTab(Number(tab.dataset.tab)));
});

// 키보드 방향키로도 탭 이동 가능
tabs.forEach((tab, index) => {
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    renderTab(nextIndex);
  });
});

// 처음에는 첫 번째 탭(그림자 레이드)을 표시
renderTab(0);

// 모바일 내비게이션
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("is-open", !open);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  });
});
