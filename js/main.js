/* =========================================================
   Page behaviour: boot screen, navbar, bio typer,
   section rendering, scroll reveal, scroll progress.
   ========================================================= */
(function () {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- static links ---------- */
  $$("[data-resume]").forEach((a) => (a.href = PROFILE.resume));
  $("#fact-github").href = PROFILE.github;
  const linkedin = $("#fact-linkedin");
  if (PROFILE.linkedin) {
    linkedin.href = PROFILE.linkedin;
    $("#contact-linkedin").href = PROFILE.linkedin;
    linkedin.querySelector(".fact-sub").textContent = PROFILE.name;
  } else {
    linkedin.remove();
    $("#contact-linkedin").remove();
  }
  $("#year").textContent = new Date().getFullYear();

  /* ---------- smooth scroll + mobile menu ---------- */
  const navbar = $("#navbar");
  const toggle = $(".nav-toggle");
  const setMenu = (open) => {
    navbar.classList.toggle("open", open);
    toggle.textContent = open ? "✕" : "☰";
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.setAttribute("aria-expanded", String(open));
  };
  function dismissOutside(event) {
    if (navbar.classList.contains("open") && !navbar.contains(event.target)) setMenu(false);
  }
  document.addEventListener("pointerdown", dismissOutside);
  document.addEventListener("focusin", dismissOutside);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !navbar.classList.contains("open")) return;
    setMenu(false);
    toggle.focus();
  });
  window.matchMedia("(max-width: 860px)").addEventListener("change", () => setMenu(false));
  toggle.addEventListener("click", () => setMenu(!navbar.classList.contains("open")));
  // Avoid a second scroll adjustment as the sections above a saved position fill in.
  if (location.hash) {
    document.documentElement.style.overflowAnchor = "none";
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.documentElement.style.removeProperty("overflow-anchor");
    }));
  }
  // Native fragment navigation keeps history, modified clicks and keyboard behavior.
  $$("[data-scroll]").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  /* ---------- navbar background + scroll progress ---------- */
  const progress = $("#scroll-progress");
  let progTarget = 0, progCurrent = 0;
  let progressFrame = null;
  function tickProgress() {
    const delta = progTarget - progCurrent;
    if (reduceMotion || Math.abs(delta) < 0.0001) {
      progCurrent = progTarget;
      progressFrame = null;
    } else {
      progCurrent += delta * 0.12;
      progressFrame = requestAnimationFrame(tickProgress);
    }
    progress.style.transform = `scaleX(${progCurrent.toFixed(4)})`;
  }
  function onScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progTarget = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (progressFrame === null) progressFrame = requestAnimationFrame(tickProgress);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  if (window.ResizeObserver) new ResizeObserver(onScroll).observe(document.body, { box: "border-box" });
  onScroll();

  /* ---------- active nav link ---------- */
  const navLinks = $$("[data-nav]");
  const sections = $$("main > section[id]");
  const navBarRow = $(".nav-inner");
  let currentSection;
  let navFrame;
  function updateSection() {
    navFrame = null;
    const marker = Math.max(navBarRow.offsetHeight + 1, window.innerHeight * 0.25);
    const atEnd = window.scrollY > 0 &&
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    let current = sections[0];
    for (const section of sections) {
      if (!atEnd && section.getBoundingClientRect().top > marker) break;
      current = section;
    }
    if (current === currentSection) return;
    currentSection = current;
    navLinks.forEach((link) => {
      const active = link.dataset.nav === current.id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function scheduleSection() {
    if (navFrame == null) navFrame = requestAnimationFrame(updateSection);
  }
  window.addEventListener("scroll", scheduleSection, { passive: true });
  window.addEventListener("resize", scheduleSection);
  if (window.ResizeObserver) new ResizeObserver(scheduleSection).observe(document.body);
  scheduleSection();

  /* ---------- hero stats ---------- */
  $("#stats").innerHTML = STATS.map(
    (s) => `<div class="stat"><span class="stat-value" style="color:${s.color || "#fff"}">${esc(s.value)}</span><span class="stat-label">${esc(s.label)}</span></div>`
  ).join("");

  /* ---------- bio typer ---------- */
  const bioText = $("#bio-text");
  const bioCaret = $("#bio-caret");
  const bioBtn = $("#bio-btn");
  const bioMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const readable = $("#bio-readable");
  let bioIndex = 0;
  let typing = false;
  let timer;

  function finishBio() {
    clearTimeout(timer);
    bioText.innerHTML = BIOS[bioIndex];
    bioCaret.classList.add("hidden");
    typing = false;
    bioBtn.removeAttribute("aria-disabled");
  }

  function typeBio(html, speed = 25) {
    clearTimeout(timer);
    readable.innerHTML = html;
    if (bioMotion.matches) return finishBio();
    const letters = Array.from(readable.textContent);
    typing = true;
    bioBtn.setAttribute("aria-disabled", "true");
    bioCaret.classList.remove("hidden");
    bioText.textContent = "";
    let i = 0;
    function step() {
      if (i === letters.length) return finishBio();
      bioText.textContent += letters[i++];
      timer = setTimeout(step, speed);
    }
    step();
  }
  bioMotion.addEventListener("change", () => {
    if (typing && bioMotion.matches) finishBio();
  });
  bioBtn.addEventListener("click", () => {
    if (typing) return;
    bioIndex = (bioIndex + 1) % BIOS.length;
    typeBio(BIOS[bioIndex]);
  });

  /* ---------- boot screen ---------- */
  // This deferred script runs after parsing. Count time already spent loading.
  const boot = $("#boot");
  setTimeout(() => {
    boot.classList.add("done");
    setTimeout(() => boot.remove(), reduceMotion ? 0 : 360);
    typeBio(BIOS[bioIndex]);
  }, reduceMotion ? 0 : Math.max(0, 3500 - performance.now()));

  /* ---------- technologies ---------- */
  const fallbackTile = (name) => {
    const d = document.createElement("div");
    d.className = "tech-fallback";
    d.textContent = name.charAt(0);
    return d;
  };
  const techGrid = $("#tech-grid");
  SKILLS.forEach((cat) => {
    const col = document.createElement("div");
    col.className = "tech-col";
    col.innerHTML = `<h3 class="tech-cat">${esc(cat.label)}</h3><div class="tech-tiles"></div>`;
    const tiles = $(".tech-tiles", col);
    cat.items.forEach((item, i) => {
      const a = document.createElement("a");
      a.className = "tech-item";
      a.href = item.docs;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.setProperty("--i", i);
      a.innerHTML = `
        <div class="tech-inner">
          <div class="tech-tile" aria-hidden="true"><span class="tech-glow"></span></div>
          <span class="tech-name">${esc(item.name)}</span>
        </div>`;
      const tile = $(".tech-tile", a);
      if (item.icon) {
        const img = document.createElement("img");
        img.src = item.icon;
        img.alt = item.name;
        img.loading = "lazy";
        if (item.mono) img.className = "mono";
        img.addEventListener("error", () => img.replaceWith(fallbackTile(item.name)));
        tile.appendChild(img);
      } else {
        tile.appendChild(fallbackTile(item.name));
      }
      tiles.appendChild(a);
    });
    techGrid.appendChild(col);
  });
  $("#extra-chips").innerHTML = EXTRA_SKILLS.map((s) => `<span class="chip">${esc(s)}</span>`).join("");

  const search = $("#tech-query");
  const technologyGroups = $$(".tech-col", techGrid).map((column) => ({
    column,
    category: $(".tech-cat", column).textContent.toLowerCase(),
    links: $$(".tech-item", column),
  }));
  const chips = $$("#extra-chips .chip");
  function filterSkills() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    techGrid.classList.toggle("filtered", !!query);
    for (const { column, category, links } of technologyGroups) {
      let matches = 0;
      for (const link of links) {
        const name = $(".tech-name", link).textContent.toLowerCase();
        link.hidden = !category.includes(query) && !name.includes(query);
        if (!link.hidden) matches++;
      }
      column.hidden = matches === 0;
      count += matches;
    }
    for (const chip of chips) {
      chip.hidden = !chip.textContent.toLowerCase().includes(query);
      if (!chip.hidden) count++;
    }
    $(".extra-skills").hidden = chips.every((chip) => chip.hidden);
    $("#tech-count").textContent = !query ? "" : count === 0 ? "No matches. Try another term."
      : `${count} ${count === 1 ? "match" : "matches"}`;
  }
  search.addEventListener("input", filterSkills);
  search.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !search.value) return;
    event.preventDefault();
    search.value = "";
    filterSkills();
  });
  $(".tech-search").hidden = false;
  filterSkills();

  /* ---------- about ---------- */
  $("#about-summary").textContent = PROFILE.summary;

  let barIndex = 0;
  $("#arsenal").innerHTML = ARSENAL.map(
    (g) => `
    <div class="arsenal-group">
      <h4>${esc(g.title)}</h4>
      ${g.items
        .map(
          (it) => `
        <div class="bar-row">
          <span class="bar-name">${esc(it.name)}</span>
          <div class="bar"><div class="bar-fill" style="--w:${it.level}%;--d:${barIndex++ * 120}ms;background:${g.gradient}"></div></div>
        </div>`
        )
        .join("")}
    </div>`
  ).join("");

  const ICONS = {
    experience:
      '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>',
    education:
      '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422A12.083 12.083 0 0118.82 17.5 11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.82-2.555 12.083 12.083 0 01.66-6.922L12 14z"/></svg>',
    current:
      '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>',
    benchmark:
      '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>',
    eval:
      '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>',
    training:
      '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/></svg>',
    delivery:
      '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>',
  };
  ICONS.briefcase = ICONS.experience;
  ICONS.code =
    '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>';
  $("#timeline-items").innerHTML = TIMELINE.map(
    (e) => `
    <div class="tl-item ${e.type} reveal">
      <div class="tl-icon">${ICONS[e.type] || ICONS.experience}</div>
      <div class="glass-card tl-card">
        <div class="tl-year">${esc(e.year)}</div>
        <h3 class="tl-title">${esc(e.title)}${e.type === "current" ? '<span class="now-badge">NOW</span>' : ""}</h3>
        <div class="tl-org">${esc(e.org)}</div>
        ${e.points.length ? `<ul class="tl-points">${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
        ${e.tech.length ? `<div class="tl-tech">${e.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
      </div>
    </div>`
  ).join("");

  /* ---------- credentials ---------- */
  $("#cred-grid").innerHTML = CREDENTIALS.map(
    (c, i) => `
    <div class="cred-item reveal" style="transition-delay:${i * 90}ms">
      <div class="glass-card cred-card${c.current ? " current" : ""}">
        <div class="cred-head">
          <div class="cred-icon">${ICONS[c.icon] || ICONS.experience}</div>
          <div class="cred-titles">
            <h4 class="cred-title">${esc(c.title)}${c.current ? '<span class="now-badge">NOW</span>' : ""}</h4>
            <div class="cred-org">${esc(c.org)}</div>
          </div>
        </div>
        <p class="cred-desc">${esc(c.description)}</p>
        ${c.tags && c.tags.length ? `<div class="tl-tech">${c.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
      </div>
    </div>`
  ).join("");

  /* ---------- projects ---------- */
  // descriptions may contain <span class='gradient-highlight'> markup (trusted, from data.js)
  const projectGrid = $("#project-grid");
  // Image errors do not bubble. Capture them before assigning the card markup.
  projectGrid.addEventListener("error", (event) => {
    const image = event.target;
    if (image.matches(".proj-tag-icon")) {
      const badge = document.createElement("span");
      badge.className = "proj-badge";
      badge.textContent = image.alt;
      image.replaceWith(badge);
    } else if (image.matches(".project-image img")) {
      image.closest(".project-image").remove();
    }
  }, true);
  projectGrid.innerHTML = PROJECTS.map((p, i) => {
    const tags = p.tags
      .slice(0, 6)
      .map((t) =>
        TAG_ICONS[t]
          ? `<img src="${TAG_ICONS[t]}" alt="${esc(t)}" title="${esc(t)}" class="proj-tag-icon" width="20" height="20" loading="lazy" />`
          : `<span class="proj-badge">${esc(t)}</span>`
      )
      .join("");
    const detail = (label, text) =>
      text ? `<div class="proj-detail"><div class="proj-detail-label">${label}</div><div class="proj-detail-text">${esc(text)}</div></div>` : "";
    return `
    <article class="project-card" style="--i:${i}">
      <div class="project-halo" aria-hidden="true"></div>
      <div class="project-inner">
        <div class="project-image">
          <img src="${esc(p.image)}" alt="${esc(p.title)} repository preview" loading="lazy" />
          <div class="project-image-fade"></div>
        </div>
        <div class="project-head">
          <span class="project-category">${esc(p.category)}</span>
          <h3 class="project-title">${esc(p.title)}</h3>
          <div class="project-by">by ${esc(p.by)}</div>
          <div class="project-tags">${tags}</div>
        </div>
        <div class="project-body">
          <p class="project-desc">${p.description}</p>
          ${detail("My Contribution", p.contribution)}
          ${detail("Where It Meets My Work", p.connection)}
        </div>
        <div class="project-actions">
          ${p.demoUrl ? `<a class="proj-btn primary" aria-label="${esc(p.demoLabel || "Live Demo")} for ${esc(p.title)}" href="${esc(p.demoUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.demoLabel || "Live Demo")}</a>` : ""}
          ${p.githubUrl ? `<a class="proj-btn dark" aria-label="GitHub repository for ${esc(p.title)}" href="${esc(p.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ""}
        </div>
      </div>
    </article>`;
  }).join("");

  /* ---------- contact ---------- */
  const developerStats = [
    [PROJECTS.length, "Featured Projects"],
    [SKILLS.flatMap((group) => group.items).length, "Technologies"],
    [CREDENTIALS.length, "Credentials"],
    [YEARS_EXPERIENCE, "Years Experience"],
  ];
  $("#developer-stats").innerHTML = developerStats.map(([value, label]) =>
    `<div><strong>${esc(value)}</strong>${label}</div>`
  ).join("");
  $("#contact-github").href = PROFILE.github;
  const contactEmail = $("#contact-email");
  contactEmail.href = `mailto:${PROFILE.email}`;
  $("span", contactEmail).textContent = PROFILE.email;

  if (PROFILE.email) {
    const copy = $("#copy-email");
    const status = $("#copy-status");
    $(".copy-address").hidden = false;
    copy.addEventListener("click", async () => {
      status.textContent = "";
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        status.textContent = "Email copied.";
      } catch {
        const range = document.createRange();
        range.selectNodeContents($("span", contactEmail));
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = "Address selected. Use your device’s Copy command.";
      }
    });
  }

  const form = $("#contact-form");
  const message = form.elements.message;
  $("button", form).disabled = !PROFILE.email;

  const budget = $("#message-budget");
  const warning = $("#message-warning");
  function updateMessage() {
    const remaining = Math.max(0, message.maxLength - message.value.length);
    message.setCustomValidity(message.value && !message.value.trim() ? "Please enter a message." : "");
    budget.textContent = `${remaining} ${remaining === 1 ? "character" : "characters"} remaining`;
    const notice = remaining === 0 ? "Message limit reached."
      : remaining <= 100 ? "Almost at the message limit." : "";
    if (warning.textContent !== notice) warning.textContent = notice;
  }
  message.addEventListener("input", updateMessage);
  form.addEventListener("reset", () => queueMicrotask(updateMessage));
  window.addEventListener("pageshow", updateMessage);
  updateMessage();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = `${data.get("firstName").trim()} ${data.get("lastName").trim()}`;
    const subject = `${data.get("topic")} inquiry from ${name}`;
    const body = `${message.value.trim()}\n\n${name}\n${data.get("email")}`.replace(/\r?\n/g, "\r\n");
    window.location.href = `${contactEmail.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- scroll reveal ---------- */
  const revealItems = $$(".reveal, .tech-tiles, .arsenal, .project-card");
  if (!window.IntersectionObserver) {
    revealItems.forEach((item) => item.classList.add("in"));
    return;
  }
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  revealItems.forEach((el) => revealObserver.observe(el));
})();
