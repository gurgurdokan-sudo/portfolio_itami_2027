/// <reference path="./data.js" />
document.addEventListener("DOMContentLoaded", function () {
  renderSkills("all");
  renderQualifications();
  renderHistory();
  renderArchive();
  setupFilter();
  setupTaminoieTabs();
  setupNavToggle();
  setupMarker();
  setupImageFallbacks();

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
});

/** @type {Record<string, { bg: string, svg: string } | undefined>} */
const SKILL_ICON_META = {
  "python-django": {
    bg: "icon-bg-python",
    svg: '<svg viewBox="0 0 32 32" fill="none"><path d="M15.8 4c-5.8 0-5.4 2.5-5.4 2.5v2.6h5.5v.8H8.2S4 9.4 4 15.2s3.7 5.6 3.7 5.6h2.2v-2.7s-.1-3.7 3.6-3.7h5.6s3.4.1 3.4-3.3V6.9S23 4 15.8 4zm-2.9 1.7a1 1 0 110 2 1 1 0 010-2z" fill="#4b8bbe"/><path d="M16.2 28c5.8 0 5.4-2.5 5.4-2.5v-2.6h-5.5v-.8h7.7s4.2.5 4.2-5.3-3.7-5.6-3.7-5.6h-2.2v2.7s.1 3.7-3.6 3.7h-5.6s-3.4-.1-3.4 3.3v4.2S9 28 16.2 28zm2.9-1.7a1 1 0 110-2 1 1 0 010 2z" fill="#ffd43b"/></svg>',
  },
  prefect: {
    bg: "icon-bg-prefect",
    svg: '<svg viewBox="0 0 32 32" fill="none"><path d="M16 4l10 5.8v7.6L16 23.2v-5.6l5-2.9v-1.8L16 10l-5 2.9v14.8l-5-2.9V9.8L16 4z" fill="#60a5fa"/><path d="M16 10l5 2.9v1.8L16 17.6l-5-2.9v-1.8L16 10z" fill="#e0f2fe"/></svg>',
  },
  "sql-db": {
    bg: "icon-bg-sql",
    svg: '<svg viewBox="0 0 32 32" fill="none" stroke="#f2d357" stroke-width="1.9"><ellipse cx="16" cy="8.5" rx="9" ry="3.5" fill="rgba(242,211,87,0.18)"/><path d="M7 8.5v7c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5v-7"/><path d="M7 15.5v7c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5v-7"/><path d="M12.5 14.2h7" stroke-linecap="round" stroke-opacity="0.65"/></svg>',
  },
  "qa-log": {
    bg: "icon-bg-qa",
    svg: '<svg viewBox="0 0 32 32" fill="none" stroke="#f2d357" stroke-width="1.9"><path d="M16 4.5l9 3.6v7.4c0 5.7-3.8 10.1-9 12-5.2-1.9-9-6.3-9-12V8.1l9-3.6z" fill="rgba(242,211,87,0.14)"/><path d="M12.2 16l2.6 2.6 5.2-5.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
  "django-app": {
    bg: "icon-bg-django",
    svg: '<svg viewBox="0 0 32 32" fill="none"><text x="16" y="21.5" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="15" fill="#ffffff">dj</text><rect x="6" y="25" width="20" height="2" rx="1" fill="#44b78b"/></svg>',
  },
  slack: {
    bg: "icon-bg-slack",
    svg: '<svg viewBox="0 0 32 32" fill="none"><rect x="5" y="13" width="9" height="4" rx="2" fill="#36c5f0"/><rect x="10" y="5" width="4" height="9" rx="2" fill="#2eb67d"/><rect x="18" y="15" width="9" height="4" rx="2" fill="#ecb22e"/><rect x="18" y="18" width="4" height="9" rx="2" fill="#e01e5a"/><circle cx="12" cy="20" r="2.2" fill="#36c5f0"/><circle cx="20" cy="12" r="2.2" fill="#2eb67d"/><circle cx="12" cy="25" r="2.2" fill="#e01e5a"/><circle cx="25" cy="20" r="2.2" fill="#ecb22e"/></svg>',
  },
  react: {
    bg: "icon-bg-react",
    svg: '<svg viewBox="0 0 32 32" fill="none" stroke="#61dafb" stroke-width="1.6"><circle cx="16" cy="16" r="2.4" fill="#61dafb" stroke="none"/><ellipse cx="16" cy="16" rx="11" ry="4.4"/><ellipse cx="16" cy="16" rx="11" ry="4.4" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="11" ry="4.4" transform="rotate(120 16 16)"/></svg>',
  },
  aws: {
    bg: "icon-bg-aws",
    svg: '<svg viewBox="0 0 32 32" fill="none"><text x="16" y="16.5" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="10.5" fill="#ffffff">AWS</text><path d="M7.5 21.5c5.2 3.8 11.8 3.8 17 0" stroke="#ff9900" stroke-width="2.1" stroke-linecap="round"/><path d="M22.4 20.4l2.8.8-1.2 2.7" stroke="#ff9900" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
  "html-css-js": {
    bg: "icon-bg-js",
    svg: '<svg viewBox="0 0 32 32" fill="none"><rect x="5" y="5" width="22" height="22" rx="4" fill="#f7df1e"/><text x="16" y="21.5" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="12" fill="#1f1d1c">JS</text></svg>',
  },
  rust: {
    bg: "icon-bg-rust",
    svg: '<svg viewBox="0 0 32 32" fill="none" stroke="#e07a5f" stroke-width="1.8"><circle cx="16" cy="16" r="8.2" stroke-dasharray="3.2 2.4" stroke-width="3.2"/><circle cx="16" cy="16" r="6" fill="#271713"/><text x="16" y="20" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="11.5" fill="#f4a261" stroke="none">R</text></svg>',
  },
  java: {
    bg: "icon-bg-java",
    svg: '<svg viewBox="0 0 32 32" fill="none" stroke-width="1.8" stroke-linecap="round"><path d="M12.5 8.5c0-1.8 1.5-2.2 1.5-3.8" stroke="#f89820"/><path d="M17.5 8.5c0-1.8 1.5-2.2 1.5-3.8" stroke="#5382a1"/><path d="M8.5 13h12.5v5.5a6.2 6.2 0 01-6.2 6.2h0a6.2 6.2 0 01-6.3-6.2V13z" stroke="#e2e8f0" fill="rgba(83,130,161,0.28)"/><path d="M21 14.5h1.8a2.5 2.5 0 010 5H21" stroke="#e2e8f0"/><path d="M7.5 27h15" stroke="#f89820"/></svg>',
  },
  tomcat: {
    bg: "icon-bg-tomcat",
    svg: '<svg viewBox="0 0 32 32" fill="none" stroke="#f2d357" stroke-width="1.7"><path d="M9 11l2.8-5 3.2 4h2l3.2-4 2.8 5v6.5c0 4.5-3.1 8-7 8s-7-3.5-7-8V11z" fill="rgba(242,211,87,0.16)"/><circle cx="13.5" cy="15.5" r="1.2" fill="#f2d357" stroke="none"/><circle cx="18.5" cy="15.5" r="1.2" fill="#f2d357" stroke="none"/><path d="M14.2 19.2c1 .8 2.6.8 3.6 0" stroke-linecap="round"/></svg>',
  },
  "html5-css3": {
    bg: "icon-bg-html5",
    svg: '<svg viewBox="0 0 32 32" fill="none"><path d="M7 5h18l-1.7 18.2L16 26.8l-7.3-3.6L7 5z" fill="#e34f26"/><path d="M16 7v17.7l5.8-2.9L23.2 7H16z" fill="#ef652a"/><text x="16" y="19.5" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="11.5" fill="#ffffff">5</text></svg>',
  },
  unity: {
    bg: "icon-bg-unity",
    svg: '<svg viewBox="0 0 32 32" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linejoin="round"><path d="M16 5l9.5 5.5v11L16 27l-9.5-5.5v-11L16 5z" fill="rgba(255,255,255,0.08)"/><path d="M16 5v11m0 0l9.5-5.5M16 16l-9.5-5.5M16 16v11"/></svg>',
  },
  cpp: {
    bg: "icon-bg-cpp",
    svg: '<svg viewBox="0 0 32 32" fill="none"><path d="M16 4.5l10 5.8v11.4l-10 5.8-10-5.8V10.3l10-5.8z" fill="#004482" stroke="#659ad2" stroke-width="1.5"/><text x="16" y="19.5" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="10.2" fill="#ffffff">C++</text></svg>',
  },
};

/** @param {string} filter */
function renderSkills(filter) {
  const list = document.getElementById("skill-list");
  const countEl = document.getElementById("skill-count");
  if (!list) return;

  const filtered = SKILLS.filter(function (skill) {
    return filter === "all" || skill.category === filter;
  });

  if (countEl) {
    countEl.textContent = "表示中 " + filtered.length + " / " + SKILLS.length + " 件";
  }

  list.innerHTML = "";
  filtered.forEach(function (skill) {
    const li = document.createElement("li");
    li.className = "skill-item";

    const meta = SKILL_ICON_META[skill.icon];
    const iconBox = document.createElement("div");
    iconBox.className = "skill-icon " + (meta ? meta.bg : "icon-bg-python");
    iconBox.setAttribute("aria-hidden", "true");
    if (meta) {
      iconBox.innerHTML = meta.svg;
    }
    li.appendChild(iconBox);

    const body = document.createElement("div");
    body.className = "skill-body";

    const head = document.createElement("div");
    head.className = "skill-head";

    const name = document.createElement("h3");
    name.className = "skill-name";
    name.textContent = skill.name;
    head.appendChild(name);

    const category = document.createElement("span");
    category.className = "skill-category";
    /** @type {Record<string, string>} */
    const CATEGORY_LABELS = {
      school: "職業訓練校",
      work: "業務経験",
      hobby: "趣味・個人開発",
    };  
    category.textContent = CATEGORY_LABELS[skill.category] || "";
    head.appendChild(category);

    body.appendChild(head);

    const note = document.createElement("p");
    note.className = "skill-note";
    note.textContent = skill.note;
    body.appendChild(note);

    li.appendChild(body);
    list.appendChild(li);
  });
}

function renderQualifications() {
  const list = document.getElementById("qualification-list");
  if (!list) return;

  list.innerHTML = "";
  QUALIFICATIONS.forEach(function (qual) {
    const li = document.createElement("li");
    li.className = "qual-item";

    const crest = document.createElement("div");
    crest.className = "qual-crest";
    crest.setAttribute("aria-hidden", "true");
    crest.innerHTML =
      '<svg viewBox="0 0 40 40" class="qual-crest-svg" fill="none">' +
      '<path d="M20 4l13 5.2v10.2c0 8.1-5.6 13.7-13 16.6C12.6 33.1 7 27.5 7 19.4V9.2L20 4z" stroke="#f2d357" stroke-width="1.2"/>' +
      "</svg>" +
      "<span>" +
      qual.code +
      "</span>";
    li.appendChild(crest);

    const info = document.createElement("div");
    const name = document.createElement("p");
    name.className = "qual-name";
    name.textContent = qual.name;
    const sub = document.createElement("p");
    sub.className = "qual-sub";
    sub.textContent = qual.subtitle;
    info.appendChild(name);
    info.appendChild(sub);

    li.appendChild(info);
    list.appendChild(li);
  });
}

function renderHistory() {
  const list = document.getElementById("history-list");
  if (!list) return;

  list.innerHTML = "";
  HISTORY.forEach(function (item) {
    const li = document.createElement("li");
    li.className = "history-item";

    const dot = document.createElement("span");
    dot.className = "history-dot";
    dot.setAttribute("aria-hidden", "true");
    li.appendChild(dot);

    const row = document.createElement("div");
    row.className = "history-row";

    const period = document.createElement("span");
    period.className = "history-period";
    period.textContent = item.period;
    row.appendChild(period);

    const content = document.createElement("div");
    content.className = "history-content";
    const text = document.createElement("p");
    text.textContent = item.text;
    content.appendChild(text);

    if (item.note) {
      const note = document.createElement("p");
      note.className = "history-note";
      note.textContent = "※ " + item.note;
      content.appendChild(note);
    }

    row.appendChild(content);
    li.appendChild(row);
    list.appendChild(li);
  });
}

function renderArchive() {
  const list = document.getElementById("archive-list");
  if (!list) return;

  list.innerHTML = "";
  ARCHIVE_LINKS.forEach(function (item) {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = item.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "archive-link";

    const info = document.createElement("div");
    const title = document.createElement("p");
    title.className = "archive-title";
    title.textContent = item.title;
    const sub = document.createElement("p");
    sub.className = "archive-sub";
    sub.textContent = item.subject;
    info.appendChild(title);
    info.appendChild(sub);

    const arrow = document.createElement("span");
    arrow.className = "archive-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    link.appendChild(info);
    link.appendChild(arrow);
    li.appendChild(link);
    list.appendChild(li);
  });
}

function setupFilter() {
  const buttons = /** @type {NodeListOf<HTMLButtonElement>} */ (
    document.querySelectorAll(".filter-btn")
  );
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderSkills(btn.dataset.filter || "all");
    });
  });
}

