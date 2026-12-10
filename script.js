// =========================
// SMART SEARCH FUNCTION
// =========================
const searchKeywords = {
  // GTA
  "gta 5": ["gta5", "gtav", "gta v", "grand theft auto 5", "grand theft auto v", "michael", "franklin", "trevor"],
  "grand theft auto vi": ["gta", "gta6", "gta 6", "gtavi", "gta vi", "grand theft auto 6", "rockstar"],
  "grand theft auto iv": ["gta4", "gta 4", "gta iv", "nico", "nico bellic"],
  "grand theft auto san andreas": ["gta sa", "gtasa", "san andreas", "cj", "carl johnson"],
  "grand theft auto vice city": ["gta vc", "gtavc", "vice city", "tommy", "tommy vercetti"],
  "grand theft auto iii": ["gta 3", "gta3", "gta iii", "claude"],
  "grand theft auto 3": ["gta 3", "gta3", "gta iii", "claude"],

  // NFS
  "need for speed most wanted": ["nfs mw", "nfsmw", "nfs", "most wanted", "mw05", "mw 2005", "mw 2012", "razor"],
  "need for speed carbon": ["nfs carbon", "nfsc", "carbon", "darius"],
  "need for speed underground": ["nfs underground", "nfsu", "underground"],
  "need for speed underground 2": ["nfs underground 2", "nfsu2", "u2", "underground 2"],
  "need for speed the run": ["nfs run", "the run"],
  "need for speed rivals": ["nfs rivals", "rivals"],
  "need for speed payback": ["nfs payback", "payback"],
  "need for speed heat": ["nfs heat", "heat"],
  "need for speed unbound": ["nfs unbound", "unbound"],
  "need for speed hot pursuit": ["nfs hp", "hot pursuit"],

  // COD
  "call of duty black ops ii": ["cod", "bo2", "black ops 2", "cod bo2"],
  "call of duty black ops iii": ["cod", "bo3", "black ops 3", "cod bo3"],
  "call of duty ghosts": ["cod", "cod ghosts", "ghosts"],
  "call of duty modern warfare 3": ["cod", "mw3", "modern warfare 3"],
  "call of duty modern warfare ii": ["cod", "mw2", "modern warfare 2"],
  "call of duty modern warfare remastered": ["cod", "mw", "mw1", "cod 4", "modern warfare"],
  "call of duty world at war": ["cod", "waw", "world at war"],

  // CS & Shooters
  "counter strike source": ["cs", "css", "counter strike"],
  "battlefield 4": ["bf4", "bf 4"],
  "battlefield v": ["bf5", "bf 5", "battlefield 5"],
  "battlefield bad company 2": ["bfbc2", "bc2", "bad company 2"],

  // Open World & Action
  "red dead redemption 2": ["rdr2", "rdr 2", "red dead 2", "arthur", "arthur morgan"],
  "red dead redemption": ["rdr", "rdr1", "rdr 1"],
  "cyberpunk 2077": ["cyberpunk", "cp2077", "cp 2077"],
  "watch dogs": ["wd1", "wd", "watchdogs"],
  "watch dogs 2": ["wd2", "watchdogs 2"],
  "watch dogs legion": ["wd legion", "watchdogs legion"],
  "sleeping dogs": ["wei shen"],
  "just cause 3": ["jc3", "jc 3"],
  "just cause 4": ["jc4", "jc 4"],
  "mafia ii": ["mafia 2", "mafia2", "vito"],
  "mafia iii": ["mafia 3", "mafia3", "lincoln clay"],
  "god of war": ["gow", "kratos"],
  "god of war ragnarok": ["gow ragnarok", "ragnarok", "gow 2"],
  "ghost of tsushima": ["got", "jin sakai"],
  "batman arkham knight": ["arkham knight", "batman"],
  "batman arkham city": ["arkham city", "batman"],
  "marvels spider man remastered": ["spiderman", "spider man", "peter parker"],
  "marvels spider man miles morales": ["spiderman", "miles morales"],

  // Horror & Others
  "resident evil village": ["re village", "re8", "re 8", "ethan winters"],
  "resident evil requiem": ["re9", "re 9", "requiem"],
  "silent hill f": ["silent hill"],
  "the evil within 2": ["evil within"],
  "five nights at freddys 4": ["fnaf", "fnaf 4", "fnaf4"],
  "forza horizon 6": ["fh6", "fh 6", "forza"],
  "elden ring": ["elden"],
  "hogwarts legacy": ["harry potter"],
  "black myth wukong": ["wukong", "bmw"],
  "tekken 8": ["tekken", "t8"],
  "phasmophobia": ["phasmo"],
  "escape from tarkov": ["tarkov", "eft"],
  "ready or not": ["swat game", "ron"],
  "sniper elite 4": ["sniper elite", "se4"]
};

