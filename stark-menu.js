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
