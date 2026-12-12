(function () {
  "use strict";

  const STORAGE_KEY = "fusion_nexus_state_v1";
  const DB_NAME = "fusionNexusDB";
  const DB_STORE = "kv";

  const DOMAIN_GROUPS = [
    { id: "sketch_solid", title: "Sketch & Solid", moduleIds: ["skt", "sld"] },
    { id: "assemblies_surfaces", title: "Assemblies & Surfaces", moduleIds: ["asm", "srf"] },
    { id: "ecad_fabrication", title: "ECAD & Fabrication", moduleIds: ["pcb", "mfg"] },
    { id: "catamaran_capstone", title: "AEMS Catamaran Capstone", moduleIds: ["cat1", "cat2"] }
  ];

  const MODULE_ICONS = {
    skt: `<rect x="4" y="4" width="16" height="16" rx="1.5"/><circle cx="12" cy="12" r="3"/><path d="M4 12h5M15 12h5"/>`,
    sld: `<path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>`,
    asm: `<circle cx="9" cy="12" r="4"/><circle cx="16" cy="9" r="3"/><path d="M13 12h6M16 15v5"/>`,
    srf: `<path d="M3 16c4-8 14-8 18 0"/><path d="M3 11c4-6 14-6 18 0"/><path d="M5 19h14"/>`,
    pcb: `<rect x="5" y="5" width="14" height="14" rx="2"/><circle cx="8" cy="8" r="1"/><circle cx="16" cy="16" r="1"/><path d="M9 8h4v4h2"/>`,
    mfg: `<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 10h16M10 10v10"/>`,
    cat1: `<path d="M3 17h18M5 17l2-5h10l2 5M8 12V7h8v5"/>`,
    cat2: `<path d="M12 19V5M12 5l5 3-5 3M6 19h12"/>`
  };

  const modules = Array.isArray(window.FUSION_MODULES) ? window.FUSION_MODULES : [];
  const quizzes = window.FUSION_QUIZZES || {};
  const calcDrills = window.FUSION_CALC_DRILLS || {};
  const shortcuts = Array.isArray(window.FUSION_SHORTCUTS) ? window.FUSION_SHORTCUTS : [];
  const codesignDefaults = Array.isArray(window.CATAMARAN_CODESIGN_DEFAULTS) ? window.CATAMARAN_CODESIGN_DEFAULTS : [];

  const defaultState = {
    theme: "light",
    lastUnitId: "skt-01",
    completedUnits: {},
    conceptChecks: {},
    solvedQuizzes: {},
    solvedCalcs: {},
    notes: {},
    codesignParams: {}
  };

  let state = loadState();
  let viewMode = "hub"; // hub | module | units | reader | pdfs | drills | codesign | progress
  let activeModuleId = "skt";
  let activeUnitId = state.lastUnitId || "skt-01";
  let filterLevel = "all";
  let filterModule = "all";
  let searchQuery = "";
  let drillTab = "calcs";
  let shortcutFilter = "All";

  const els = {
    sidebar: document.getElementById("sidebar"),
    sidebarScrim: document.getElementById("sidebarScrim"),
    openSidebarBtn: document.getElementById("openSidebarBtn"),
    closeSidebarBtn: document.getElementById("closeSidebarBtn"),
    brandHomeBtn: document.getElementById("brandHomeBtn"),
    navOverviewBtn: document.getElementById("navOverviewBtn"),
    navAllUnitsBtn: document.getElementById("navAllUnitsBtn"),
    navPdfsBtn: document.getElementById("navPdfsBtn"),
    navDrillsBtn: document.getElementById("navDrillsBtn"),
    navCodesignBtn: document.getElementById("navCodesignBtn"),
    navProgressBtn: document.getElementById("navProgressBtn"),
    navTotalUnits: document.getElementById("navTotalUnits"),
    navDrillsMeta: document.getElementById("navDrillsMeta"),
    navProgressMeta: document.getElementById("navProgressMeta"),
    sidebarModulesList: document.getElementById("sidebarModulesList"),
    breadcrumbs: document.getElementById("breadcrumbs"),
    globalSearchInput: document.getElementById("globalSearchInput"),
    searchKbdHint: document.getElementById("searchKbdHint"),
    searchClearBtn: document.getElementById("searchClearBtn"),
    pageContent: document.getElementById("pageContent"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    mobileThemeBtn: document.getElementById("mobileThemeBtn"),
    themeIconSun: document.getElementById("themeIconSun"),
    themeIconMoon: document.getElementById("themeIconMoon"),
    mobileThemeIconSun: document.getElementById("mobileThemeIconSun"),
    mobileThemeIconMoon: document.getElementById("mobileThemeIconMoon"),
    themeLabel: document.getElementById("themeLabel"),
    metaThemeColor: document.getElementById("metaThemeColor"),
    openDataModalBtn: document.getElementById("openDataModalBtn"),
    closeDataModalBtn: document.getElementById("closeDataModalBtn"),
    dataModalBackdrop: document.getElementById("dataModalBackdrop"),
    exportJsonBtn: document.getElementById("exportJsonBtn"),
    importJsonInput: document.getElementById("importJsonInput"),
    copySyncLinkBtn: document.getElementById("copySyncLinkBtn"),
    resetProgressBtn: document.getElementById("resetProgressBtn"),
    figureModalBackdrop: document.getElementById("figureModalBackdrop"),
    closeFigureModalBtn: document.getElementById("closeFigureModalBtn"),
    figureModalCaption: document.getElementById("figureModalCaption"),
    figureModalBody: document.getElementById("figureModalBody"),
    toast: document.getElementById("toast")
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function allUnits() {
    const out = [];
    modules.forEach((mod) => {
      mod.units.forEach((u) => out.push({ ...u, module: mod }));
    });
    return out;
  }

  function findUnit(unitId) {
    return allUnits().find((u) => u.id === unitId) || null;
  }

  function findModule(moduleId) {
    return modules.find((m) => m.id === moduleId) || null;
  }

  function getIconSvg(modId, size) {
    const px = size || 16;
    const path = MODULE_ICONS[modId] || `<circle cx="12" cy="12" r="8"/>`;
    return `<svg viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  function levelPillClass(level) {
    const l = String(level || "").toLowerCase();
    if (l === "foundation") return "pill-foundation";
    if (l === "intermediate") return "pill-intermediate";
    if (l === "advanced") return "pill-advanced";
    return "pill-capstone";
  }

  function loadState() {
    try {
      const params = new URLSearchParams(window.location.search);
      const syncB64 = params.get("sync");
      if (syncB64) {
        const parsed = JSON.parse(decodeURIComponent(escape(atob(syncB64))));
        const merged = { ...defaultState, ...parsed };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        window.history.replaceState({}, "", window.location.pathname);
        return merged;
      }
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...defaultState, ...JSON.parse(raw) };
      }
    } catch (_) {
      // Fallback safely to defaults
    }
    return { ...defaultState };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      mirrorToIndexedDb(state);
    } catch (_) {}
    updateProgressBadge();
  }

  function mirrorToIndexedDb(payload) {
    if (!window.indexedDB) return;
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
      };
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction(DB_STORE, "readwrite");
        tx.objectStore(DB_STORE).put(payload, STORAGE_KEY);
      };
    } catch (_) {}
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => els.toast.classList.add("hidden"), 2400);
  }

  function applyTheme(theme) {
    const dark = theme === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    els.themeLabel.textContent = dark ? "Light" : "Dark";
    els.themeIconSun.classList.toggle("hidden", !dark);
    els.themeIconMoon.classList.toggle("hidden", dark);
    els.mobileThemeIconSun.classList.toggle("hidden", !dark);
    els.mobileThemeIconMoon.classList.toggle("hidden", dark);
    els.metaThemeColor.setAttribute("content", dark ? "#181a1f" : "#fafafa");
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme(state.theme);
    saveState();
  }

  function updateProgressBadge() {
    const units = allUnits();
    const done = units.filter((u) => state.completedUnits[u.id]).length;
    const pct = units.length ? Math.round((done / units.length) * 100) : 0;
    els.navTotalUnits.textContent = String(units.length);
    els.navDrillsMeta.textContent = String(Object.keys(calcDrills).length);
    els.navProgressMeta.textContent = pct + "%";
  }

  function renderSidebar() {
    const html = DOMAIN_GROUPS.map((grp) => {
      const items = grp.moduleIds
        .map((mid) => findModule(mid))
        .filter(Boolean)
        .map((mod) => {
          const doneCount = mod.units.filter((u) => state.completedUnits[u.id]).length;
          const active = (viewMode === "module" && activeModuleId === mod.id) ||
            (viewMode === "reader" && findUnit(activeUnitId)?.module.id === mod.id);
          return `
            <button class="nav-item ${active ? "active" : ""}" data-open-module="${esc(mod.id)}" type="button">
              ${getIconSvg(mod.id, 15)}
              <span class="nav-label">${esc(mod.code)} · ${esc(mod.name)}</span>
              <span class="nav-meta">${doneCount}/${mod.units.length}</span>
            </button>
          `;
        })
        .join("");
      return `<div class="domain-group"><div class="domain-group-title">${esc(grp.title)}</div>${items}</div>`;
    }).join("");
    els.sidebarModulesList.innerHTML = html;

    const navMap = {
      hub: els.navOverviewBtn,
      units: els.navAllUnitsBtn,
      pdfs: els.navPdfsBtn,
      drills: els.navDrillsBtn,
      codesign: els.navCodesignBtn,
      progress: els.navProgressBtn
    };
    Object.entries(navMap).forEach(([mode, btn]) => {
      btn.classList.toggle("active", viewMode === mode);
    });
  }

  function renderBreadcrumbs(parts) {
    const html = parts
      .map((p, idx) => {
        const last = idx === parts.length - 1;
        if (last) return `<span class="crumb-current">${esc(p.label)}</span>`;
        return `<button class="crumb-btn" type="button" data-crumb="${esc(p.action)}">${esc(p.label)}</button><span aria-hidden="true">/</span>`;
      })
      .join("");
    els.breadcrumbs.innerHTML = html;
  }

  function openMobileSidebar(open) {
    els.sidebar.classList.toggle("open", open);
    els.sidebarScrim.classList.toggle("hidden", !open);
  }

  function navigate(mode, opts = {}) {
    viewMode = mode;
    if (opts.moduleId) activeModuleId = opts.moduleId;
    if (opts.unitId) {
      activeUnitId = opts.unitId;
      state.lastUnitId = opts.unitId;
      saveState();
    }
    openMobileSidebar(false);
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function getCodesignValue(paramName) {
    const stored = state.codesignParams && state.codesignParams[paramName];
    if (stored !== undefined && stored !== "" && !Number.isNaN(Number(stored))) return Number(stored);
    const def = codesignDefaults.find((d) => d.param === paramName);
    return def ? def.value : 0;
  }

  function renderHub() {
    renderBreadcrumbs([{ label: "Handbook", action: "hub" }]);
    const units = allUnits();
    const resumeUnit = findUnit(state.lastUnitId) || units[0];
    const doneUnits = units.filter((u) => state.completedUnits[u.id]).length;

    const groupsHtml = DOMAIN_GROUPS.map((grp) => {
      const cards = grp.moduleIds
        .map((mid) => findModule(mid))
        .filter(Boolean)
        .map((mod) => {
          const modDone = mod.units.filter((u) => state.completedUnits[u.id]).length;
          return `
            <button class="module-mini-btn" type="button" data-open-module="${esc(mod.id)}">
              <div class="module-mini-left">
                <span class="code-chip">${esc(mod.code)}</span>
                <div>
                  <div class="module-mini-title">${esc(mod.name)}</div>
                  <div class="module-mini-sub">${esc(mod.levelTrack)}</div>
                </div>
              </div>
              <span class="nav-meta">${modDone}/${mod.units.length}</span>
            </button>
          `;
        })
        .join("");
      return `
        <section class="card domain-card">
          <div class="domain-card-head">
            <h2>${esc(grp.title)}</h2>
            <span class="domain-badge">${grp.moduleIds.length} modules</span>
          </div>
          <div class="module-mini-list">${cards}</div>
        </section>
      `;
    }).join("");

    els.pageContent.innerHTML = `
      <header class="hero-header">
        <div class="hero-kicker">Autodesk Fusion Workbench · Basic to Capstone</div>
        <h1>Fusion Nexus</h1>
        <p class="lead">
          An interactive CAD handbook and 8-assignment PDF curriculum taking you from 2D parametric sketching to solid enclosures, custom PCB mechanical integration, and your full AEMS RC Catamaran build.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" type="button" data-open-unit="${esc(resumeUnit.id)}">
            Resume ${esc(resumeUnit.code)}: ${esc(resumeUnit.title)}
          </button>
          <button class="btn btn-subtle" type="button" data-nav="pdfs">Download 8 PDF Assignments</button>
          <button class="btn btn-subtle" type="button" data-nav="codesign">AEMS Catamaran Co-Design (${doneUnits}/${units.length} units)</button>
        </div>
      </header>

      <div class="domain-grid">${groupsHtml}</div>

      <section class="card capstone-banner">
        <div>
          <div class="hero-kicker">Final SeniorProject Integration</div>
          <strong>Ready to design the AEMS Catamaran together?</strong>
          <p class="muted-text" style="margin:4px 0 0;">
            Customize twin hull dimensions, motor pod ODs, the 80&times;100 mm custom PCB clearance, PG7 cable glands, and GPS/LoRa mast height, then export a Fusion 360 Parameters CSV.
          </p>
        </div>
        <button class="btn btn-primary" type="button" data-nav="codesign">Open Co-Design Workbench</button>
      </section>
    `;
  }

  function renderModule(moduleId) {
    const mod = findModule(moduleId) || modules[0];
    renderBreadcrumbs([
      { label: "Handbook", action: "hub" },
      { label: `${mod.code} · ${mod.name}`, action: "module" }
    ]);

    const unitsHtml = mod.units
      .map((u) => {
        const done = Boolean(state.completedUnits[u.id]);
        const quizSolved = Boolean(state.solvedQuizzes[u.id]);
        const hasCalc = Boolean(calcDrills[u.id]);
        const calcSolved = Boolean(state.solvedCalcs[u.id]);
        return `
          <article class="card unit-card" data-open-unit="${esc(u.id)}" tabindex="0">
            <div>
              <div class="unit-meta-row">
                <span class="code-chip">${esc(u.code)}</span>
                <span class="pill ${levelPillClass(u.level)}">${esc(u.level)}</span>
                ${done ? `<span class="pill pill-done">Completed</span>` : ""}
              </div>
              <h3 style="margin:6px 0 6px; font-size:1.04rem;">${esc(u.title)}</h3>
              <p class="muted-text" style="margin:0;">${esc(u.summary)}</p>
            </div>
            <div class="unit-meta-row" style="margin-top:8px;">
              <span class="pill">${u.tools.length} Fusion Tools</span>
              <span class="pill">${quizSolved ? "Quiz Passed" : "1 Quiz"}</span>
              ${hasCalc ? `<span class="pill">${calcSolved ? "Drill Solved" : "1 Calc Drill"}</span>` : ""}
            </div>
          </article>
        `;
      })
      .join("");

    els.pageContent.innerHTML = `
      <header class="hero-header">
        <div class="hero-kicker">${esc(mod.levelTrack)}</div>
        <h1>${esc(mod.code)} — ${esc(mod.name)}</h1>
        <p class="lead">${esc(mod.description)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${esc(mod.pdfFile)}" target="_blank" rel="noopener">Open ${esc(mod.pdfTitle)} (PDF)</a>
          <a class="btn btn-subtle" href="${esc(mod.pdfFile)}" download>Download PDF</a>
        </div>
      </header>

      <figure class="figure-frame">
        <img src="${esc(mod.figure)}" alt="${esc(mod.figureCaption)}" class="figure-img" data-zoom-fig="${esc(mod.figure)}" data-zoom-cap="${esc(mod.figureCaption)}" />
        <figcaption class="figure-caption">
          <span>${esc(mod.figureCaption)}</span>
          <span class="muted-text">Click to enlarge</span>
        </figcaption>
      </figure>

      <h2 style="margin:22px 0 12px; font-size:1.12rem;">Units &amp; Interactive Labs</h2>
      <div class="unit-grid">${unitsHtml}</div>
    `;
  }

  function renderAllUnits() {
    renderBreadcrumbs([
      { label: "Handbook", action: "hub" },
      { label: "All Units", action: "units" }
    ]);

    const q = searchQuery.trim().toLowerCase();
    const list = allUnits().filter((u) => {
      if (filterLevel !== "all" && u.level !== filterLevel) return false;
      if (filterModule !== "all" && u.module.id !== filterModule) return false;
      if (!q) return true;
      const hay = [
        u.code, u.title, u.summary, u.tip, u.module.name,
        ...(u.tags || []),
        ...(u.tools || []).map((t) => `${t.name} ${t.shortcut} ${t.purpose}`)
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    const moduleOpts = modules.map((m) => `<option value="${esc(m.id)}" ${filterModule === m.id ? "selected" : ""}>${esc(m.code)} · ${esc(m.name)}</option>`).join("");

    const cards = list.map((u) => {
      const done = Boolean(state.completedUnits[u.id]);
      return `
        <article class="card unit-card" data-open-unit="${esc(u.id)}" tabindex="0">
          <div>
            <div class="unit-meta-row">
              <span class="code-chip">${esc(u.code)}</span>
              <span class="pill ${levelPillClass(u.level)}">${esc(u.level)}</span>
              ${done ? `<span class="pill pill-done">Done</span>` : ""}
            </div>
            <h3 style="margin:6px 0 6px; font-size:1rem;">${esc(u.title)}</h3>
            <p class="muted-text" style="margin:0;">${esc(u.summary)}</p>
          </div>
          <div class="muted-text" style="font-family:var(--font-mono); font-size:0.75rem;">${esc(u.module.name)}</div>
        </article>
      `;
    }).join("");

    els.pageContent.innerHTML = `
      <header class="hero-header">
        <div class="hero-kicker">Complete Curriculum Index</div>
        <h1>All Units &amp; Labs (${list.length})</h1>
        <p class="lead">Filter by difficulty, Fusion module, or search any command, shortcut, tolerance, or catamaran subsystem.</p>
      </header>
      <div class="filter-bar">
        <select class="filter-select" id="filterModuleSel" aria-label="Filter by module">
          <option value="all">All 8 Modules</option>
          ${moduleOpts}
        </select>
        <select class="filter-select" id="filterLevelSel" aria-label="Filter by level">
          <option value="all" ${filterLevel === "all" ? "selected" : ""}>All Levels</option>
          <option value="Foundation" ${filterLevel === "Foundation" ? "selected" : ""}>Foundation</option>
          <option value="Intermediate" ${filterLevel === "Intermediate" ? "selected" : ""}>Intermediate</option>
          <option value="Advanced" ${filterLevel === "Advanced" ? "selected" : ""}>Advanced</option>
          <option value="Capstone" ${filterLevel === "Capstone" ? "selected" : ""}>Capstone</option>
        </select>
      </div>
      ${list.length ? `<div class="unit-grid">${cards}</div>` : `<div class="card"><p>No matching units found for "${esc(searchQuery)}".</p></div>`}
    `;
  }

  function renderReader(unitId) {
    const unit = findUnit(unitId) || allUnits()[0];
    const mod = unit.module;
    const flat = allUnits();
    const idx = flat.findIndex((x) => x.id === unit.id);
    const prev = idx > 0 ? flat[idx - 1] : null;
    const next = idx < flat.length - 1 ? flat[idx + 1] : null;

    renderBreadcrumbs([
      { label: "Handbook", action: "hub" },
      { label: `${mod.code} · ${mod.name}`, action: `mod:${mod.id}` },
      { label: unit.code, action: "unit" }
    ]);

    const done = Boolean(state.completedUnits[unit.id]);
    const quiz = quizzes[unit.id];
    const calc = calcDrills[unit.id];
    const solvedQuiz = Boolean(state.solvedQuizzes[unit.id]);
    const solvedCalc = Boolean(state.solvedCalcs[unit.id]);

    const toolsRows = (unit.tools || [])
      .map((t) => `
        <tr>
          <td><strong>${esc(t.name)}</strong><br><span class="muted-text" style="font-size:0.78rem;">${esc(t.path)}</span></td>
          <td><span class="kbd-badge">${esc(t.shortcut)}</span></td>
          <td>${esc(t.purpose)}</td>
        </tr>
      `).join("");

    const conceptChecks = (unit.concepts || []).map((c, i) => {
      const k = `${unit.id}:${i}`;
      const checked = Boolean(state.conceptChecks[k]);
      return `
        <label class="check-item">
          <input type="checkbox" data-concept-key="${esc(k)}" ${checked ? "checked" : ""} />
          <span>${esc(c)}</span>
        </label>
      `;
    }).join("");

    const formulasHtml = (unit.formulas || []).map((f) => `
      <div class="formula-card">
        <div class="formula-head">
          <span class="formula-title">${esc(f.title)}</span>
          <button class="btn btn-subtle btn-sm" type="button" data-copy-expr="${esc(f.expr)}">Copy</button>
        </div>
        <div class="formula-expr">${esc(f.expr)}</div>
        <div class="formula-note">${esc(f.note)}</div>
      </div>
    `).join("");

    const labStepsHtml = (unit.interactiveTask?.steps || []).map((s) => `<li>${esc(s)}</li>`).join("");

    const calcHtml = calc ? `
      <section class="card" id="calcCard">
        <div class="unit-meta-row" style="justify-content:space-between;">
          <strong style="font-size:0.94rem;">Interactive CAD Calc Drill</strong>
          ${solvedCalc ? `<span class="pill pill-done">Verified</span>` : `<span class="pill">Hands-On Check</span>`}
        </div>
        <p style="margin:6px 0 4px; font-weight:600; font-size:0.88rem;">${esc(calc.title)}</p>
        <p class="muted-text" style="margin:0;">${esc(calc.prompt)}</p>
        <div class="calc-input-row">
          <input type="number" step="any" class="text-input" id="calcAnswerInput" placeholder="Enter value (${esc(calc.unit)})" />
          <button class="btn btn-primary btn-sm" type="button" id="checkCalcBtn">Check</button>
        </div>
        <div style="margin-top:8px;">
          <button class="btn btn-subtle btn-sm" type="button" id="toggleCalcHintBtn">Show Formula Hint</button>
        </div>
        <p class="muted-text hidden" id="calcHintText" style="margin:8px 0 0;">${esc(calc.hint)}</p>
        <div id="calcFeedback" class="quiz-feedback hidden"></div>
      </section>
    ` : "";

    const quizHtml = quiz ? `
      <section class="card">
        <div class="unit-meta-row" style="justify-content:space-between;">
          <strong style="font-size:0.94rem;">Knowledge Check</strong>
          ${solvedQuiz ? `<span class="pill pill-done">Passed</span>` : `<span class="pill">1 Question</span>`}
        </div>
        <p style="margin:8px 0 6px; font-size:0.88rem; font-weight:600;">${esc(quiz.question)}</p>
        <div class="quiz-options">
          ${quiz.options.map((opt, idxOpt) => `
            <label class="quiz-opt">
              <input type="radio" name="unitQuiz" value="${idxOpt}" ${solvedQuiz && idxOpt === quiz.answerIndex ? "checked" : ""} />
              <span>${esc(opt)}</span>
            </label>
          `).join("")}
        </div>
        <button class="btn btn-primary btn-sm" type="button" id="submitQuizBtn">Verify Answer</button>
        <div id="quizFeedback" class="quiz-feedback ${solvedQuiz ? "ok" : "hidden"}">
          ${solvedQuiz ? esc(quiz.explanation) : ""}
        </div>
      </section>
    ` : "";

    els.pageContent.innerHTML = `
      <div class="reader-layout">
        <div class="reader-main">
          <section class="card">
            <div class="unit-meta-row">
              <span class="code-chip">${esc(unit.code)}</span>
              <span class="pill ${levelPillClass(unit.level)}">${esc(unit.level)}</span>
              <span class="pill">${esc(mod.name)}</span>
              ${done ? `<span class="pill pill-done">Unit Complete</span>` : ""}
            </div>
            <h1 style="font-size:1.65rem; margin-top:6px;">${esc(unit.title)}</h1>
            <p class="lead">${esc(unit.summary)}</p>
            <div class="tip-callout" style="margin-top:14px;">
              <strong>Fusion Best Practice:</strong> ${esc(unit.tip)}
            </div>
          </section>

          <figure class="figure-frame" style="margin:0;">
            <img src="${esc(mod.figure)}" alt="${esc(mod.figureCaption)}" class="figure-img" data-zoom-fig="${esc(mod.figure)}" data-zoom-cap="${esc(mod.figureCaption)}" />
            <figcaption class="figure-caption">
              <span>${esc(mod.figureCaption)}</span>
              <span class="muted-text">Module Reference</span>
            </figcaption>
          </figure>

          <section class="card">
            <h2 style="margin:0 0 10px; font-size:1.05rem;">Fusion Tools &amp; Shortcuts Needed</h2>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Tool &amp; Ribbon Path</th><th>Shortcut</th><th>Why You Use It</th></tr></thead>
                <tbody>${toolsRows}</tbody>
              </table>
            </div>
          </section>

          <section class="card">
            <h2 style="margin:0 0 10px; font-size:1.05rem;">Core Concepts &amp; Parametric Rules</h2>
            <div class="check-list">${conceptChecks}</div>
            ${formulasHtml ? `<div style="display:flex; flex-direction:column; gap:10px; margin-top:14px;">${formulasHtml}</div>` : ""}
          </section>

          <section class="card">
            <div class="unit-meta-row">
              <span class="code-chip">HANDS-ON LAB</span>
              <strong style="font-size:1.02rem;">${esc(unit.interactiveTask?.title || "CAD Build Task")}</strong>
            </div>
            <p style="margin:6px 0 8px; font-size:0.92rem;"><strong>Goal:</strong> ${esc(unit.interactiveTask?.goal || "")}</p>
            <ol class="lab-steps">${labStepsHtml}</ol>
            <div class="verify-box"><strong>Acceptance Check in Fusion:</strong> ${esc(unit.interactiveTask?.verify || "")}</div>
          </section>

          <div class="pager-row">
            ${prev ? `<button class="btn btn-subtle" type="button" data-open-unit="${esc(prev.id)}">&larr; ${esc(prev.code)}</button>` : `<span></span>`}
            ${next ? `<button class="btn btn-primary" type="button" data-open-unit="${esc(next.id)}">Next: ${esc(next.code)} &rarr;</button>` : `<button class="btn btn-primary" type="button" data-nav="codesign">Launch Catamaran Co-Design &rarr;</button>`}
          </div>
        </div>

        <aside class="reader-rail">
          <section class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <strong style="font-size:0.94rem;">Unit Progress</strong>
              <button class="btn ${done ? "btn-success" : "btn-primary"} btn-sm" type="button" id="toggleUnitDoneBtn">
                ${done ? "Completed" : "Mark Complete"}
              </button>
            </div>
            <hr style="border:0; border-top:1px solid var(--border); margin:12px 0;" />
            <div style="font-size:0.84rem; font-weight:600; margin-bottom:6px;">${esc(mod.pdfTitle)}</div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <a class="btn btn-subtle btn-sm" href="${esc(mod.pdfFile)}" target="_blank" rel="noopener">Open PDF</a>
              <a class="btn btn-subtle btn-sm" href="${esc(mod.pdfFile)}" download>Download PDF</a>
            </div>
          </section>

          ${calcHtml}
          ${quizHtml}

          <section class="card">
            <strong style="font-size:0.94rem;">Engineering Workbench Notes</strong>
            <p class="muted-text" style="margin:4px 0 8px;">Record Fusion mass/volume measurements or questions for our catamaran build.</p>
            <textarea class="notes-area" id="unitNotesArea" placeholder="Type Fusion Inspect results, bolt clearances, or notes...">${esc(state.notes[unit.id] || "")}</textarea>
          </section>
        </aside>
      </div>
    `;
  }

  function renderPdfs() {
    renderBreadcrumbs([
      { label: "Handbook", action: "hub" },
      { label: "PDF Assignments", action: "pdfs" }
    ]);

    const cards = modules.map((mod, idx) => `
      <article class="card" style="display:flex; flex-direction:column; gap:10px; justify-content:space-between;">
        <div>
          <img src="${esc(mod.figure)}" alt="${esc(mod.figureCaption)}" class="pdf-thumb" data-zoom-fig="${esc(mod.figure)}" data-zoom-cap="${esc(mod.figureCaption)}" style="cursor:zoom-in;" />
          <div class="unit-meta-row" style="margin-top:10px;">
            <span class="code-chip">PDF 0${idx + 1}</span>
            <span class="pill">${esc(mod.code)}</span>
            <span class="pill">${mod.units.length} Labs</span>
          </div>
          <h3 style="margin:6px 0 6px; font-size:1rem;">${esc(mod.pdfTitle)}</h3>
          <p class="muted-text" style="margin:0;">${esc(mod.description)}</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:6px;">
          <a class="btn btn-primary btn-sm" href="${esc(mod.pdfFile)}" target="_blank" rel="noopener">Open PDF</a>
          <a class="btn btn-subtle btn-sm" href="${esc(mod.pdfFile)}" download>Download</a>
          <button class="btn btn-subtle btn-sm" type="button" data-open-module="${esc(mod.id)}">Interactive Web Module</button>
        </div>
      </article>
    `).join("");

    els.pageContent.innerHTML = `
      <header class="hero-header">
        <div class="hero-kicker">Printable &amp; Interactive Workbooks</div>
        <h1>8 Autodesk Fusion PDF Assignments</h1>
        <p class="lead">Every module compiles into a structured engineering PDF with complete tool references, Nano Banana figures, calculation tables, and verification checkboxes.</p>
      </header>
      <div class="pdf-grid">${cards}</div>
    `;
  }

  function renderDrills() {
    renderBreadcrumbs([
      { label: "Handbook", action: "hub" },
      { label: "Shortcuts & Drills", action: "drills" }
    ]);

    const workspaces = ["All", "Any", "Sketch", "Solid", "Assemble", "Inspect"];
    const wsButtons = workspaces.map((ws) => `
      <button class="btn btn-sm ${shortcutFilter === ws ? "btn-primary" : "btn-subtle"}" type="button" data-ws-filter="${esc(ws)}">${esc(ws)}</button>
    `).join("");

    const filteredShortcuts = shortcuts.filter((s) => shortcutFilter === "All" || s.workspace === shortcutFilter);
    const shortcutRows = filteredShortcuts.map((s) => `
      <tr>
        <td><span class="kbd-badge">${esc(s.key)}</span></td>
        <td><span class="pill">${esc(s.workspace)}</span></td>
        <td><strong>${esc(s.command)}</strong></td>
        <td>${esc(s.note)}</td>
      </tr>
    `).join("");

    const drillCards = Object.entries(calcDrills).map(([uid, d]) => {
      const unit = findUnit(uid);
      const solved = Boolean(state.solvedCalcs[uid]);
      return `
        <article class="card" style="display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
          <div>
            <div class="unit-meta-row">
              <span class="code-chip">${esc(unit ? unit.code : uid)}</span>
              ${solved ? `<span class="pill pill-done">Solved</span>` : `<span class="pill">${esc(d.unit)}</span>`}
            </div>
            <h3 style="margin:6px 0; font-size:0.98rem;">${esc(d.title)}</h3>
            <p class="muted-text" style="margin:0;">${esc(d.prompt)}</p>
          </div>
          <button class="btn btn-subtle btn-sm" type="button" data-open-unit="${esc(uid)}">Solve in ${esc(unit ? unit.code : uid)} Workbench &rarr;</button>
        </article>
      `;
    }).join("");

    els.pageContent.innerHTML = `
      <header class="hero-header">
        <div class="hero-kicker">Interactive Practice</div>
        <h1>Fusion Shortcuts &amp; Parameter Drills</h1>
        <p class="lead">Build muscle memory on Autodesk Fusion hotkeys and test your CAD math (DOF, bolt circles, O-ring squeeze, clearances, and boat buoyancy).</p>
        <div class="hero-actions">
          <button class="btn btn-sm ${drillTab === "calcs" ? "btn-primary" : "btn-subtle"}" type="button" data-drill-tab="calcs">CAD Parameter Drills (${Object.keys(calcDrills).length})</button>
          <button class="btn btn-sm ${drillTab === "shortcuts" ? "btn-primary" : "btn-subtle"}" type="button" data-drill-tab="shortcuts">Shortcut Cheat Sheet (${shortcuts.length})</button>
        </div>
      </header>

      ${drillTab === "calcs" ? `<div class="unit-grid">${drillCards}</div>` : `
        <div class="filter-bar">${wsButtons}</div>
        <div class="card">
          <div class="table-wrap">
            <table>
              <thead><tr><th>Key</th><th>Workspace</th><th>Command</th><th>Engineering Tip</th></tr></thead>
              <tbody>${shortcutRows}</tbody>
            </table>
          </div>
        </div>
      `}
    `;
  }

  function renderCodesign() {
    renderBreadcrumbs([
      { label: "Handbook", action: "hub" },
      { label: "AEMS Catamaran Co-Design", action: "codesign" }
    ]);

    const L = getCodesignValue("hull_len");
    const B = getCodesignValue("hull_beam");
    const D = getCodesignValue("hull_depth");
    const pcbW = getCodesignValue("pcb_w");
    const pcbL = getCodesignValue("pcb_l");
    const battL = getCodesignValue("batt_l");
    const cord = getCodesignValue("oring_cord");

    // Approximate prismatic hull coefficient ~0.68 for sleek twin catamaran hulls
    const approxSingleVolCm3 = Math.round((L * B * D * 0.68) / 1000);
    const displacementAt45PctKg = ((2 * approxSingleVolCm3 * 0.45) / 1000).toFixed(2);
    const minBoxLen = Math.round(pcbL + battL + 16);
    const minBoxW = Math.round(Math.max(pcbW, getCodesignValue("batt_w")) + 24);
    const grooveDepth = (0.75 * cord).toFixed(2);
    const grooveWidth = (1.33 * cord).toFixed(2);

    const rows = codesignDefaults.map((p) => {
      const val = getCodesignValue(p.param);
      return `
        <tr>
          <td><code>${esc(p.param)}</code></td>
          <td><span class="pill">${esc(p.group)}</span></td>
          <td><input type="number" step="any" class="param-input" data-codesign-param="${esc(p.param)}" value="${esc(val)}" aria-label="${esc(p.param)}" /></td>
          <td><code>${esc(p.unit)}</code></td>
          <td class="muted-text">${esc(p.comment)}</td>
        </tr>
      `;
    }).join("");

    els.pageContent.innerHTML = `
      <header class="hero-header">
        <div class="hero-kicker">SeniorProject Live Collaboration Hub</div>
        <h1>AEMS RC Catamaran Co-Design Spec</h1>
        <p class="lead">
          Pre-loaded with your verified hardware from <code>SeniorProject/AEMS_Integration_Plan.md</code> (ESP32-S3, custom 80&times;100 mm PCB, E22 LoRa, NEO-M8N GPS, dual motors + TB6612FNG, DS18B20/DHT11/MQ135). Adjust any dimension below—then export a Fusion 360 <code>fx</code> Parameters CSV when we build the boat CAD together.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" type="button" id="exportFusionCsvBtn">Export Fusion Parameters (.csv)</button>
          <button class="btn btn-subtle" type="button" id="copyCodesignBriefBtn">Copy Design Brief</button>
          <button class="btn btn-subtle" type="button" id="resetCodesignBtn">Reset Defaults</button>
        </div>
      </header>

      <div class="stat-strip">
        <div class="card stat-card">
          <div class="stat-label">45% Draft Buoyancy</div>
          <div class="stat-value">${displacementAt45PctKg} kg</div>
          <div class="muted-text">Est. ${approxSingleVolCm3} cm&sup3; / hull</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Central Box Min Size</div>
          <div class="stat-value">${minBoxLen} &times; ${minBoxW} mm</div>
          <div class="muted-text">PCB + 4&times;AA Bay + Glands</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">O-Ring Groove (25%)</div>
          <div class="stat-value">${grooveDepth} &times; ${grooveWidth} mm</div>
          <div class="muted-text">For ${cord.toFixed(1)} mm cord</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">LoRa / GPS Separation</div>
          <div class="stat-value">&ge; 85 mm</div>
          <div class="muted-text">915 MHz &lambda;/4 &approx; 82 mm</div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:14px; margin-bottom:18px;">
        <figure class="figure-frame" style="margin:0;">
          <img src="assets/figures/fig07_catamaran_hulls_pods.png" alt="Catamaran hulls and motor pods" class="figure-img" data-zoom-fig="assets/figures/fig07_catamaran_hulls_pods.png" data-zoom-cap="AEMS Twin Hulls, Bridge Deck &amp; Sealed Motor Pods" />
          <figcaption class="figure-caption"><span>Twin Hulls &amp; Sealed Motor Pods (Capstone I)</span></figcaption>
        </figure>
        <figure class="figure-frame" style="margin:0;">
          <img src="assets/figures/fig08_catamaran_mast_wiring.png" alt="Catamaran mast and inter-container wiring" class="figure-img" data-zoom-fig="assets/figures/fig08_catamaran_mast_wiring.png" data-zoom-cap="AEMS Elevated Mast, Sensors &amp; PG7 Cable Routing" />
          <figcaption class="figure-caption"><span>Mast, Sensors &amp; Inter-Container Wiring (Capstone II)</span></figcaption>
        </figure>
      </div>

      <section class="card">
        <h2 style="margin:0 0 10px; font-size:1.05rem;">Fusion 360 Master Parameter Table (<code>Modify &gt; Change Parameters</code>)</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Parameter</th><th>Subsystem</th><th>Value</th><th>Unit</th><th>Notes &amp; AEMS Hardware Link</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderProgress() {
    renderBreadcrumbs([
      { label: "Handbook", action: "hub" },
      { label: "My Progress", action: "progress" }
    ]);

    const units = allUnits();
    const doneUnits = units.filter((u) => state.completedUnits[u.id]).length;
    const passedQuizzes = Object.keys(state.solvedQuizzes).length;
    const solvedCalcs = Object.keys(state.solvedCalcs).length;
    const pct = units.length ? Math.round((doneUnits / units.length) * 100) : 0;

    const modBars = modules.map((mod) => {
      const done = mod.units.filter((u) => state.completedUnits[u.id]).length;
      const mPct = Math.round((done / mod.units.length) * 100);
      return `
        <div class="card" style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
          <div>
            <span class="code-chip">${esc(mod.code)}</span>
            <strong style="margin-left:8px;">${esc(mod.name)}</strong>
            <div class="muted-text" style="margin-top:4px;">${done} of ${mod.units.length} units complete (${mPct}%)</div>
          </div>
          <button class="btn btn-subtle btn-sm" type="button" data-open-module="${esc(mod.id)}">Open Module</button>
        </div>
      `;
    }).join("");

    els.pageContent.innerHTML = `
      <header class="hero-header">
        <div class="hero-kicker">Local Mastery Tracker</div>
        <h1>My Learning Progress (${pct}%)</h1>
        <p class="lead">Everything saves automatically in your browser. Export JSON anytime for backup or cross-device sync.</p>
      </header>
      <div class="stat-strip">
        <div class="card stat-card"><div class="stat-label">Units Completed</div><div class="stat-value">${doneUnits} / ${units.length}</div></div>
        <div class="card stat-card"><div class="stat-label">Quizzes Passed</div><div class="stat-value">${passedQuizzes} / ${Object.keys(quizzes).length}</div></div>
        <div class="card stat-card"><div class="stat-label">Calc Drills Solved</div><div class="stat-value">${solvedCalcs} / ${Object.keys(calcDrills).length}</div></div>
        <div class="card stat-card"><div class="stat-label">PDF Assignments</div><div class="stat-value">8 Ready</div></div>
      </div>
      <div style="display:flex; flex-direction:column; gap:10px;">${modBars}</div>
    `;
  }

  function render() {
    updateProgressBadge();
    renderSidebar();
    if (viewMode === "hub") renderHub();
    else if (viewMode === "module") renderModule(activeModuleId);
    else if (viewMode === "units") renderAllUnits();
    else if (viewMode === "reader") renderReader(activeUnitId);
    else if (viewMode === "pdfs") renderPdfs();
    else if (viewMode === "drills") renderDrills();
    else if (viewMode === "codesign") renderCodesign();
    else if (viewMode === "progress") renderProgress();
  }

  // Global Delegated Events
  document.addEventListener("click", (e) => {
    const modBtn = e.target.closest("[data-open-module]");
    if (modBtn) {
      navigate("module", { moduleId: modBtn.getAttribute("data-open-module") });
      return;
    }

    const unitBtn = e.target.closest("[data-open-unit]");
    if (unitBtn) {
      navigate("reader", { unitId: unitBtn.getAttribute("data-open-unit") });
      return;
    }

    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      navigate(navBtn.getAttribute("data-nav"));
      return;
    }

    const crumb = e.target.closest("[data-crumb]");
    if (crumb) {
      const act = crumb.getAttribute("data-crumb");
      if (act === "hub") navigate("hub");
      else if (act.startsWith("mod:")) navigate("module", { moduleId: act.slice(4) });
      else navigate(act);
      return;
    }

    const zoom = e.target.closest("[data-zoom-fig]");
    if (zoom) {
      const cap = zoom.getAttribute("data-zoom-cap") || "Technical Figure";
      els.figureModalCaption.textContent = cap;
      els.figureModalBody.innerHTML = `<img src="${esc(zoom.getAttribute("data-zoom-fig"))}" alt="${esc(cap)}" class="figure-modal-img" />`;
      els.figureModalBackdrop.classList.remove("hidden");
      return;
    }

    const copyBtn = e.target.closest("[data-copy-expr]");
    if (copyBtn) {
      navigator.clipboard?.writeText(copyBtn.getAttribute("data-copy-expr"));
      showToast("Expression copied to clipboard");
      return;
    }

    const tabBtn = e.target.closest("[data-drill-tab]");
    if (tabBtn) {
      drillTab = tabBtn.getAttribute("data-drill-tab");
      renderDrills();
      return;
    }

    const wsBtn = e.target.closest("[data-ws-filter]");
    if (wsBtn) {
      shortcutFilter = wsBtn.getAttribute("data-ws-filter");
      renderDrills();
      return;
    }

    if (e.target.id === "toggleUnitDoneBtn") {
      if (state.completedUnits[activeUnitId]) delete state.completedUnits[activeUnitId];
      else state.completedUnits[activeUnitId] = true;
      saveState();
      render();
      showToast(state.completedUnits[activeUnitId] ? "Unit marked complete" : "Completion cleared");
      return;
    }

    if (e.target.id === "toggleCalcHintBtn") {
      document.getElementById("calcHintText")?.classList.toggle("hidden");
      return;
    }

    if (e.target.id === "checkCalcBtn") {
      const drill = calcDrills[activeUnitId];
      const inp = document.getElementById("calcAnswerInput");
      const fb = document.getElementById("calcFeedback");
      if (!drill || !inp || !fb) return;
      const val = parseFloat(inp.value);
      fb.classList.remove("hidden", "ok", "bad");
      if (Number.isNaN(val)) {
        fb.classList.add("bad");
        fb.textContent = "Enter a numeric value first.";
        return;
      }
      const ok = Math.abs(val - drill.expected) <= (drill.tolerance || 0.05);
      if (ok) {
        fb.classList.add("ok");
        fb.textContent = `Correct (${drill.expected} ${drill.unit}). ${drill.hint}`;
        state.solvedCalcs[activeUnitId] = true;
        saveState();
        renderSidebar();
      } else {
        fb.classList.add("bad");
        fb.textContent = `Not quite (${val} ${drill.unit}). Check your formula or toggle the hint.`;
      }
      return;
    }

    if (e.target.id === "submitQuizBtn") {
      const quiz = quizzes[activeUnitId];
      const fb = document.getElementById("quizFeedback");
      const picked = document.querySelector('input[name="unitQuiz"]:checked');
      if (!quiz || !fb) return;
      fb.classList.remove("hidden", "ok", "bad");
      if (!picked) {
        fb.classList.add("bad");
        fb.textContent = "Select an option first.";
        return;
      }
      if (Number(picked.value) === quiz.answerIndex) {
        fb.classList.add("ok");
        fb.textContent = "Correct! " + quiz.explanation;
        state.solvedQuizzes[activeUnitId] = true;
        saveState();
        renderSidebar();
      } else {
        fb.classList.add("bad");
        fb.textContent = "Try again — re-read the Fusion Best Practice tip and core concepts.";
      }
      return;
    }

    if (e.target.id === "exportFusionCsvBtn") {
      const lines = ["Name,Unit,Expression,Comments"];
      codesignDefaults.forEach((p) => {
        const val = getCodesignValue(p.param);
        lines.push(`${p.param},${p.unit},${val},"${p.comment.replace(/"/g, "'")}"`);
      });
      const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "aems_catamaran_fusion_parameters.csv";
      a.click();
      URL.revokeObjectURL(a.href);
      showToast("Exported Fusion Parameters CSV");
      return;
    }

    if (e.target.id === "copyCodesignBriefBtn") {
      const summary = codesignDefaults
        .map((p) => `- ${p.param} = ${getCodesignValue(p.param)} ${p.unit} (${p.comment})`)
        .join("\n");
      navigator.clipboard?.writeText("# AEMS RC Catamaran Co-Design Parameters\n" + summary);
      showToast("Copied AEMS Design Brief to clipboard");
      return;
    }

    if (e.target.id === "resetCodesignBtn") {
      state.codesignParams = {};
      saveState();
      renderCodesign();
      showToast("Reset catamaran parameters to defaults");
    }
  });

  document.addEventListener("change", (e) => {
    const chk = e.target.closest("[data-concept-key]");
    if (chk) {
      const key = chk.getAttribute("data-concept-key");
      if (chk.checked) state.conceptChecks[key] = true;
      else delete state.conceptChecks[key];
      saveState();
      return;
    }

    if (e.target.id === "filterModuleSel") {
      filterModule = e.target.value;
      renderAllUnits();
      return;
    }

    if (e.target.id === "filterLevelSel") {
      filterLevel = e.target.value;
      renderAllUnits();
      return;
    }

    const cParam = e.target.closest("[data-codesign-param]");
    if (cParam) {
      const name = cParam.getAttribute("data-codesign-param");
      state.codesignParams = state.codesignParams || {};
      state.codesignParams[name] = Number(cParam.value);
      saveState();
      renderCodesign();
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "unitNotesArea") {
      state.notes[activeUnitId] = e.target.value;
      saveState();
    }
  });

  // Top & Sidebar Navigation Controls
  els.brandHomeBtn.addEventListener("click", () => navigate("hub"));
  els.navOverviewBtn.addEventListener("click", () => navigate("hub"));
  els.navAllUnitsBtn.addEventListener("click", () => navigate("units"));
  els.navPdfsBtn.addEventListener("click", () => navigate("pdfs"));
  els.navDrillsBtn.addEventListener("click", () => navigate("drills"));
  els.navCodesignBtn.addEventListener("click", () => navigate("codesign"));
  els.navProgressBtn.addEventListener("click", () => navigate("progress"));

  els.openSidebarBtn.addEventListener("click", () => openMobileSidebar(true));
  els.closeSidebarBtn.addEventListener("click", () => openMobileSidebar(false));
  els.sidebarScrim.addEventListener("click", () => openMobileSidebar(false));

  els.themeToggleBtn.addEventListener("click", toggleTheme);
  els.mobileThemeBtn.addEventListener("click", toggleTheme);

  // Global Search
  els.globalSearchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    els.searchClearBtn.classList.toggle("hidden", !searchQuery);
    els.searchKbdHint.classList.toggle("hidden", Boolean(searchQuery));
    if (viewMode !== "units" && searchQuery.trim()) {
      viewMode = "units";
    }
    render();
  });

  els.searchClearBtn.addEventListener("click", () => {
    searchQuery = "";
    els.globalSearchInput.value = "";
    els.searchClearBtn.classList.add("hidden");
    els.searchKbdHint.classList.remove("hidden");
    render();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      els.globalSearchInput.focus();
    } else if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      e.preventDefault();
      els.globalSearchInput.focus();
    } else if (e.key === "Escape") {
      els.dataModalBackdrop.classList.add("hidden");
      els.figureModalBackdrop.classList.add("hidden");
      openMobileSidebar(false);
    }
  });

  // Sync & Backup Modal
  els.openDataModalBtn.addEventListener("click", () => els.dataModalBackdrop.classList.remove("hidden"));
  els.closeDataModalBtn.addEventListener("click", () => els.dataModalBackdrop.classList.add("hidden"));
  els.closeFigureModalBtn.addEventListener("click", () => els.figureModalBackdrop.classList.add("hidden"));
  els.dataModalBackdrop.addEventListener("click", (e) => {
    if (e.target === els.dataModalBackdrop) els.dataModalBackdrop.classList.add("hidden");
  });
  els.figureModalBackdrop.addEventListener("click", (e) => {
    if (e.target === els.figureModalBackdrop) els.figureModalBackdrop.classList.add("hidden");
  });

  els.exportJsonBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "fusion-nexus-progress.json";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("Exported progress JSON");
  });

  els.importJsonInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        state = { ...defaultState, ...parsed };
        saveState();
        applyTheme(state.theme);
        render();
        els.dataModalBackdrop.classList.add("hidden");
        showToast("Imported progress backup");
      } catch (_) {
        showToast("Invalid JSON file");
      }
    };
    reader.readAsText(file);
  });

  els.copySyncLinkBtn.addEventListener("click", () => {
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
    const url = `${window.location.origin}${window.location.pathname}?sync=${encoded}`;
    navigator.clipboard?.writeText(url);
    showToast("Sync link copied to clipboard");
  });

  els.resetProgressBtn.addEventListener("click", () => {
    state = { ...defaultState, theme: state.theme };
    saveState();
    render();
    els.dataModalBackdrop.classList.add("hidden");
    showToast("Progress reset");
  });

  // Boot
  applyTheme(state.theme);
  render();
})();
