/* Motion layer. Every effect is optional: if a library is missing the page stays fully visible. */
(() => {
  const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const loader = $("#loader");

  try { window.lucide?.createIcons(); } catch {}

  /* ---------- preloader (~1.2s) ---------- */
  const enter = () => {
    loader.classList.add("done"); root.classList.add("ready");
    setTimeout(() => loader.remove(), 900);
    if (window.gsap && !reduced) {
      gsap.timeline({ delay: .25 })
        .from(".word > span", { yPercent: 110, duration: 1, ease: "power4.out", stagger: .07 })
        .from(".hero-fade", { y: 18, opacity: 0, duration: .7, stagger: .08, clearProps: "all" }, "-=.6");
    }
  };
  /* split headline into words, keeping an accessible label */
  const h = $("#headline");
  h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
  const wrapWords = (text, cls = "") => text.trim().split(/\s+/).filter(Boolean).map(w => `<span class="word${cls && " " + cls}" aria-hidden="true"><span>${w.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span></span>`).join(" ");
  h.innerHTML = [...h.children].map(el => wrapWords(el.textContent, el.className)).filter(Boolean).join("<br>");
  if (reduced) { loader.remove(); root.classList.add("ready"); }
  else {
    /* timer + CSS transition: no per-frame JS, and never held up by a busy main thread */
    const num = $("#loadNum"), bar = $("#loadBar");
    bar.style.transition = "transform .5s ease-out";
    requestAnimationFrame(() => { bar.style.transform = "scaleX(1)"; });
    [25, 50, 75].forEach((v, i) => setTimeout(() => { num.textContent = v; }, (i + 1) * 120));
    setTimeout(() => { num.textContent = 100; enter(); }, 500);
  }

  /* ---------- rotating roles ---------- */
  const role = $("#role"), roles = window.SITE.roles; let r = 0;
  if (role && !reduced) setInterval(() => { role.classList.add("out"); setTimeout(() => { role.textContent = roles[++r % roles.length]; role.classList.remove("out"); }, 300); }, 2800);

  /* ---------- counters ---------- */
  const io = new IntersectionObserver(es => es.forEach(({ isIntersecting, target: el }) => {
    if (!isIntersecting) return; io.unobserve(el);
    const end = +el.dataset.count, s = performance.now();
    const f = n => { const p = Math.min(1, (n - s) / 1000); el.textContent = Math.round(end * (1 - (1 - p) ** 3)) + el.dataset.suffix; if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }), { threshold: .6 });
  if (!reduced) $$("[data-count]").forEach(el => io.observe(el));

  /* ---------- smooth scroll + ScrollTrigger ---------- */
  const G = window.gsap, ST = window.ScrollTrigger;
  if (G && ST) G.registerPlugin(ST);
  if (window.Lenis && !reduced) {
    window.lenis = new Lenis({ lerp: .1, prevent: n => n.closest?.("dialog, pre") });
    if (G && ST) { lenis.on("scroll", ST.update); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  if (G && ST && !reduced) {
    G.fromTo("#lineFill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "#timeline", start: "top 70%", end: "bottom 60%", scrub: true } });
    $$(".reveal").forEach(el => G.from(el, { y: 32, opacity: 0, duration: .8, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
    G.to(".hero-copy", { yPercent: 8, ease: "none", scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true } });
    G.from(".route-path", { strokeDashoffset: 1, duration: 2, ease: "power1.inOut", scrollTrigger: { trigger: "#contact", start: "top 70%" } });

    document.addEventListener("projects:changed", () => ST.refresh());
    addEventListener("load", () => ST.refresh());
  }

  /* ---------- pointer effects (mouse only) ---------- */
  if (fine && !reduced) {
    const cursor = $("#cursor"); let x = -100, y = -100, cx = x, cy = y, running = false, wasBig = false, shown = false;
    const loop = () => {
      cx += (x - cx) * .2; cy += (y - cy) * .2;
      cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      if (Math.abs(x - cx) + Math.abs(y - cy) > .2) requestAnimationFrame(loop); else running = false;
    };
    addEventListener("pointermove", e => {
      x = e.clientX; y = e.clientY;
      const big = !!e.target.closest("a,button,.bx");
      if (big !== wasBig) { wasBig = big; cursor.classList.toggle("big", big); }
      if (!shown) { shown = true; cursor.classList.add("on"); }
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    $$(".magnetic").forEach(el => {
      el.addEventListener("pointermove", e => { const b = el.getBoundingClientRect(); el.style.translate = `${(e.clientX - b.left - b.width / 2) * .18}px ${(e.clientY - b.top - b.height / 2) * .25}px`; });
      el.addEventListener("pointerleave", () => el.style.translate = "");
    });
  }
  if (!reduced) document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".btn"); if (!b) return;
    const box = b.getBoundingClientRect(), s = document.createElement("span");
    s.className = "ripple"; s.style.left = e.clientX - box.left + "px"; s.style.top = e.clientY - box.top + "px";
    b.append(s); setTimeout(() => s.remove(), 600);
  });

  /* ---------- hero: tech chips orbiting the portrait ----------
     The lower half of the ellipse passes in front of the photo, the upper half behind it. */
  const stage = $(".hero-stage"), orbit = $(".orbit"), chips = $$(".chip");
  if (stage && chips.length) {
    const n = chips.length, period = 48000;               // ms per full revolution
    let t = -Math.PI / 2, last = 0, raf = 0, visible = true, geo;
    const measure = () => {
      const w = stage.clientWidth, h = stage.clientHeight, half = Math.max(...chips.map(c => c.offsetWidth)) / 2;
      const rx = Math.max(60, Math.min(w * .44, w / 2 - half * .85)), ry = Math.max(40, h * .15), cx = w / 2, cy = h * .45;
      geo = { rx, ry, cx, cy };
      if (orbit) Object.assign(orbit.style, { left: cx - rx + "px", top: cy - ry + "px", width: rx * 2 + "px", height: ry * 2 + "px" });
    };
    const place = () => {
      const { rx, ry, cx, cy } = geo;
      chips.forEach((c, i) => {
        const a = t + i * 2 * Math.PI / n, cos = Math.cos(a), sin = Math.sin(a), depth = (sin + 1) / 2;
        c.style.transform = `translate(${cx + rx * cos}px,${cy + ry * sin}px) translate(-50%,-50%) rotateY(${-cos * 20}deg) scale(${.8 + .2 * depth})`;
        c.style.opacity = (.45 + .55 * depth).toFixed(3);
        const z = sin < 0 && Math.abs(cos) < .45 ? "0" : "3";      // behind the photo only near the back centre
        if (c.style.zIndex !== z) c.style.zIndex = z;
      });
    };
    const frame = now => {
      t += Math.min(50, now - (last || now)) * 2 * Math.PI / period; last = now;
      place();
      if (visible && !document.hidden && shown()) raf = requestAnimationFrame(frame);
      else { raf = 0; last = 0; }
    };
    const shown = () => chips[0].offsetParent !== null;          // hidden on phones via CSS
    const resume = () => { if (!reduced && !raf && visible && !document.hidden && shown()) raf = requestAnimationFrame(frame); };
    const refit = () => { measure(); place(); };
    refit();
    addEventListener("resize", () => { refit(); resume(); });
    document.fonts?.ready.then(refit);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; resume(); }).observe(stage);
    document.addEventListener("visibilitychange", resume);
    resume();
  }
})();
