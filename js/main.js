/* ==========================================================================
   Builds every page from content.js and runs the menus, slides, gallery and
   forms. You do not need to edit this file to change the website's content.
   Icons: Lucide (lucide.dev), ISC licence.
   ========================================================================== */
const ICONS = {
  "eye": '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/> <circle cx="12" cy="12" r="3"/>',
  "chart-no-axes-column-increasing": '<line x1="12" x2="12" y1="20" y2="10"/> <line x1="18" x2="18" y1="20" y2="4"/> <line x1="6" x2="6" y1="20" y2="16"/>',
  "badge-check": '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/> <path d="m9 12 2 2 4-4"/>',
  "bus": '<path d="M8 6v6"/> <path d="M15 6v6"/> <path d="M2 12h19.6"/> <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/> <circle cx="7" cy="18" r="2"/> <path d="M9 18h5"/> <circle cx="16" cy="18" r="2"/>',
  "book-marked": '<path d="M10 2v8l3-3 3 3V2"/> <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
  "book-open": '<path d="M12 7v14"/> <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  "brain": '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/> <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/> <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/> <path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/> <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/> <path d="M3.477 10.896a4 4 0 0 1 .585-.396"/> <path d="M19.938 10.5a4 4 0 0 1 .585.396"/> <path d="M6 18a4 4 0 0 1-1.967-.516"/> <path d="M19.967 17.484A4 4 0 0 1 18 18"/>',
  "briefcase": '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/> <rect width="20" height="14" x="2" y="6" rx="2"/>',
  "calendar-days": '<path d="M8 2v4"/> <path d="M16 2v4"/> <rect width="18" height="18" x="3" y="4" rx="2"/> <path d="M3 10h18"/> <path d="M8 14h.01"/> <path d="M12 14h.01"/> <path d="M16 14h.01"/> <path d="M8 18h.01"/> <path d="M12 18h.01"/> <path d="M16 18h.01"/>',
  "coffee": '<path d="M10 2v2"/> <path d="M14 2v2"/> <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/> <path d="M6 2v2"/>',
  "drama": '<path d="M10 11h.01"/> <path d="M14 6h.01"/> <path d="M18 6h.01"/> <path d="M6.5 13.1h.01"/> <path d="M22 5c0 9-4 12-6 12s-6-3-6-12c0-2 2-3 6-3s6 1 6 3"/> <path d="M17.4 9.9c-.8.8-2 .8-2.8 0"/> <path d="M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7"/> <path d="M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4"/>',
  "dumbbell": '<path d="M14.4 14.4 9.6 9.6"/> <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/> <path d="m21.5 21.5-1.4-1.4"/> <path d="M3.9 3.9 2.5 2.5"/> <path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"/>',
  "flask-conical": '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/> <path d="M8.5 2h7"/> <path d="M7 16h10"/>',
  "globe": '<circle cx="12" cy="12" r="10"/> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/> <path d="M2 12h20"/>',
  "graduation-cap": '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/> <path d="M22 10v6"/> <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  "hand-heart": '<path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/> <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/> <path d="m2 15 6 6"/> <path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z"/>',
  "handshake": '<path d="m11 17 2 2a1 1 0 1 0 3-3"/> <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/> <path d="m21 3 1 11h-2"/> <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/> <path d="M3 4h8"/>',
  "heart-handshake": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/> <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/> <path d="m18 15-2-2"/> <path d="m15 18-2-2"/>',
  "languages": '<path d="m5 8 6 6"/> <path d="m4 14 6-6 2-3"/> <path d="M2 5h12"/> <path d="M7 2h1"/> <path d="m22 22-5-10-5 10"/> <path d="M14 18h6"/>',
  "library": '<path d="m16 6 4 14"/> <path d="M12 6v14"/> <path d="M8 8v12"/> <path d="M4 4v16"/>',
  "map-pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/> <circle cx="12" cy="10" r="3"/>',
  "message-square": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  "mic": '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/> <path d="M19 10v2a7 7 0 0 1-14 0v-2"/> <line x1="12" x2="12" y1="19" y2="22"/>',
  "monitor": '<rect width="20" height="14" x="2" y="3" rx="2"/> <line x1="8" x2="16" y1="21" y2="21"/> <line x1="12" x2="12" y1="17" y2="21"/>',
  "notebook-pen": '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/> <path d="M2 6h4"/> <path d="M2 10h4"/> <path d="M2 14h4"/> <path d="M2 18h4"/> <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',
  "palette": '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/> <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/> <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/> <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/> <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  "presentation": '<path d="M2 3h20"/> <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/> <path d="m7 21 5-5 5 5"/>',
  "scale": '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/> <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/> <path d="M7 21h10"/> <path d="M12 3v18"/> <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  "school": '<path d="M14 22v-4a2 2 0 1 0-4 0v4"/> <path d="m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10"/> <path d="M18 5v17"/> <path d="m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6"/> <path d="M6 5v17"/> <circle cx="12" cy="9" r="2"/>',
  "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/> <path d="m9 12 2 2 4-4"/>',
  "sigma": '<path d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2"/>',
  "sparkles": '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/> <path d="M20 3v4"/> <path d="M22 5h-4"/> <path d="M4 17v2"/> <path d="M5 18H3"/>',
  "sprout": '<path d="M7 20h10"/> <path d="M10 20c5.5-2.5.8-6.4 3-10"/> <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/> <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
  "target": '<circle cx="12" cy="12" r="10"/> <circle cx="12" cy="12" r="6"/> <circle cx="12" cy="12" r="2"/>',
  "users-round": '<path d="M18 21a8 8 0 0 0-16 0"/> <circle cx="10" cy="8" r="5"/> <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>',
  "facebook": '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  "instagram": '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/> <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/> <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
  "youtube": '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/> <path d="m10 15 5-3-5-3z"/>',
  "phone": '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  "mail": '<rect width="20" height="16" x="2" y="4" rx="2"/> <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  "clock": '<circle cx="12" cy="12" r="10"/> <polyline points="12 6 12 12 16 14"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  "arrow-up": '<path d="m5 12 7-7 7 7"/> <path d="M12 19V5"/>',
  "menu": '<line x1="4" x2="20" y1="12" y2="12"/> <line x1="4" x2="20" y1="6" y2="6"/> <line x1="4" x2="20" y1="18" y2="18"/>',
  "x": '<path d="M18 6 6 18"/> <path d="m6 6 12 12"/>',
  "pause": '<rect x="14" y="4" width="4" height="16" rx="1"/> <rect x="6" y="4" width="4" height="16" rx="1"/>',
  "play": '<polygon points="6 3 20 12 6 21 6 3"/>',
  "file-text": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/> <path d="M14 2v4a2 2 0 0 0 2 2h4"/> <path d="M10 9H8"/> <path d="M16 13H8"/> <path d="M16 17H8"/>',
  "download": '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/> <polyline points="7 10 12 15 17 10"/> <line x1="12" x2="12" y1="15" y2="3"/>',
  "check": '<path d="M20 6 9 17l-5-5"/>',
  "info": '<circle cx="12" cy="12" r="10"/> <path d="M12 16v-4"/> <path d="M12 8h.01"/>',
  "user-round": '<circle cx="12" cy="8" r="5"/> <path d="M20 21a8 8 0 0 0-16 0"/>'
};