// Punctuation aur extra spaces hatane ka helper
function normalizeText(str) {
  return (str || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ") // :, -, ', . sab hata dega
    .replace(/\s+/g, " ")
    .trim();
}

const searchBox = document.getElementById("searchBox");
const searchBtn = document.getElementById("searchBtn");
const resultsBox = document.getElementById("search-results");

if (searchBtn && searchBox) {
  searchBtn.addEventListener("click", () => {
    if (searchBox.value.trim() && resultsBox && resultsBox.style.display !== "none") {
      resultsBox.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      searchBox.focus();
    }
  });
}

// Mobile menu auto-close on link click & keyboard support
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    const navLinks = document.querySelector(".nav-links");
    if (navLinks) navLinks.classList.remove("active");
  });
});

const menuBtn = document.querySelector(".menu-btn");
if (menuBtn) {
  menuBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (typeof toggleMenu === "function") toggleMenu();
    }
  });
}

if (searchBox && resultsBox) {
  searchBox.addEventListener("input", function () {
    const rawValue = this.value;
    const value = normalizeText(rawValue);
    const noSpaceValue = value.replace(/\s/g, "");

    resultsBox.innerHTML = "";

    if (!value) {
      resultsBox.style.display = "none";
      return;
    }

    // Sirf main sections ke cards lo (resultsBox ke andar wale nahi)
    const allCards = document.querySelectorAll("section .game-card");
    const seenGames = new Set();

    allCards.forEach((card) => {
      const h3 = card.querySelector("h3");
      const img = card.querySelector("img");
      const title = normalizeText(h3 ? h3.textContent : card.textContent);
      const altText = normalizeText(img ? img.getAttribute("alt") : "");
      const dataKeywords = normalizeText(card.getAttribute("data-keywords"));
      const fullHiddenText = normalizeText(card.textContent);

      // Duplicate cards skip karo (jaise trending slider mein 2 baar hain)
      const isAndroid = Boolean(card.closest("[id^='android-']"));
      const uniqueKey = `${title}-${isAndroid ? "android" : "pc"}`;
      if (seenGames.has(uniqueKey) || title.includes("game name here")) return;

      // Search pool banao
      let searchPool = `${title} ${altText} ${dataKeywords} ${fullHiddenText}`;

      // searchKeywords object se extra keywords add karo
      for (const gameKey in searchKeywords) {
        const cleanKey = normalizeText(gameKey);
        if (title.includes(cleanKey) || cleanKey.includes(title)) {
          searchPool += " " + searchKeywords[gameKey].map(normalizeText).join(" ");
        }
      }

      const noSpacePool = searchPool.replace(/\s/g, "");
      const queryWords = value.split(" ");

      // Match conditions:
      // 1. Direct match ya bina space match (gta6 == gta 6)
      // 2. Har word match ho (jaise "gta 6" ya "nfs mw")
      const matched =
        searchPool.includes(value) ||
        noSpacePool.includes(noSpaceValue) ||
        queryWords.every((word) => searchPool.includes(word));

      if (matched) {
        seenGames.add(uniqueKey);
        const clone = card.cloneNode(true);
        clone.classList.add(isAndroid ? "android-game" : "pc-game");
        resultsBox.appendChild(clone);
      }
    });

    if (resultsBox.children.length > 0) {
      resultsBox.style.display = "flex";
    } else {
      resultsBox.style.display = "flex";
      resultsBox.innerHTML = `<p style="color:#fff; padding:20px; width:100%; text-align:center;">No games found for "${rawValue}"</p>`;
    }
  });
}

