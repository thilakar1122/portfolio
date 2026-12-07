/* Content rendering and every functional interaction. Works without any CDN library. */
(() => {
  const S = window.SITE, $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const li = a => a.map(x => `<li>${esc(x)}</li>`).join("");
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } },
                  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

  /* ---------- bind simple text and links ---------- */
  const get = path => path.split(".").reduce((o, k) => o?.[k], S);
  $$("[data-text]").forEach(el => { const v = get(el.dataset.text); if (v) el.textContent = v; });
  $$("[data-link]").forEach(el => { const v = get(el.dataset.link); v ? el.href = v : el.remove(); });
  $$("[data-resume]").forEach(a => { a.href = S.resume; a.download = `${S.name}-Resume.pdf`; });
  $$("[data-mail]").forEach(a => a.href = `mailto:${S.email}`);
  $$("[data-available]").forEach(el => el.hidden = !S.available);
  $("#year").textContent = new Date().getFullYear();

  /* ---------- about, stats ---------- */
  $("#aboutPoints").innerHTML = li(S.about.highlights);
  const job = S.experience[0], edu = S.education[0], first = d => d.split(/\s*[–-]\s*/);
  const facts = [
    ["Role", S.role],
    ["Experience", `3+ years${job ? ` (since ${first(job.duration)[0]})` : ""}`],
    ["Company", S.company],
    ["Core stack", S.about.stack],
    ["Education", edu && `${edu.degree.replace("Electronics and Communication Engineering", "ECE")}, ${first(edu.years).pop()}`],
    ["Location", S.location],
    S.available && ["Availability", `<span class="pulse"></span>Open to opportunities`]
  ].filter(f => f && f[1]);
  $("#aboutFacts").innerHTML = facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${k === "Availability" ? v : esc(v)}</dd></div>`).join("");
  $("#stats").innerHTML = S.stats.map(s => `<div class="card stat"><strong data-count="${s.value}" data-suffix="${esc(s.suffix)}">${s.value}${esc(s.suffix)}</strong><span>${esc(s.label)}</span></div>`).join("");

  /* skills: rendered by js/skills.js */

  /* ---------- experience, education ---------- */
  $("#timeline").insertAdjacentHTML("beforeend", S.experience.map((e, i) => `
    <article class="job card">
      <span class="marker" aria-hidden="true"></span>
      <header>${e.logo ? `<img class="mark" src="${esc(e.logo)}" alt="${esc(e.company)} logo" width="56" height="56">` : `<span class="mark" aria-hidden="true">${esc(e.mark)}</span>`}
        <div><h3>${esc(e.title)}</h3><p>${esc(e.company)}</p></div><p class="duration">${esc(e.duration)}</p></header>
      <h4>Key achievements</h4><ul class="bullets">${li(e.achievements)}</ul>
      <button class="btn ghost expand" aria-expanded="false" aria-controls="job${i}">Show responsibilities</button>
      <div class="details" id="job${i}"><div><h4>Responsibilities</h4><ul class="bullets">${li(e.responsibilities)}</ul></div></div>
      <ul class="chips" aria-label="Technologies used">${li(e.tech)}</ul>
    </article>`).join(""));
  $$(".expand").forEach(b => b.onclick = () => {
    const open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", open); b.textContent = open ? "Hide responsibilities" : "Show responsibilities";
    $("#" + b.getAttribute("aria-controls")).classList.toggle("open", open);
    setTimeout(() => window.ScrollTrigger?.refresh(), 450);
  });
  $("#eduGrid").innerHTML =
    S.education.map(e => `<article class="card"><h3>${esc(e.degree)}</h3><p>${esc(e.school)}</p><p class="muted">${esc(e.years)}. ${esc(e.note)}</p></article>`).join("") +
    S.certifications.map(c => `<article class="card"><h3>${esc(c.name)}</h3><p>${esc(c.issuer)}</p><p class="muted">Certification</p>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">Verify certificate</a>` : ""}</article>`).join("") +
    `<article class="card"><h3>Achievements</h3><ul class="bullets">${li(S.achievements)}</ul></article>`;

  /* ---------- theme ---------- */
  const root = document.documentElement, themeBtn = $("#themeBtn");
  const setTheme = t => { root.dataset.theme = t; themeBtn.setAttribute("aria-label", `Switch to ${t === "dark" ? "light" : "dark"} theme`); $('meta[name="theme-color"]').content = t === "dark" ? "#0f1411" : "#f9f6ed"; };
  setTheme(root.dataset.theme);
  themeBtn.onclick = () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark"; store.set("theme", t);
    document.startViewTransition ? document.startViewTransition(() => setTheme(t)) : setTheme(t);
  };

  /* ---------- navigation ---------- */
  const menuBtn = $("#menuBtn"), menu = $("#navLinks");
  const setMenu = open => { menuBtn.setAttribute("aria-expanded", open); menu.classList.toggle("open", open); };
  menuBtn.onclick = () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });
  document.addEventListener("click", e => {
    if (!e.target.closest(".nav")) setMenu(false);
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const target = $(a.getAttribute("href")); if (!target) return;
    e.preventDefault(); setMenu(false);
    window.lenis ? window.lenis.scrollTo(target) : target.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", a.getAttribute("href"));
    target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: true });
  });
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const max = root.scrollHeight - innerHeight;
    $("#progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
    $(".nav").classList.toggle("scrolled", scrollY > 40);
    let current = "home";
    $$("main > section[id]").forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) current = s.id; });
    $$("#navLinks a[href^='#']").forEach(a => a.getAttribute("href") === "#" + current ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  $("#toTop").onclick = () => window.lenis ? window.lenis.scrollTo(0) : scrollTo({ top: 0, behavior: "smooth" });

  /* ---------- clipboard ---------- */
  const toast = msg => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove("show"), 2600); };
  const copy = async (text, msg) => { try { await navigator.clipboard.writeText(text); toast(msg); } catch { toast("Copy blocked by the browser. Select the text and copy it."); } };
  $("#copyEmail").onclick = () => copy(S.email, "Email address copied");

  /* ---------- GitHub (real API data only) ---------- */
  const gh = $("#ghBody"), user = S.github.username;
  const json = async url => {
    const r = await fetch(url);
    if (!r.ok) throw new Error(r.status === 403 || r.status === 429 ? "GitHub's request limit was reached. Try again later." : r.status === 404 ? "That GitHub user was not found." : "GitHub did not respond.");
    return r.json();
  };
  async function loadGitHub() {
    const api = `https://api.github.com/users/${encodeURIComponent(user)}`, profile = `https://github.com/${encodeURIComponent(user)}`;
    gh.innerHTML = `<p>Loading GitHub activity…</p>`;
    try {
      const [repos, events] = await Promise.all([json(api + "/repos?per_page=100&sort=updated"), json(api + "/events/public?per_page=8")]);
      const own = repos.filter(r => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count);
      const langs = [...new Set(own.map(r => r.language).filter(Boolean))];
      gh.innerHTML = `<p><a class="btn ghost" href="${profile}" target="_blank" rel="noopener">Open GitHub profile</a></p>
        <div id="graph" class="card"></div>
        <div class="grid3">${own.slice(0, 6).map(r => `<a class="card" href="${esc(r.html_url)}" target="_blank" rel="noopener"><h3>${esc(r.name)}</h3><p>${esc(r.description || "No description")}</p><p class="muted">${esc(r.language || "Mixed")}, ${r.stargazers_count} stars</p></a>`).join("") || "<p>No public repositories yet.</p>"}</div>
        <div class="grid2"><div class="card"><h3>Languages</h3><ul class="chips">${li(langs)}</ul></div>
        <div class="card"><h3>Recent public activity</h3><ul class="bullets">${events.map(ev => `<li>${esc(ev.type.replace("Event", ""))} in ${esc(ev.repo.name)}, ${new Date(ev.created_at).toLocaleDateString()}</li>`).join("") || "<li>No recent public activity.</li>"}</ul></div></div>`;
      const graph = $("#graph");
      if (!S.github.showContributions) return graph.remove();
      try {
        /* GitHub's REST API has no contribution calendar; this is a third-party public service. */
        const d = await json(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`);
        graph.innerHTML = `<h3>Contributions in the last year</h3><div class="graph" role="img" aria-label="${d.total.lastYear} contributions in the last year">${d.contributions.map(c => `<i data-l="${+c.level}" title="${esc(c.date)}: ${+c.count}"></i>`).join("")}</div>`;
      } catch { graph.innerHTML = `<p>The contribution graph is unavailable right now. <a href="${profile}" target="_blank" rel="noopener">See it on GitHub</a>.</p>`; }
    } catch (err) {
      gh.innerHTML = `<div class="card"><p>${esc(err.message === "Failed to fetch" ? "Could not reach GitHub. Check your connection." : err.message)}</p><p><a href="${profile}" target="_blank" rel="noopener">Open GitHub profile</a></p></div>`;
    }
    window.ScrollTrigger?.refresh();
  }
  /* Hidden entirely until a username is set, so visitors never see an empty section. */
  if (user) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); loadGitHub(); } }, { rootMargin: "400px" }).observe($("#github"));
  else $("#github").remove();

  /* ---------- contact form ---------- */
  const form = $("#contactForm"), status = $("#formStatus"), send = $("#sendBtn"), cfg = S.form;
  const ready = cfg.provider === "vercel" || cfg.provider === "formsubmit" || (cfg.provider === "formspree" && cfg.formspreeId) || (cfg.provider === "emailjs" && Object.values(cfg.emailjs).every(Boolean));
  if (!ready) send.textContent = "Open in email app";
  const validate = f => {
    const v = f.value.trim();
    const msg = !v ? `Enter your ${f.name}.` : f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Enter an email like name@example.com." : f.name === "message" && v.length < 10 ? "Write at least 10 characters." : "";
    f.setAttribute("aria-invalid", !!msg); $("#" + f.name + "Error").textContent = msg; return !msg;
  };
  const fields = $$("input:not([name=_gotcha]), textarea", form);
  fields.forEach(f => { f.onblur = () => f.value && validate(f); f.oninput = () => f.getAttribute("aria-invalid") === "true" && validate(f); });
  form.onsubmit = async e => {
    e.preventDefault();
    const bad = fields.filter(f => !validate(f)); if (bad.length) return bad[0].focus();
    const data = Object.fromEntries(new FormData(form));
    if (data._gotcha) return;                 // bot filled the hidden field
    delete data._gotcha;
    if (!ready) {
      location.href = `mailto:${S.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`${data.message}\n\n${data.name} (${data.email})`)}`;
      status.textContent = `Your email app should open with a draft. Nothing is sent until you send it there. If it did not open, write to ${S.email}.`; return;
    }
    send.disabled = true; send.textContent = "Sending…"; status.textContent = "";
    try {
      const json = { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" } };
      const r = cfg.provider === "vercel"
        ? await fetch("/api/contact", { ...json, body: JSON.stringify(data) })
        : cfg.provider === "formsubmit"
        ? await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(cfg.formsubmitTo || S.email)}`, { ...json, body: JSON.stringify({ ...data, _subject: `Portfolio: ${data.subject}`, _replyto: data.email, _template: "table", _captcha: "false" }) })
        : cfg.provider === "formspree"
        ? await fetch(`https://formspree.io/f/${cfg.formspreeId}`, { ...json, body: JSON.stringify(data) })
        : await fetch("https://api.emailjs.com/api/v1.0/email/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ service_id: cfg.emailjs.serviceId, template_id: cfg.emailjs.templateId, user_id: cfg.emailjs.publicKey, template_params: data }) });
      const res = cfg.provider === "emailjs" ? {} : await r.json().catch(() => ({}));
      if (/activat/i.test(res.message || "")) throw new Error("activation");
      if (!r.ok || String(res.success) === "false" || res.ok === false) throw new Error(res.message || res.error || "failed");
      form.reset(); fields.forEach(f => f.removeAttribute("aria-invalid"));
      status.textContent = `Thanks, ${data.name.split(" ")[0]}. Your message has been sent and I'll reply to ${data.email}.`;
    } catch (err) {
      if (cfg.provider === "vercel" && /not-configured|send-failed/.test(err.message)) console.warn("Contact form:", err.message, "- check GMAIL_USER and GMAIL_APP_PASSWORD in Vercel and redeploy.");
      status.textContent = err.message === "activation"
        ? `Not delivered yet: this contact form is waiting to be activated. Please email ${S.email} directly for now.`
        : `Message not sent. Please try again in a moment, or email ${S.email}.`;
    }
    send.disabled = false; send.textContent = "Send message";
  };
})();
