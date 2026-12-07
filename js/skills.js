/* Skills section: technology showcase.
   Renders the bento grid from window.SITE.skills, draws one technology-specific
   SVG animation per card, and wires up entrance, tilt, border light and the
   JavaScript typing demo. Pure CSS/SVG animation; no external dependencies. */
(() => {
  const S = window.SITE, K = S && S.skills;
  const root = document.getElementById("skills");
  if (!K || !root) return;

  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const keyOf = n => n.toLowerCase().replace(/[^a-z]/g, "");

  /* brand accents, slightly deepened so strokes stay readable on the cream background */
  const BRAND = {
    reactjs: "#3aa6c7", javascriptes: "#d4b10f", html: "#e0582b", css: "#2a6fc0", redux: "#764abc",
    contextapi: "#3aa6c7", hookscustomhooks: "#3aa6c7", tailwindcss: "#1d9fd0", bootstrap: "#7952b3",
    leafletjs: "#3f8f3a", websocket: "var(--cyan)", nodejs: "#539e43", expressjs: "var(--text)",
    git: "#e8553a", cicd: "var(--cyan)", vite: "#7a6cf5", webpack: "#3b8fd1", babel: "#c9a80c",
    figma: "#a259ff", vscode: "#1f8ad2", frontenddevelopment: "var(--violet)"
  };

  const icon = (name, id) => {
    const letter = `<b>${esc(name[0])}</b>`;
    if (!id) return `<span class="tk-icon" aria-hidden="true">${letter}</span>`;
    if (id.startsWith("lucide:")) return `<span class="tk-icon" aria-hidden="true"><i data-lucide="${esc(id.slice(7))}"></i>${letter}</span>`;
    return `<span class="tk-icon" aria-hidden="true">${letter}<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${esc(id)}/${esc(id)}-original.svg" alt="" width="24" height="24" loading="lazy" data-logo></span>`;
  };
  const svg = (body, vb = "0 0 200 100") => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">${body}</svg>`;
  const T = (x, y, s, cls = "tx", anchor = "middle") => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${s}</text>`;

  /* React: atom; each electron combines two offset sine motions, which traces a true ellipse */
  const atom = (cx, cy, R, n) => `<g transform="translate(${cx} ${cy})"><g class="c spin-slow"><circle r="${R}" fill="none"/>${[0, 60, 120].map((a, i) => {
    const d = (1.6 + i * .55).toFixed(2), ry = (R * .36).toFixed(1);
    return `<g transform="rotate(${a})"><ellipse rx="${R}" ry="${ry}" class="br orbit-line"/><g class="ex" style="--R:${R}px;--d:${d}s"><circle r="${(n * .5).toFixed(1)}" class="bf ey" style="--ry:${ry}px;--d:${d}s"/></g></g>`;
  }).join("")}</g><g class="r"><circle r="${n * 1.4}" class="bf c ping" style="fill-opacity:.35"/></g><circle r="${n}" class="bf"/></g>`;

  /* ---------- one visual per technology (viewBox 200 x 100) ---------- */
  const V = {
    reactjs: () => atom(100, 50, 40, 7),

    javascriptes: () => `
      <rect x="24" y="12" width="152" height="76" rx="8" class="nd"/>
      <circle cx="34" cy="21" r="2" class="bs"/><circle cx="41" cy="21" r="2" class="bs"/><circle cx="48" cy="21" r="2" class="bs"/>
      <rect x="34" y="32" width="64" height="5" rx="2.5" class="bf l g1"/>
      <rect x="34" y="43" width="104" height="5" rx="2.5" class="mt l g2"/>
      <rect x="34" y="54" width="48" height="5" rx="2.5" class="bf l g3" style="fill-opacity:.7"/>
      <rect x="85" y="52" width="2" height="9" class="bf blink"/>
      <g class="in4"><rect x="34" y="67" width="66" height="13" rx="6.5" class="bs"/>${T(67, 76, "▶ run() ✓")}</g>`,

    html: () => `
      <path d="M100 24V33H58V42M100 33H138V42" class="ln in2"/>
      <path d="M138 56V65H115V74M138 65H175V74M145 65V74" class="ln in3"/>
      <g class="in1"><rect x="80" y="10" width="40" height="14" rx="4" class="bs"/>${T(100, 19.5, "&lt;html&gt;")}</g>
      <g class="in2"><rect x="38" y="42" width="40" height="14" rx="4" class="nd"/>${T(58, 51.5, "head")}<rect x="118" y="42" width="40" height="14" rx="4" class="nd"/>${T(138, 51.5, "body")}</g>
      <g class="in3"><rect x="104" y="74" width="22" height="13" rx="3" class="bs"/>${T(115, 83, "div")}<rect x="134" y="74" width="22" height="13" rx="3" class="bs"/>${T(145, 83, "p")}<rect x="164" y="74" width="22" height="13" rx="3" class="bs"/>${T(175, 83, "ul")}</g>
      <g class="r"><rect x="116" y="40" width="44" height="18" rx="5" class="br" style="stroke-dasharray:3 3"/></g>`,

    css: () => `
      <rect x="30" y="8" width="140" height="84" rx="8" class="ln dash"/>
      ${T(38, 19, "flex-wrap: wrap", "tx", "start")}
      <rect x="44" y="40" width="28" height="28" rx="4" class="bs css1"/>
      <rect x="86" y="40" width="28" height="28" rx="4" class="bs css2"/>
      <rect x="128" y="40" width="28" height="28" rx="4" class="bf css3"/>`,

    redux: () => `
      <rect x="40" y="25" width="120" height="50" rx="3" class="ln"/>
      ${T(100, 53, "store.state")}
      <circle cx="40" cy="25" r="7" class="nd"/><circle cx="160" cy="25" r="7" class="nd"/><circle cx="160" cy="75" r="7" class="nd"/><circle cx="40" cy="75" r="7" class="nd"/>
      ${T(40, 12, "view")}${T(160, 12, "action")}${T(160, 94, "reducer")}${T(40, 94, "store")}
      <circle cx="40" cy="25" r="4" class="bf rdx"/>
      <g class="r"><circle cx="40" cy="25" r="4" class="bf rdx" style="animation-delay:-2s;fill-opacity:.6"/></g>`,

    contextapi: () => `
      <path d="M100 26V44M45 44H155M45 44V66M100 44V66M155 44V66" class="ln"/>
      <rect x="66" y="8" width="68" height="18" rx="9" class="bs"/>${T(100, 20, "Provider")}
      <rect x="26" y="66" width="38" height="18" rx="6" class="nd"/>${T(45, 78, "Nav")}
      <rect x="81" y="66" width="38" height="18" rx="6" class="nd"/>${T(100, 78, "Map")}
      <rect x="136" y="66" width="38" height="18" rx="6" class="nd"/>${T(155, 78, "List")}
      <circle cx="100" cy="26" r="3.5" class="bf ctx" style="--tx:-55px"/>
      <circle cx="100" cy="26" r="3.5" class="bf ctx" style="--tx:0px;animation-delay:-.8s"/>
      <circle cx="100" cy="26" r="3.5" class="bf ctx" style="--tx:55px;animation-delay:-1.6s"/>`,

    hookscustomhooks: () => `
      <circle cx="100" cy="50" r="30" class="ln"/>
      <circle cx="100" cy="50" r="30" class="br c spin" style="--d:4s;stroke-dasharray:34 155"/>
      <circle cx="100" cy="20" r="5" class="nd tick"/>
      <circle cx="126" cy="65" r="5" class="nd tick" style="animation-delay:1.33s"/>
      <circle cx="74" cy="65" r="5" class="nd tick" style="animation-delay:2.66s"/>
      ${T(100, 54, "use", "tx-b")}
      ${T(110, 14, "mount", "tx", "start")}${T(134, 76, "update", "tx", "start")}${T(66, 76, "cleanup", "tx", "end")}`,

    tailwindcss: () => {
      const wave = (y, a) => `M0 ${y} Q25 ${y - a} 50 ${y} ${[100, 150, 200, 250, 300, 350, 400].map(x => `T${x} ${y}`).join(" ")}`;
      return `
      <path d="${wave(42, 13)}" class="br wave" style="--d:3.2s;stroke-width:3"/>
      <path d="${wave(58, 10)}" class="br wave" style="--d:5s;stroke-width:3;opacity:.45"/>
      <g class="r"><path d="${wave(72, 7)}" class="br wave" style="--d:7s;stroke-width:2;opacity:.3"/></g>`;
    },

    bootstrap: () => {
      const col = i => 20 + i * 13.667, w = n => n * 9.667 + (n - 1) * 4;
      return `
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${col(i).toFixed(2)}" y="12" width="9.67" height="76" class="gd"/>`).join("")}
      <g class="g1 l"><rect x="20" y="18" width="${w(6)}" height="16" rx="3" class="bs"/><rect x="${col(6)}" y="18" width="${w(6)}" height="16" rx="3" class="bs"/></g>
      <g class="g2 l"><rect x="20" y="42" width="${w(4)}" height="16" rx="3" class="bs"/><rect x="${col(4)}" y="42" width="${w(4)}" height="16" rx="3" class="bs"/><rect x="${col(8)}" y="42" width="${w(4)}" height="16" rx="3" class="bs"/></g>
      <g class="g3 l"><rect x="20" y="66" width="${w(8)}" height="16" rx="3" class="bf" style="fill-opacity:.75"/><rect x="${col(8)}" y="66" width="${w(4)}" height="16" rx="3" class="bs"/></g>`;
    },

    leafletjs: () => `
      <rect x="14" y="10" width="172" height="80" rx="8" class="nd"/>
      <path d="M14 40H186M14 70H186M60 10V90M130 10V90M24 90L96 10" class="ln" style="opacity:.5"/>
      <polyline points="30,74 66,50 96,64 128,38 168,28" class="br draw" style="--len:160"/>
      <circle cx="30" cy="74" r="3.5" class="nd" style="stroke:var(--brand)"/>
      <circle cx="168" cy="28" r="6" class="bf c ping" style="--d:2s"/>
      <g class="pin"><path d="M0 0C-5-7-7-10-7-14a7 7 0 1 1 14 0c0 4-2 7-7 14Z" class="bf"/><circle cy="-14" r="2.6" class="hole"/></g>`,

    websocket: () => `
      <rect x="14" y="30" width="42" height="40" rx="8" class="nd"/><rect x="22" y="38" width="26" height="17" rx="2" class="bs"/>${T(35, 84, "client")}
      <rect x="144" y="30" width="42" height="40" rx="8" class="nd"/><path d="M152 40h26M152 50h26M152 60h26" class="ln"/>${T(165, 84, "server")}
      <path d="M58 44H142M58 56H142" class="ln dash"/>
      ${[0, -.7].map(d => `<rect x="58" y="41" width="12" height="6" rx="3" class="bf go" style="--tx:72px;--d:2.1s;--dl:${d}s"/>`).join("")}
      ${[-.35, -1.05].map(d => `<rect x="130" y="53" width="12" height="6" rx="3" class="bf2 go" style="--tx:-72px;--d:2.1s;--dl:${d}s"/>`).join("")}
      <g class="r"><rect x="58" y="41" width="12" height="6" rx="3" class="bf go" style="--tx:72px;--d:2.1s;--dl:-1.4s"/><rect x="130" y="53" width="12" height="6" rx="3" class="bf2 go" style="--tx:-72px;--d:2.1s;--dl:-1.75s"/></g>`,

    nodejs: () => `
      <path d="M100 50L36 22M100 50L36 78M100 50L164 22M100 50L164 78" class="ln"/>
      ${[[36, 22], [36, 78], [164, 22], [164, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" class="nd"/>`).join("")}
      ${[[-64, -28, 0], [-64, 28, -.5], [64, -28, -1], [64, 28, -1.5]].map(([x, y, d]) => `<circle cx="100" cy="50" r="3" class="bf go" style="--tx:${x}px;--ty:${y}px;--d:2s;--dl:${d}s"/>`).join("")}
      <circle cx="100" cy="50" r="16" class="br c ping" style="--d:2.4s"/>
      <g class="r"><circle cx="100" cy="50" r="16" class="br c ping" style="--d:2.4s;--dl:-1.2s"/></g>
      <polygon points="100,34 113.9,42 113.9,58 100,66 86.1,58 86.1,42" class="bf"/>
      <polygon points="100,43 106,46.5 106,53.5 100,57 94,53.5 94,46.5" class="hole"/>`,

    expressjs: () => `
      <rect x="10" y="36" width="46" height="28" rx="14" class="nd"/>${T(33, 52.5, "client")}
      <rect x="144" y="36" width="46" height="28" rx="14" class="nd"/>${T(167, 52.5, "server")}
      <path d="M60 44H140M60 56H140" class="ln dash"/>
      <g class="go" style="--tx:44px;--d:2.6s"><rect x="60" y="38" width="36" height="12" rx="6" class="bf"/>${T(78, 46.5, "GET", "tb")}</g>
      <g class="go" style="--tx:-44px;--d:2.6s;--dl:-1.3s"><rect x="104" y="50" width="36" height="12" rx="6" class="bs"/>${T(122, 58.5, "200")}</g>
      <g class="r">${T(100, 26, "/api/routes")}</g>`,

    git: () => `
      <path d="M16 66H184" class="ln" style="stroke-width:2"/>
      <path d="M56 66C72 66 70 36 88 36H122C140 36 138 66 154 66" class="br draw" style="--len:130"/>
      <g class="in1"><circle cx="30" cy="66" r="5" class="nd"/><circle cx="56" cy="66" r="5" class="nd"/></g>
      <circle cx="96" cy="36" r="5" class="bf in2"/><circle cx="118" cy="36" r="5" class="bf in3"/>
      <g class="in4"><circle cx="154" cy="66" r="6" class="bf"/><circle cx="178" cy="66" r="5" class="nd"/></g>
      ${T(16, 84, "main", "tx", "start")}${T(105, 24, "feature")}`,

    cicd: () => [34, 78, 122, 166].map((x, i) => `
      <circle cx="${x}" cy="46" r="9" class="nd"/>
      <g class="in${i + 1}"><circle cx="${x}" cy="46" r="9" class="bf"/><path d="M${x - 4} 46l3 3 5-6" class="check"/></g>
      ${T(x, 70, ["commit", "build", "test", "deploy"][i])}`).join("")
      .replace(/^/, `<path d="M34 46H166" class="ln" style="stroke-width:2"/><path d="M34 46H166" class="br draw" style="--len:132"/>`),

    vite: () => `
      <defs><linearGradient id="vz-vite" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f84ff"/><stop offset="1" stop-color="#ffbd2e"/></linearGradient></defs>
      ${[[30, 0], [46, -.4], [62, -.9]].map(([y, d]) => `<rect x="150" y="${y}" width="30" height="2.5" rx="1.25" class="bf go" style="--tx:-130px;--d:1.4s;--dl:${d}s;fill-opacity:.5"/>`).join("")}
      <g class="r"><rect x="150" y="76" width="22" height="2.5" rx="1.25" class="bf go" style="--tx:-130px;--d:1.1s;--dl:-.2s;fill-opacity:.5"/></g>
      <path d="M110 12L80 56H99L90 88L124 40H104Z" fill="url(#vz-vite)" class="pulse-o"/>`,

    webpack: () => `
      ${[[20, 16, 74, 28, 0], [168, 16, -74, 28, -.6], [20, 72, 74, -28, -1.2], [168, 72, -74, -28, -1.8]].map(([x, y, tx, ty, d]) =>
        `<rect x="${x}" y="${y}" width="12" height="12" rx="2" class="bs go" style="--tx:${tx}px;--ty:${ty}px;--d:2.4s;--dl:${d}s"/>`).join("")}
      <polygon points="100,26 121,38 121,62 100,74 79,62 79,38" class="br" style="fill:var(--surface)"/>
      <path d="M79 38L100 50L121 38M100 50V74" class="br" style="stroke-width:1.2;opacity:.55"/>
      <polygon points="100,40 109,45 109,55 100,60 91,55 91,45" class="bf c throb"/>`,

    babel: () => `
      <g class="in1"><rect x="18" y="14" width="164" height="24" rx="6" class="nd"/>${T(100, 29.5, "const f = x =&gt; x * 2", "code-t")}</g>
      <path d="M100 42V56M95 51l5 5 5-5" class="br in2"/>
      <g class="in3"><rect x="18" y="62" width="164" height="24" rx="6" class="bs"/>${T(100, 77.5, "var f = function (x) {…}", "code-t")}</g>`,

    figma: () => `
      ${T(40, 12, "Frame 1", "tx", "start")}
      <rect x="40" y="16" width="120" height="68" rx="3" class="ln"/>
      ${[[38, 14], [158, 14], [38, 82], [158, 82]].map(([x, y]) => `<rect x="${x}" y="${y}" width="4" height="4" class="bs"/>`).join("")}
      <path d="M56 70C70 30 108 30 120 50S140 72 146 34" class="br draw" style="--len:170"/>
      <rect x="53.5" y="67.5" width="5" height="5" class="nd anchor in1"/>
      <rect x="117.5" y="47.5" width="5" height="5" class="nd anchor in2"/>
      <rect x="143.5" y="31.5" width="5" height="5" class="nd anchor in3"/>
      <path d="M0 0V13L3.6 9.6 6.2 15 8.4 14 5.8 8.8H10.6Z" class="cursor"/>`,

    vscode: () => `
      <rect x="16" y="12" width="168" height="76" rx="7" class="nd"/>
      <rect x="17" y="13" width="13" height="74" rx="6" class="bs"/>
      <rect x="35" y="24" width="18" height="3" rx="1.5" class="mt"/><rect x="35" y="32" width="14" height="3" rx="1.5" class="mt"/><rect x="35" y="40" width="20" height="3" rx="1.5" class="mt"/>
      <path d="M60 12V88" class="ln"/>
      <rect x="60.5" y="12.5" width="42" height="12" class="bs"/>
      <rect x="68" y="34" width="60" height="4" rx="2" class="bf l g1"/>
      <rect x="68" y="44" width="88" height="4" rx="2" class="mt l g2"/>
      <rect x="76" y="54" width="50" height="4" rx="2" class="bf l g3" style="fill-opacity:.6"/>
      <rect x="128" y="52" width="1.6" height="8" class="bf blink"/>
      <g class="r"><rect x="98" y="62" width="64" height="22" rx="3" class="nd"/><rect x="102" y="66" width="50" height="6" rx="1.5" class="bs"/><rect x="102" y="76" width="38" height="4" rx="2" class="mt"/></g>`,

    /* ---------- core cards (viewBox 320 x 160) ---------- */
    "core:reactjs": () => `
      <circle cx="160" cy="80" r="76" class="ln dash"/>
      ${atom(160, 80, 66, 10)}
      <g class="r">${[["props", 36, 34], ["state", 238, 46], ["hooks", 222, 132]].map(([s, x, y]) =>
        `<rect x="${x}" y="${y}" width="56" height="18" rx="9" class="nd"/>${T(x + 28, y + 12, s)}`).join("")}</g>`,

    "core:frontenddevelopment": () => `
      <rect x="16" y="14" width="208" height="132" rx="10" class="nd"/>
      <path d="M16 32H224" class="ln"/><circle cx="28" cy="23" r="3" class="bs"/><circle cx="38" cy="23" r="3" class="bs"/><circle cx="48" cy="23" r="3" class="bs"/>
      <rect x="88" y="19" width="80" height="8" rx="4" class="mt"/>
      <g class="in1"><rect x="30" y="42" width="180" height="10" rx="3" class="mt"/></g>
      <g class="in2"><rect x="30" y="60" width="112" height="38" rx="5" class="bs"/><rect x="38" y="68" width="70" height="6" rx="3" class="bf"/><rect x="38" y="80" width="50" height="4" rx="2" class="mt"/><rect x="150" y="60" width="60" height="38" rx="5" class="bs"/></g>
      <g class="in3"><rect x="30" y="106" width="54" height="30" rx="5" class="nd"/><rect x="93" y="106" width="54" height="30" rx="5" class="nd"/><rect x="156" y="106" width="54" height="30" rx="5" class="nd"/></g>
      <g class="r"><rect x="26" y="56" width="120" height="46" rx="7" class="br" style="stroke-dasharray:4 3"/></g>
      <rect x="240" y="26" width="64" height="116" rx="10" class="nd"/><rect x="262" y="32" width="20" height="3" rx="1.5" class="mt"/>
      <g class="in2"><rect x="248" y="42" width="48" height="26" rx="4" class="bs"/><rect x="253" y="48" width="30" height="4" rx="2" class="bf"/></g>
      <g class="in3"><rect x="248" y="74" width="48" height="16" rx="4" class="nd"/><rect x="248" y="94" width="48" height="16" rx="4" class="nd"/></g>
      <g class="in4"><rect x="248" y="114" width="48" height="16" rx="4" class="nd"/></g>`
  };
  const fallback = () => `<circle cx="100" cy="50" r="10" class="bf"/><circle cx="100" cy="50" r="10" class="br c ping"/>`;

  /* JavaScript core card: a small editor that types and runs real-looking code */
  const CODE = [
    [["const ", "k"], ["route", "v"], [" = ", "p"], ["await ", "k"], ["api", "v"], [".get", "f"], ["(", "p"], ["`/routes/${id}`", "s"], [");", "p"]],
    [["socket", "v"], [".on", "f"], ["(", "p"], ['"position"', "s"], [", ", "p"], ["p", "v"], [" => ", "k"], ["moveMarker", "f"], ["(p)", "p"], [");", "p"]],
    [["render", "f"], ["(", "p"], ["<LiveMap ", "t"], ["route", "v"], ["={route} ", "p"], ["/>", "t"], [");", "p"]]
  ];
  const editor = () => `<div class="code" aria-hidden="true">
      <div class="code-bar"><i></i><i></i><i></i><span>tracking.js</span></div>
      <pre><code data-type>${CODE.map(l => `<span class="ln-row">${l.map(([t, c]) => `<span class="${c}" data-t="${esc(t)}">${reduced ? esc(t) : ""}</span>`).join("")}</span>`).join("")}<span class="caret"></span></code></pre>
      <div class="code-out"><span class="run">▶ node tracking.js</span><span class="ok">✓ marker moved · map updated</span></div>
    </div>`;

  /* ---------- render ---------- */
  const visual = (key, core) => core && key === "javascriptes" ? editor()
    : svg((V[(core ? "core:" : "") + key] || V[key] || fallback)(), core ? "0 0 320 160" : "0 0 200 100");

  $("#tkCore").innerHTML = K.core.map((c, i) => {
    const key = keyOf(c.name);
    return `<article class="bx core-card tk-anim" tabindex="0" style="--brand:${BRAND[key] || "var(--violet)"};--i:${i}" data-tilt>
      <div class="viz viz-core">${visual(key, true)}</div>
      <div class="core-title"><span class="core-icons">${(c.icons || [c.icon]).map(id => icon(c.name, id)).join("")}</span><h4>${esc(c.name)}</h4></div>
      <p>${esc(c.text)}</p>
      <ul class="tags" aria-label="Expertise">${c.uses.map(u => `<li>${esc(u)}</li>`).join("")}</ul>
    </article>`;
  }).join("");

  $("#tkStack").innerHTML = K.groups.filter(g => g.items.length).map((g, gi) => `
    <section class="panel tk-anim${g.items.length >= 5 ? "" : " half"}" style="--i:${gi % 2}" aria-labelledby="tk-g${gi}">
      <header class="panel-head"><span class="tk-num" aria-hidden="true">${String(gi + 1).padStart(2, "0")}</span><div><h4 id="tk-g${gi}">${esc(g.title)}</h4><p>${esc(g.text)}</p></div></header>
      <ul class="tiles" data-n="${g.items.length}">${g.items.map(([n, id, tip], ti) => {
        const key = keyOf(n);
        return `<li class="bx tile tk-anim" tabindex="0" style="--brand:${BRAND[key] || "var(--violet)"};--i:${ti}" data-tilt>
          <div class="viz">${visual(key, false)}</div>
          <div class="tile-name">${icon(n, id)}<h5>${esc(n)}</h5></div>
          <p class="tile-note">${esc(tip)}</p>
        </li>`;
      }).join("")}</ul>
    </section>`).join("");

  $("#tkPractice").innerHTML = K.practice.map((p, i) => `
    <li class="practice-item">
      <span class="tk-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <h4>${esc(p.title)}</h4>
      <p>${esc(p.text)}</p>
      <p class="with"><span class="sr">Using </span>${p.tech.map(esc).join(" · ")}</p>
    </li>`).join("");

  $$("img[data-logo]", root).forEach(i => {
    const hide = () => { i.previousElementSibling.hidden = true; };
    i.complete && i.naturalWidth ? hide() : (i.onload = hide);
    i.onerror = () => i.remove();
  });

  /* ---------- entrance: staggered, transform/opacity only ---------- */
  const enter = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; el.classList.add("in"); enter.unobserve(el);
    setTimeout(() => el.classList.add("done"), 900 + (+getComputedStyle(el).getPropertyValue("--i") || 0) * 70);
  }), { rootMargin: "0px 0px -8% 0px" });
  $$(".tk-anim", root).forEach(el => enter.observe(el));

  /* ---------- run visuals only while on screen ---------- */
  const live = new IntersectionObserver(es => es.forEach(e => {
    e.target.classList.toggle("live", e.isIntersecting);
    if (e.target.matches(".core-card") && e.isIntersecting) typer.wake();
  }), { rootMargin: "80px" });
  $$(".bx", root).forEach(el => live.observe(el));

  /* ---------- cursor tilt + border light ---------- */
  if (fine) {
    root.addEventListener("pointermove", e => {
      const el = e.target.closest("[data-tilt]"); if (!el) return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%");
      if (reduced) return;
      const max = el.classList.contains("core-card") ? 5 : 8;
      el.style.setProperty("--rx", ((.5 - y) * max).toFixed(2) + "deg"); el.style.setProperty("--ry", ((x - .5) * max).toFixed(2) + "deg");
      el.classList.add("tilting");
    }, { passive: true });
    root.addEventListener("pointerout", e => {
      const el = e.target.closest("[data-tilt]");
      if (!el || el.contains(e.relatedTarget)) return;
      el.classList.remove("tilting"); el.style.removeProperty("--rx"); el.style.removeProperty("--ry");
    });
  }

  /* ---------- JavaScript editor typing loop ---------- */
  const typer = (() => {
    const box = $(".code", root), card = box && box.closest(".core-card");
    if (!box || reduced) { box && box.classList.add("is-ok"); return { wake() {} }; }
    const spans = $$("[data-t]", box);
    let si = 0, ci = 0, timer = 0;
    const reset = () => { spans.forEach(s => s.textContent = ""); si = ci = 0; box.classList.remove("is-run", "is-ok"); };
    const step = () => {
      timer = 0;
      if (!card.classList.contains("live") || document.hidden) return;   // resumes on wake()
      if (si < spans.length) {
        const s = spans[si], t = s.dataset.t;
        s.textContent = t.slice(0, ++ci);
        if (ci >= t.length) { si++; ci = 0; }
        const fast = card.matches(":hover,:focus-visible");
        timer = setTimeout(step, (fast ? 18 : 34) + Math.random() * (fast ? 20 : 45) + (t[ci - 1] === "\n" ? 200 : 0));
      } else if (!box.classList.contains("is-run")) {
        box.classList.add("is-run"); timer = setTimeout(step, 700);
      } else if (!box.classList.contains("is-ok")) {
        box.classList.add("is-ok"); timer = setTimeout(step, 2600);
      } else { reset(); timer = setTimeout(step, 500); }
    };
    document.addEventListener("visibilitychange", () => { if (!document.hidden) wake(); });
    function wake() { if (!timer) timer = setTimeout(step, 250); }
    return { wake };
  })();
})();
