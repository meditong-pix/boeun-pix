// 그리기 전에 테마를 적용한다. 기본은 다크모드이고, 직접 라이트모드로 바꾼 경우만 기억한다.
document.documentElement.classList.add("admin-shell-scroll-lock");
document.documentElement.classList.add("dark");
try { if (localStorage.getItem("pix-plan:theme") === "light") document.documentElement.classList.remove("dark"); } catch {}