(() => {
  "use strict";
  const S = SITE, C = S.college, K = S.contact, T = S.labels;
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const pageKey = document.body.dataset.page;
  const page = S.pages[pageKey];
  const file = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================================================================ HELPERS */
  const each = (list, fn) => list.map(fn).join("");
  const icon = (name, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  const tag = (show, label = S.settings.confirmLabel) => show && (label === S.settings.sampleLabel ? S.settings.showSampleNotes : S.settings.showConfirmTags) ? ` <span class="tag">${label}</span>` : "";
  const note = (text) => S.settings.showSampleNotes && text ? `<p class="note">${icon("info")}<span>${text}</span></p>` : "";
  const isHere = (url) => url.split("#")[0].replace(/\.html$/, "") === file;
  const ext = (url) => /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
  const date = (iso, o = { day: "numeric", month: "long", year: "numeric" }) => new Date(iso + "T00:00").toLocaleDateString("en-IN", o);

  /* Requests a sensible size from picsum; your own photos are used as they are. */
  const sized = (src, w, h) => src.replace(/(picsum\.photos\/id\/\d+)\/\d+\/\d+/, `$1/${w}/${h}`);
  const img = (im, w, h, cls = "", eager = false) =>
    `<img src="${sized(im.src, w, h)}" alt="${im.alt}" width="${w}" height="${h}" class="${cls}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

  const arch = (inner, cls = "") => `<div class="arch ${cls}"><div class="pane">${inner}</div>
    <svg viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M0 125V48C0 27 22 17 50 0c28 17 50 27 50 48v77"/></svg></div>`;

  const head = (title, lead = "", extra = "") => `<div class="reveal mb-10 md:mb-14"><h2 class="title">${title}${extra}</h2>${lead ? `<p class="lead mt-4">${lead}</p>` : ""}</div>`;
  const headLink = (title, lead, url, label) => `<div class="reveal mb-10 md:mb-14 flex flex-wrap items-end justify-between gap-x-10 gap-y-5"><div><h2 class="title">${title}</h2>${lead ? `<p class="lead mt-4">${lead}</p>` : ""}</div><a class="link" href="${url}">${label}</a></div>`;
  const ticks = (list, cls = "") => `<ul class="ticks grid gap-3 ${cls}">${each(list, (t) => `<li>${icon("check")}<span>${t}</span></li>`)}</ul>`;
  const facts = (list) => `<dl class="facts">${each(list, (f) => `<div><dt>${f.label}</dt><dd>${f.value}${tag(f.confirm)}</dd></div>`)}</dl>`;
  const iconRow = (i) => `<div class="card card-hover reveal flex gap-5 p-6"><span class="badge">${icon(i.icon)}</span><div><h3 class="text-lg">${i.title}</h3><p class="mt-1 text-[color:var(--muted)]">${i.text}</p></div></div>`;

  /* ================================================================= HEADER */
  function header() {
    const desktop = each(S.navigation, (n, i) => n.children
      ? `<li class="has-drop relative"><button type="button" class="nav-link ${n.children.some((c) => isHere(c.url)) ? "active" : ""}" aria-expanded="false" aria-controls="drop-${i}">${n.label}${icon("chevron-down", "opacity-60")}</button>
          <ul class="drop" id="drop-${i}">${each(n.children, (c) => `<li><a href="${c.url}" ${isHere(c.url) ? 'aria-current="page"' : ""}>${c.label}</a></li>`)}</ul></li>`
      : `<li><a class="nav-link ${isHere(n.url) ? "active" : ""}" href="${n.url}" ${isHere(n.url) ? 'aria-current="page"' : ""}>${n.label}</a></li>`);
    const flat = S.navigation.flatMap((n) => n.children || [n]);
    const mobile = each(flat, (n) => `<li><a class="block rounded-lg px-3 py-3 font-semibold" href="${n.url}" ${isHere(n.url) ? 'aria-current="page"' : ""}>${n.label}</a></li>`);

    $("#site-header").outerHTML = `
      <a class="skip" href="#main">Skip to content</a>
      <div class="deep text-sm">
        <div class="wrap flex flex-wrap items-center justify-between gap-x-6 py-2">
          <span class="hidden items-center gap-2 md:flex">${icon("map-pin")}${K.addressShort}</span>
          <span class="flex min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-1 md:flex-none">
            <a class="flex items-center gap-2 py-1 hover:underline" href="tel:${K.phoneLink}">${icon("phone")}${K.phone}</a>
            <a class="flex items-center gap-2 py-1 hover:underline" href="mailto:${K.email}">${icon("mail")}${K.email}</a>
          </span>
          <a class="rounded-full bg-[#f6c1da] px-4 py-2.5 font-semibold text-[#1a1447] sm:hidden" href="${S.settings.applyLink}">${S.settings.applyLabel}</a>
        </div>
      </div>
      <header class="site-header">
        <div class="wrap flex items-center justify-between gap-4 py-3">
          <a href="index.html" class="flex items-center gap-3" aria-label="${C.name}, home">
            <img src="${C.logo}" alt="" width="56" height="56" class="logo h-12 w-12 sm:h-14 sm:w-14">
            <span class="leading-tight whitespace-nowrap"><span class="block font-serif text-lg sm:text-xl xl:text-lg 2xl:text-xl">${C.nameLine1}</span><span class="block text-sm text-[color:var(--muted)]">${C.nameLine2}</span></span>
          </a>
          <nav class="hidden xl:block" aria-label="Main"><ul class="flex items-center">${desktop}</ul></nav>
          <div class="flex items-center gap-2">
            <a class="btn btn-main !hidden sm:!inline-flex" href="${S.settings.applyLink}">${S.settings.applyLabel}</a>
            <button type="button" id="menu-btn" class="grid h-12 w-12 place-items-center rounded-xl text-xl xl:hidden" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu">${icon("menu")}</button>
          </div>
        </div>
        <nav id="mobile-nav" class="mobile-nav xl:!hidden" aria-label="Mobile"><div><ul class="wrap grid gap-x-4 pb-5 sm:grid-cols-2">${mobile}
          <li class="pt-3 sm:hidden"><a class="btn btn-main w-full" href="${S.settings.applyLink}">${S.settings.applyLabel}</a></li></ul></div></nav>
      </header>`;
  }

  /* ================================================================= FOOTER */
  function footer() {
    const col = (title, links) => `<div><h2 class="font-sans text-base font-semibold">${title}</h2><ul class="mt-4 grid gap-1">${each(links, (l) => `<li><a class="inline-block py-1 text-[#dcd8ff] hover:text-white hover:underline" href="${l.url}"${ext(l.url)}>${l.label}</a></li>`)}</ul></div>`;
    $("#site-footer").outerHTML = `
      <footer class="deep">
        <div class="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.5fr]">
          <div>
            <div class="flex items-center gap-4"><img src="${C.logo}" alt="" width="84" height="84" class="logo h-[84px] w-[84px]" loading="lazy"><p class="font-serif text-xl leading-tight">${C.nameLine1}<br>${C.nameLine2}</p></div>
            <p class="mt-5 max-w-sm text-[#dcd8ff]">${C.footerText}</p>
            <ul class="mt-6 flex gap-2">${each(S.social, (s) => `<li><a class="round" href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}">${icon(s.icon)}</a></li>`)}</ul>
          </div>
          ${col(T.quickLinks, S.footer.quickLinks)}
          ${col(T.moreLinks, S.footer.moreLinks)}
          <div><h2 class="font-sans text-base font-semibold">${T.contact}</h2>
            <address class="mt-4 grid gap-3 not-italic text-[#dcd8ff]">
              <span class="flex gap-3">${icon("map-pin", "mt-1")}${K.address}</span>
              <span class="flex gap-3">${icon("phone", "mt-1")}<span class="grid">${each(K.phones, (p) => `<a class="hover:text-white hover:underline" href="tel:${p.link}">${p.number}</a>`)}</span></span>
              <a class="flex gap-3 break-all hover:text-white hover:underline" href="mailto:${K.email}">${icon("mail", "mt-1")}${K.email}</a>
            </address></div>
        </div>
        <div class="border-t border-white/15"><div class="wrap footer-end flex flex-wrap items-center justify-between gap-x-10 gap-y-5 pt-6 pb-28 lg:pb-6">
          <p class="text-sm text-[#dcd8ff]">&copy; ${new Date().getFullYear()} ${S.footer.copyright}</p>
          ${S.visitors.show ? `<div id="visitors" hidden><dl class="flex flex-wrap gap-3">
            <div class="glass visits">${icon("eye")}<dt>${S.visitors.todayLabel}</dt><dd data-visits="today">0</dd></div>
            <div class="glass visits">${icon("chart-no-axes-column-increasing")}<dt>${S.visitors.totalLabel}</dt><dd data-visits="total">0</dd></div>
          </dl><p class="mt-2 text-sm text-[#dcd8ff]" data-visits-note></p></div>` : ""}
        </div></div>
      </footer>
      <button type="button" class="to-top" id="to-top" aria-label="Back to top">${icon("arrow-up")}</button>
      ${S.whatsapp.show ? `<div class="wa">
        <div class="wa-note" id="wa-note" role="status" hidden></div>
        ${S.whatsapp.number
          ? `<a class="wa-btn" href="https://wa.me/${S.whatsapp.number.replace(/\D/g, "")}?text=${encodeURIComponent(S.whatsapp.message)}" target="_blank" rel="noopener" aria-label="${S.whatsapp.label}"><img src="assets/icons/whatsapp.svg" alt="" width="34" height="34"><span aria-hidden="true">${S.whatsapp.label}</span></a>`
          : `<button type="button" class="wa-btn" id="wa-pending" aria-label="${S.whatsapp.label}"><img src="assets/icons/whatsapp.svg" alt="" width="34" height="34"><span aria-hidden="true">${S.whatsapp.label}</span></button>`}
      </div>` : ""}`;
    document.body.classList.toggle("has-wa", S.whatsapp.show);
  }

  /* ========================================================== SHARED PIECES */
  const today = new Date().toLocaleDateString("en-CA");
  const upcoming = S.events.items.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const pastEvents = S.events.items.filter((e) => e.date < today).sort((a, b) => b.date.localeCompare(a.date));
  const eventCard = (e, big = false) => `
    <article class="card card-hover reveal flex flex-col ${big ? "lg:row-span-2" : ""}">
      <div class="overflow-hidden ${big ? "aspect-[16/10] lg:aspect-auto lg:min-h-64 lg:flex-1" : "aspect-[16/9]"}">${img(e.image, big ? 960 : 640, big ? 720 : 360, "h-full w-full object-cover")}</div>
      <div class="flex flex-col items-start p-6 ${big ? "" : "flex-1"}">
        <p class="flex flex-wrap items-center gap-2 text-sm text-[color:var(--muted)]"><time datetime="${e.date}" class="font-semibold text-[color:var(--royal)]">${date(e.date)}</time><span>${e.category}</span>${tag(e.confirm, S.settings.sampleLabel)}</p>
        <h3 class="mt-2 ${big ? "text-2xl" : "text-xl"}">${e.title}</h3><p class="mb-5 mt-2 text-[color:var(--muted)]">${e.text}</p>
        <button type="button" class="btn btn-soft mt-auto" data-event="${S.events.items.indexOf(e)}" aria-haspopup="dialog" aria-label="${T.readMore}: ${e.title}">${T.readMore}</button>
      </div>
    </article>`;
  const person = (p) => `
    <article class="card reveal p-6 text-center">
      <div class="mx-auto w-24">${arch(p.photo ? `<img src="${p.photo}" alt="${p.name}" loading="lazy" width="96" height="120">` : `<span class="grid h-full place-items-center pt-4 text-3xl text-white">${icon(p.icon || "user-round")}</span>`)}</div>
      <h3 class="mt-6 text-lg">${p.name}</h3><p class="font-semibold text-[color:var(--royal)]">${p.role}</p>
      ${p.area ? `<p class="mt-1">${p.area}</p>` : ""}${p.qualification ? `<p class="text-sm text-[color:var(--muted)]">${p.qualification}</p>` : ""}${p.text ? `<p class="mt-2 text-[color:var(--muted)]">${p.text}</p>` : ""}
      <p class="mt-3">${tag(p.confirm)}</p>
    </article>`;
  const shot = (g, i, cls = "") => `<button type="button" class="shot ${cls}" data-shot="${i}" data-cat="${g.category}" aria-label="Open photo: ${g.caption}">${img(g, 800, 600)}<span>${g.caption}</span></button>`;
  const contactList = () => `
    <ul class="card grid content-start gap-5 p-6 sm:p-8">
      <li class="flex gap-4">${icon("map-pin", "mt-1 text-[color:var(--violet)]")}<div><strong class="font-semibold">Address</strong>${tag(K.addressConfirm)}<br>${K.address}<br><a class="link" href="${K.mapLink}" target="_blank" rel="noopener">${T.directions}</a></div></li>
      <li class="flex gap-4">${icon("phone", "mt-1 text-[color:var(--violet)]")}<div><strong class="font-semibold">${T.phone}</strong>${tag(K.phoneConfirm)}<ul class="mt-1 grid gap-1">${each(K.phones, (p) => `<li><a class="link" href="tel:${p.link}">${p.number}</a> <span class="text-[color:var(--muted)]">${p.label}</span></li>`)}</ul></div></li>
      <li class="flex gap-4">${icon("mail", "mt-1 text-[color:var(--violet)]")}<div><strong class="font-semibold">${T.email}</strong>${tag(K.emailConfirm)}<br><a class="link break-all" href="mailto:${K.email}">${K.email}</a></div></li>
      ${K.website ? `<li class="flex gap-4">${icon("globe", "mt-1 text-[color:var(--violet)]")}<div><strong class="font-semibold">${T.website}</strong><br><a class="link" href="${K.websiteLink}">${K.website}</a></div></li>` : ""}
      <li class="flex gap-4">${icon("clock", "mt-1 text-[color:var(--violet)]")}<div><strong class="font-semibold">Office hours</strong>${tag(K.hoursConfirm)}<br>${K.hours}</div></li>
    </ul>`;
  const map = () => `<iframe class="h-full min-h-80 w-full elev rounded-2xl border border-[color:var(--line)] bg-[color:var(--mist)]" src="${K.mapEmbed}" title="Map showing ${K.addressShort}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;

  /* ================================================================== FORMS */
  const field = (o) => {
    const attrs = `id="${o.id}" name="${o.id}" ${o.required ? 'required aria-required="true"' : ""} data-rule="${o.rule || ""}" aria-describedby="${o.id}-err" ${o.auto ? `autocomplete="${o.auto}"` : ""}`;
    const control = o.type === "select"
      ? `<select ${attrs}><option value="">Choose one</option>${each(S.forms[o.options], (x) => `<option>${x}</option>`)}</select>`
      : o.type === "textarea" ? `<textarea rows="4" ${attrs}></textarea>`
      : `<input type="${o.type || "text"}" ${o.mode ? `inputmode="${o.mode}"` : ""} ${attrs}>`;
    return `<div class="field ${o.wide ? "sm:col-span-2" : ""}"><label for="${o.id}">${o.label}${o.required ? "" : ' <span class="font-normal text-[color:var(--muted)]">(optional)</span>'}</label>${control}<p class="error" id="${o.id}-err"></p></div>`;
  };
  const form = (id, kind, fields, button) => `
    <form id="${id}" class="card p-6 sm:p-8" data-form="${kind}" novalidate>
      <div hidden><label>Leave this empty <input name="botcheck" tabindex="-1" autocomplete="off"></label></div>
      <div class="grid gap-5 sm:grid-cols-2">${each(fields, field)}</div>
      <div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3"><button class="btn btn-main">${button}</button><p class="text-sm text-[color:var(--muted)]">${S.forms.privacy}</p></div>
      <div data-result role="status" tabindex="-1"></div>
    </form>`;
  const enquiryForm = () => form("enquiry-form", "enquiry", S.forms.enquiryFields, S.forms.enquiryButton);
  const contactForm = () => form("contact-form", "contact", S.forms.contactFields, S.forms.contactButton);

  /* =============================================================== SECTIONS
     Each page's HTML lists the sections it uses: <section data-section="...">.
     Reorder or remove those lines in the HTML to rearrange a page. */
  const sections = {
    /* ---- Inner page banner ---- */
    "page-banner": () => ({ cls: "deep", html: `
      <div class="wrap grid items-end gap-10 pt-12 md:grid-cols-[1fr_19rem] md:pt-16">
        <div class="pb-12 md:pb-20">
          <nav aria-label="Breadcrumb" class="text-sm text-[#dcd8ff]"><a class="py-2 underline underline-offset-4 hover:text-white" href="index.html">Home</a> <span aria-hidden="true" class="mx-2">/</span> <span aria-current="page">${page.heading}</span></nav>
          <h1 class="display mt-5">${page.heading}</h1><p class="lead mt-5">${page.lead}</p>
        </div>
        <div class="hidden md:block">${arch(img(page.image, 640, 800, "", true))}</div>
      </div>` }),

    /* ---- Home ---- */
    hero: () => ({ cls: "deep", html: `
      <div class="hero-slides" id="hero" role="region" aria-roledescription="carousel" aria-label="College highlights">
        ${each(S.heroSlides, (s, i) => `
        <div class="hero-slide ${i ? "" : "on"}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${S.heroSlides.length}">
          ${img({ src: s.image.src, alt: "" }, 1600, 1000, "hero-bg", i === 0)}
          <div class="wrap grid items-center gap-14 pb-28 pt-16 md:pb-32 md:pt-20 lg:grid-cols-[1fr_24rem]">
            <div><${i ? "p" : "h1"} class="display font-serif leading-[1.08] text-balance">${s.heading}</${i ? "p" : "h1"}>
              <p class="mt-6 max-w-xl text-lg text-[#e6e2ff] md:text-xl">${s.text}</p>
              <div class="mt-9 flex flex-wrap gap-3"><a class="btn btn-light" href="${s.primary.url}">${s.primary.label}</a><a class="btn btn-line" href="${s.secondary.url}">${s.secondary.label}</a></div></div>
            <div class="hidden lg:block">${arch(img(s.image, 720, 900, "", i === 0))}</div>
          </div>
        </div>`)}
      </div>
      <div class="absolute inset-x-0 bottom-6 z-10"><div class="wrap flex items-center">
        <button type="button" class="round mr-2" id="hero-pause" aria-label="Pause slides">${icon("pause")}</button>
        ${each(S.heroSlides, (_, i) => `<button type="button" class="dot" data-dot="${i}" aria-label="Show slide ${i + 1}" aria-current="${!i}"></button>`)}
      </div></div>` }),

    ticker: () => {
      const run = (hide) => `<ul class="flex" ${hide ? 'aria-hidden="true"' : ""}>${each(S.ticker.items, (t) => `<li class="flex items-center whitespace-nowrap"><a class="px-6 py-4 font-medium hover:text-[color:var(--royal)] hover:underline" href="${t.url}" ${hide ? 'tabindex="-1"' : ""}>${t.text}</a><span aria-hidden="true" class="h-1.5 w-1.5 rotate-45 bg-[color:var(--violet)]"></span></li>`)}</ul>`;
      return { cls: "border-b border-[color:var(--line)]", html: `
      <div class="wrap flex items-center gap-3"><h2 class="shrink-0 font-sans text-sm font-semibold text-[color:var(--royal)] sm:text-base">${S.ticker.label}</h2>
      <div class="ticker min-w-0 flex-1" id="ticker"><div class="ticker-track">${run(0)}${run(1)}${run(1)}${run(1)}</div></div>
      <button type="button" id="ticker-pause" class="grid h-11 w-11 shrink-0 place-items-center" aria-label="Pause news">${icon("pause")}</button></div>` };
    },

    "about-intro": () => ({ cls: "section", html: `
      <div class="wrap grid items-center gap-16 md:grid-cols-[20rem_1fr] lg:grid-cols-[26rem_1fr] lg:gap-24">
        <div class="mx-auto w-full max-w-xs md:max-w-none reveal">${arch(img(S.about.image, 800, 1000))}</div>
        <div class="reveal"><h2 class="title">${S.about.heading}</h2>
          <div class="mt-6 grid max-w-2xl gap-4 text-lg text-[color:var(--muted)]">${each(S.about.intro, (p) => `<p>${p}</p>`)}</div>
          <ul class="mt-8 grid gap-4 sm:grid-cols-3">${each(S.about.highlights, (h) => `<li class="card card-hover p-5">${icon(h.icon, "text-2xl text-[color:var(--violet)]")}<h3 class="mt-2 text-lg">${h.title}</h3><p class="text-[color:var(--muted)]">${h.text}</p></li>`)}</ul>
          ${pageKey === "home" ? `<p class="mt-8"><a class="link" href="about.html">${T.aboutMore}</a></p>` : ""}</div>
      </div>` }),

    "vision-mission": () => { const light = pageKey === "vision", box = light ? "card card-top" : "glass"; return { cls: light ? "section" : "section deep", html: `${light ? "" : `
      <span class="glow -left-24 top-10 h-96 w-96 bg-[#d85aa9]/50"></span><span class="glow -bottom-32 right-0 h-[28rem] w-[28rem] bg-[#4d7bff]/50"></span>`}
      <div class="wrap grid gap-6 lg:grid-cols-2">
        <div class="${box} reveal p-8 md:p-11"><h2 class="title">${S.vision.heading}</h2><p class="mt-5 text-xl leading-relaxed">${S.vision.text}</p><p class="mt-5">${tag(S.vision.confirm)}</p></div>
        <div class="${box} reveal p-8 md:p-11"><h2 class="title">${S.mission.heading}</h2><p class="mt-5 text-lg">${S.mission.text}</p>${ticks(S.mission.points, "mt-5")}<p class="mt-5">${tag(S.mission.confirm)}</p></div>
      </div>` }; },

    "chairman-short": () => ({ cls: "section", html: `
      <div class="wrap grid items-center gap-12 md:grid-cols-[1fr_16rem] lg:gap-24">
        <div class="reveal"><h2 class="title">${T.chairmanHeading}</h2>
          <blockquote class="mt-6 font-serif text-2xl leading-snug text-[color:var(--violet)] md:text-3xl">${S.chairman.quote}</blockquote>
          <p class="lead mt-6">${S.chairman.excerpt}</p>
          <p class="mt-6"><strong class="font-semibold">${S.chairman.name}</strong>${tag(S.chairman.confirm)}<br><span class="text-[color:var(--muted)]">${S.chairman.designation}</span></p>
          <p class="mt-6"><a class="link" href="chairman-message.html">${T.chairmanMore}</a></p></div>
        <div class="reveal mx-auto w-56 md:w-full">${chairmanPhoto()}</div>
      </div>` }),

    "why-choose": () => ({ cls: "section mist", html: `<div class="wrap">${head(S.whyChoose.heading, S.whyChoose.lead)}<div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">${each(S.whyChoose.items, iconRow)}</div></div>` }),

    "programme-short": () => ({ cls: "section", html: `<div class="wrap">
      ${headLink(S.course.heading, S.course.lead, "academics.html", T.programmeMore)}
      <div class="grid gap-6 lg:grid-cols-3">${each(S.course.strands, (s) => `<div class="card card-hover card-top reveal p-7"><h3 class="flex items-center gap-3 text-xl">${icon(s.icon, "text-[color:var(--violet)]")}${s.title}</h3><p class="mt-3 text-[color:var(--muted)]">${s.text}</p></div>`)}</div></div>` }),

    stats: () => ({ cls: "deep py-16", html: `<h2 class="sr-only">The college in numbers</h2>
      <dl class="wrap grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">${each(S.stats, (s) => `<div class="glass flex flex-col-reverse justify-end p-5 md:p-7"><dt class="mt-1 text-[#dcd8ff]">${s.label}</dt><dd class="font-serif text-5xl tabular-nums md:text-6xl" data-count="${s.value}" data-suffix="${s.suffix}">${s.value}${s.suffix}</dd></div>`)}</dl>` }),

    "faculty-short": () => ({ cls: "section mist", html: `<div class="wrap">${headLink(S.faculty.heading, S.faculty.lead, "faculty.html", T.facultyMore)}<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${each(S.faculty.teaching.slice(0, 4), person)}</div></div>` }),

    "facilities-short": () => ({ cls: "section", html: `<div class="wrap">${headLink(S.facilities.heading, S.facilities.lead, "facilities.html", T.facilitiesMore)}
      <div class="grid gap-4 md:auto-rows-[15rem] md:grid-cols-4">${each(S.facilities.items.slice(0, 4), (f, i) => `<a href="facilities.html" class="shot reveal min-h-56 ${["md:col-span-2 md:row-span-2", "md:col-span-2", "", ""][i]}">${img(f.image, i ? 800 : 1000, i ? 520 : 1000, "absolute inset-0")}<span>${f.title}</span></a>`)}</div></div>` }),

    "events-short": () => ({ cls: "section mist", html: `<div class="wrap">${headLink(S.events.heading, "", "events.html", T.eventsMore)}<div class="grid gap-5 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr]">${each([...upcoming, ...pastEvents].slice(0, 3), (e, i) => eventCard(e, !i))}</div></div>` }),

    "gallery-short": () => ({ cls: "section", html: `<div class="wrap">${headLink(S.gallery.heading, "", "gallery.html", T.galleryMore)}<div class="grid auto-rows-[10rem] grid-cols-2 gap-3 md:auto-rows-[13rem] md:grid-cols-4 md:gap-4">${each(S.gallery.images.slice(0, 6), (g, i) => shot(g, i, i === 1 || i === 3 ? "md:col-span-2" : ""))}</div></div>` }),

    "admission-cta": () => ({ cls: "section deep", html: `
      <span class="glow -right-20 -top-20 h-96 w-96 bg-[#d85aa9]/50"></span>
      <div class="wrap grid items-center gap-8 lg:grid-cols-[1fr_auto]"><div><h2 class="title">${S.admission.ctaHeading}</h2><p class="lead mt-4">${S.admission.ctaText}</p></div>
      <div class="flex flex-wrap gap-3"><a class="btn btn-light" href="${S.settings.applyLink}">${S.settings.applyLabel}</a><a class="btn btn-line" href="tel:${K.phoneLink}">${icon("phone")}${T.callOffice}</a></div></div>` }),

    "contact-short": () => ({ cls: "section", html: `<div class="wrap">${headLink(T.visitHeading, "", "contact.html", T.messageLink)}<div class="grid gap-10 lg:grid-cols-[1fr_1.6fr]">${contactList()}${map()}</div></div>` }),

    /* ---- Affiliation and codes ---- */
    recognition: () => ({ id: "recognition", cls: "section mist", html: `<div class="wrap">
      ${pageKey === "home" ? headLink(S.recognition.heading, S.recognition.lead, "about.html#codes", S.recognition.codesMore) : head(S.recognition.heading, S.recognition.lead)}
      <div class="grid gap-5 lg:grid-cols-3">${each(S.recognition.approvals, iconRow)}</div></div>` }),
    codes: () => ({ id: "codes", cls: "section", html: `<div class="wrap">${head(S.recognition.codesHeading, S.recognition.codesLead)}
      <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${each(S.recognition.codes, (c) => `<div class="code card-hover reveal"><dt>${c.label}</dt><dd>${c.value}</dd></div>`)}</dl></div>` }),

    /* ---- About ---- */
    history: () => ({ cls: "section mist", html: `<div class="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div class="reveal"><h2 class="title">${S.about.historyHeading}${tag(S.about.historyConfirm)}</h2><div class="mt-6 grid gap-4 text-lg text-[color:var(--muted)]">${each(S.about.history, (p) => `<p>${p}</p>`)}</div></div>
      <div class="card reveal self-start p-6 sm:p-8"><div class="flex items-center gap-4"><img src="${C.logo}" alt="Emblem of ${C.name}" width="96" height="96" class="logo h-24 w-24" loading="lazy"><h2 class="font-sans text-xl font-semibold">${T.glance}</h2></div><div class="mt-3">${facts(S.about.facts)}</div></div></div>` }),
    objectives: () => ({ cls: "section", html: `<div class="wrap">${head(S.about.objectivesHeading, S.about.objectivesLead)}<div class="grid gap-5 md:grid-cols-2">${each(S.about.objectives, (o) => `<div class="card card-hover card-top reveal p-7"><h3 class="text-xl">${o.title}</h3><p class="mt-2 text-[color:var(--muted)]">${o.text}</p></div>`)}</div></div>` }),

    /* ---- Management ---- */
    management: () => ({ cls: "section", html: `<div class="wrap">${head(S.management.heading, S.management.intro)}<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${each(S.management.members, person)}</div></div>` }),
    committees: () => ({ cls: "section mist", html: `<div class="wrap">${head(S.management.committeesHeading)}<div class="-mt-6 mb-10">${note(S.management.committeesNote)}</div><div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">${each(S.management.committees, iconRow)}</div></div>` }),

    /* ---- Values ---- */
    values: () => ({ cls: "section mist", html: `<div class="wrap">${head(S.values.heading)}<div class="grid gap-5 md:grid-cols-2">${each(S.values.items, iconRow)}</div></div>` }),

    /* ---- Chairman ---- */
    "chairman-full": () => ({ cls: "section", html: `<div class="wrap grid gap-14 md:grid-cols-[16rem_1fr] lg:gap-24">
      <div class="mx-auto w-56 md:w-full"><div class="md:sticky md:top-32">${chairmanPhoto()}</div></div>
      <div class="max-w-2xl"><p class="font-serif text-2xl leading-snug text-[color:var(--violet)] md:text-3xl">${S.chairman.quote}</p>
        <div class="mt-8 grid gap-5 text-lg">${each(S.chairman.message, (p) => `<p>${p}</p>`)}</div>
        <p class="mt-8 text-lg">${S.chairman.signOff}<br><strong class="font-semibold">${S.chairman.name}</strong>${tag(S.chairman.confirm)}<br><span class="text-[color:var(--muted)]">${S.chairman.designation}</span></p>
        <div class="mt-8">${note(T.chairmanNote)}</div></div></div>` }),

    /* ---- Admission ---- */
    eligibility: () => ({ id: "eligibility", cls: "section", html: `<div class="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div class="reveal"><h2 class="title">${S.admission.eligibilityHeading}</h2><div class="mt-7 text-lg">${ticks(S.admission.eligibility)}</div><p class="mt-6 text-[color:var(--muted)]">${S.admission.eligibilityNote}</p></div>
      <div class="card reveal self-start p-6 sm:p-8"><h2 class="font-sans text-xl font-semibold">${T.courseDetails}</h2><div class="mt-3">${facts(S.course.facts)}</div></div></div>` }),
    procedure: () => ({ id: "procedure", cls: "section mist", html: `<div class="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
      <div><h2 class="title mb-10">${S.admission.procedureHeading}${tag(S.admission.procedureConfirm)}</h2><ol class="steps">${each(S.admission.procedure, (p) => `<li><h3 class="text-xl">${p.title}</h3><p class="mt-1 text-[color:var(--muted)]">${p.text}</p></li>`)}</ol></div>
      <div id="documents" class="card card-top self-start p-6 sm:p-9"><h2 class="title !text-3xl">${S.admission.documentsHeading}</h2><p class="mt-3 text-[color:var(--muted)]">${S.admission.documentsNote}</p><ul class="docs mt-6 grid gap-2.5">${each(S.admission.documents, (d) => { const [name, when] = d.split(/, (?=if )/); return `<li class="reveal"><span class="docs-tick">${icon("check")}</span><strong>${name}</strong>${when ? `<span class="docs-when">${when[0].toUpperCase() + when.slice(1)}</span>` : ""}</li>`; })}</ul></div></div>` }),
    enquiry: () => ({ id: "enquiry", cls: "section deep", html: `<span class="glow -left-20 bottom-0 h-96 w-96 bg-[#d85aa9]/50"></span>
      <div class="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16"><div><h2 class="title">${S.admission.enquiryHeading}</h2><p class="lead mt-4">${S.admission.enquiryText}</p>
      <p class="mt-8 flex items-center gap-3">${icon("phone")}<a class="link" href="tel:${K.phoneLink}">${K.phone}</a></p></div><div class="text-[color:var(--ink)]">${enquiryForm()}</div></div>` }),

    /* ---- Faculty ---- */
    faculty: () => ({ cls: "section", html: `<div class="wrap">${head(S.faculty.heading, S.faculty.lead)}<div class="-mt-6 mb-10">${note(S.faculty.note)}</div><div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${each(S.faculty.teaching, person)}</div></div>` }),
    support: () => ({ cls: "section mist", html: `<div class="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]"><h2 class="title">${S.faculty.supportHeading}</h2><div class="card reveal p-6 sm:p-8">${facts(S.faculty.support.map((s) => ({ label: s.role, value: s.name, confirm: s.confirm })))}</div></div>` }),

    /* ---- Academics ---- */
    programme: () => ({ id: "programme", cls: "section", html: `<div class="wrap">${head(S.course.heading, S.course.overview)}
      <div class="grid gap-6 lg:grid-cols-3">${each(S.course.strands, (s) => `<div class="card card-hover card-top reveal p-7"><h3 class="flex items-center gap-3 text-xl">${icon(s.icon, "text-[color:var(--violet)]")}${s.title}</h3><p class="mt-3 text-[color:var(--muted)]">${s.text}</p></div>`)}</div>
      <div class="mt-16 grid gap-6 md:grid-cols-2">${each(S.course.years, (y) => `<div class="card card-hover reveal p-8"><h3 class="font-serif text-3xl font-normal">${y.title}</h3><div class="mt-5">${ticks(y.points)}</div></div>`)}</div>
      <div class="mt-6">${note(S.course.yearsNote)}</div>
      <h2 class="title mb-10 mt-20 !text-3xl">${S.course.capacitiesHeading}</h2><div class="grid gap-5 md:grid-cols-2">${each(S.course.capacities, iconRow)}</div></div>` }),
    internship: () => ({ id: "internship", cls: "section deep", html: `<span class="glow -right-24 top-20 h-96 w-96 bg-[#d85aa9]/50"></span><div class="wrap grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
      <div><h2 class="title">${S.academics.internshipHeading}</h2><p class="lead mb-10 mt-4">${S.academics.internshipLead}</p><ol class="steps">${each(S.academics.internship, (p) => `<li><h3 class="text-xl">${p.title}</h3><p class="mt-1 text-[#dcd8ff]">${p.text}</p></li>`)}</ol></div>
      <div class="grid content-start gap-4">${each(S.academics.internshipFacts, (f) => `<div class="glass p-7"><p class="font-serif text-4xl">${f.value}</p><p class="mt-1">${f.label}</p></div>`)}${note(S.academics.internshipNote)}</div></div>` }),
    activities: () => ({ id: "activities", cls: "section", html: `<div class="wrap">${head(S.academics.activitiesHeading)}<div class="-mt-6 mb-10">${note(S.academics.activitiesNote)}</div><div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">${each(S.academics.activities, iconRow)}</div></div>` }),
    calendar: () => ({ id: "calendar", cls: "section mist", html: `<div class="wrap">${head(S.academics.calendarHeading)}<div class="-mt-6 mb-8">${note(S.academics.calendarNote)}</div>
      <div class="card overflow-x-auto" tabindex="0" role="region" aria-label="Academic calendar table"><table class="w-full min-w-[38rem] text-left"><thead class="bg-[color:var(--ink)] text-white"><tr><th scope="col" class="p-4 font-semibold">Month</th><th scope="col" class="p-4 font-semibold">First year</th><th scope="col" class="p-4 font-semibold">Second year</th></tr></thead>
      <tbody>${each(S.academics.calendar, (c) => `<tr class="border-t border-[color:var(--line)] align-top"><th scope="row" class="p-4 font-semibold">${c.month}</th><td class="p-4">${c.first}</td><td class="p-4">${c.second}</td></tr>`)}</tbody></table></div>
      <p class="mt-6"><a class="link" href="circulars.html">${T.circularsLink}</a></p></div>` }),

    /* ---- Facilities ---- */
    facilities: () => ({ cls: "section", html: `<div class="wrap">${head(S.facilities.heading, S.facilities.lead)}<div class="-mt-6 mb-10">${note(S.facilities.note)}</div>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${each(S.facilities.items, (f) => `<article class="card card-hover reveal"><div class="aspect-[4/3] overflow-hidden">${img(f.image, 640, 480, "h-full w-full object-cover")}</div><div class="p-5"><h3 class="flex gap-2 text-lg">${icon(f.icon, "mt-0.5 text-[color:var(--violet)]")}${f.title}</h3><p class="mt-1 text-[color:var(--muted)]">${f.text}</p></div></article>`)}</div></div>` }),
    "facilities-more": () => ({ cls: "section mist", html: `<div class="wrap">${head(S.facilities.supportHeading, "", tag(true))}<div class="card reveal p-7 sm:p-9">${ticks(S.facilities.support, "sm:grid-cols-2 lg:grid-cols-4 text-lg")}</div></div>` }),

    /* ---- Gallery ---- */
    gallery: () => ({ cls: "section", html: `<div class="wrap">${note(S.gallery.note)}
      <div class="my-8 flex flex-wrap gap-2" role="group" aria-label="Filter photos">${each(["All", ...S.gallery.categories], (c, i) => `<button type="button" class="chip" data-filter="${c}" aria-pressed="${!i}">${c}</button>`)}</div>
      <h2 class="sr-only">Photos</h2><p class="sr-only" role="status" id="gallery-count"></p>
      <div class="grid auto-rows-[15rem] gap-4 sm:grid-cols-2 lg:grid-cols-3" id="gallery-grid">${each(S.gallery.images, (g, i) => shot(g, i))}</div></div>` }),

    /* ---- Events and circulars ---- */
    events: () => {
      const group = (t, l) => l.length ? `<h2 class="title mb-8">${t}</h2><div class="mb-16 grid gap-5 md:grid-cols-2 ${l.length % 4 ? "lg:grid-cols-3" : "xl:grid-cols-4"}">${each(l, (e) => eventCard(e))}</div>` : "";
      return { cls: "section !pb-8", html: `<div class="wrap">${group(T.upcoming, upcoming)}${group(T.past, pastEvents)}</div>` };
    },
    circulars: () => ({ cls: "section", html: `<div class="wrap max-w-5xl">${note(S.circulars.note)}<h2 class="sr-only">All circulars</h2>
      <ul class="mt-8 grid gap-4">${each([...S.circulars.items].sort((a, b) => b.date.localeCompare(a.date)), (c) => `<li class="card card-hover reveal flex flex-wrap items-center gap-x-6 gap-y-4 p-6"><span class="badge hidden sm:grid">${icon("file-text")}</span>
        <div class="min-w-60 flex-1"><h3 class="text-lg">${c.title}</h3><p class="mt-1 flex flex-wrap items-center gap-2 text-[color:var(--muted)]"><time datetime="${c.date}">${date(c.date)}</time><span>${c.category}</span>${tag(c.confirm, S.settings.sampleLabel)}</p></div>
        <a class="btn btn-line text-[color:var(--royal)]" href="${c.file}" download aria-label="${T.download}: ${c.title}">${icon("download")}${T.download}</a></li>`)}</ul></div>` }),

    /* ---- Contact ---- */
    contact: () => ({ cls: "section", html: `<div class="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20"><div><h2 class="title mb-8">${T.officeHeading}</h2>${contactList()}</div><div><h2 class="title mb-8">${T.writeHeading}</h2>${contactForm()}</div></div>` }),
    map: () => ({ cls: "pb-20", html: `<div class="wrap"><h2 class="sr-only">Map</h2><div class="h-[26rem]">${map()}</div></div>` })
  };

  function chairmanPhoto() {
    const p = S.chairman.photo;
    return arch(p.src ? img(p, 640, 800) : `<span class="grid h-full place-items-center pt-6 text-center text-white">${icon("user-round", "text-7xl !stroke-1")}</span>`) + (p.src ? "" : `<p class="mt-3 text-center text-sm text-[color:var(--muted)]">${T.photoPending}</p>`);
  }

  /* ================================================ OPENING LOGO ANIMATION
     Covers the page while the logo assembles, then flies it into the header.
     A click, key press or scroll skips it. */
  function openingLogo() {
    const mode = S.settings.openingLogo;
    let seen = false;
    try { seen = sessionStorage.getItem("aim-opened") === "1"; sessionStorage.setItem("aim-opened", "1"); } catch { /* storage blocked */ }
    if (mode === "off" || calm || (mode !== "always" && seen)) return;
    const root = document.documentElement, box = document.createElement("div");
    box.className = "opening"; box.setAttribute("aria-hidden", "true");
    box.innerHTML = `<div class="opening-logo"><img class="logo ring" src="${C.logoFull}" alt=""><img class="logo core" src="${C.logoFull}" alt=""><i></i></div>
      <p class="opening-name">${C.nameLine1}<br>${C.nameLine2}</p>`;
    document.body.append(box); root.classList.add("opening-on");
    const mark = $(".opening-logo", box), ways = ["pointerdown", "keydown", "wheel", "touchmove"];
    let done = false;
    const finish = (fast) => {
      if (done) return;
      done = true; ways.forEach((w) => removeEventListener(w, skip));
      const home = $(".site-header img.logo"), a = mark.getBoundingClientRect(), b = home.getBoundingClientRect();
      const ms = fast ? 350 : 800;
      home.style.opacity = 0; box.classList.add("leaving"); root.classList.remove("opening-on");
      const end = () => { home.style.opacity = ""; box.remove(); };
      mark.animate([{ transform: "none" }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${b.width / a.width})` }], { duration: ms, easing: "cubic-bezier(.6,0,.2,1)", fill: "forwards" });
      setTimeout(end, ms);
    };
    const skip = () => finish(true);
    ways.forEach((w) => addEventListener(w, skip, { passive: true }));
    /* Start once the logo has loaded. On a very slow connection, do not wait. */
    const slow = setTimeout(() => finish(true), 2500);
    $(".core", box).decode().then(() => { clearTimeout(slow); if (done) return; box.classList.add("go"); setTimeout(() => finish(false), 2500); }).catch(() => { clearTimeout(slow); finish(true); });
  }

  /* ========================================================= HIDDEN PAGES */
  if (!S.settings.showFaculty) {
    if (pageKey === "faculty") return location.replace("index.html");
    const keep = (list) => list.filter((l) => l.url !== "faculty.html").map((l) => l.children ? { ...l, children: keep(l.children) } : l);
    S.navigation = keep(S.navigation);
    S.footer.quickLinks = keep(S.footer.quickLinks);
    $("[data-section='faculty-short']")?.remove();
  }

  /* ================================================================= RENDER */
  document.title = page.title;
  $('meta[name="description"]').content = page.description;
  header();
  $$("[data-section]").forEach((el) => {
    const make = sections[el.dataset.section];
    if (!make) return console.warn("Unknown section:", el.dataset.section);
    const s = make();
    el.className = s.cls || "";
    if (s.id) el.id = s.id;
    el.innerHTML = s.html;
  });
  footer();
  openingLogo();

  /* Structured data for search engines, only from content.js */
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: C.name, description: S.pages.home.description, url: K.websiteLink, logo: new URL(C.logoFull, K.websiteLink).href, foundingDate: "2006",
    ...(K.phoneConfirm ? {} : { telephone: K.phoneLink }), ...(K.emailConfirm ? {} : { email: K.email }),
    address: { "@type": "PostalAddress", streetAddress: "H. No. 1-1-171, Rao Taleem", addressLocality: "Bidar", postalCode: "585401", addressRegion: "Karnataka", addressCountry: "IN" } });
  document.head.append(ld);

  /* =============================================================== BEHAVIOUR */
  /* ---- Scroll progress line ---- */
  const progress = document.createElement("div");
  progress.className = "progress"; progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);

  /* ---- Sticky header and back to top ---- */
  const bar = $(".site-header"), top = $("#to-top");
  const onScroll = () => { bar.classList.toggle("stuck", scrollY > 40); top.classList.toggle("on", scrollY > 700); progress.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  top.onclick = () => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });

  /* ---- Menus ---- */
  const menuBtn = $("#menu-btn"), mobileNav = $("#mobile-nav");
  const setMenu = (open) => { mobileNav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu"); menuBtn.innerHTML = icon(open ? "x" : "menu"); };
  menuBtn.onclick = () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  mobileNav.onclick = (e) => { if (e.target.closest("a")) setMenu(false); };
  const drops = $$(".has-drop");
  const setDrop = (d, open) => { d.classList.toggle("open", open); $("button", d).setAttribute("aria-expanded", open); };
  drops.forEach((d) => {
    $("button", d).onclick = () => { const o = !d.classList.contains("open"); drops.forEach((x) => setDrop(x, x === d && o)); };
    d.addEventListener("focusout", (e) => { if (!d.contains(e.relatedTarget)) setDrop(d, false); });
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".has-drop")) drops.forEach((d) => setDrop(d, false)); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    drops.forEach((d) => { if (d.classList.contains("open")) { setDrop(d, false); $("button", d).focus(); } });
    if (mobileNav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });

  /* ---- Hero slides ---- */
  if ($("#hero")) {
    const slides = $$(".hero-slide"), dots = $$("[data-dot]"), pause = $("#hero-pause");
    let at = 0, timer = null;
    const show = (n) => { at = (n + slides.length) % slides.length; slides.forEach((s, i) => s.classList.toggle("on", i === at)); dots.forEach((d, i) => d.setAttribute("aria-current", i === at)); };
    const play = (on) => { clearInterval(timer); timer = on ? setInterval(() => show(at + 1), S.settings.heroSeconds * 1000) : null; pause.innerHTML = icon(on ? "pause" : "play"); pause.setAttribute("aria-label", on ? "Pause slides" : "Play slides"); };
    dots.forEach((d, i) => d.onclick = () => { show(i); play(false); });
    pause.onclick = () => play(!timer);
    play(!calm && slides.length > 1);
  }
  if ($("#ticker")) {
    const b = $("#ticker-pause"), t = $("#ticker");
    if (calm) b.hidden = true;
    b.onclick = () => { const p = t.classList.toggle("paused"); b.innerHTML = icon(p ? "play" : "pause"); b.setAttribute("aria-label", p ? "Play news" : "Pause news"); };
  }

  /* ---- Scroll reveal and counting numbers ---- */
  const count = (el) => {
    const end = +el.dataset.count, t0 = performance.now(), ms = 1300;
    const step = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / ms)); el.textContent = Math.round(end * (1 - (1 - k) ** 3)) + el.dataset.suffix; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window && !calm) {
    /* Everything that should arrive with motion. Direction comes from data-fx. */
    $$("main .card, main .glass, main .shot, main .note, main .steps > li, main .chip").forEach((el) => {
      if (!el.parentElement.closest(".reveal, .hero-slides")) el.classList.add("reveal");
    });
    $$("main .steps > li").forEach((el) => el.dataset.fx = "left");
    $$("main .shot, main .glass, main .chip").forEach((el) => el.dataset.fx = "zoom");
    $$("main .reveal").forEach((el) => { if ($(".arch", el) && !el.classList.contains("card")) el.dataset.fx = "zoom"; });
    /* Cards in the same row follow one another. */
    $$("main .reveal").forEach((el) => {
      const n = [...el.parentElement.children].filter((x) => x.classList.contains("reveal")).indexOf(el);
      el.style.transitionDelay = `${(n % 4) * 90}ms`;
    });
    const arrive = (el) => {
      el.classList.add("seen");
      setTimeout(() => { el.classList.remove("reveal", "seen"); el.style.transitionDelay = ""; }, 1300);
    };
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (!e.isIntersecting && e.boundingClientRect.bottom > 0) return;
      io.unobserve(e.target);
      e.target.dataset.count ? count(e.target) : arrive(e.target);
    }), { rootMargin: "0px 0px -7% 0px" });
    $$(".reveal, [data-count]").forEach((el) => io.observe(el));

    /* Photos inside arches drift slightly as the page scrolls. */
    const drift = $$("main .arch .pane > img").filter((el) => !el.closest("[data-section='hero'], .card"));
    let queued = false;
    const move = () => { queued = false; drift.forEach((el) => { const b = el.parentElement.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) el.style.translate = `0 ${(((b.top + b.height / 2) / innerHeight - .5) * -5).toFixed(2)}%`; }); };
    if (drift.length) { addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(move); } }, { passive: true }); move(); }
  } else $$(".reveal").forEach((el) => el.classList.add("seen"));

  /* ---- WhatsApp button before a number is added ---- */
  if ($("#wa-pending")) $("#wa-pending").onclick = () => {
    const n = $("#wa-note");
    n.hidden = !n.hidden;
    n.innerHTML = n.hidden ? "" : `${S.whatsapp.pending} <a class="link" href="tel:${K.phoneLink}">${K.phone}</a>`;
  };

  /* ---- Visitor counter: one visit per browser per day, India time ---- */
  if ($("#visitors")) (async () => {
    const box = $("#visitors"), V = S.visitors;
    const day = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    const local = !/^https?:$/.test(location.protocol) || /^(localhost|127\.|\[::1\])/.test(location.hostname);
    const store = { get: () => { try { return localStorage.getItem("aim-visit"); } catch { return null; } }, set: () => { try { localStorage.setItem("aim-visit", day); } catch { /* private mode */ } } };
    const isNew = !local && store.get() !== day;
    const ask = async (key) => {
      const res = await fetch(`https://abacus.jasoncameron.dev/${isNew ? "hit" : "get"}/${V.site}/${key}`, { cache: "no-store" });
      if (res.status === 404) return 0;
      if (!res.ok) throw new Error(res.status);
      return (await res.json()).value;
    };
    if (local) $("[data-visits-note]").textContent = V.previewNote;
    try {
      const [now, all] = await Promise.all([ask(`day-${day}`), ask("total")]);
      if (isNew) store.set();
      $("[data-visits='today']").textContent = now.toLocaleString("en-IN");
      $("[data-visits='total']").textContent = all.toLocaleString("en-IN");
      box.hidden = false;
    } catch { box.hidden = !local; }   /* if the service is down, show nothing rather than a wrong number */
  })();

  /* ---- Gallery filter ---- */
  $$("[data-filter]").forEach((b) => b.onclick = () => {
    $$("[data-filter]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    let n = 0;
    $$("#gallery-grid .shot").forEach((s) => { s.hidden = b.dataset.filter !== "All" && s.dataset.cat !== b.dataset.filter; if (!s.hidden) { if (!calm) s.animate([{ opacity: 0, transform: "scale(.92)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: n * 45, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }); n++; } });
    $("#gallery-count").textContent = `Showing ${n} photos`;
  });

  /* ---- News popup ---- */
  if ($("[data-event]")) {
    const pop = document.createElement("dialog");
    pop.className = "popup"; pop.setAttribute("aria-labelledby", "popup-title");
    document.body.append(pop);
    const open = (e) => {
      const line = (ic, text) => text ? `<li class="flex items-center gap-2">${icon(ic, "text-[color:var(--violet)]")}${text}</li>` : "";
      pop.innerHTML = `
        <button type="button" class="popup-x" data-close aria-label="${T.close}">${icon("x")}</button>
        <div class="popup-body" tabindex="-1">
          ${img(e.image, 1200, 600, "aspect-[5/2] w-full object-cover", true)}
          <div class="p-6 sm:p-9">
            <p class="flex flex-wrap items-center gap-2 text-[color:var(--muted)]"><span>${e.category}</span>${tag(e.confirm, S.settings.sampleLabel)}</p>
            <h2 id="popup-title" class="title mt-1 !text-3xl sm:!text-4xl">${e.title}</h2>
            <ul class="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-y border-[color:var(--line)] py-4 font-semibold">${line("calendar-days", `<time datetime="${e.date}">${date(e.date)}</time>`)}${line("clock", e.time)}${line("map-pin", e.venue)}</ul>
            <div class="mt-6 grid gap-4 text-lg">${each(e.details?.length ? e.details : [e.text], (d) => `<p>${d}</p>`)}</div>
            <div class="mt-8 flex flex-wrap gap-3"><button type="button" class="btn btn-main" data-close>${T.close}</button><a class="btn btn-line text-[color:var(--royal)]" href="contact.html">${T.eventContact}</a></div>
          </div>
        </div>`;
      pop.showModal(); $(".popup-body", pop).scrollTop = 0; document.body.style.overflow = "hidden";
    };
    document.addEventListener("click", (ev) => { const b = ev.target.closest("[data-event]"); if (b) open(S.events.items[b.dataset.event]); });
    pop.addEventListener("click", (ev) => { if (ev.target === pop || ev.target.closest("[data-close]")) pop.close(); });
    pop.addEventListener("close", () => { document.body.style.overflow = ""; });
  }

  /* ---- Lightbox ---- */
  const shots = $$("[data-shot]");
  if (shots.length) {
    const box = document.createElement("dialog");
    box.className = "lightbox"; box.setAttribute("aria-label", "Photo viewer");
    box.innerHTML = `<div class="flex items-center justify-between p-4"><p data-n class="px-2 tabular-nums"></p><button type="button" class="round" data-close aria-label="Close photo">${icon("x")}</button></div>
      <div class="flex min-h-0 items-center gap-2 px-3 sm:gap-4"><button type="button" class="round shrink-0" data-prev aria-label="Previous photo">${icon("chevron-left")}</button><div class="flex h-full min-w-0 flex-1"><img alt="" data-img></div><button type="button" class="round shrink-0" data-next aria-label="Next photo">${icon("chevron-right")}</button></div>
      <p data-cap class="p-5 text-center text-lg" aria-live="polite"></p>`;
    document.body.append(box);
    let set = [], i = 0;
    const show = (n) => { i = (n + set.length) % set.length; const g = S.gallery.images[set[i].dataset.shot]; const im = $("[data-img]", box); im.src = sized(g.src, 1600, 1066); im.alt = g.alt; if (!calm) im.animate([{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "ease-out" }); $("[data-cap]", box).textContent = `${g.caption} (${g.category})`; $("[data-n]", box).textContent = `${i + 1} of ${set.length}`; };
    shots.forEach((s) => s.onclick = () => { set = shots.filter((x) => !x.hidden); show(set.indexOf(s)); box.showModal(); document.body.style.overflow = "hidden"; });
    $("[data-prev]", box).onclick = () => show(i - 1);
    $("[data-next]", box).onclick = () => show(i + 1);
    $("[data-close]", box).onclick = () => box.close();
    box.addEventListener("close", () => { document.body.style.overflow = ""; });
    box.addEventListener("click", (e) => { if (!e.target.closest("button, img")) box.close(); });
    box.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); });
  }

  /* ---- Form checks and sending ---- */
  const rules = {
    name:    (v) => /^[\p{L}\p{M}][\p{L}\p{M} .'’-]+$/u.test(v) || "Enter your name using letters only.",
    phone:   (v) => /^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s()-]/g, "")) || "Enter a 10-digit Indian mobile number.",
    email:   (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Enter an email address like name@example.com.",
    percent: (v) => (/^\d{1,3}(\.\d+)?$/.test(v) && +v <= 100) || "Enter a number from 0 to 100.",
    message: (v) => v.length >= 10 || "Write at least 10 characters so we can help."
  };
  const checkField = (el) => {
    const v = el.value.trim(), label = el.labels[0].firstChild.textContent.trim().toLowerCase();
    const r = !v ? (el.required ? (el.tagName === "SELECT" ? `Choose your ${label}.` : `Enter your ${label}.`) : true) : (rules[el.dataset.rule]?.(v) ?? true);
    $(`#${el.id}-err`).textContent = r === true ? "" : r;
    r === true ? el.removeAttribute("aria-invalid") : el.setAttribute("aria-invalid", "true");
    return r === true;
  };
  $$("[data-form]").forEach((f) => {
    const fields = $$("input, select, textarea", f).filter((el) => el.name !== "botcheck"), out = $("[data-result]", f);
    fields.forEach((el) => {
      el.addEventListener("blur", () => { if (el.value.trim() || el.hasAttribute("aria-invalid")) checkField(el); });
      el.addEventListener("input", () => { out.innerHTML = ""; if (el.hasAttribute("aria-invalid")) checkField(el); });
    });
    const kind = f.dataset.form, button = $("button", f), F = S.forms;
    const say = (good, heading, text, extra = "") => {
      out.innerHTML = `<div class="mt-6 flex gap-4 rounded-2xl border p-5 ${good ? "border-[#b9b4ee] bg-[color:var(--mist)]" : "border-[#e7a3c4] bg-[#fdeef5]"}">${icon(good ? "check" : "info", "mt-1 text-xl text-[color:var(--violet)]")}<div class="min-w-0"><p class="font-semibold">${heading}</p><p class="mt-1">${text}</p>${extra}</div></div>`;
      out.focus();
    };
    const labelOf = (el) => el.labels[0].firstChild.textContent.trim();
    /* Ready-filled email and WhatsApp links, used when sending fails */
    const otherWays = () => {
      const text = `${F.emailSubject[kind]}\n\n` + fields.filter((el) => el.value.trim()).map((el) => `${labelOf(el)}: ${el.value.trim()}`).join("\n");
      const wa = S.whatsapp.number.replace(/\D/g, ""), to = F.sendTo[kind] || K.email;
      return `<div class="mt-4 flex flex-wrap gap-2"><a class="btn btn-soft" href="mailto:${to}?subject=${encodeURIComponent(F.emailSubject[kind])}&body=${encodeURIComponent(text)}">${F.byEmail}</a>${wa ? `<a class="btn btn-soft" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent(text)}">${F.byWhatsapp}</a>` : ""}<a class="btn btn-soft" href="tel:${K.phoneLink}">${T.callOffice}</a></div>`;
    };
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (button.disabled) return;
      const bad = fields.filter((el) => !checkField(el));
      if (bad.length) { out.innerHTML = ""; return bad[0].focus(); }
      if (!/^https?:$/.test(location.protocol)) return say(true, F.previewHeading, F.previewText, otherWays());
      const key = (F.accessKey[kind] || F.accessKey.enquiry || "").trim();
      if (!key) return say(true, F.chooseHeading, F.chooseText, otherWays());

      const data = { access_key: key, subject: F.emailSubject[kind] };
      if (f.elements.botcheck.value) data.botcheck = true;
      fields.forEach((el) => { if (el.value.trim()) data[el.type === "email" ? "email" : labelOf(el) === "Subject" ? "Topic" : labelOf(el)] = el.value.trim(); });
      const label = button.textContent, stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
      button.disabled = true; button.textContent = F.sending; out.innerHTML = "";
      try {
        const res = await fetch("https://api.web3forms.com/submit", { method: "POST", signal: stop.signal, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        const reply = await res.json();
        /* Only a clear yes from the service counts as sent. */
        if (res.ok && reply.success === true) { f.reset(); say(true, F.successHeading, F.successText); }
        else { console.warn("Form service:", reply.message || reply.body?.message || res.status); say(false, F.failHeading, F.failText, otherWays()); }
      } catch { say(false, F.failHeading, F.failText, otherWays()); }
      finally { clearTimeout(timer); button.disabled = false; button.textContent = label; }
    });
  });

  /* ---- Jump to #section after the page has been built ---- */
  if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "auto" }));
})();
