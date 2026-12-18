(() => {
  const modal = document.getElementById("sm-info");
  if (!modal || !modal.showModal) return;
  const more = document.getElementById("sm-more");
  const key = "stark-menu-v2:snooze";
  let timer;
  function snooze() {
    clearTimeout(timer);
    try { localStorage.setItem(key, String(Date.now() + 86400000)); } catch {}
  }
  function muted() {
    try { return Number(localStorage.getItem(key)) > Date.now(); } catch { return false; }
  }
  more.hidden = false;
  more.addEventListener("click", () => { clearTimeout(timer); modal.showModal(); });
  modal.querySelector(".sm-dismiss").addEventListener("click", () => modal.close());
  modal.addEventListener("close", snooze);
  modal.addEventListener("click", e => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
  document.querySelectorAll(".sm-buy").forEach(link => link.addEventListener("click", () => {
    snooze();
    if (modal.open) modal.close();
  }));
  timer = setTimeout(() => {
    if (muted() || document.hidden || location.hash || scrollY > 90 ||
        document.activeElement !== document.body || document.querySelector("dialog[open],.nav-links.active")) return;
    modal.showModal();
  }, 3000);
})();

(() => {
  const list = document.getElementById("fp-list");
  if (!list) return;
  const controls = document.querySelector(".fp-controls");
  const [prev, next] = controls.querySelectorAll("button");
  const sync = () => {
    prev.disabled = list.scrollLeft < 2;
    next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
  };
  function slide(end) {
    list.scrollTo({
      left: end ? list.scrollWidth : 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    });
  }
  prev.addEventListener("click", () => slide(false));
  next.addEventListener("click", () => slide(true));
  list.addEventListener("scroll", sync, {passive:true});
  window.addEventListener("resize", sync);
  controls.hidden = false;
  sync();
})();

// Keep existing floating shortcuts clear of the product links.
(() => {
  const area = document.getElementById("featured-products");
  const shortcuts = document.querySelectorAll(".floating-btn");
  if (!area || !shortcuts.length) return;
  let pending = false;
  function update() {
    pending = false;
    const box = area.getBoundingClientRect();
    shortcuts.forEach(button => {
      const r = button.getBoundingClientRect();
      button.classList.toggle("fp-overlap", r.width > 0 && r.left < box.right &&
        r.bottom > box.top && r.top < box.bottom);
    });
  }
  function queue() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }
  window.addEventListener("scroll", queue, {passive:true});
  window.addEventListener("resize", queue);
  window.addEventListener("load", queue);
  update();
})();
