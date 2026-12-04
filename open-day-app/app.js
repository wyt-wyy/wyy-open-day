(() => {
  const data = window.OPEN_DAY_DATA;
  if (!data) return;

  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");

  navToggle?.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    siteNav?.classList.toggle("is-open", !open);
  });

  siteNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle?.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    });
  });

  const intro = data.schoolIntro;
  if (intro) {
    const motto = document.getElementById("school-motto");
    if (motto && intro.motto) motto.textContent = intro.motto;

    const featureGrid = document.getElementById("school-feature-grid");
    if (featureGrid) {
      const lp = intro.languagePolicy;
      const dse = intro.dse;
      featureGrid.innerHTML = `
        <article class="school-feature school-feature--lang">
          <div class="school-feature__top">
            <h3>${lp.title}</h3>
            ${lp.badge ? `<span class="badge">${lp.badge}</span>` : ""}
          </div>
          <p class="school-feature__summary">${lp.summary}</p>
          <h4>${lp.junior.title}</h4>
          <ul>
            ${lp.junior.points.map((p) => `<li>${p}</li>`).join("")}
          </ul>
          <h4>${lp.senior.title}</h4>
          <p><strong>英語授課科目（節錄）：</strong>${lp.senior.englishSubjects}</p>
          <p><strong>中文授課科目（節錄）：</strong>${lp.senior.chineseSubjects}</p>
          <h4>英語學習與語境</h4>
          <ul>
            ${lp.englishLife.map((p) => `<li>${p}</li>`).join("")}
          </ul>
        </article>
        <article class="school-feature school-feature--dse">
          <div class="school-feature__top">
            <h3>${dse.title}</h3>
          </div>
          <div class="dse-stats">
            ${dse.stats
              .map(
                (s) => `
              <div class="dse-stat">
                <strong>${s.value}${
                  s.suffix ? `<span class="dse-stat__unit">${s.suffix}</span>` : ""
                }</strong>
                <span>${s.label}</span>
              </div>`
              )
              .join("")}
          </div>
          ${dse.note ? `<p class="school-feature__note">${dse.note}</p>` : ""}
          <h4>${dse.pathwaysTitle}</h4>
          <ul class="pathway-list">
            ${dse.pathways
              .map((p) => `<li><span>${p.school}</span><strong>${p.programme}</strong></li>`)
              .join("")}
          </ul>
        </article>`;
    }

    const blocks = document.getElementById("school-blocks");
    if (blocks && intro.highlights) {
      blocks.innerHTML = intro.highlights
        .map(
          (block) => `
        <article class="school-block">
          <h3>${block.title}</h3>
          <ul>
            ${block.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </article>`
        )
        .join("");
    }
  }

  const sessionGrid = document.getElementById("session-grid");
  if (sessionGrid) {
    sessionGrid.innerHTML = data.sessions
      .map(
        (session, index) => `
      <article class="session-card${session.badge === "已滿" ? " session-card--full" : ""}" style="animation-delay:${index * 80}ms">
        <div class="session-card__top">
          <h3>${session.title}</h3>
          ${
            session.badge
              ? `<span class="badge${session.badge === "已滿" ? " badge--full" : ""}">${session.badge}</span>`
              : ""
          }
        </div>
        <p class="session-card__loc">${session.location}${session.note ? ` · ${session.note}` : ""}</p>
        <ul class="slot-list">
          ${session.slots
            .map(
              (slot) => `
            <li>
              <span>${slot.label}</span>
              <span>${slot.time}</span>
            </li>`
            )
            .join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  const showGrid = document.getElementById("show-grid");
  if (showGrid) {
    showGrid.innerHTML = data.performances
      .map(
        (item, index) => `
      <li style="animation-delay:${index * 50}ms">
        <strong>${item.zh}</strong>
        <span>${item.en}</span>
      </li>`
      )
      .join("");
  }

  const tags = ["全部", ...Array.from(new Set(data.booths.map((b) => b.tag)))];
  const filters = document.getElementById("booth-filters");
  const boothList = document.getElementById("booth-list");
  let activeTag = "全部";

  const renderBooths = () => {
    if (!boothList) return;
    const items = data.booths.filter((b) => activeTag === "全部" || b.tag === activeTag);
    boothList.innerHTML = items
      .map(
        (booth) => `
      <details class="booth">
        <summary>
          <div class="booth__title-row">
            <h3>${booth.name}</h3>
            <span class="booth__tag">${booth.tag}</span>
          </div>
          <p class="booth__meta">${booth.floor}</p>
          <p class="booth__meta">${booth.summary}</p>
        </summary>
        <div class="booth__body">
          <ul>
            ${booth.activities.map((a) => `<li>${a}</li>`).join("")}
          </ul>
        </div>
      </details>`
      )
      .join("");
  };

  if (filters) {
    filters.innerHTML = tags
      .map(
        (tag) => `
      <button type="button" class="filter-btn" data-tag="${tag}" aria-pressed="${tag === activeTag}">
        ${tag}
      </button>`
      )
      .join("");

    filters.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-tag]");
      if (!btn) return;
      activeTag = btn.getAttribute("data-tag") || "全部";
      filters.querySelectorAll(".filter-btn").forEach((el) => {
        el.setAttribute("aria-pressed", String(el.getAttribute("data-tag") === activeTag));
      });
      renderBooths();
    });
  }

  renderBooths();

  const rainPlan = data.rainPlan;
  if (rainPlan) {
    const rainTitle = document.getElementById("rain-title");
    const rainLede = document.getElementById("rain-lede");
    const rainMovesTitle = document.getElementById("rain-moves-title");
    const rainMoves = document.getElementById("rain-moves");
    const rainNote = document.getElementById("rain-note");

    if (rainTitle && rainPlan.title) rainTitle.textContent = rainPlan.title;
    if (rainLede) rainLede.textContent = rainPlan.subtitle || "";
    if (rainMovesTitle && rainPlan.heading) rainMovesTitle.textContent = rainPlan.heading;
    if (rainNote) rainNote.textContent = rainPlan.note || "";
    if (rainMoves && Array.isArray(rainPlan.moves)) {
      rainMoves.innerHTML = rainPlan.moves
        .map(
          (move, index) => `
        <li style="animation-delay:${index * 60}ms">
          <span class="rain-moves__from">${move.from}</span>
          <span class="rain-moves__arrow" aria-hidden="true">→</span>
          <span class="rain-moves__to">${move.to}</span>
        </li>`
        )
        .join("");
    }
  }

  const floorTabs = document.getElementById("floor-tabs");
  const floorPanel = document.getElementById("floor-panel");
  let activeFloor = data.floors[0]?.id;

  const renderFloor = () => {
    const floor = data.floors.find((f) => f.id === activeFloor) || data.floors[0];
    if (!floor || !floorPanel) return;
    floorPanel.innerHTML = `
      <ul class="place-list">
        ${floor.places
          .map(
            (place) => `
          <li>
            <strong>${place.name}</strong>
            <span>${place.hint}</span>
          </li>`
          )
          .join("")}
      </ul>`;
  };

  if (floorTabs) {
    floorTabs.innerHTML = data.floors
      .map(
        (floor) => `
      <button type="button" class="floor-tab" role="tab" data-floor="${floor.id}" aria-selected="${
          floor.id === activeFloor
        }">
        ${floor.label}
      </button>`
      )
      .join("");

    floorTabs.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-floor]");
      if (!btn) return;
      activeFloor = btn.getAttribute("data-floor");
      floorTabs.querySelectorAll(".floor-tab").forEach((el) => {
        el.setAttribute("aria-selected", String(el.getAttribute("data-floor") === activeFloor));
      });
      renderFloor();
    });
  }

  renderFloor();

  const revealEls = document.querySelectorAll(".reveal-on-scroll, .pillars");
  if (revealEls.length) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      revealEls.forEach((el) => el.classList.add("is-inview"));
    } else if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-inview");
            io.unobserve(entry.target);
          });
        },
        { threshold: 0.22, rootMargin: "0px 0px -8% 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-inview"));
    }
  }

  const homeFab = document.getElementById("home-fab");
  const hero = document.querySelector(".hero");
  if (homeFab) {
    homeFab.hidden = false;

    const updateHomeFab = () => {
      const threshold = hero ? hero.offsetTop + hero.offsetHeight * 0.45 : 280;
      homeFab.classList.toggle("is-visible", window.scrollY > threshold);
    };

    homeFab.addEventListener("click", (event) => {
      event.preventDefault();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      if (history.replaceState) {
        history.replaceState(null, "", "#top");
      } else {
        location.hash = "top";
      }
      document.getElementById("top")?.focus({ preventScroll: true });
    });

    updateHomeFab();
    window.addEventListener("scroll", updateHomeFab, { passive: true });
    window.addEventListener("resize", updateHomeFab);
  }
})();
