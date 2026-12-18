(() => {
  const modal = document.getElementById("sm-info");
  if (!modal || !modal.showModal) return;
  const more = document.getElementById("sm-more");
  const key = "stark-menu-v2:seen";
  let timer;
  try { localStorage.removeItem("stark-menu-v2:snooze"); } catch {}
  function snooze() {
    clearTimeout(timer);
    try { sessionStorage.setItem(key, "1"); } catch {}
  }
  function muted() {
    try { return sessionStorage.getItem(key) === "1"; } catch { return false; }
  }

  // Multi-image slider inside #sm-info (auto-activates when 2+ <img> slides are present)
  const slider = document.getElementById("sm-slider");
  const track = document.getElementById("sm-slides");
  const prevBtn = slider ? slider.querySelector(".sm-prev") : null;
  const nextBtn = slider ? slider.querySelector(".sm-next") : null;
  const dotsWrap = document.getElementById("sm-dots");
  const counterEl = document.getElementById("sm-counter");
  const slides = track ? Array.from(track.querySelectorAll("img")) : [];
  let slideIdx = 0;
  let slideTimer = null;

  function goToSlide(idx) {
    if (!slides.length || !track) return;
    slideIdx = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${slideIdx * 100}%)`;
    if (counterEl && !counterEl.hidden) {
      counterEl.textContent = `${slideIdx + 1} / ${slides.length}`;
    }
    if (dotsWrap) {
      dotsWrap.querySelectorAll("button").forEach((b, i) => b.classList.toggle("active", i === slideIdx));
    }
  }

  function stopAutoSlide() {
    clearInterval(slideTimer);
    slideTimer = null;
  }

  function startAutoSlide() {
    stopAutoSlide();
    if (slides.length <= 1 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    slideTimer = setInterval(() => {
      if (modal.open) goToSlide(slideIdx + 1);
    }, 4000);
  }

  if (slides.length > 1 && prevBtn && nextBtn && dotsWrap && counterEl) {
    prevBtn.hidden = false;
    nextBtn.hidden = false;
    dotsWrap.hidden = false;
    counterEl.hidden = false;
    dotsWrap.innerHTML = slides
      .map((_, i) => `<button type="button" aria-label="Slide ${i + 1}" class="${i === 0 ? "active" : ""}"></button>`)
      .join("");
    dotsWrap.querySelectorAll("button").forEach((btn, i) => {
      btn.addEventListener("click", () => { goToSlide(i); startAutoSlide(); });
    });
    prevBtn.addEventListener("click", () => { goToSlide(slideIdx - 1); startAutoSlide(); });
    nextBtn.addEventListener("click", () => { goToSlide(slideIdx + 1); startAutoSlide(); });

    let touchStartX = 0;
    slider.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) { goToSlide(dx < 0 ? slideIdx + 1 : slideIdx - 1); startAutoSlide(); }
    }, { passive: true });
    slider.addEventListener("mouseenter", stopAutoSlide);
    slider.addEventListener("mouseleave", startAutoSlide);
    modal.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { goToSlide(slideIdx - 1); startAutoSlide(); }
      if (e.key === "ArrowRight") { goToSlide(slideIdx + 1); startAutoSlide(); }
    });
  }

  function openModal() {
    clearTimeout(timer);
    goToSlide(0);
    modal.showModal();
    startAutoSlide();
  }

  more.hidden = false;
  more.addEventListener("click", openModal);
  modal.querySelector(".sm-dismiss").addEventListener("click", () => modal.close());
  modal.addEventListener("close", () => { stopAutoSlide(); snooze(); });
  modal.addEventListener("click", (e) => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
  document.querySelectorAll(".sm-buy").forEach((link) => link.addEventListener("click", () => {
    snooze();
    if (modal.open) modal.close();
  }));
  timer = setTimeout(() => {
    const activeTag = document.activeElement ? document.activeElement.tagName : "";
    if (muted() || document.hidden || ["INPUT", "TEXTAREA", "SELECT"].includes(activeTag) ||
        document.querySelector("dialog[open],.nav-links.active")) return;
    openModal();
  }, 1500);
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