// =========================
// SCROLL PROGRESS BAR
// =========================

window.addEventListener("scroll", () => {
  const scrollBar = document.getElementById("scroll-bar");
  if (!scrollBar) return;

  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  scrollBar.style.width = (scrollTop / scrollHeight) * 100 + "%";
});

// =========================
// Arrows*************************
// =========================

document.querySelectorAll(".games-grid").forEach((grid) => {
  if (!grid.parentNode || grid.id === "search-results") return;

  const leftArrow = document.createElement("button");
  leftArrow.type = "button";
  leftArrow.className = "slider-hint left";
  leftArrow.setAttribute("aria-label", "Scroll games left");
  leftArrow.innerHTML = "❮";

  const rightArrow = document.createElement("button");
  rightArrow.type = "button";
  rightArrow.className = "slider-hint right";
  rightArrow.setAttribute("aria-label", "Scroll games right");
  rightArrow.innerHTML = "❯";

  const wrapper = document.createElement("div");
  wrapper.className = "slider-wrapper";

  grid.parentNode.insertBefore(wrapper, grid);

  wrapper.appendChild(leftArrow);
  wrapper.appendChild(rightArrow);
  wrapper.appendChild(grid);

  leftArrow.addEventListener("click", () => {
    grid.scrollBy({ left: -340, behavior: "smooth" });
  });

  rightArrow.addEventListener("click", () => {
    grid.scrollBy({ left: 340, behavior: "smooth" });
  });
});

// =========================
// GAMES GRID
// =========================

document.querySelectorAll(".games-grid").forEach((grid) => {
  let speed = 0;

  grid.addEventListener("mousemove", (e) => {
    const rect = grid.getBoundingClientRect();
    const x = e.clientX - rect.left;

    if (x < 120) {
      speed = -3;
    } else if (x > rect.width - 120) {
      speed = 3;
    } else {
      speed = 0;
    }
  });

  grid.addEventListener("mouseleave", () => {
    speed = 0;
  });

  function autoScrollGrid() {
    if (speed !== 0) {
      grid.scrollLeft += speed;
    }
    requestAnimationFrame(autoScrollGrid);
  }

  autoScrollGrid();

  grid.addEventListener("wheel", (e) => {
    if (grid.scrollWidth <= grid.clientWidth + 2) return;
    e.preventDefault();

    grid.scrollBy({
      left: e.deltaY * 2,
      behavior: "smooth",
    });
  }, { passive: false });
});

// =========================
// PCTRENDING SLIDER
// =========================
["trending-slider", "android-slider"].forEach((sliderId) => {
  const slider = document.getElementById(sliderId);

  if (!slider) return;

  let autoSpeed = 1;
  let manualSpeed = 0;
  let paused = false;
  let touchTimeout;

  function loopSlider() {
    const halfWidth = slider.scrollWidth / 2;

    if (!paused) {
      slider.scrollLeft += autoSpeed;
    }

    if (manualSpeed !== 0) {
      slider.scrollLeft += manualSpeed;
    }

    if (slider.scrollLeft >= halfWidth) {
      slider.scrollLeft -= halfWidth;
    }

    if (slider.scrollLeft <= 0) {
      slider.scrollLeft += halfWidth;
    }

    requestAnimationFrame(loopSlider);
  }

  loopSlider();

  slider.addEventListener("mouseenter", () => {
    paused = true;
  });

  slider.addEventListener("mouseleave", () => {
    paused = false;
    manualSpeed = 0;
  });

  slider.addEventListener("mousemove", (e) => {
    const rect = slider.getBoundingClientRect();
    const x = e.clientX - rect.left;

    if (x < 120) {
      manualSpeed = -3;
    } else if (x > rect.width - 120) {
      manualSpeed = 3;
    } else {
      manualSpeed = 0;
    }
  });

  slider.addEventListener("touchstart", () => {
    paused = true;
  });

  slider.addEventListener("touchmove", () => {
    paused = true;

    clearTimeout(touchTimeout);

    touchTimeout = setTimeout(() => {
      paused = false;
    }, 3000);
  });

  slider.addEventListener("touchend", () => {
    clearTimeout(touchTimeout);

    touchTimeout = setTimeout(() => {
      paused = false;
    }, 3000);
  });
});

