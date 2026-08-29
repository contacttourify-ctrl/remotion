/* =========================================================
   Tourify Travel — shared behavior
   - Bilingual (AR / EN) with RTL/LTR switching
   - Mobile navigation
   - Scroll reveal
   - Simple form handling (front-end demo)
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "tourify_lang";

  /* ---------- Language ---------- */
  function getLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) || "ar";
    } catch (e) {
      return "ar";
    }
  }

  function applyLang(lang) {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";

    // Text content
    document.querySelectorAll("[data-ar]").forEach((el) => {
      const val = el.getAttribute("data-" + lang);
      if (val !== null) el.textContent = val;
    });

    // Placeholders
    document.querySelectorAll("[data-ar-ph]").forEach((el) => {
      const val = el.getAttribute("data-" + lang + "-ph");
      if (val !== null) el.setAttribute("placeholder", val);
    });

    // Toggle button shows the language you can switch TO
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.textContent = lang === "ar" ? "English" : "العربية";
      btn.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore */
    }
  }

  function initLang() {
    applyLang(getLang());
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = getLang() === "ar" ? "en" : "ar";
        applyLang(next);
      });
    });
  }

  /* ---------- Mobile nav ---------- */
  function initNav() {
    const toggle = document.querySelector(".nav-toggle");
    const links = document.querySelector(".nav-links");
    if (!toggle || !links) return;
    toggle.addEventListener("click", () => links.classList.toggle("open"));
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => links.classList.remove("open"))
    );
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || !items.length) {
      items.forEach((i) => i.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((i) => io.observe(i));
  }

  /* ---------- Count-up stats ---------- */
  function initCounters() {
    const nums = document.querySelectorAll("[data-count]");
    if (!nums.length) return;
    const run = (el) => {
      const target = parseInt(el.getAttribute("data-count"), 10);
      const suffix = el.getAttribute("data-suffix") || "";
      let cur = 0;
      const step = Math.max(1, Math.floor(target / 60));
      const tick = () => {
        cur += step;
        if (cur >= target) {
          el.textContent = target.toLocaleString() + suffix;
        } else {
          el.textContent = cur.toLocaleString() + suffix;
          requestAnimationFrame(tick);
        }
      };
      tick();
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          run(e.target);
          io.unobserve(e.target);
        }
      });
    });
    nums.forEach((n) => io.observe(n));
  }

  /* ---------- Toast ---------- */
  function showToast(msg) {
    let t = document.querySelector(".toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    requestAnimationFrame(() => t.classList.add("show"));
    setTimeout(() => t.classList.remove("show"), 4200);
  }

  /* ---------- Forms (front-end demo, no backend) ---------- */
  function initForms() {
    document.querySelectorAll("form[data-demo-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const lang = getLang();
        const msg =
          lang === "ar"
            ? "شكراً لك! تم استلام طلبك وسنتواصل معك قريباً."
            : "Thank you! Your request has been received. We'll contact you soon.";
        showToast(msg);
        form.reset();
      });
    });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    const y = document.querySelector("[data-year]");
    if (y) y.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLang();
    initNav();
    initReveal();
    initCounters();
    initForms();
    initYear();
  });
})();