function setupTaminoieTabs() {
  const tabButtons = /** @type {NodeListOf<HTMLButtonElement>} */ (
    document.querySelectorAll(".arch-tab")
  );
  const panel = document.getElementById("arch-panel");
  const stackEl = document.getElementById("arch-stack");
  if (!tabButtons.length || !panel || !stackEl) return;

  /** @param {string} layerId */
  function renderPanel(layerId) {
    if (!panel || !stackEl) return;
    const layer = TAMINOIE_LAYERS.find(function (l) {
      return l.id === layerId;
    }) || TAMINOIE_LAYERS[0];

    panel.innerHTML = "";
    const heading = document.createElement("h4");
    heading.className = "arch-title";
    heading.textContent = layer.title;
    panel.appendChild(heading);

    const summary = document.createElement("p");
    summary.className = "arch-summary";
    summary.textContent = layer.summary;
    panel.appendChild(summary);

    const ul = document.createElement("ul");
    ul.className = "arch-points";
    layer.points.forEach(function (pt) {
      const li = document.createElement("li");
      li.textContent = pt;
      ul.appendChild(li);
    });
    panel.appendChild(ul);

    stackEl.textContent = layer.stack;
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const id = btn.dataset.layer || "django";
      tabButtons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderPanel(id);
    });
  });

  renderPanel("django");
}

function setupNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (!toggle || !mobileNav) return;

  toggle.addEventListener("click", function () {
    const isOpen = mobileNav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mobileNav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 黄色マーカーのスクロール表示演出
function setupMarker() {
  const markers = document.querySelectorAll(".js-marker");
  if (!markers.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    markers.forEach(function (el) {
      el.classList.add("inview");
    });
    return;
  }

  const io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("inview");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "-300px 0px" }
  );

  markers.forEach(function (el) {
    io.observe(el);
  });
}

function setupImageFallbacks() {
  /** @type {NodeListOf<HTMLImageElement>} */
  const images = document.querySelectorAll("img[data-fallback]");
  images.forEach(function (img) {
    img.addEventListener("error", function () {
      const parent = img.parentElement;
      if (!parent) return;
      img.style.display = "none";
      const box = document.createElement("div");
      box.className = "img-fallback";
      box.textContent = img.getAttribute("data-fallback") || img.alt || "";
      parent.appendChild(box);
    });
  });
}