// =========================
// GO TO TOP
// =========================

const goTopBtn = document.getElementById("goTop");

if (goTopBtn) {
  goTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
// =========================
// HERO BACKGROUND SLIDER
// =========================

const heroBg = document.querySelector(".hero-bg");

if (heroBg) {
  const images = [
    "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4704690/163e2a742e5fb8e1f5d1e3a890da98f04ab809d4/header.jpg?t=1781108224",

    "https://image.api.playstation.com/vulcan/ap/rnd/202507/1710/ecd54be57f89360d3ef7fa6f9b52c581d93b9ab11ab9e570.png",

    "https://xboxwire.thesourcemediaassets.com/sites/2/2026/01/FH6_Evergreen_KeyArt_Branded-Horizontal_3840x2160-7591242f9c6791be6d45.jpg",

    "https://xboxwire.thesourcemediaassets.com/sites/2/2025/06/Resident-Evil-Requiem-Grace-Key-Art-8dbdf81f6b8d5d66b5f0.jpg",
    
    "https://cdn.wccftech.com/wp-content/uploads/2025/12/demo_image-HD-scaled.jpeg",




    
  ];

  let current = 0;

  heroBg.style.backgroundImage = `url(${images[0]})`;

  function changeHeroBg() {
    heroBg.style.opacity = 0.05;

    setTimeout(() => {
      current = (current + 2) % images.length;

      heroBg.style.backgroundImage = `url(${images[current]})`;

      heroBg.style.opacity = 0.8;
    }, 800);
  }

  setInterval(changeHeroBg, 6000);
}



// =========================
// JARVIS AI
// =========================

function initJarvisChat() {
  const jarvisToggle = document.getElementById("jarvisBtn");
  const jarvisChat = document.getElementById("jarvis-chat");
  const jarvisClose = document.getElementById("jarvis-close");
  const jarvisSend = document.getElementById("jarvis-send");
  const jarvisInput = document.getElementById("jarvis-input");

  if (jarvisToggle && jarvisChat) {
    jarvisToggle.addEventListener("click", () => {
      const isOpen = getComputedStyle(jarvisChat).display !== "none";
      jarvisChat.style.display = isOpen ? "none" : "flex";
    });
  }

  if (jarvisClose && jarvisChat) {
    jarvisClose.addEventListener("click", () => {
      jarvisChat.style.display = "none";
    });
  }

  if (jarvisSend) {
    jarvisSend.addEventListener("click", () => {
      sendJarvisMessage();
    });
  }

  if (jarvisInput) {
    jarvisInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendJarvisMessage();
      }
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initJarvisChat);
} else {
  initJarvisChat();
}

// =========================
// SEND MESSAGE
// =========================

function appendJarvisBubble(container, className, text, id) {
  const el = document.createElement("div");
  el.className = className;
  if (id) el.id = id;
  el.textContent = text;
  container.appendChild(el);
  return el;
}

async function sendJarvisMessage() {
  const input = document.getElementById("jarvis-input");
  const messages = document.getElementById("jarvis-messages");

  if (!input || !messages) return;

  const message = input.value.trim();
  if (!message) return;

  appendJarvisBubble(messages, "jarvis-user", message);
  input.value = "";

  const typingEl = appendJarvisBubble(
    messages,
    "jarvis-bot",
    "JARVIS is thinking...",
    "typing"
  );

  messages.scrollTop = messages.scrollHeight;

  try {
    const res = await fetch(
      `https://jarvis.sagarverma95604-a99.workers.dev/?q=${encodeURIComponent(message)}`
    );

    const data = await res.json();
    if (typingEl && typingEl.parentNode) typingEl.remove();

    appendJarvisBubble(
      messages,
      "jarvis-bot",
      data.answer || "No response received."
    );
  } catch (error) {
    if (typingEl && typingEl.parentNode) typingEl.remove();

    appendJarvisBubble(
      messages,
      "jarvis-bot",
      "Server is currently unavailable."
    );

    console.error(error);
  }

  messages.scrollTop = messages.scrollHeight;
}

