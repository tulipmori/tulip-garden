// Tulip Garden — 一点小魔法：花瓣、渐显、点单和留言
(function () {
  "use strict";

  /* ---------- 飘落的花瓣 ---------- */
  const petalLayer = document.getElementById("petals");
  const COLORS = ["#ff9ec4", "#ffd6a5", "#d3b6ff", "#7ee0b5", "#ffe7f1"];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (petalLayer && !reduce) {
    const count = window.innerWidth < 700 ? 14 : 26;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("i");
      p.className = "petal";
      const size = 6 + Math.random() * 10;
      p.style.left = Math.random() * 100 + "vw";
      p.style.width = size + "px";
      p.style.height = size * (0.7 + Math.random() * 0.6) + "px";
      p.style.background = COLORS[i % COLORS.length];
      p.style.setProperty("--drift", (Math.random() * 160 - 80).toFixed(0) + "px");
      p.style.animationDuration = (9 + Math.random() * 11).toFixed(1) + "s";
      p.style.animationDelay = (-Math.random() * 18).toFixed(1) + "s";
      p.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
      petalLayer.appendChild(p);
    }
  }

  /* ---------- 滚动渐显 ---------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealItems.forEach((el, i) => {
      el.style.transitionDelay = Math.min(i % 6, 5) * 60 + "ms";
      io.observe(el);
    });
  } else {
    revealItems.forEach((el) => el.classList.add("in"));
  }

  /* ---------- 卡片跟随光斑 ---------- */
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    });
  });

  /* ---------- 甜点点单 ---------- */
  const note = document.getElementById("menuNote");
  const picked = [];
  document.querySelectorAll(".menu-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      const at = picked.indexOf(name);
      if (at >= 0) {
        picked.splice(at, 1);
        btn.classList.remove("on");
      } else {
        picked.push(name);
        btn.classList.add("on");
      }
      if (!note) return;
      if (!picked.length) note.textContent = "还没点单呢。";
      else note.textContent = "小账本：" + picked.join("、") + " —— 记下了，别催。";
    });
  });

  /* ---------- 留言（只存本地） ---------- */
  const KEY = "tulip-garden-notes";
  const form = document.getElementById("noteForm");
  const input = document.getElementById("noteInput");
  const list = document.getElementById("notes");

  const load = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(raw) ? raw.slice(0, 20) : [];
    } catch (e) {
      return [];
    }
  };
  const save = (items) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items.slice(0, 20)));
    } catch (e) {
      /* 存不了就算了 */
    }
  };

  const render = () => {
    if (!list) return;
    const items = load();
    list.textContent = "";
    if (!items.length) {
      const li = document.createElement("li");
      li.className = "empty";
      li.textContent = "这里还是空的，等一句话。";
      list.appendChild(li);
      return;
    }
    items.forEach((item) => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = item.text;
      const time = document.createElement("time");
      time.textContent = item.time;
      li.append(span, time);
      list.appendChild(li);
    });
  };

  if (form && input) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      const items = load();
      const d = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      items.unshift({
        text: text.slice(0, 80),
        time: `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`,
      });
      save(items);
      input.value = "";
      render();
    });
  }
  render();
})();
