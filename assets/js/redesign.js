document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".priority-hero");
  const canHighlightGrid = window.matchMedia(
    "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)"
  );

  if (hero) {
    hero.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" || !canHighlightGrid.matches) return;

      const bounds = hero.getBoundingClientRect();
      hero.style.setProperty("--hero-x", `${event.clientX - bounds.left}px`);
      hero.style.setProperty("--hero-y", `${event.clientY - bounds.top}px`);
      hero.classList.add("is-grid-active");
    }, { passive: true });

    const hideHighlight = () => hero.classList.remove("is-grid-active");
    hero.addEventListener("pointerleave", hideHighlight);
    hero.addEventListener("pointercancel", hideHighlight);
    canHighlightGrid.addEventListener("change", hideHighlight);
  }

  document.querySelectorAll(".site-header").forEach((header) => {
    const button = header.querySelector(".nav-toggle");
    const nav = header.querySelector(".nav");
    if (!button || !nav) return;

    const closeMenu = () => {
      header.classList.remove("nav-open");
      button.setAttribute("aria-expanded", "false");
      button.textContent = "Menú";
    };

    button.addEventListener("click", () => {
      const open = !header.classList.contains("nav-open");
      header.classList.toggle("nav-open", open);
      button.setAttribute("aria-expanded", String(open));
      button.textContent = open ? "Cerrar" : "Menú";
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) closeMenu();
    });
  });
});

function mountScrollTop() {
  const button = document.createElement("button");
  button.className = "scroll-top";
  button.type = "button";
  button.hidden = true;
  button.title = "Volver arriba";
  button.setAttribute("aria-label", button.title);
  button.innerHTML = '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l7-7 7 7M12 4v16"/></svg>';
  button.addEventListener("click", () => {
    const target = document.querySelector(".site-header .brand, main");
    if (target) {
      if (target.tagName === "MAIN") target.tabIndex = -1;
      target.focus({preventScroll:true});
    }
    window.scrollTo({top:0, behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  });
  document.body.appendChild(button);
  updateScrollTop();
}
function updateScrollTop() {
  const button = document.querySelector(".scroll-top");
  if (button) button.hidden = window.scrollY < 320;
}
window.addEventListener("scroll", updateScrollTop, {passive:true});
window.addEventListener("pageshow", updateScrollTop);
document.addEventListener("DOMContentLoaded", mountScrollTop);