// =========================
// TOOLTIP ROTATORS
// =========================

const jarvisTips = [
  "Need Help?",
  "Fix DLL Errors?",
  "Linkvertise Help?",
  "Game Installation?",
  "Ask JARVIS"
];

let jarvisTipIndex = 0;

setInterval(() => {
  const btn = document.getElementById("jarvisBtn");
  if (!btn) return;

  btn.setAttribute("data-tooltip", jarvisTips[jarvisTipIndex]);
  btn.classList.add("show-tip");

  setTimeout(() => {
    btn.classList.remove("show-tip");
  }, 3000);

  jarvisTipIndex = (jarvisTipIndex + 1) % jarvisTips.length;
}, 7000);

const helpTips = [
  "Need New Game?",
  "Link is Broken?",
  "Game Request?",
  "Report an Issue?",
  "Need Help?"
];

let helpTipIndex = 0;

setInterval(() => {
  const btn = document.querySelector(".help-btn");
  if (!btn) return;

  btn.setAttribute("data-tooltip", helpTips[helpTipIndex]);
  btn.classList.add("show-tip");

  setTimeout(() => {
    btn.classList.remove("show-tip");
  }, 3500);

  helpTipIndex = (helpTipIndex + 1) % helpTips.length;
}, 7500);
  
    
   // =========================
// DRAG & RESIZE JARVIS WINDOW
// =========================

