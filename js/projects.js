/* Projects: featured case studies with animated design mockups, plus every project grouped as Live or Internal.
   Client names are deliberately never shown, and repository names are not shown either (several contain client names).
   The mockups are drawn here as SVG with sample data only: no real screens, client names or customer data.
   VERIFY the titles, one-line descriptions and stacks below; most were written from the project names alone. */
(() => {
  const PROJECTS = [
    /* ---- Live: featured (top three, shown with animated mockups) ---- */
    { id:"vts-dms", status:"live", featured:true, art:"fleet", icon:"truck", domain:"Fleet & logistics",
      title:"Vehicle Tracking & Driver Management",
      description:"A live vehicle tracking dashboard that shows route history, sends alerts and pulls real-time data from APIs.",
      problem:"Operators need to see where vehicles are now, where they have been, and when something needs attention.",
      solution:"A React dashboard with Leaflet.js maps, fed by live API data and styled with Tailwind to stay usable on any device.",
      features:["Live vehicle tracking","Route history","Alerts","Responsive across devices"],
      stack:["React","Redux","Leaflet.js","WebSocket","Tailwind CSS","REST APIs"] },
    { id:"vaiot", status:"live", featured:true, art:"vision", icon:"cctv", domain:"AI video analytics",
      title:"VAIOT: AI & IoT Video Analytics",
      description:"Contributed to an AI-powered video analytics dashboard with live event feeds and device status widgets.",
      problem:"Detected events and device health need to be visible together, as they happen.",
      solution:"Added live event feeds and device status widgets, and made the dashboard responsive with React Hooks and Tailwind.",
      features:["Live event feed","Device status widgets","Fully responsive layout"],
      stack:["React","React Hooks","Context API","WebSocket","Tailwind CSS","REST APIs"] },
    { id:"als-tracker", status:"live", featured:true, art:"lock", icon:"lock-keyhole", domain:"Secure transport",
      title:"Advance Locking System: Trip Tracker",
      description:"A smart lock portal where users follow trips and lock or unlock remotely using an OTP.",
      problem:"Locks on the move have to be controlled remotely without giving up verification.",
      solution:"A React front end with OTP-based lock actions, real-time lock status and live trip progress.",
      features:["Remote lock and unlock","OTP verification","Real-time lock status","Trip tracking"],
      stack:["React","Context API","Leaflet.js","Bootstrap","REST APIs"] },

    /* ---- Live ---- */
    { id:"live-fuel", status:"live", icon:"fuel", domain:"Oil & Gas",
      title:"Secure Fuel Transport Portal",
      description:"Customer-facing portal for an oil and gas client to monitor secured fuel transport in real time.",
      stack:["React","Redux","Leaflet.js","WebSocket","Tailwind CSS","REST APIs"] },
    { id:"live-lock-og", status:"live", icon:"shield-check", domain:"Oil & Gas",
      title:"Locking System Console",
      description:"Live deployment of the locking system for an oil and gas client: lock status, trips and access control.",
      stack:["React","Context API","Leaflet.js","Bootstrap","REST APIs"] },
    { id:"live-retail", status:"live", icon:"gauge", domain:"Fuel retail",
      title:"Fuel Retail Operations Dashboard",
      description:"Live dashboard for a fuel retail client to follow deliveries and secured operations.",
      stack:["React","Redux","Leaflet.js","Tailwind CSS","REST APIs"] },

    /* ---- Internal ---- */
    { id:"int-lock-assets", status:"internal", icon:"package", domain:"Asset management",
      title:"Lock Asset Inventory",
      description:"Registers locking devices and tracks each one through its lifecycle.",
      stack:["React","Context API","Bootstrap","REST APIs"] },
    { id:"int-lock-og", status:"internal", icon:"sliders-horizontal", domain:"Oil & Gas",
      title:"Locking System Admin: Oil & Gas",
      description:"Admin console used to configure and support an oil and gas locking deployment.",
      stack:["React","Redux","Bootstrap","REST APIs"] },
    { id:"int-lock-ent", status:"internal", icon:"lock", domain:"Enterprise",
      title:"Locking System Admin: Enterprise",
      description:"Admin console for an enterprise locking deployment.",
      stack:["React","Context API","Bootstrap","REST APIs"] },
    { id:"int-lock-rail", status:"internal", icon:"train-front", domain:"Rail",
      title:"Locking System for Rail",
      description:"Console that adapts the locking system to rail operations.",
      stack:["React","Context API","Leaflet.js","Bootstrap","REST APIs"] },
    { id:"int-ams", status:"internal", icon:"building-2", domain:"Asset management",
      title:"Asset Management Portal",
      description:"Tracks company assets, where they are and who they are assigned to.",
      stack:["React","Redux","Bootstrap","REST APIs"] },
    { id:"int-cms", status:"internal", icon:"layout-dashboard", domain:"Operations",
      title:"CMS Portal",
      description:"Internal management interface built on the shared component library.",
      stack:["React","Context API","Tailwind CSS","REST APIs"] },
    { id:"int-hrms", status:"internal", icon:"users", domain:"People",
      title:"HR Management System",
      description:"Employee records, attendance and leave in one internal portal.",
      stack:["React","Redux","Bootstrap","REST APIs"] },
    { id:"int-pms", status:"internal", icon:"kanban", domain:"Operations",
      title:"PMS Portal",
      description:"Internal portal for planning and tracking work.",
      stack:["React","Context API","Tailwind CSS","REST APIs"] }
  ];
  window.PROJECTS = PROJECTS;

  const GROUPS = [
    { key:"live", title:"Live in production", text:"Running for customers today.", icon:"radio" },
    { key:"internal", title:"Internal platforms", text:"Tools the company's own teams use every day.", icon:"lock" }
  ];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const list = a => a.map(x => `<li>${esc(x)}</li>`).join("");

  /* ================= animated mockups (sample data only) ================= */
  let uid = 0;
  const T = (x, y, s, cls = "", a = "") => `<text x="${x}" y="${y}" class="${cls}"${a ? ` text-anchor="${a}"` : ""}>${s}</text>`;
  const chrome = (url, sel) => `
    <rect width="800" height="500" rx="18" class="p-bg"/>
    <path d="M0 44H800M64 44V500" class="p-line"/>
    <circle cx="22" cy="22" r="5" class="p-d1"/><circle cx="40" cy="22" r="5" class="p-d2"/><circle cx="58" cy="22" r="5" class="p-d3"/>
    <rect x="290" y="11" width="220" height="22" rx="11" class="p-panel"/>${T(400, 26, url, "p-xs p-mute", "middle")}
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="20" y="${66 + i * 44}" width="24" height="24" rx="7" class="${i === sel ? "p-acc" : "p-panel"}"/>`).join("")}
    <circle cx="32" cy="472" r="12" class="p-panel"/>`;

  const ART = {
    fleet(u) {
      const route = "M112 330H186Q200 330 200 316V214Q200 200 214 200H366Q380 200 380 214V316Q380 330 394 330H528";
      const route2 = "M560 392C470 440 330 470 220 420S110 380 84 404";
      const rows = [["VH-01", "p-ok", "Moving"], ["VH-02", "p-ok", "Moving"], ["VH-03", "p-warn", "Idle"], ["VH-04", "p-ok", "Moving"], ["VH-05", "p-off", "Offline"]];
      return `${chrome("fleet / live-map", 1)}
      ${T(84, 78, "Fleet overview", "p-h")}${T(84, 97, "Live · sample data", "p-xs p-mute")}
      ${[["Active", "24", "p-ok"], ["Idle", "6", "p-warn"], ["Alerts", "3", "p-bad"]].map(([l, n, c], i) => `
        <g transform="translate(${436 + i * 116} 62)"><rect width="108" height="36" rx="10" class="p-panel"/><circle cx="16" cy="18" r="4" class="${c}"/>${T(28, 22, l, "p-xs p-mute")}${T(96, 23, n, "p-b", "end")}</g>`).join("")}
      <clipPath id="fm${u}"><rect x="84" y="112" width="476" height="368" rx="12"/></clipPath>
      <g clip-path="url(#fm${u})">
        <rect x="84" y="112" width="476" height="368" class="p-map"/>
        <path d="M84 156C180 176 260 126 340 166S500 216 560 176" class="p-water"/>
        <rect x="404" y="228" width="128" height="76" rx="12" class="p-park"/><rect x="226" y="236" width="128" height="68" rx="10" class="p-block"/><rect x="226" y="350" width="128" height="40" rx="10" class="p-block"/><rect x="104" y="218" width="80" height="90" rx="10" class="p-block"/>
        <path d="M84 200H560M84 330H560M200 112V480M380 112V480" class="p-road"/>
        <path d="${route2}" class="p-road"/>
        <path d="M84 200H560M84 330H560M200 112V480M380 112V480" class="p-lane"/>
        <path d="${route}" class="p-route-bg"/>
        <path d="${route}" pathLength="1" class="p-trail"/>
        <g transform="translate(300 266)"><circle r="46" class="p-fence"/><circle r="46" class="p-fence-ping"/></g>
        <g transform="translate(112 330)"><circle r="7" class="p-pin"/></g>
        <g transform="translate(528 330)"><path d="M0 0C-9-10-11-15-11-19A11 11 0 0 1 11-19C11-15 9-10 0 0Z" class="p-acc2"/><circle cy="-19" r="4" class="p-bg"/></g>
        <g><circle r="16" class="p-halo"/><circle r="9" class="p-car"/><path d="M-4-4 5 0-4 4Z" class="p-white"/>
          <animateMotion dur="10s" repeatCount="indefinite" rotate="auto" path="${route}"/></g>
        <g><circle r="7" class="p-car2"/><path d="M-3-3 4 0-3 3Z" class="p-white"/>
          <animateMotion dur="14s" repeatCount="indefinite" rotate="auto" path="${route2}"/></g>
        <g transform="translate(528 128)"><rect width="22" height="22" rx="6" class="p-surface"/><rect y="26" width="22" height="22" rx="6" class="p-surface"/><path d="M6 11H16M11 6V16M6 37H16" class="p-ico"/></g>
        <g transform="translate(100 128)"><g class="a-toast"><rect width="214" height="44" rx="12" class="p-surface p-shadow"/><circle cx="22" cy="22" r="11" class="p-warn-soft"/><path d="M22 16V23M22 27V28" class="p-warn-stroke"/>${T(42, 19, "Geofence entry · VH-01", "p-s p-b")}${T(42, 33, "just now", "p-xs p-mute")}</g></g>
      </g>
      <rect x="576" y="112" width="204" height="368" rx="12" class="p-panel"/>
      ${T(592, 138, "Vehicles", "p-b")}${T(764, 138, "5", "p-xs p-mute", "end")}
      <g class="a-select"><rect x="584" y="152" width="188" height="40" rx="9" class="p-sel"/></g>
      ${rows.map(([n, c, s], i) => `<g transform="translate(596 ${172 + i * 46})"><circle r="5" class="${c}${i === 2 ? " a-blink" : ""}"/>${T(14, 4, n, "p-s p-b")}<rect x="68" y="-4" width="${44 + (i * 13) % 30}" height="7" rx="3.5" class="p-ghost"/>${T(168, 4, s, "p-xs p-mute", "end")}</g>`).join("")}
      ${T(592, 418, "Avg speed", "p-xs p-mute")}${T(764, 418, "42 km/h", "p-xs p-b", "end")}
      <path d="M592 462L610 450 628 456 646 438 664 444 682 428 700 436 718 422 736 430 764 414" pathLength="1" class="p-spark"/>`;
    },

    vision(u) {
      const tile = (x, y, n, scene) => `
        <g transform="translate(${x} ${y})"><clipPath id="vt${u}${n}"><rect width="216" height="170" rx="10"/></clipPath>
          <g clip-path="url(#vt${u}${n})"><rect width="216" height="170" class="p-cam"/>${scene}
            <rect width="216" height="3" class="p-scan"/>
            <rect x="8" y="8" width="54" height="18" rx="5" class="p-cam-tag"/>${T(14, 21, `CAM 0${n}`, "p-xs p-cam-txt")}
            <circle cx="196" cy="17" r="4" class="p-rec a-blink"/></g></g>`;
      const box = (w, h, label) => `<rect x="-6" y="-6" width="${w + 12}" height="${h + 12}" rx="3" class="p-det"/><rect x="-6" y="-21" width="${label.length * 5.6 + 10}" height="14" rx="3" class="p-det-tag"/>${T(-1, -11, label, "p-xxs p-det-txt")}`;
      const person = `<circle cx="7" cy="5" r="5" class="p-fig"/><rect y="11" width="14" height="24" rx="5" class="p-fig"/>`;
      const events = [["p-ok", "Person detected", "CAM 01"], ["p-warn", "Vehicle at gate", "CAM 02"], ["p-ok", "Device online", "NVR 2"], ["p-bad", "Zone breach", "CAM 04"], ["p-ok", "PPE check passed", "CAM 03"], ["p-warn", "Loitering", "CAM 01"]];
      const ev = (r, i) => `<g transform="translate(0 ${i * 38})"><rect width="216" height="32" rx="8" class="p-surface"/><rect x="8" y="9" width="4" height="14" rx="2" class="${r[0]}"/>${T(20, 15, r[1], "p-s p-b")}${T(20, 27, r[2], "p-xxs p-mute")}${T(206, 15, `10:${String(42 - i).padStart(2, "0")}`, "p-xxs p-mute", "end")}</g>`;
      return `${chrome("vaiot / live-monitoring", 0)}
      ${T(84, 78, "Live monitoring", "p-h")}${T(84, 97, "4 cameras · sample feed", "p-xs p-mute")}
      <g transform="translate(436 62)"><rect width="108" height="36" rx="10" class="p-panel"/><circle cx="16" cy="18" r="4" class="p-rec a-blink"/>${T(28, 22, "Live", "p-xs p-b")}${T(96, 22, "4/4", "p-xs p-mute", "end")}</g>
      ${tile(84, 112, 1, `<path d="M0 120L216 104V170H0Z" class="p-floor"/><rect x="20" y="50" width="50" height="74" class="p-wall"/><rect x="150" y="38" width="46" height="70" class="p-wall"/>
        <g transform="translate(0 84)"><g class="a-walk">${person}${box(14, 35, "person 92%")}</g></g>`)}
      ${tile(316, 112, 2, `<path d="M0 118H216V170H0Z" class="p-floor"/><path d="M0 140H216" class="p-mark"/><rect x="160" y="60" width="8" height="60" class="p-wall"/><rect x="164" y="64" width="44" height="6" rx="3" class="p-bar a-gate"/>
        <g transform="translate(0 112)"><g class="a-drive"><rect width="52" height="22" rx="6" class="p-fig"/><circle cx="12" cy="23" r="5" class="p-wheel"/><circle cx="40" cy="23" r="5" class="p-wheel"/>${box(52, 26, "vehicle 88%")}</g></g>`)}
      ${tile(84, 298, 3, `<path d="M0 124L216 116V170H0Z" class="p-floor"/><rect x="128" y="40" width="70" height="84" class="p-wall"/>
        <g transform="translate(70 80)"><g class="a-sway">${person}<path d="M1 2Q7-5 13 2Z" class="p-hat"/>${box(14, 35, "PPE ok")}</g></g>`)}
      ${tile(316, 298, 4, `<path d="M0 120L216 112V170H0Z" class="p-floor"/><path d="M110 98H200L210 164H100Z" class="p-zone a-zone"/>
        <g transform="translate(30 92)"><g class="a-cross">${person}${box(14, 35, "intrusion")}</g></g>`)}
      <rect x="548" y="112" width="232" height="368" rx="12" class="p-panel"/>
      ${T(564, 138, "Events", "p-b")}<rect x="716" y="126" width="52" height="18" rx="9" class="p-ok-soft"/>${T(742, 139, "+12", "p-xxs p-b", "middle")}
      <clipPath id="ve${u}"><rect x="556" y="150" width="216" height="190"/></clipPath>
      <g clip-path="url(#ve${u})"><g transform="translate(556 150)"><g class="a-feed">${[...events, ...events].map(ev).join("")}</g></g></g>
      <path d="M560 352H768" class="p-line"/>
      <g transform="translate(600 414)"><circle r="30" class="p-ring"/><circle r="30" pathLength="100" class="p-ring-fill" transform="rotate(-90)"/>${T(0, 5, "18/20", "p-s p-b", "middle")}</g>
      ${T(564, 470, "Devices online", "p-xxs p-mute")}
      ${[18, 30, 22, 40, 34, 46].map((h, i) => `<rect x="${660 + i * 18}" y="${452 - h}" width="11" height="${h}" rx="3" class="p-col a-grow" style="animation-delay:${i * -.35}s"/>`).join("")}
      ${T(660, 470, "Detections / hr", "p-xxs p-mute")}`;
    },

    lock(u) {
      const route = "M436 290C470 240 520 280 560 230S650 170 700 196 744 160 752 150";
      const steps = [["Trip started", "08:10"], ["Seal verified", "08:12"], ["Geofence entry", "11:46"], ["Unlock with OTP", "11:52"]];
      return `${chrome("locking / trip-tracker", 2)}
      ${T(84, 78, "Trip TR-0001", "p-h")}${T(84, 97, "Secure transport · sample data", "p-xs p-mute")}
      <g transform="translate(552 62)"><rect width="228" height="36" rx="10" class="p-panel"/>${T(16, 22, "Battery 86%", "p-xs p-mute")}<rect x="88" y="14" width="40" height="9" rx="3" class="p-ghost"/><rect x="88" y="14" width="34" height="9" rx="3" class="p-ok"/>${T(212, 22, "Signal ▮▮▮▯", "p-xs p-mute", "end")}</g>
      <rect x="84" y="112" width="300" height="368" rx="12" class="p-panel"/>
      <g transform="translate(234 232)">
        <circle r="74" class="p-glow a-glow"/>
        <g class="a-shackle"><path d="M-27 -14V-38A27 27 0 0 1 27 -38V-14" class="p-shackle"/></g>
        <rect x="-50" y="-16" width="100" height="78" rx="16" class="p-lockbody"/><rect x="-50" y="-16" width="100" height="78" rx="16" class="p-lockbody-open a-open"/>
        <circle cy="14" r="8" class="p-white"/><rect x="-3" y="16" width="6" height="18" rx="3" class="p-white"/>
      </g>
      <g transform="translate(234 336)">
        <g class="a-locked"><rect x="-50" y="-14" width="100" height="26" rx="13" class="p-ok-soft"/>${T(0, 4, "Locked", "p-s p-b", "middle")}</g>
        <g class="a-unlocked"><rect x="-56" y="-14" width="112" height="26" rx="13" class="p-warn-soft"/>${T(0, 4, "Unlocked", "p-s p-b", "middle")}</g>
      </g>
      ${T(108, 386, "Enter OTP", "p-xs p-mute")}
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${108 + i * 44}" y="396" width="36" height="42" rx="9" class="p-surface p-otp"/>${T(126 + i * 44, 424, "481927"[i], `p-digit a-d${i}`, "middle")}`).join("")}
      <g class="a-verified">${T(108, 462, "✓ OTP verified, lock released", "p-xs p-okt")}</g>
      <rect x="400" y="112" width="380" height="216" rx="12" class="p-panel"/>
      <clipPath id="lm${u}"><rect x="400" y="112" width="380" height="216" rx="12"/></clipPath>
      <g clip-path="url(#lm${u})">
        <rect x="400" y="112" width="380" height="216" class="p-map"/>
        <path d="M400 180H780M400 270H780M500 112V328M640 112V328" class="p-road"/>
        <path d="${route}" class="p-route-bg"/><path d="${route}" pathLength="1" class="p-trail p-trail-slow"/>
        ${[[436, 290], [560, 230], [700, 196], [752, 150]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" class="p-stop a-stop" style="animation-delay:${i * 1.5}s"/>`).join("")}
        <g><rect x="-10" y="-7" width="20" height="14" rx="4" class="p-car"/><animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path="${route}"/></g>
        <g transform="translate(416 128)"><rect width="128" height="30" rx="8" class="p-surface p-shadow"/>${T(12, 19, "ETA 42 min", "p-xs p-b")}${T(116, 19, "62%", "p-xs p-mute", "end")}</g>
      </g>
      <rect x="400" y="344" width="380" height="136" rx="12" class="p-panel"/>
      ${T(416, 368, "Trip timeline", "p-b")}
      <path d="M424 384V462" class="p-line"/>
      <g class="a-step"><rect x="410" y="377" width="362" height="22" rx="7" class="p-sel"/></g>
      ${steps.map(([s, t], i) => `<g transform="translate(424 ${388 + i * 24})"><circle r="5" class="${i < 3 ? "p-ok" : "p-warn"}"/>${T(16, 4, s, "p-xs p-b")}${T(340, 4, t, "p-xs p-mute", "end")}</g>`).join("")}`;
    }
  };
  const mockup = p => `<svg class="pa pa-${p.art}" viewBox="0 0 800 500" aria-hidden="true" focusable="false">${ART[p.art](++uid)}</svg>`;

  /* ================= render ================= */
  const track = document.querySelector("#projectTrack");
  const stackEl = document.querySelector("#projectStack");
  const modal = document.querySelector("#modal");
  if (!track) return;

  const badge = s => s === "live"
    ? `<span class="pj-badge live"><i aria-hidden="true"></i>Live</span>`
    : `<span class="pj-badge internal"><i data-lucide="lock" aria-hidden="true"></i>Internal</span>`;

  const featured = PROJECTS.filter(p => p.featured);
  track.innerHTML = featured.map((p, i) => `
    <article class="project" id="p-${p.id}">
      <div class="tilt">
        <button class="preview" data-open="${p.id}" aria-label="Open case study: ${esc(p.title)}">${mockup(p)}</button>
        <div class="project-body">
          <p class="pj-meta"><span class="pj-num">0${i + 1}</span>${badge(p.status)}<span>${esc(p.domain)}</span></p>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          <ul class="features">${list(p.features)}</ul>
          <ul class="chips">${list(p.stack)}</ul>
          <div class="actions"><button class="btn primary" data-open="${p.id}">View case study</button></div>
        </div>
      </div>
    </article>`).join("");

  /* ---- all projects: one stack of cards that opens a one-line list ---- */
  const count = k => PROJECTS.filter(p => !k || p.status === k).length;
  if (stackEl) {
    stackEl.innerHTML = `
      <button class="pj-stack" type="button" data-list aria-haspopup="dialog">
        <span class="pj-stack-layer l2" aria-hidden="true"></span><span class="pj-stack-layer l1" aria-hidden="true"></span>
        <span class="pj-stack-front">
          <span class="pj-stack-icons" aria-hidden="true">${PROJECTS.slice(0, 6).map(p => `<span class="pj-ico"><i data-lucide="${p.icon}"></i></span>`).join("")}<span class="pj-ico more">+${PROJECTS.length - 6}</span></span>
          <span class="pj-stack-title">${PROJECTS.length} projects</span>
          <span class="pj-stack-meta">${badge("live")} ${count("live")} live with customers <span aria-hidden="true">·</span> ${badge("internal")} ${count("internal")} internal platforms</span>
          <span class="pj-stack-cta">View all projects <span aria-hidden="true">→</span></span>
        </span>
      </button>`;
  }

  /* mockups only animate while visible, and stay still for reduced motion */
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const play = (svg, on) => {
    svg.classList.toggle("on", on);
    try { on ? svg.unpauseAnimations() : svg.pauseAnimations(); } catch {}
  };
  const still = svg => { try { svg.pauseAnimations(); svg.setCurrentTime(4); } catch {} };
  const io = !reduced && "IntersectionObserver" in window
    ? new IntersectionObserver(es => es.forEach(e => play(e.target, e.isIntersecting)), { rootMargin: "80px" }) : null;
  track.querySelectorAll(".pa").forEach(svg => reduced ? still(svg) : io ? io.observe(svg) : play(svg, true));
  document.addEventListener("visibilitychange", () => {
    if (reduced) return;
    document.querySelectorAll(".pa.on").forEach(svg => { try { document.hidden ? svg.pauseAnimations() : svg.unpauseAnimations(); } catch {} });
  });

  /* Native <dialog> gives focus trapping, Esc and focus return.
     One dialog, two views: the one-line project list, and a single project. */
  const content = modal.querySelector(".modal-content");
  let filter = "", fromList = false, lastId = "";
  const icons = () => { try { window.lucide?.createIcons(); } catch {} };
  const open = () => { if (!modal.open) { modal.showModal(); window.lenis?.stop(); document.documentElement.classList.add("locked"); } modal.scrollTop = 0; };

  const showList = () => {
    fromList = true;
    const tabs = [["All", ""], ["Live", "live"], ["Internal", "internal"]].map(([l, k]) =>
      `<button class="filter" type="button" data-filter="${k}" aria-pressed="${filter === k}">${l} <span class="pj-count">${count(k)}</span></button>`).join("");
    const groups = GROUPS.filter(g => !filter || g.key === filter).map(g => `
      <section class="pj-list-group" aria-labelledby="lg-${g.key}">
        <h4 id="lg-${g.key}">${g.title} <span class="pj-count">${count(g.key)}</span></h4>
        <ul class="pj-list">${PROJECTS.filter(p => p.status === g.key).map(p => `
          <li><button class="pj-row" type="button" data-view="${p.id}">
            <span class="pj-ico"><i data-lucide="${p.icon}" aria-hidden="true"></i></span>
            <span class="pj-row-title">${esc(p.title)}${p.featured ? ` <span class="pj-star">Featured</span>` : ""}</span>
            <span class="pj-row-domain">${esc(p.domain)}</span>
            <span class="pj-row-go" aria-hidden="true">›</span>
          </button></li>`).join("")}
        </ul>
      </section>`).join("");
    content.innerHTML = `
      <h3 id="modalTitle" class="pj-list-title">All projects</h3>
      <p class="note">${count("live")} live with customers and ${count("internal")} internal platforms.</p>
      <div class="filters pj-list-tabs" role="group" aria-label="Filter projects">${tabs}</div>
      ${groups}`;
    icons(); open();
    (content.querySelector(`[data-view="${lastId}"]`) || content.querySelector(".filter[aria-pressed=true]")).focus();
  };

  const showProject = (id, viaList) => {
    const p = PROJECTS.find(x => x.id === id); if (!p) return;
    fromList = viaList; lastId = id;
    const back = viaList ? `<button class="pj-back" type="button" data-list>← All projects</button>` : "";
    content.innerHTML = p.art ? `
      ${back}
      <div class="pa-frame">${mockup(p)}</div>
      <p class="note">Animated design mockup with sample data. Client names and real data are kept private.</p>
      <p class="pj-meta">${badge(p.status)}<span>${esc(p.domain)}</span></p>
      <h3 id="modalTitle">${esc(p.title)}</h3><p>${esc(p.description)}</p>
      <h4>Problem</h4><p>${esc(p.problem)}</p><h4>Solution</h4><p>${esc(p.solution)}</p>
      <h4>Key features</h4><ul class="features">${list(p.features)}</ul>
      <h4>Technology</h4><ul class="chips">${list(p.stack)}</ul>` : `
      ${back}
      <div class="pj-detail">
        <span class="pj-ico lg"><i data-lucide="${p.icon}" aria-hidden="true"></i></span>
        <p class="pj-meta">${badge(p.status)}<span>${esc(p.domain)}</span></p>
        <h3 id="modalTitle">${esc(p.title)}</h3>
        <p class="pj-detail-text">${esc(p.description)}</p>
        <h4>Technology</h4><ul class="chips">${list(p.stack)}</ul>
        <p class="note">${p.status === "live" ? "Live with a customer." : "Used by internal teams."}</p>
      </div>`;
    const svg = content.querySelector(".pa");
    if (svg) reduced ? still(svg) : play(svg, true);
    icons(); open();
    (content.querySelector(".pj-back") || modal.querySelector("[data-close]")).focus();
  };

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-open],[data-list],[data-view],[data-filter]");
    if (t?.dataset.open) showProject(t.dataset.open, false);
    else if (t?.hasAttribute("data-list")) showList();
    else if (t?.dataset.view) showProject(t.dataset.view, true);
    else if (t && t.dataset.filter !== undefined) { filter = t.dataset.filter; lastId = ""; showList(); content.querySelector(`[data-filter="${filter}"]`).focus(); }
    if (e.target === modal || e.target.closest("[data-close]")) modal.close();
  });
  /* Esc inside a project opened from the list goes back to the list first */
  modal.addEventListener("cancel", e => { if (fromList && content.querySelector(".pj-back")) { e.preventDefault(); showList(); } });
  modal.addEventListener("close", () => { window.lenis?.start(); document.documentElement.classList.remove("locked"); filter = ""; lastId = ""; fromList = false; });

  if (matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) {
    track.querySelectorAll(".tilt").forEach(el => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(1200px) rotateY(${(x - .5) * 3}deg) rotateX(${(.5 - y) * 3}deg)`;
        el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%");
      });
      el.addEventListener("pointerleave", () => el.style.transform = "");
    });
  }
})();
