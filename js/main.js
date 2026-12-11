/* ============================================
   PORTFOLIO — Interactions
   ============================================ */

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Année courante ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Horloge UTC+3 (footer) ---------- */
  const clock = $("#clock");
  const tickClock = () => {
    const now = new Date();
    // UTC+3 (Madagascar)
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const mg = new Date(utc + 3 * 3600000);
    clock.textContent = `${String(mg.getHours()).padStart(2, "0")}:${String(mg.getMinutes()).padStart(2, "0")}`;
  };
  tickClock();
  setInterval(tickClock, 30000);

  /* ---------- Hero : fond animé (canvas) ---------- */
  const heroCanvas = $("#heroCanvas");
  if (heroCanvas && !reduceMotion) {
    const ctx = heroCanvas.getContext("2d");
    let w = 0;
    let h = 0;
    let raf = 0;
    const dots = [
      { hue: "255, 77, 157",  r: 0.42, x: 0.18, y: 0.30, sx: 0.00012, sy: 0.00009, p: 0 },
      { hue: "157, 78, 237",  r: 0.48, x: 0.75, y: 0.55, sx: -0.00010, sy: 0.00011, p: 2 },
      { hue: "76, 201, 240",  r: 0.36, x: 0.55, y: 0.80, sx: 0.00009, sy: -0.00010, p: 4 },
      { hue: "255, 209, 102", r: 0.28, x: 0.85, y: 0.20, sx: -0.00008, sy: -0.00007, p: 1 },
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = heroCanvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      heroCanvas.width = Math.round(w * dpr);
      heroCanvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const d of dots) {
        const cx = (d.x + Math.sin(t * d.sx + d.p) * 0.12) * w;
        const cy = (d.y + Math.cos(t * d.sy + d.p) * 0.10) * h;
        const rad = d.r * Math.max(w, h) * 0.55;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, `rgba(${d.hue}, 0.34)`);
        g.addColorStop(0.45, `rgba(${d.hue}, 0.12)`);
        g.addColorStop(1, `rgba(${d.hue}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        raf = requestAnimationFrame(draw);
      }
    });
  }

  /* ---------- Compteurs animés ---------- */
  const counters = $$("[data-count]");
  if (counters.length) {
    const animateCount = (el) => {
      const target = parseInt(el.dataset.count, 10) || 0;
      if (reduceMotion) {
        el.textContent = String(target);
        return;
      }
      const dur = 1200;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const obsCount = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCount(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => obsCount.observe(c));
  }

  /* ---------- Menu mobile ---------- */
  const nav = $("#nav");
  const navToggle = $("#navToggle");

  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });

  $$(".nav-link").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.classList.remove("open");
      document.body.style.overflow = "";
    })
  );

  /* ---------- Barre de progression ---------- */
  const progressBar = $("#progressBar");
  const onScrollProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
  };

  /* ---------- Section active dans la nav ---------- */
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-link");

  const observerNav = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) =>
          l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => observerNav.observe(s));

  /* ---------- Révélation au scroll ---------- */
  const revealTargets = $$(
    ".section-head, .about-grid, .timeline-item, .edu-block, .featured-project, .project-card, .skill-group, .contact-grid"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const observerReveal = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;
        entry.target.style.transitionDelay = `${Math.min(i * 80, 320)}ms`;
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => observerReveal.observe(el));

  /* ---------- Tilt 3D sur les cartes projets ---------- */
  if (canHover && !reduceMotion) {
    $$("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-8px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ---------- Formulaire de contact ---------- */
  const form = $("#contactForm");
  const status = $("#formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fields = ["name", "email", "message"];
    let valid = true;

    fields.forEach((id) => {
      const input = form.elements[id];
      const ok = input.value.trim() !== "" &&
        (id !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value));
      input.classList.toggle("error", !ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      status.textContent = "Merci de remplir correctement tous les champs.";
      status.className = "form-status ko";
      return;
    }

    // Ici : brancher votre service (Formspree, Netlify Forms, EmailJS…)
    status.textContent = "Message envoyé — merci ! Je vous réponds vite. ✨";
    status.className = "form-status ok";
    form.reset();
  });

  /* ---------- Visionneuse des captures ---------- */
  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbCaption = $("#lbCaption");
  const lbCount = $("#lbCount");
  const lbPrev = $("#lbPrev");
  const lbNext = $("#lbNext");
  let lbSet = [];
  let lbIndex = 0;

  const lbRender = () => {
    const item = lbSet[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCaption.textContent = item.caption;
    lbCount.textContent = `${lbIndex + 1} / ${lbSet.length}`;
    const multi = lbSet.length > 1;
    lbPrev.hidden = !multi;
    lbNext.hidden = !multi;
  };

  const lbOpen = (set, i) => {
    lbSet = set;
    lbIndex = i;
    lbRender();
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const lbClose = () => {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const lbStep = (d) => {
    lbIndex = (lbIndex + d + lbSet.length) % lbSet.length;
    lbRender();
  };

  $$(".project-thumb").forEach((thumb) => {
    const imgs = $$("img", thumb);
    if (!imgs.length) return;
    thumb.addEventListener("click", () => {
      const card = thumb.closest(".project-card");
      const title = card ? $(".project-title", card)?.textContent.trim() : "";
      lbOpen(
        imgs.map((im, idx) => ({
          src: im.currentSrc || im.src,
          alt: im.alt,
          caption: imgs.length > 1
            ? `${title} — capture ${idx + 1}/${imgs.length}`
            : title || im.alt
        })),
        0
      );
    });
  });

  $("#lbClose").addEventListener("click", lbClose);
  lbPrev.addEventListener("click", (e) => { e.stopPropagation(); lbStep(-1); });
  lbNext.addEventListener("click", (e) => { e.stopPropagation(); lbStep(1); });
  lb.addEventListener("click", (e) => { if (e.target === lb) lbClose(); });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") lbClose();
    else if (e.key === "ArrowRight") lbStep(1);
    else if (e.key === "ArrowLeft") lbStep(-1);
  });

  /* ---------- Scroll ---------- */
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      onScrollProgress();
      ticking = false;
    });
  });
  onScrollProgress();
})();
