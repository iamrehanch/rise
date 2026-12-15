/* Renders shared header/footer, page content and animated research graphics from data.js.
   You normally never need to edit this file — change data.js instead. */
(function () {
  const page = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const initials = (n) => n.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const ext = (href, text, cls = "") => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${text}</a>`;
  const deptUni = () => [LAB.department, LAB.university].filter(Boolean).map(esc).join(", ");
  const REDUCED = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Data helpers ---------- */
  const published = (p) => !p.status || !/review|progress/i.test(p.status);
  const journals = PUBLICATIONS.filter((p) => p.type === "journal");
  const conferences = PUBLICATIONS.filter((p) => p.type === "conference");
  const patents = PUBLICATIONS.filter((p) => p.type === "patent");
  const defaultStats = [
    { value: journals.filter(published).length, label: "Journal articles" },
    { value: conferences.length, label: "Conference papers" },
  ];
  const STATS = LAB.stats && LAB.stats.length ? LAB.stats : defaultStats;

  /* ---------- Header ---------- */
  const NAV = [
    ["index.html", "Home", "home"],
    ["news.html", "News", "news"],
    ["professor.html", "Professor", "professor"],
    ["people.html", "People", "people"],
    ["research.html", "Research", "research"],
    ["publications.html", "Publications", "publications"],
    ["contact.html", "Contact", "contact"],
  ];
  const brandMark = `<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="bm" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#22d3ee"/><stop offset=".5" stop-color="#8b5cf6"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="#0b1530"/><path d="M7 29 H33" stroke="#475569" stroke-width="1.6" stroke-linecap="round"/><path d="M8 27 L15 21 L21 24 L31 11" fill="none" stroke="url(#bm)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 11 H31 V17" fill="none" stroke="#ec4899" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="15" cy="21" r="2.2" fill="#fff"/><circle cx="21" cy="24" r="2.2" fill="#fff"/></svg>`;
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap header-inner">
      <a class="brand" href="index.html" aria-label="${esc(LAB.shortName)} home">
        <span class="brand-mark">${brandMark}</span>
        <span class="brand-text"><strong>${esc(LAB.shortName)}</strong><small>${esc(LAB.university)}</small></span>
      </a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span></span><span></span><span></span></button>
      <nav id="site-nav" class="site-nav">
        ${NAV.map(([h, l, k]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ""}>${l}</a>`).join("")}
      </nav>
    </div>`;
  document.body.prepend(header);
  const toggle = $(".nav-toggle", header);
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  /* ---------- Footer ---------- */
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap footer-inner">
      <div>
        <strong>${esc(LAB.name)}</strong>
        <div class="muted">${esc(LAB.nameKo)}</div>
        <div class="muted">${deptUni()}</div>
      </div>
      <div class="footer-contact">
        <div>${esc(LAB.address)}</div>
        <a href="mailto:${esc(LAB.email)}">${esc(LAB.email)}</a>
        <div class="footer-links">
          ${PI.links.scholar ? ext(PI.links.scholar, "Google Scholar") : ""}
          ${PI.links.orcid ? ext(PI.links.orcid, "ORCID") : ""}
          ${PI.links.linkedin ? ext(PI.links.linkedin, "LinkedIn") : ""}
        </div>
      </div>
    </div>
    <div class="wrap copyright">© ${new Date().getFullYear()} ${esc(LAB.shortName)}, ${esc(LAB.university)}. All rights reserved.</div>`;
  document.body.append(footer);

  /* ---------- Building blocks ---------- */
  const avatar = (src, name, cls = "") =>
    `<div class="avatar ${cls}" data-initials="${initials(name)}"><img src="${esc(src)}" alt="Photo of ${esc(name)}" loading="lazy" onerror="this.parentNode.classList.add('noimg');this.remove()"></div>`;

  const highlight = (authors) =>
    esc(authors)
      .split(", ")
      .map((a) => (a === PI.name ? `<strong class="me">${a}</strong>` : LAB_MEMBERS.includes(a) ? `<span class="member">${a}</span>` : a))
      .join(", ");

  const pubLink = (p) => (p.doi ? `https://doi.org/${p.doi}` : p.url || "");

  const pubItem = (p, opts = {}) => {
    const href = pubLink(p);
    const statusCls = p.status ? (/registered/i.test(p.status) ? "ok" : /accepted/i.test(p.status) ? "ok2" : "wait") : "";
    return `
    <li class="pub" data-type="${p.type}">
      ${opts.noId ? "" : `<span class="pub-id">${esc(p.id || "")}</span>`}
      <div class="pub-body">
        <div class="pub-title">${href ? ext(href, esc(p.title)) : esc(p.title)}</div>
        <div class="pub-authors">${highlight(p.authors)}</div>
        <div class="pub-venue"><em>${esc(p.venue)}</em>${p.detail ? `, ${esc(p.detail)}` : ""}, ${p.year}</div>
        <div class="badges">
          ${p.award ? `<span class="badge award">★ ${esc(p.award)}</span>` : ""}
          ${p.status ? `<span class="badge ${statusCls}">${esc(p.status)}</span>` : ""}
          ${p.metrics ? `<span class="badge metric">${esc(p.metrics)}</span>` : ""}
          ${p.doi ? ext(href, "DOI", "badge link") : href ? ext(href, "Link", "badge link") : ""}
        </div>
      </div>
    </li>`;
  };

  const newsList = (items) =>
    `<ul class="news-list">${items
      .map((n) => `<li><time>${esc(n.date)}</time><div>${n.tag ? `<span class="tag tag-${n.tag.toLowerCase()}">${esc(n.tag)}</span>` : ""}<span>${n.text}</span></div></li>`)
      .join("")}</ul>`;

  /* ---------- Research illustrations (inline SVG) ---------- */
  let uid = 0;
  const T9 = 'font-family="Inter,sans-serif" font-weight="700"';
  const ART = {
    phm(id) {
      return `<rect width="320" height="150" fill="url(#bg${id})"/>
        <g stroke="#cfe0ff" stroke-width="7" stroke-linecap="round" fill="none"><path d="M60 128 L78 82 L128 60"/><path d="M128 60 L150 84"/></g>
        <rect x="40" y="126" width="56" height="10" rx="3" fill="#2a3f73"/>
        <circle cx="78" cy="82" r="7" fill="#0b1530" stroke="#22d3ee" stroke-width="2.5"/>
        <circle cx="128" cy="60" r="7" fill="#0b1530" stroke="#ec4899" stroke-width="2.5"/>
        <circle cx="128" cy="60" r="15" fill="none" stroke="#ec4899" stroke-opacity=".5"><animate attributeName="r" values="9;22" dur="1.6s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values=".7;0" dur="1.6s" repeatCount="indefinite"/></circle>
        <path d="M150 84 l8 6 M150 84 l2 10" stroke="#cfe0ff" stroke-width="3" stroke-linecap="round"/>
        <path d="M180 100 h18 l6 -10 l6 14 l6 -8 h10 l4 -34 l5 58 l5 -44 l4 24 h10 l6 -8 l6 10 h22" fill="none" stroke="#22d3ee" stroke-width="2"/>
        <rect x="220" y="56" width="36" height="72" fill="#ec4899" opacity=".14" rx="4"/>
        <text x="238" y="50" fill="#f9a8d4" font-size="9" ${T9} text-anchor="middle">ANOMALY</text>`;
    },
    fusion(id) {
      const s = [["#22d3ee", 30, "CAM"], ["#8b5cf6", 75, "IMU"], ["#ec4899", 120, "MIC"]];
      return `<rect width="320" height="150" fill="url(#bg${id})"/>
        ${s.map(([c, y, t], i) => `<rect x="24" y="${y - 14}" width="54" height="28" rx="7" fill="#132650" stroke="${c}" stroke-width="1.5"/><text x="51" y="${y + 4}" fill="#e2e8f0" font-size="10" ${T9} text-anchor="middle">${t}</text>
          <path d="M78 ${y} C 130 ${y}, 140 75, 182 75" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="4 5"><animate attributeName="stroke-dashoffset" values="18;0" dur="${0.9 + i * 0.2}s" repeatCount="indefinite"/></path>`).join("")}
        <rect x="182" y="45" width="60" height="60" rx="10" fill="#0b1530" stroke="url(#gr${id})" stroke-width="2.5"/>
        ${[0, 1, 2, 3].map((i) => `<path d="M${194 + i * 12} 45 v-8 M${194 + i * 12} 105 v8 M182 ${57 + i * 12} h-8 M242 ${57 + i * 12} h8" stroke="#64748b" stroke-width="2"/>`).join("")}
        <text x="212" y="80" fill="#fff" font-size="12" font-family="Inter,sans-serif" font-weight="800" text-anchor="middle">EDGE</text>
        <path d="M250 75 h28" stroke="#22d3ee" stroke-width="2"/><circle cx="290" cy="75" r="11" fill="#10b981"/><path d="M285 75 l4 4 l7 -8" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    },
    efficient(id) {
      const big = [5, 7, 7, 5], small = [3, 4, 3];
      const layer = (n, x, spread, r, c) => Array.from({ length: n }, (_, i) => [x, 72 + (i - (n - 1) / 2) * spread, r, c]);
      const T = big.map((n, i) => layer(n, 40 + i * 32, 15, 4.5, "#8b5cf6"));
      const S = small.map((n, i) => layer(n, 220 + i * 32, 18, 5, "#22d3ee"));
      const edges = (L) => L.slice(0, -1).map((a, i) => a.map(([x1, y1]) => L[i + 1].map(([x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`).join("")).join("")).join("");
      const nodes = (L) => L.flat().map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("");
      return `<rect width="320" height="150" fill="url(#bg${id})"/>
        <g stroke="#8b5cf6" stroke-opacity=".25" stroke-width="1">${edges(T)}</g>${nodes(T)}
        <g stroke="#22d3ee" stroke-opacity=".35" stroke-width="1">${edges(S)}</g>${nodes(S)}
        <path d="M150 72 h46" stroke="url(#gr${id})" stroke-width="3" stroke-dasharray="6 6"><animate attributeName="stroke-dashoffset" values="24;0" dur="1s" repeatCount="indefinite"/></path><path d="M192 66 l8 6 l-8 6" fill="none" stroke="#ec4899" stroke-width="3" stroke-linecap="round"/>
        <text x="88" y="140" fill="#c4b5fd" font-size="9.5" ${T9} text-anchor="middle">TEACHER</text>
        <text x="252" y="140" fill="#67e8f9" font-size="9.5" ${T9} text-anchor="middle">STUDENT</text>
        <text x="173" y="60" fill="#f9a8d4" font-size="8.5" font-family="Inter,sans-serif" text-anchor="middle">distil</text>`;
    },
    agri(id) {
      let out = `<rect width="320" height="150" fill="url(#soil${id})"/>`;
      const plants = [];
      [40, 85, 128].forEach((y, r) => { for (let x = 26 + (r % 2) * 18; x < 320; x += 46) plants.push([x, y, 1]); });
      [[60, 62], [150, 108], [205, 60], [262, 106], [118, 18], [300, 40]].forEach(([x, y]) => plants.push([x, y, 0]));
      plants.forEach(([x, y, crop]) => {
        if (crop) out += Array.from({ length: 6 }, (_, k) => `<ellipse cx="${x}" cy="${y - 7}" rx="3.6" ry="8" fill="${k % 2 ? "#4ade80" : "#22c55e"}" transform="rotate(${k * 60} ${x} ${y})"/>`).join("") + `<circle cx="${x}" cy="${y}" r="3" fill="#15803d"/>`;
        else out += Array.from({ length: 7 }, (_, k) => `<line x1="${x}" y1="${y}" x2="${(x + 9 * Math.cos(k * 0.9)).toFixed(1)}" y2="${(y + 9 * Math.sin(k * 0.9)).toFixed(1)}" stroke="#bef264" stroke-width="1.8" stroke-linecap="round"/>`).join("");
      });
      out += `<clipPath id="cl${id}"><rect x="0" y="0" width="160" height="150"><animate attributeName="width" values="0;320;320" keyTimes="0;.75;1" dur="5s" repeatCount="indefinite"/></rect></clipPath><g clip-path="url(#cl${id})"><rect width="320" height="150" fill="#0b1530" opacity=".35"/>`;
      plants.forEach(([x, y, crop]) => {
        out += crop ? `<circle cx="${x}" cy="${y}" r="12" fill="#10b981" opacity=".7"/>` : `<circle cx="${x}" cy="${y}" r="10" fill="#ec4899" opacity=".8"/><rect x="${x - 13}" y="${y - 13}" width="26" height="26" fill="none" stroke="#f9a8d4" stroke-width="1.2"/>`;
      });
      out += `</g><rect x="0" y="0" width="2" height="150" fill="#22d3ee"><animate attributeName="x" values="0;320;320" keyTimes="0;.75;1" dur="5s" repeatCount="indefinite"/></rect>`;
      return out;
    },
    medical(id) {
      const cells = [[60, 50, 16], [110, 95, 20], [160, 42, 14], [210, 92, 18], [262, 52, 15], [95, 26, 9], [240, 128, 10], [40, 110, 12], [290, 105, 11]];
      return `<rect width="320" height="150" fill="url(#bg${id})"/>
        <circle cx="160" cy="75" r="70" fill="none" stroke="#334a80" stroke-width="1.2"/>
        ${cells.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1e3a6e" stroke="#93c5fd" stroke-opacity=".6"/><circle cx="${x + r * 0.2}" cy="${y - r * 0.15}" r="${r * 0.38}" fill="#8b5cf6" opacity=".7"/>`).join("")}
        <circle cx="210" cy="92" r="30" fill="url(#heat${id})"><animate attributeName="r" values="26;34;26" dur="2.4s" repeatCount="indefinite"/></circle>
        <circle cx="110" cy="95" r="26" fill="url(#heat${id})" opacity=".7"><animate attributeName="opacity" values=".4;.8;.4" dur="2.4s" repeatCount="indefinite"/></circle>
        <rect x="178" y="60" width="64" height="64" fill="none" stroke="#22d3ee" stroke-width="1.6" stroke-dasharray="4 3"/>
        <text x="180" y="55" fill="#67e8f9" font-size="9" ${T9}>lesion</text>`;
    },
    vision(id) {
      return `<rect width="320" height="150" fill="url(#bg${id})"/>
        <path d="M0 150 L120 72 L200 72 L320 150 Z" fill="#132650"/>
        ${[0, 1, 2, 3, 4].map((i) => `<path d="M${160 + (i - 2) * 16} 72 L${160 + (i - 2) * 80} 150" stroke="#2a4282"/>`).join("")}
        ${[84, 100, 122].map((y) => `<path d="M${160 - (y - 60) * 1.4} ${y} H${160 + (y - 60) * 1.4}" stroke="#2a4282"/>`).join("")}
        <rect x="58" y="80" width="44" height="50" rx="4" fill="#10b981" fill-opacity=".35" stroke="#34d399"/><text x="60" y="76" fill="#6ee7b7" font-size="9" ${T9}>robot</text>
        <rect x="206" y="88" width="34" height="34" rx="4" fill="#ec4899" fill-opacity=".3" stroke="#f472b6"/><text x="206" y="84" fill="#f9a8d4" font-size="9" ${T9}>obstacle</text>
        <rect x="140" y="84" width="40" height="22" rx="3" fill="#8b5cf6" fill-opacity=".35" stroke="#a78bfa"/><text x="142" y="80" fill="#c4b5fd" font-size="9" ${T9}>part</text>
        <g transform="translate(160 30)"><path d="M-30 0 Q0 -22 30 0 Q0 22 -30 0Z" fill="#0b1530" stroke="#e2e8f0" stroke-width="2"/><circle r="9" fill="url(#gr${id})"/><circle r="3.5" fill="#0b1530"/></g>
        <path d="M160 40 L80 80 M160 40 L223 88 M160 40 L160 84" stroke="#22d3ee" stroke-opacity=".55" stroke-dasharray="3 4"><animate attributeName="stroke-dashoffset" values="14;0" dur="1s" repeatCount="indefinite"/></path>`;
    },
  };
  const art = (key) => {
    const id = ++uid;
    return `<svg class="art" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
      <linearGradient id="bg${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1530"/><stop offset="1" stop-color="#1a2f66"/></linearGradient>
      <linearGradient id="gr${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22d3ee"/><stop offset=".5" stop-color="#8b5cf6"/><stop offset="1" stop-color="#ec4899"/></linearGradient>
      <radialGradient id="heat${id}"><stop offset="0" stop-color="#ef4444" stop-opacity=".9"/><stop offset=".45" stop-color="#facc15" stop-opacity=".55"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>
      <radialGradient id="soil${id}" cx=".3" cy=".2" r="1"><stop offset="0" stop-color="#6b4a33"/><stop offset="1" stop-color="#2e2018"/></radialGradient>
      </defs>${(ART[key] || ART.vision)(id)}</svg>`;
  };

  const recruiting = () =>
    RECRUITING.open
      ? `<aside class="recruit"><div><strong>Join us.</strong> ${esc(RECRUITING.text)} <a href="mailto:${esc(LAB.email)}">${esc(LAB.email)}</a>.</div><a class="btn primary" href="mailto:${esc(LAB.email)}?subject=Application%20to%20${encodeURIComponent(LAB.shortName)}">Apply by email</a></aside>`
      : "";

  const pageHead = (title, sub = "") =>
    `<section class="page-head"><canvas class="net-bg" aria-hidden="true"></canvas><div class="wrap"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div></section>`;

  const statsDl = (cls) => `<dl class="${cls}">${STATS.map((s) => `<div><dt>${esc(s.value)}</dt><dd>${esc(s.label)}</dd></div>`).join("")}</dl>`;

  const main = $("main");

  /* ---------- Pages ---------- */
  const pages = {
    home() {
      const [first, ...rest] = LAB.shortName.split(" ");
      main.innerHTML = `
        <section class="hero">
          <canvas class="net-bg" aria-hidden="true"></canvas>
          <div class="wrap hero-grid">
            <div class="hero-copy">
              <p class="eyebrow">${LAB.department ? `${esc(LAB.department)} · ` : ""}${esc(LAB.university)} · Seoul</p>
              <h1><span class="grad">${esc(first)}</span> ${esc(rest.join(" "))}</h1>
              <p class="hero-full">${esc(LAB.name)}</p>
              <p class="hero-ko">${esc(LAB.nameKo)}</p>
              <p class="hero-tag">${esc(LAB.tagline)}</p>
              <div class="hero-actions">
                <a class="btn primary" href="research.html">Explore our research</a>
                <a class="btn ghost" href="contact.html">Join the lab</a>
              </div>
              ${statsDl("stats")}
              ${LAB.statsNote ? `<p class="stats-note">${esc(LAB.statsNote)}</p>` : ""}
            </div>
            <div class="console" aria-hidden="true">
              <figure class="tile"><canvas data-demo="arm"></canvas><figcaption><i class="dot c1"></i>Robot PHM · joint health</figcaption></figure>
              <figure class="tile"><canvas data-demo="signal"></canvas><figcaption><i class="dot c3"></i>Vibration · anomaly score</figcaption></figure>
              <figure class="tile"><canvas data-demo="seg"></canvas><figcaption><i class="dot c2"></i>Crop / weed segmentation</figcaption></figure>
              <figure class="tile"><canvas data-demo="leaf"></canvas><figcaption><i class="dot c4"></i>Disease attention map</figcaption></figure>
            </div>
          </div>
        </section>

        <section class="wrap section">
          <div class="two-col">
            <div>
              <p class="kicker">About the lab</p>
              <h2>Welcome</h2>
              <p class="lead">${esc(LAB.welcome)}</p>
              <p class="ko">${esc(LAB.welcomeKo)}</p>
            </div>
            <aside>
              <a class="pi-card" href="professor.html">
                ${avatar(PI.photo, PI.name, "lg")}
                <div>
                  <div class="pi-name">Prof. ${esc(PI.name)}</div>
                  <div class="muted">${esc(PI.title)} · ${esc(PI.role)}</div>
                  <span class="mail">${esc(LAB.email)}</span>
                  <span class="more">View profile →</span>
                </div>
              </a>
              ${PI.service && PI.service.length ? `<div class="highlights">
                <p class="kicker">Editorial work</p>
                ${PI.service.map((s) => `<div class="hl"><span class="hl-year">◆</span><span>${esc(s.text)}</span></div>`).join("")}
              </div>` : ""}
            </aside>
          </div>
        </section>

        <section class="band">
          <div class="wrap section">
            <p class="kicker">What we do</p>
            <h2>Research Focus</h2>
            <div class="cards">${RESEARCH.map((r) => `
              <a class="card art-card${r.current ? " featured" : ""}" href="research.html#${r.id}">
                <div class="art-wrap">${art(r.art)}${r.current ? `<span class="badge award">Current focus</span>` : ""}</div>
                <div class="card-body"><h3>${esc(r.title)}</h3><p>${esc(r.summary)}</p></div>
              </a>`).join("")}
            </div>
          </div>
        </section>

        <section class="wrap section two-col">
          <div>
            <div class="section-head"><h2>News</h2><a class="more" href="news.html">All news →</a></div>
            ${newsList(NEWS.slice(0, 5))}
          </div>
          <div>
            <div class="section-head"><h2>Recent Publications</h2><a class="more" href="publications.html">All →</a></div>
            <ol class="pubs compact">${journals.filter(published).slice(0, 4).map((p) => pubItem(p, { noId: true })).join("")}</ol>
          </div>
        </section>
        <section class="wrap section pt0">${recruiting()}</section>`;
    },

    news() {
      main.innerHTML = pageHead("News", "Publications, talks and lab updates.") + `<section class="wrap section narrow">${newsList(NEWS)}</section>`;
    },

    professor() {
      const tl = (items, fn) => (items && items.length ? `<ul class="timeline">${items.map(fn).join("")}</ul>` : "");
      const block = (title, html, cls = "") => (html ? `<section class="cv-block ${cls}"><h2>${title}</h2>${html}</section>` : "");
      const L = PI.links;
      const links = [
        L.scholar && ext(L.scholar, "Google Scholar", "btn ghost sm"),
        L.orcid && ext(L.orcid, "ORCID", "btn ghost sm"),
        L.linkedin && ext(L.linkedin, "LinkedIn", "btn ghost sm"),
        `<a class="btn ghost sm" href="publications.html">Publications</a>`,
      ].filter(Boolean).join("");
      main.innerHTML = pageHead("Professor") + `
        <section class="wrap section">
          <div class="pi-profile">
            ${avatar(PI.photo, PI.name, "xl")}
            <div>
              <h2 class="pi-big">Prof. ${esc(PI.name)}</h2>
              <p class="pi-title">${esc(PI.title)} · ${esc(PI.role)}</p>
              <p class="muted">${esc(PI.degree)}<br>${LAB.department ? `${esc(LAB.department)}<br>` : ""}${esc(LAB.university)}, ${esc(LAB.address)}</p>
              <p><a href="mailto:${esc(LAB.email)}">${esc(LAB.email)}</a>${LAB.office ? ` · ${esc(LAB.office)}` : ""}</p>
              <div class="link-row">${links}</div>
            </div>
          </div>
          <p class="bio">${esc(PI.bio)}</p>
          ${statsDl("mini-stats")}
          ${block("Research Interests", `<ul class="chips">${PI.interests.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`, "full")}
          <div class="cv-grid">
            ${block("Education", tl(PI.education, (e) => `<li><time>${esc(e.year)}</time><div><strong>${esc(e.degree)}</strong><span>${esc(e.school)}</span>${e.note ? `<small>${esc(e.note)}</small>` : ""}</div></li>`))}
            ${block("Experience", tl(PI.experience, (e) => `<li><time>${esc(e.year)}</time><div><strong>${esc(e.position)}</strong><span>${esc(e.place)}</span></div></li>`))}
            ${block("Honours & Scholarships", tl(PI.awards, (e) => `<li><time>${esc(e.year)}</time><div>${esc(e.text)}${e.link ? ` ${ext(e.link, "Certificate", "inline-link")}` : ""}</div></li>`))}
            ${block("Editorial Work", tl(PI.service, (e) => `<li><time>${esc(e.year)}</time><div>${esc(e.text)}</div></li>`))}
          </div>
          ${PI.skills && PI.skills.length ? block("Technical Skills", `<ul class="chips">${PI.skills.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`, "full") : ""}
          ${patents.length ? block("Patents", `<ol class="pubs">${patents.map((p) => pubItem(p)).join("")}</ol>`, "full") : ""}
        </section>`;
    },

    people() {
      const order = ["postdoc", "phd", "ms", "undergrad"];
      const LABEL = { postdoc: "Postdoctoral Researcher", phd: "Ph.D. Student", ms: "M.S. Student", undergrad: "Undergraduate Researcher" };
      const GROUP = { postdoc: "Postdoctoral Researchers", phd: "Ph.D. Students", ms: "M.S. Students", undergrad: "Undergraduate Researchers" };
      const ALUM = { postdoc: "Postdoctoral Alumni", phd: "Ph.D. Alumni", ms: "M.S. Alumni", undergrad: "Undergraduate Alumni" };
      const papers = (name) => PUBLICATIONS.filter((p) => p.authors.split(", ").includes(name) && p.type !== "patent").length;
      const person = (p) => {
        const n = papers(p.name);
        return `
        <article class="person">
          ${avatar(p.photo, p.name)}
          <h3>${esc(p.name)}</h3>
          <div class="degree">${(p.status === "current" ? "" : "Former ") + LABEL[p.group]}${p.since ? ` · since ${esc(p.since)}` : ""}</div>
          ${p.topic ? `<p>${esc(p.topic)}</p>` : ""}
          ${n ? `<a class="pcount" href="publications.html?q=${encodeURIComponent(p.name)}">${n} paper${n > 1 ? "s" : ""} with the lab →</a>` : ""}
          ${p.now ? `<p class="muted">Now: ${esc(p.now)}</p>` : ""}
          ${p.email ? `<a class="pmail" href="mailto:${esc(p.email)}">${esc(p.email)}</a>` : ""}
        </article>`;
      };
      const groups = (status, labels) =>
        order.map((g) => {
          const ps = PEOPLE.filter((p) => p.status === status && p.group === g);
          return ps.length ? `<section class="people-group"><h3 class="group-title">${labels[g]}</h3><div class="people-grid">${ps.map(person).join("")}</div></section>` : "";
        }).join("");
      const alumni = groups("alumni", ALUM);
      main.innerHTML = pageHead("People", `Members of the ${esc(LAB.shortName)}, organised by degree.`) + `
        <section class="wrap section">
          <h2>Principal Investigator</h2>
          <a class="pi-card wide" href="professor.html">
            ${avatar(PI.photo, PI.name, "lg")}
            <div><div class="pi-name">Prof. ${esc(PI.name)}</div><div class="muted">${esc(PI.title)} · ${deptUni()}</div><span class="more">View profile →</span></div>
          </a>
          <h2 class="mt">Current Members</h2>${groups("current", GROUP)}
          ${alumni ? `<h2 class="mt">Alumni</h2>${alumni}` : ""}
        </section>
        <section class="wrap section pt0">${recruiting()}</section>`;
    },

    research() {
      main.innerHTML = pageHead("Research", esc(LAB.tagline)) + `
        <section class="wrap section">
          <nav class="topic-nav">${RESEARCH.map((r) => `<a href="#${r.id}">${esc(r.title)}</a>`).join("")}</nav>
          ${RESEARCH.map((r) => {
            const rel = PUBLICATIONS.filter((p) => (p.tags || []).includes(r.id));
            const sel = [...rel.filter((p) => p.type === "journal" && published(p)), ...rel.filter((p) => p.type !== "journal" || !published(p))].slice(0, 4);
            const counts = ["journal", "conference", "patent"].map((t) => [t, rel.filter((p) => p.type === t).length]).filter(([, n]) => n);
            return `<article class="topic" id="${r.id}">
              <div class="topic-art">${art(r.art)}</div>
              <div>
                ${r.current ? `<span class="badge award">Current focus</span>` : ""}
                <h2>${esc(r.title)}</h2>
                <p class="lead">${esc(r.summary)}</p>
                <ul class="chips">${r.keywords.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>
                ${counts.length ? `<p class="muted small">${counts.map(([t, n]) => `${n} ${t === "journal" ? "journal article" : t === "conference" ? "conference paper" : "patent"}${n > 1 ? "s" : ""}`).join(" · ")}</p>` : `<p class="muted small">New direction of the lab — first results coming soon.</p>`}
                ${sel.length ? `<h4>Selected outputs</h4><ol class="pubs compact">${sel.map((p) => pubItem(p, { noId: true })).join("")}</ol>` : ""}
              </div></article>`;
          }).join("")}
        </section>`;
    },

    publications() {
      const types = [["all", "All", PUBLICATIONS.length], ["journal", "Journals", journals.length], ["conference", "Conferences", conferences.length], ["patent", "Patents", patents.length]].filter(([, , n]) => n);
      const years = [...new Set(PUBLICATIONS.map((p) => p.year))].sort((a, b) => b - a);
      const order = { journal: 0, conference: 1, patent: 2 };
      main.innerHTML = pageHead("Publications", `<strong class="me">Bold</strong> = Prof. ${esc(PI.name)} · <span class="member">underlined</span> = lab members · J = journal, C = conference`) + `
        <section class="wrap section">
          <div class="filters">
            <div class="seg" role="tablist">${types.map(([t, l, n], i) => `<button data-type="${t}" ${i === 0 ? 'class="on"' : ""}>${l} <span>${n}</span></button>`).join("")}</div>
            <input type="search" id="pub-q" placeholder="Search title, author, venue…" aria-label="Search publications">
          </div>
          <div id="pub-list">${years.map((y) => `<section class="year"><h2>${y}</h2><ol class="pubs">${PUBLICATIONS.filter((p) => p.year === y).sort((a, b) => order[a.type] - order[b.type]).map((p) => pubItem(p)).join("")}</ol></section>`).join("")}</div>
          <p id="pub-empty" class="muted" hidden>No matching publications.</p>
          ${PI.links.scholar ? `<p class="muted small">For citation metrics see ${ext(PI.links.scholar, "Google Scholar")}.</p>` : ""}
        </section>`;
      let type = "all";
      const q = $("#pub-q");
      const apply = () => {
        const s = q.value.trim().toLowerCase();
        let any = false;
        main.querySelectorAll(".year").forEach((sec) => {
          let shown = 0;
          sec.querySelectorAll(".pub").forEach((li) => {
            const ok = (type === "all" || li.dataset.type === type) && (!s || li.textContent.toLowerCase().includes(s));
            li.hidden = !ok;
            shown += ok;
          });
          sec.hidden = !shown;
          any ||= shown > 0;
        });
        $("#pub-empty").hidden = any;
      };
      main.querySelectorAll(".seg button").forEach((b) =>
        b.addEventListener("click", () => {
          main.querySelectorAll(".seg button").forEach((x) => x.classList.toggle("on", x === b));
          type = b.dataset.type;
          apply();
        })
      );
      q.addEventListener("input", apply);
      const pre = new URLSearchParams(location.search).get("q");
      if (pre) { q.value = pre; apply(); }
    },

    contact() {
      main.innerHTML = pageHead("Contact") + `
        <section class="wrap section two-col">
          <div class="contact-card">
            <h2>${esc(LAB.name)}</h2>
            <p class="muted">${esc(LAB.nameKo)}</p>
            <dl class="kv">
              <dt>Professor</dt><dd>Prof. ${esc(PI.name)}</dd>
              <dt>Email</dt><dd><a href="mailto:${esc(LAB.email)}">${esc(LAB.email)}</a></dd>
              ${LAB.office ? `<dt>Office</dt><dd>${esc(LAB.office)}</dd>` : ""}
              <dt>Address</dt><dd>${LAB.department ? `${esc(LAB.department)}<br>` : ""}${esc(LAB.university)}<br>${esc(LAB.address)}</dd>
              <dt>주소</dt><dd>${esc(LAB.addressKo)}</dd>
            </dl>
          </div>
          <iframe class="map" title="Map of Dongguk University" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent("Dongguk University Seoul")}&z=15&output=embed"></iframe>
        </section>
        <section class="wrap section pt0">${recruiting()}</section>`;
    },
  };

  (pages[page] || (() => {}))();

  /* =====================================================================
     Animated research graphics (canvas). Pauses when off-screen and
     shows a still frame for visitors who prefer reduced motion.
     ===================================================================== */
  const SPEC = ["#22d3ee", "#8b5cf6", "#ec4899"];
  const fit = (cv) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return null;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const c = cv.getContext("2d");
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { c, w, h };
  };
  const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const anomalyAt = (t) => { const m = t % 9; return m > 5.2 && m < 7 ? Math.sin(((m - 5.2) / 1.8) * Math.PI) : 0; };

  /* Background: drifting network of "neurons" in spectrum colours */
  const makeNet = (cv) => {
    const R = rng(7), pts = Array.from({ length: 70 }, () => ({ x: R(), y: R(), vx: (R() - 0.5) * 0.00002, vy: (R() - 0.5) * 0.00002, r: 1 + R() * 1.6 }));
    return (t, dt) => {
      const f = fit(cv); if (!f) return; const { c, w, h } = f;
      c.clearRect(0, 0, w, h);
      const n = Math.max(24, Math.min(70, Math.round(w / 18)));
      for (let i = 0; i < n; i++) { const p = pts[i]; p.x = (p.x + p.vx * dt + 1) % 1; p.y = (p.y + p.vy * dt + 1) % 1; }
      const D = Math.min(150, w * 0.16);
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const a = pts[i], b = pts[j], dx = (a.x - b.x) * w, dy = (a.y - b.y) * h, d = Math.hypot(dx, dy);
        if (d < D) { c.strokeStyle = `rgba(139,92,246,${0.22 * (1 - d / D)})`; c.lineWidth = 1; c.beginPath(); c.moveTo(a.x * w, a.y * h); c.lineTo(b.x * w, b.y * h); c.stroke(); }
      }
      for (let i = 0; i < n; i++) { const p = pts[i]; c.fillStyle = SPEC[i % 3]; c.globalAlpha = 0.55 + 0.35 * Math.sin(t * 1.5 + i); c.beginPath(); c.arc(p.x * w, p.y * h, p.r, 0, 7); c.fill(); }
      c.globalAlpha = 1;
    };
  };

  /* Robot arm with joint health */
  const makeArm = (cv) => {
    const trail = [];
    return (t) => {
      const f = fit(cv); if (!f) return; const { c, w, h } = f;
      const an = anomalyAt(t);
      c.clearRect(0, 0, w, h);
      c.strokeStyle = "rgba(148,163,184,.10)"; c.lineWidth = 1;
      for (let x = 0; x < w; x += 18) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
      for (let y = 0; y < h; y += 18) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      const bx = w * 0.24, by = h * 0.86, L1 = h * 0.33, L2 = h * 0.26, L3 = h * 0.1;
      const jit = an * 0.06 * Math.sin(t * 60);
      const a1 = -1.4 + 0.3 * Math.sin(t * 0.8), a2 = a1 + 1.0 + 0.45 * Math.sin(t * 1.15 + 1) + jit, a3 = a2 + 0.7 * Math.sin(t * 1.6);
      const p1 = [bx + L1 * Math.cos(a1), by + L1 * Math.sin(a1)], p2 = [p1[0] + L2 * Math.cos(a2), p1[1] + L2 * Math.sin(a2)], p3 = [p2[0] + L3 * Math.cos(a3), p2[1] + L3 * Math.sin(a3)];
      trail.push(p3); if (trail.length > 60) trail.shift();
      trail.forEach((p, i) => { c.fillStyle = `rgba(34,211,238,${(i / trail.length) * 0.5})`; c.beginPath(); c.arc(p[0], p[1], 1.6, 0, 7); c.fill(); });
      c.fillStyle = "#1e3a6e"; c.fillRect(bx - h * 0.13, by, h * 0.26, h * 0.06);
      const link = (a, b, wd) => { c.strokeStyle = "#dbe7ff"; c.lineWidth = wd; c.lineCap = "round"; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
      link([bx, by], p1, h * 0.07); link(p1, p2, h * 0.055); link(p2, p3, h * 0.04);
      c.strokeStyle = "#dbe7ff"; c.lineWidth = 2.5;
      [-0.5, 0.5].forEach((s) => { c.beginPath(); c.moveTo(p3[0], p3[1]); c.lineTo(p3[0] + 9 * Math.cos(a3 + s), p3[1] + 9 * Math.sin(a3 + s)); c.stroke(); });
      const joint = (p, col, pulse) => {
        if (pulse) { c.strokeStyle = `rgba(236,72,153,${0.8 * pulse})`; c.lineWidth = 2; c.beginPath(); c.arc(p[0], p[1], 9 + 10 * ((t * 2) % 1), 0, 7); c.stroke(); }
        c.fillStyle = "#0b1530"; c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.arc(p[0], p[1], h * 0.04, 0, 7); c.fill(); c.stroke();
      };
      joint([bx, by], "#22d3ee"); joint(p1, an > 0.05 ? "#ec4899" : "#8b5cf6", an); joint(p2, "#22d3ee");
      c.fillStyle = "rgba(10,18,41,.82)"; c.strokeStyle = "rgba(148,163,184,.18)"; c.lineWidth = 1; c.beginPath(); c.roundRect ? c.roundRect(w * 0.64, h * 0.06, w * 0.33, h * 0.72, 8) : c.rect(w * 0.64, h * 0.06, w * 0.33, h * 0.72); c.fill(); c.stroke();
      const hx = w * 0.74, bw = w * 0.19, health = [0.94 - 0.02 * Math.sin(t), 0.9 - 0.55 * an, 0.88 + 0.03 * Math.sin(t * 0.7)];
      c.font = `600 ${Math.max(9, h * 0.065)}px Inter, sans-serif`; c.textBaseline = "middle";
      ["J1", "J2", "J3"].forEach((lab, i) => {
        const y = h * (0.34 + i * 0.18);
        c.fillStyle = "#94a3b8"; c.fillText(lab, hx - 20, y);
        c.fillStyle = "rgba(148,163,184,.18)"; c.fillRect(hx, y - 4, bw, 8);
        c.fillStyle = health[i] < 0.6 ? "#ec4899" : i === 1 ? "#8b5cf6" : "#22d3ee"; c.fillRect(hx, y - 4, bw * health[i], 8);
      });
      c.fillStyle = an > 0.3 ? "#f9a8d4" : "#6ee7b7"; c.fillText(an > 0.3 ? "⚠ J2 fault" : "● healthy", hx - 20, h * 0.16);
    };
  };

  /* Scrolling vibration signal with anomaly score */
  const makeSignal = (cv) => {
    const N = 240, sig = new Array(N).fill(0), flag = new Array(N).fill(0), score = new Array(N).fill(0.15);
    let ph = 0, last = 0;
    const R = rng(3);
    return (t) => {
      const f = fit(cv); if (!f) return; const { c, w, h } = f;
      const steps = last ? Math.min(8, Math.max(1, Math.round((t - last) * 60))) : N; last = t;
      for (let k = 0; k < steps; k++) {
        ph += 1; const an = anomalyAt(t - (steps - k) / 60);
        const v = 0.42 * Math.sin(ph * 0.21) + 0.2 * Math.sin(ph * 0.67) + 0.12 * (R() - 0.5) + an * 0.75 * Math.sin(ph * 1.9) * (0.6 + 0.4 * R());
        sig.push(v); sig.shift(); flag.push(an > 0.25 ? 1 : 0); flag.shift();
        score.push(0.85 * score[N - 1] + 0.15 * (0.15 + an * 0.95 + 0.05 * R())); score.shift();
      }
      c.clearRect(0, 0, w, h);
      const top = h * 0.12, sh = h * 0.52, base = top + sh / 2, sy = h * 0.72, ssh = h * 0.22;
      for (let i = 0; i < N; i++) if (flag[i]) { c.fillStyle = "rgba(236,72,153,.13)"; c.fillRect((i / N) * w, 0, w / N + 1, h); }
      c.lineWidth = 1.6; c.lineJoin = "round";
      for (let i = 1; i < N; i++) {
        c.strokeStyle = flag[i] ? "#ec4899" : "#22d3ee";
        c.beginPath(); c.moveTo(((i - 1) / N) * w, base - sig[i - 1] * sh * 0.5); c.lineTo((i / N) * w, base - sig[i] * sh * 0.5); c.stroke();
      }
      c.strokeStyle = "rgba(148,163,184,.25)"; c.beginPath(); c.moveTo(0, sy - 4); c.lineTo(w, sy - 4); c.stroke();
      c.beginPath(); c.moveTo(0, sy + ssh);
      for (let i = 0; i < N; i++) c.lineTo((i / N) * w, sy + ssh - Math.min(1, score[i]) * ssh);
      c.lineTo(w, sy + ssh); c.closePath();
      const g = c.createLinearGradient(0, sy, 0, sy + ssh); g.addColorStop(0, "rgba(236,72,153,.75)"); g.addColorStop(1, "rgba(139,92,246,.15)");
      c.fillStyle = g; c.fill();
      const th = sy + ssh - 0.55 * ssh; c.setLineDash([4, 4]); c.strokeStyle = "#facc15"; c.lineWidth = 1; c.beginPath(); c.moveTo(0, th); c.lineTo(w, th); c.stroke(); c.setLineDash([]);
      c.font = `700 ${Math.max(9, h * 0.07)}px Inter, sans-serif`; c.textBaseline = "top";
      const bad = anomalyAt(t) > 0.35, lbl = bad ? "ANOMALY" : "NORMAL", tw = c.measureText(lbl).width + 14;
      c.fillStyle = bad ? "#ec4899" : "rgba(16,185,129,.9)"; c.fillRect(w - tw - 6, 6, tw, 18); c.fillStyle = "#fff"; c.fillText(lbl, w - tw + 1, 9);
    };
  };

  /* Field image with sweeping crop/weed segmentation */
  const makeSeg = (cv) => {
    let soil, plants, mask, W = 0, H = 0;
    const build = (w, h) => {
      W = w; H = h; const R = rng(11);
      const mk = () => { const o = document.createElement("canvas"); o.width = w * 2; o.height = h * 2; const x = o.getContext("2d"); x.scale(2, 2); return [o, x]; };
      let x; [soil, x] = mk();
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#6b4a33"); g.addColorStop(1, "#3a281d"); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < (w * h) / 30; i++) { x.fillStyle = `rgba(${R() > 0.5 ? "20,12,8" : "150,110,80"},${0.15 + R() * 0.2})`; x.fillRect(R() * w, R() * h, 1.5, 1.5); }
      const items = [];
      [0.22, 0.52, 0.82].forEach((ry, r) => { for (let px = w * 0.08 + (r % 2) * w * 0.06; px < w; px += w * 0.15) items.push({ x: px + (R() - 0.5) * 6, y: h * ry + (R() - 0.5) * 6, r: h * (0.085 + R() * 0.03), crop: 1, rot: R() * 3 }); });
      for (let i = 0; i < 9; i++) { let px, py, ok, tries = 0; do { px = 10 + R() * (w - 20); py = 14 + R() * (h - 28); ok = items.every((q) => Math.hypot(q.x - px, q.y - py) > q.r + 14); } while (!ok && ++tries < 40); items.push({ x: px, y: py, r: h * (0.05 + R() * 0.02), crop: 0, rot: R() * 3 }); }
      let px2; [plants, px2] = mk(); let mx; [mask, mx] = mk();
      items.forEach((q) => {
        if (q.crop) {
          for (let k = 0; k < 7; k++) { px2.save(); px2.translate(q.x, q.y); px2.rotate(q.rot + (k * Math.PI * 2) / 7); px2.fillStyle = k % 2 ? "#4ade80" : "#22c55e"; px2.beginPath(); px2.ellipse(0, -q.r * 0.55, q.r * 0.22, q.r * 0.55, 0, 0, 7); px2.fill(); px2.restore(); }
          px2.fillStyle = "#15803d"; px2.beginPath(); px2.arc(q.x, q.y, q.r * 0.18, 0, 7); px2.fill();
          mx.fillStyle = "rgba(16,185,129,.62)"; mx.beginPath(); mx.arc(q.x, q.y, q.r * 1.05, 0, 7); mx.fill();
        } else {
          px2.strokeStyle = "#bef264"; px2.lineWidth = 1.6; px2.lineCap = "round";
          for (let k = 0; k < 9; k++) { const a = q.rot + k * 0.7, l = q.r * (0.7 + 0.3 * Math.sin(k * 3)); px2.beginPath(); px2.moveTo(q.x, q.y); px2.lineTo(q.x + l * Math.cos(a), q.y + l * Math.sin(a)); px2.stroke(); }
          mx.fillStyle = "rgba(236,72,153,.72)"; mx.beginPath(); mx.arc(q.x, q.y, q.r * 1.05, 0, 7); mx.fill();
          mx.strokeStyle = "#fbcfe8"; mx.lineWidth = 1.2; mx.strokeRect(q.x - q.r * 1.3, q.y - q.r * 1.3, q.r * 2.6, q.r * 2.6);
        }
      });
    };
    return (t) => {
      const f = fit(cv); if (!f) return; const { c, w, h } = f;
      if (w !== W || h !== H) build(w, h);
      c.drawImage(soil, 0, 0, w, h); c.drawImage(plants, 0, 0, w, h);
      const cyc = (t * 0.16) % 1.35, sx = Math.min(1, cyc) * w;
      c.save(); c.beginPath(); c.rect(0, 0, sx, h); c.clip();
      c.fillStyle = "rgba(11,21,48,.38)"; c.fillRect(0, 0, w, h); c.drawImage(mask, 0, 0, w, h); c.restore();
      if (cyc < 1) { const g = c.createLinearGradient(sx - 18, 0, sx, 0); g.addColorStop(0, "rgba(34,211,238,0)"); g.addColorStop(1, "rgba(34,211,238,.55)"); c.fillStyle = g; c.fillRect(sx - 18, 0, 18, h); c.fillStyle = "#22d3ee"; c.fillRect(sx - 1, 0, 2, h); }
      c.font = `700 ${Math.max(9, h * 0.065)}px Inter, sans-serif`; c.textBaseline = "top";
      [["crop", "#10b981"], ["weed", "#ec4899"]].forEach(([l, col], i) => { const x = 8 + i * 54; c.fillStyle = "rgba(11,21,48,.75)"; c.fillRect(x, 6, 50, 17); c.fillStyle = col; c.fillRect(x + 6, 11, 7, 7); c.fillStyle = "#fff"; c.fillText(l, x + 17, 9); });
    };
  };

  /* Leaf with lesion attention heatmap */
  const makeLeaf = (cv) => {
    const spots = [[0.1, -0.15, 0.09], [-0.12, 0.08, 0.07], [0.06, 0.25, 0.06], [-0.05, -0.33, 0.05], [0.14, 0.05, 0.045]];
    return (t) => {
      const f = fit(cv); if (!f) return; const { c, w, h } = f;
      c.clearRect(0, 0, w, h);
      const cx = w * 0.32, cy = h * 0.52, L = h * 0.42, Wd = h * 0.3;
      const leaf = () => { c.beginPath(); c.moveTo(cx, cy - L); c.bezierCurveTo(cx + Wd * 1.25, cy - L * 0.45, cx + Wd, cy + L * 0.6, cx, cy + L); c.bezierCurveTo(cx - Wd, cy + L * 0.6, cx - Wd * 1.25, cy - L * 0.45, cx, cy - L); c.closePath(); };
      c.save(); c.translate(cx, cy); c.rotate(-0.35 + 0.04 * Math.sin(t * 0.8)); c.translate(-cx, -cy);
      leaf(); const g = c.createLinearGradient(cx - Wd, cy - L, cx + Wd, cy + L); g.addColorStop(0, "#4ade80"); g.addColorStop(1, "#15803d"); c.fillStyle = g; c.fill();
      c.strokeStyle = "rgba(20,83,45,.7)"; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, cy - L * 0.95); c.lineTo(cx, cy + L * 1.12); c.stroke();
      c.lineWidth = 1; for (let k = -3; k <= 3; k++) { if (!k) continue; const y = cy + k * L * 0.22; [-1, 1].forEach((s) => { c.beginPath(); c.moveTo(cx, y); c.quadraticCurveTo(cx + s * Wd * 0.5, y - L * 0.08, cx + s * Wd * 0.85, y - L * 0.2); c.stroke(); }); }
      spots.forEach(([dx, dy, r]) => { c.fillStyle = "#7c4a1e"; c.beginPath(); c.arc(cx + dx * h, cy + dy * h, r * h * 0.55, 0, 7); c.fill(); c.strokeStyle = "#facc15"; c.lineWidth = 1.2; c.stroke(); });
      c.save(); leaf(); c.clip();
      c.strokeStyle = "rgba(255,255,255,.12)"; for (let x = cx - Wd * 1.3; x < cx + Wd * 1.3; x += h * 0.08) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y < h; y += h * 0.08) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      c.globalCompositeOperation = "lighter";
      spots.forEach(([dx, dy, r], i) => { const a = 0.35 + 0.3 * Math.sin(t * 2 + i), R0 = r * h * 2.2; const rg = c.createRadialGradient(cx + dx * h, cy + dy * h, 0, cx + dx * h, cy + dy * h, R0); rg.addColorStop(0, `rgba(239,68,68,${a})`); rg.addColorStop(0.5, `rgba(250,204,21,${a * 0.6})`); rg.addColorStop(1, "rgba(34,211,238,0)"); c.fillStyle = rg; c.fillRect(0, 0, w, h); });
      c.restore(); c.restore();
      const px = w * 0.6, bw = w * 0.34, conf = Math.min(1, (t * 0.25) % 1.4) * 0.93;
      const fs = Math.max(9, h * 0.068);
      c.textBaseline = "top"; c.font = `600 ${fs * 0.9}px Inter, sans-serif`;
      c.fillStyle = "#94a3b8"; c.fillText("Prediction", px, h * 0.22);
      c.font = `700 ${fs}px Inter, sans-serif`; c.fillStyle = "#f9a8d4"; c.fillText("leaf spot", px, h * 0.22 + fs * 1.4);
      c.fillStyle = "rgba(148,163,184,.25)"; c.fillRect(px, h * 0.22 + fs * 2.9, bw, 7);
      const gg = c.createLinearGradient(px, 0, px + bw, 0); SPEC.forEach((s, i) => gg.addColorStop(i / 2, s)); c.fillStyle = gg; c.fillRect(px, h * 0.22 + fs * 2.9, bw * conf, 7);
      c.font = `500 ${fs * 0.9}px Inter, sans-serif`; c.fillStyle = "#94a3b8"; c.fillText("healthy", px, h * 0.22 + fs * 4);
      c.fillStyle = "rgba(148,163,184,.25)"; c.fillRect(px, h * 0.22 + fs * 5.4, bw, 7); c.fillStyle = "#64748b"; c.fillRect(px, h * 0.22 + fs * 5.4, bw * (1 - conf) * 0.4, 7);
    };
  };

  const FACT = { arm: makeArm, signal: makeSignal, seg: makeSeg, leaf: makeLeaf };
  const scenes = [];
  document.querySelectorAll(".net-bg").forEach((cv) => scenes.push({ cv, draw: makeNet(cv), on: true }));
  document.querySelectorAll("canvas[data-demo]").forEach((cv) => FACT[cv.dataset.demo] && scenes.push({ cv, draw: FACT[cv.dataset.demo](cv), on: true }));
  if (scenes.length) {
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { const s = scenes.find((x) => x.cv === e.target); if (s) s.on = e.isIntersecting; }));
      scenes.forEach((s) => io.observe(s.cv));
    }
    const still = () => scenes.forEach((s) => s.draw(6.1, 16));
    if (REDUCED) { still(); window.addEventListener("resize", still); }
    else {
      let prev = performance.now();
      const loop = (now) => { const dt = Math.min(50, now - prev); prev = now; const t = now / 1000; scenes.forEach((s) => s.on && !document.hidden && s.draw(t, dt)); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
  }
})();
