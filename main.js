const menu = document.getElementById("mobile-menu");
const openBtn = document.getElementById("menu-open");

function setMenu(open) {
  menu.classList.toggle("hidden", !open);
  openBtn.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("overflow-hidden", open);
}

openBtn.addEventListener("click", () => setMenu(true));
document.getElementById("menu-close").addEventListener("click", () => setMenu(false));
menu.querySelectorAll("[data-menu-close], a").forEach((el) =>
  el.addEventListener("click", () => setMenu(false))
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
