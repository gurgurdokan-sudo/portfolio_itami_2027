/// <reference path="./data.js" />
document.addEventListener("DOMContentLoaded", function () {
  renderSkills("all");
  renderHistory();
  setupFilter();
  setupNavToggle();
  setupMarker();
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
});

/** @param {string} filter */
function renderSkills(filter) {
  const list = document.getElementById("skill-list");
  if (!list) return;
  list.innerHTML = "";
  SKILLS
    .filter(function (skill) { return filter === "all" || skill.category === filter; })
    .forEach(function (skill) {
      const li = document.createElement("li");
      li.className = "skill-item";
      if (skill.img) {
        const img = document.createElement("img");
        img.src = skill.img;
        img.alt = skill.name;
        li.appendChild(img);
      }
      const name = document.createElement("span");
      name.className = "skill-name";
      name.textContent = skill.name;
      li.appendChild(name);
      const badge = document.createElement("span");
      badge.className = "skill-badge";
      badge.textContent = CATEGORY_LABELS[skill.category];
      li.appendChild(badge);
      const note = document.createElement("span");
      note.className = "skill-note";
      note.textContent = skill.note;
      li.appendChild(note);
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
        b.classList.toggle("is-active", b === btn);
      });
      renderSkills(btn.dataset.filter || "all");
    });
  });
}

function renderHistory() {
  const list = document.getElementById("history-list");
  if (!list) return;
  HISTORY.forEach(function (item) {
    const li = document.createElement("li");
    const period = document.createElement("span");
    period.className = "history-period";
    period.textContent = item.period;
    li.appendChild(period);
    li.appendChild(document.createTextNode(item.text));
    list.appendChild(li);
  });
}

function setupNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const navList = document.getElementById("nav-list");
  if (!toggle || !navList) return;
  toggle.addEventListener("click", function () {
    const isOpen = navList.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  navList.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navList.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 黄色マーカー
function setupMarker() {
  const markers = document.querySelectorAll(".js-marker");
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("inview");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "-50px 0px" });
  markers.forEach(function (el) { io.observe(el); });
}