function initJarvisWindowControls() {
  const chat = document.getElementById("jarvis-chat");
  const header = document.querySelector(".jarvis-header");
  const resizeTl = document.getElementById("jarvis-resize-tl");
  const resizeBr = document.getElementById("jarvis-resize-br");

  if (!chat || !header) return;

  const EDGE_PAD = 8;
  const MIN_W = 240;
  const MIN_H = 260;

  let dragging = false;
  let resizeMode = null; // "tl" | "br" | null
  let offsetX = 0;
  let offsetY = 0;
  let startX = 0;
  let startY = 0;
  let startWidth = 0;
  let startHeight = 0;
  let startLeft = 0;
  let startTop = 0;

  function lockToLeftTop(rect) {
    chat.style.left = rect.left + "px";
    chat.style.top = rect.top + "px";
    chat.style.right = "auto";
    chat.style.bottom = "auto";
  }

  function clampPosition(left, top) {
    const maxLeft = Math.max(EDGE_PAD, window.innerWidth - chat.offsetWidth - EDGE_PAD);
    const maxTop = Math.max(EDGE_PAD, window.innerHeight - chat.offsetHeight - EDGE_PAD);
    return {
      left: Math.min(Math.max(EDGE_PAD, left), maxLeft),
      top: Math.min(Math.max(EDGE_PAD, top), maxTop)
    };
  }

  function startDrag(clientX, clientY) {
    dragging = true;
    resizeMode = null;
    const rect = chat.getBoundingClientRect();
    offsetX = clientX - rect.left;
    offsetY = clientY - rect.top;
    lockToLeftTop(rect);
  }

  function moveDrag(clientX, clientY) {
    const clamped = clampPosition(clientX - offsetX, clientY - offsetY);
    chat.style.left = clamped.left + "px";
    chat.style.top = clamped.top + "px";
  }

  function startResize(mode, clientX, clientY) {
    resizeMode = mode;
    dragging = false;
    const rect = chat.getBoundingClientRect();
    startX = clientX;
    startY = clientY;
    startWidth = rect.width;
    startHeight = rect.height;
    startLeft = rect.left;
    startTop = rect.top;
    lockToLeftTop(rect);
  }

  function moveResize(clientX, clientY) {
    if (resizeMode === "tl") {
      const rightEdge = Math.min(startLeft + startWidth, window.innerWidth - EDGE_PAD);
      const bottomEdge = Math.min(startTop + startHeight, window.innerHeight - EDGE_PAD);

      const newLeft = Math.max(
        EDGE_PAD,
        Math.min(startLeft + (clientX - startX), rightEdge - MIN_W)
      );
      const newTop = Math.max(
        EDGE_PAD,
        Math.min(startTop + (clientY - startY), bottomEdge - MIN_H)
      );

      chat.style.left = newLeft + "px";
      chat.style.top = newTop + "px";
      chat.style.width = (rightEdge - newLeft) + "px";
      chat.style.height = (bottomEdge - newTop) + "px";
    } else if (resizeMode === "br") {
      const maxW = Math.max(MIN_W, window.innerWidth - startLeft - EDGE_PAD);
      const maxH = Math.max(MIN_H, window.innerHeight - startTop - EDGE_PAD);

      const newWidth = Math.min(Math.max(MIN_W, startWidth + (clientX - startX)), maxW);
      const newHeight = Math.min(Math.max(MIN_H, startHeight + (clientY - startY)), maxH);

      chat.style.width = newWidth + "px";
      chat.style.height = newHeight + "px";
    }
  }

  header.addEventListener("mousedown", (e) => {
    if (e.target.closest("#jarvis-close, #jarvis-resize-tl, #jarvis-resize-br")) return;
    startDrag(e.clientX, e.clientY);
  });

  header.addEventListener("touchstart", (e) => {
    if (e.target.closest("#jarvis-close, #jarvis-resize-tl, #jarvis-resize-br")) return;
    if (e.cancelable) e.preventDefault();
    startDrag(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  [
    [resizeTl, "tl"],
    [resizeBr, "br"]
  ].forEach(([handle, mode]) => {
    if (!handle) return;

    handle.addEventListener("mousedown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      startResize(mode, e.clientX, e.clientY);
    });

    handle.addEventListener("touchstart", (e) => {
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
      startResize(mode, e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });
  });

  document.addEventListener("mousemove", (e) => {
    if (resizeMode) {
      moveResize(e.clientX, e.clientY);
      return;
    }
    if (dragging) {
      moveDrag(e.clientX, e.clientY);
    }
  });

  document.addEventListener("touchmove", (e) => {
    if (!resizeMode && !dragging) return;
    if (e.cancelable) e.preventDefault();

    const touch = e.touches[0];
    if (resizeMode) {
      moveResize(touch.clientX, touch.clientY);
    } else if (dragging) {
      moveDrag(touch.clientX, touch.clientY);
    }
  }, { passive: false });

  function endInteraction() {
    dragging = false;
    resizeMode = null;
  }

  document.addEventListener("mouseup", endInteraction);
  document.addEventListener("touchend", endInteraction);
  document.addEventListener("touchcancel", endInteraction);

  window.addEventListener("resize", () => {
    if (getComputedStyle(chat).display === "none") return;
    if (chat.style.left && chat.style.left !== "auto") {
      const rect = chat.getBoundingClientRect();
      const clamped = clampPosition(rect.left, rect.top);
      chat.style.left = clamped.left + "px";
      chat.style.top = clamped.top + "px";
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initJarvisWindowControls);
} else {
  initJarvisWindowControls();
}

// =========================================
// AUTO REORDER: ANDROID FIRST ON MOBILE
// =========================================
window.addEventListener("DOMContentLoaded", () => {
  const isAndroidOrMobile = /Android/i.test(navigator.userAgent) || window.innerWidth <= 768;

  if (isAndroidOrMobile) {
    const pcFirstSection = document.getElementById("pc-games");
    if (!pcFirstSection || !pcFirstSection.parentNode) return;

    const androidSectionIds = [
      "android-trending-games",
      "android-open-world-games",
      "android-action-games",
      "android-racing-games",
      "android-shooting-games",
      "android-offline-games"
    ];

    androidSectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) {
        pcFirstSection.parentNode.insertBefore(section, pcFirstSection);
      }
    });
  }
});