// 보여주기용 기획 화면. 메뉴·탭 이동과 화면 표시만 동작하고 저장·검색은 하지 않는다.
(() => {
  const root = document.documentElement;
  // PC용과 모바일용 버튼이 따로 있다.
  const themeButtons = [...document.querySelectorAll('[aria-label="라이트모드"]')];
  const paintThemeButtons = () => {
    const dark = root.classList.contains("dark");
    const label = dark ? "라이트모드" : "다크모드";
    const icon = dark
      ? '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>'
      : '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"></path>';
    themeButtons.forEach((button) => {
      button.title = label;
      button.setAttribute("aria-label", label);
      button.querySelector("svg").innerHTML = icon;
    });
  };
  if (!root.classList.contains("dark")) paintThemeButtons();
  const box = document.createElement("div");
  box.className = "plan-toast";
  box.setAttribute("role", "status");
  document.body.append(box);
  let timer;
  const say = (text) => {
    box.textContent = text;
    box.dataset.show = "true";
    clearTimeout(timer);
    timer = setTimeout(() => delete box.dataset.show, 2200);
  };
  // 본문만 움직이고 상단바는 그대로 두려고 실제로 스크롤되는 칸을 찾는다.
  const scrollParent = (element) => {
    let parent = element.parentElement;
    while (parent && !(/(auto|scroll)/.test(getComputedStyle(parent).overflowY) && parent.scrollHeight > parent.clientHeight)) parent = parent.parentElement;
    return parent || document.scrollingElement;
  };
  const toggleSidebar = () => {
    const side = document.querySelector('[data-slot="sidebar"]');
    const closing = side.dataset.state === "expanded";
    side.dataset.state = closing ? "collapsed" : "expanded";
    side.dataset.collapsible = closing ? "icon" : "";
  };
  // 통계 화면의 번호 탭. 선택 표시는 선택된 탭과 새로 고른 탭의 모양을 맞바꿔 옮긴다.
  const sectionTabs = [...document.querySelectorAll("button")].filter((button) => /^\d+\.\s*\S/.test(button.textContent.trim()) && document.getElementById(`stats-section-${parseInt(button.textContent, 10)}`));
  let currentTab = sectionTabs.find((tab) => sectionTabs.filter((other) => other.className === tab.className).length === 1);
  const selectTab = (tab) => {
    if (!currentTab || tab === currentTab) return;
    [tab.className, currentTab.className] = [currentTab.className, tab.className];
    currentTab = tab;
  };
  if (sectionTabs.length) selectTab(sectionTabs[0]);

  document.addEventListener("click", (event) => {
    const target = event.target.closest("a, button, [role=button], [role=combobox], [role=tab]");
    if (!target) return;
    const label = target.getAttribute("aria-label") || "";
    if (target.matches("a[href]") && target.getAttribute("href") !== "#") return;
    event.preventDefault();
    if (/사이드바|Toggle Sidebar/.test(label)) return toggleSidebar();
    if (themeButtons.includes(target)) {
      const dark = root.classList.toggle("dark");
      paintThemeButtons();
      try { localStorage.setItem("pix-plan:theme", dark ? "dark" : "light"); } catch {}
      return;
    }
    if (/안내 닫기$/.test(label)) return target.parentElement.remove();
    if (label === "맨 위로 이동") return scrollParent(document.querySelector("h1")).scrollTo({ top: 0, behavior: "smooth" });
    if (sectionTabs.includes(target)) {
      const place = document.getElementById(`stats-section-${parseInt(target.textContent, 10)}`);
      const scroller = scrollParent(place);
      selectTab(target);
      return scroller.scrollBy({ top: place.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 72, behavior: "smooth" });
    }
    say("기획 확인용 화면이라 이 기능은 동작하지 않습니다.");
  });
  document.querySelectorAll("input, textarea").forEach((input) => { input.readOnly = true; });
})();
