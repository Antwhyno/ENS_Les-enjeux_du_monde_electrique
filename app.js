/* ==========================================================================
   Moteur d'interactions fluides (/apple-design)
   - Graphiques interactifs (Carbone, 394 kg WWF, Carte mondiale, Gigafactory,
     Chimies, 4 Ateliers, ACV 5 phases)
   - Modales / Fiches d'approfondissement origin-aware + deep-linking (#fiche/...)
   - Lightbox photo 22 images avec navigation clavier
   - Suivi de défilement 60/120fps (GPU transform uniquement)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.EV_DATA;
  if (!DATA) return;

  const DOSSIER_KEYS = Object.keys(DATA.dossiers);
  let lastTriggerEl = null;

  /* ------------------------------------------------------------------------
     1. Barre de progression + Topbar adaptative clair/sombre + Dock actif
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById("scroll-progress");
  const topbar = document.getElementById("topbar");
  const chapterLabel = document.getElementById("current-chapter-label");
  const dockLinks = Array.from(document.querySelectorAll(".dock-link"));
  const sections = Array.from(document.querySelectorAll("section[id]"));

  let rafPending = false;
  function updateScrollChrome() {
    rafPending = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    const probeY = scrollTop + 140;
    let activeSection = sections[0];
    for (const sec of sections) {
      if (sec.offsetTop <= probeY) activeSection = sec;
    }

    if (activeSection) {
      const theme = activeSection.dataset.theme || "dark";
      topbar.classList.toggle("topbar--light", theme === "light");
      if (chapterLabel && activeSection.dataset.chapter) {
        chapterLabel.textContent = activeSection.dataset.chapter;
      }
      const activeId = activeSection.id;
      dockLinks.forEach((link) => {
        const match = link.dataset.section === activeId;
        const wasActive = link.classList.contains("is-active");
        link.classList.toggle("is-active", match);
        if (match && !wasActive) {
          const scroller = link.parentElement;
          if (scroller && scroller.scrollWidth > scroller.clientWidth) {
            const targetLeft = link.offsetLeft - (scroller.clientWidth - link.offsetWidth) / 2;
            scroller.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
          }
        }
      });
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updateScrollChrome);
      }
    },
    { passive: true }
  );
  updateScrollChrome();

  /* Révélation au défilement (transform + opacity uniquement) */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     2. Graphique 1 — Dette carbone de fabrication (Asie vs France)
     ------------------------------------------------------------------------ */
  const carbonChartEl = document.getElementById("carbon-chart");
  const carbonCalloutEl = document.getElementById("carbon-callout");
  const carbonModeBtns = Array.from(document.querySelectorAll("[data-carbon-mode]"));
  let carbonMode = "asia";
  let selectedCarbonId = "suv";

  function renderCarbonChart() {
    if (!carbonChartEl) return;
    const maxAxis = 21; // tonnes CO2e
    const frFactor = carbonMode === "france" ? 0.8 : 1; // −20 % moyen (entre −15 % et −25 %)

    carbonChartEl.innerHTML = DATA.carbonFootprint
      .map((item) => {
        const avgTotal = (item.min + item.max) / 2;
        const avgBatPct = (item.batteryShareMin + item.batteryShareMax) / 2;
        const batTonnes = item.isEV ? avgTotal * (avgBatPct / 100) * frFactor : 0;
        const chassisTonnes = item.isEV ? avgTotal * (1 - avgBatPct / 100) : avgTotal;
        const adjustedTotal = chassisTonnes + batTonnes;

        const chassisW = (chassisTonnes / maxAxis) * 100;
        const batW = (batTonnes / maxAxis) * 100;
        const isSelected = item.id === selectedCarbonId;

        let displayVal = item.display;
        if (item.isEV && carbonMode === "france") {
          const low = (item.min * (1 - (avgBatPct / 100) * 0.2)).toFixed(1).replace(".", ",");
          const high = (item.max * (1 - (avgBatPct / 100) * 0.2)).toFixed(1).replace(".", ",");
          displayVal = item.min === item.max ? `~${low} t` : `${low} à ${high} t`;
        }

        return `
          <div class="bar-row ${isSelected ? "is-selected" : ""}" data-carbon-id="${item.id}" tabindex="0" role="button" aria-pressed="${isSelected}">
            <div class="bar-row__top">
              <div>
                <span class="bar-row__label">${item.label}</span>
                <span class="bar-row__cat">${item.category}</span>
              </div>
              <span class="bar-row__val">${displayVal} CO₂e</span>
            </div>
            <div class="bar-track" aria-hidden="true">
              ${
                item.isEV
                  ? `<div class="bar-seg bar-seg--chassis" style="width:${chassisW.toFixed(1)}%"></div>
                     <div class="bar-seg bar-seg--battery" style="width:${batW.toFixed(1)}%"></div>`
                  : `<div class="bar-seg bar-seg--ice" style="width:${(adjustedTotal / maxAxis * 100).toFixed(1)}%"></div>`
              }
            </div>
          </div>
        `;
      })
      .join("");

    const current = DATA.carbonFootprint.find((d) => d.id === selectedCarbonId) || DATA.carbonFootprint[0];
    if (carbonCalloutEl && current) {
      const bonus =
        current.isEV && carbonMode === "france"
          ? " <strong>Simulation France (~37 g CO₂/kWh) :</strong> relocaliser la fabrication des cellules en France plutôt qu'en Asie réduit l'empreinte carbone de la batterie de <strong>15 % à 25 %</strong>."
          : "";
      carbonCalloutEl.innerHTML = `<strong>${current.label} :</strong> ${current.note}${bonus}`;
    }

    carbonChartEl.querySelectorAll(".bar-row").forEach((row) => {
      const activate = () => {
        selectedCarbonId = row.dataset.carbonId;
        renderCarbonChart();
      };
      row.addEventListener("click", activate);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  carbonModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      carbonMode = btn.dataset.carbonMode;
      carbonModeBtns.forEach((b) => {
        const active = b.dataset.carbonMode === carbonMode;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderCarbonChart();
    });
  });
  renderCarbonChart();

  /* ------------------------------------------------------------------------
     3. Graphique 2 — 394 kg de matériaux stratégiques (WWF France)
     ------------------------------------------------------------------------ */
  const matStackEl = document.getElementById("materials-stack");
  const matPillsEl = document.getElementById("materials-pills");
  const matInspectorEl = document.getElementById("material-inspector");
  let selectedMatId = "cobalt";

  function renderMaterials() {
    if (!matStackEl || !matPillsEl || !matInspectorEl) return;
    const totalKg = 394;

    matStackEl.innerHTML = DATA.materials
      .map((m) => {
        const pct = Math.max(2.6, (m.kg / totalKg) * 100);
        const active = m.id === selectedMatId;
        return `<button type="button" class="materials-stack__seg ${active ? "is-active" : ""}" style="width:${pct.toFixed(2)}%; background:${m.color};" data-mat-id="${m.id}" title="${m.name} : ${m.kg} kg (${m.share} %)" aria-label="${m.name} : ${m.kg} kilogrammes"></button>`;
      })
      .join("");

    matPillsEl.innerHTML = DATA.materials
      .map((m) => {
        const active = m.id === selectedMatId;
        return `
          <button type="button" class="mat-pill ${active ? "is-active" : ""}" data-mat-id="${m.id}" aria-pressed="${active}">
            <span class="mat-pill__top">
              <span class="mat-dot" style="background:${m.color};"></span>
              ${m.name}
            </span>
            <span class="mat-pill__kg">${m.kg} kg</span>
            <span class="mat-pill__pct">${m.share.toFixed(1).replace(".", ",")} % des 394 kg</span>
          </button>
        `;
      })
      .join("");

    const m = DATA.materials.find((x) => x.id === selectedMatId) || DATA.materials[0];
    matInspectorEl.innerHTML = `
      <div class="mat-inspector__head">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="mat-dot" style="width:12px; height:12px; background:${m.color};"></span>
          <strong style="font-size:1.1rem; color:#FFFFFF;">${m.name} — <span class="tabular">${m.kg} kg</span> par véhicule électrique</strong>
        </div>
        <span class="chip chip--blue">${m.origin}</span>
      </div>
      <p class="card-text"><strong style="color:#FFFFFF;">Rôle dans le véhicule :</strong> ${m.role}</p>
      <div class="mat-inspector__grid">
        <div class="mat-box">
          <span class="mat-box__kicker" style="color:#FF9F0A;">Empreinte environnementale</span>
          ${m.envImpact}
        </div>
        <div class="mat-box">
          <span class="mat-box__kicker" style="color:#FF453A;">Enjeu social &amp; géopolitique</span>
          ${m.socialImpact}
        </div>
      </div>
    `;

    document.querySelectorAll("[data-mat-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedMatId = btn.dataset.matId;
        renderMaterials();
      });
    });
  }
  renderMaterials();

  /* ------------------------------------------------------------------------
     4. Graphique 3 — Carte mondiale interactive d'approvisionnement
     ------------------------------------------------------------------------ */
  const worldPinsLayer = document.getElementById("world-pins-layer");
  const worldTabsEl = document.getElementById("world-region-tabs");
  const worldDetailEl = document.getElementById("world-detail");
  let selectedRegionId = "atacama";

  function severityColor(sev) {
    if (sev === "danger") return "#FF453A";
    if (sev === "positive") return "#30D158";
    return "#FF9F0A";
  }

  function renderWorldMap() {
    if (!worldPinsLayer || !worldDetailEl || !worldTabsEl) return;

    worldPinsLayer.innerHTML = DATA.worldRegions
      .map((r) => {
        const col = severityColor(r.severity);
        const active = r.id === selectedRegionId;
        return `
          <g class="world-pin ${active ? "is-active" : ""}" data-region-id="${r.id}" transform="translate(${r.coords.x}, ${r.coords.y})" role="button" tabindex="0" aria-label="${r.name}">
            <circle class="pin-ring" r="${active ? 22 : 14}" fill="${col}" opacity="${active ? 0.34 : 0.16}"></circle>
            <circle r="${active ? 8 : 6}" fill="${col}" stroke="#0A0B0E" stroke-width="2"></circle>
            <text x="12" y="4" fill="#F5F5F7" font-size="11.5" font-weight="${active ? 700 : 500}" font-family="-apple-system, Inter, sans-serif">${r.tag.split(" ")[0]}</text>
          </g>
        `;
      })
      .join("");

    worldTabsEl.innerHTML = DATA.worldRegions
      .map((r) => {
        const active = r.id === selectedRegionId;
        return `<button type="button" class="region-tab ${active ? "is-active" : ""}" data-region-id="${r.id}">${r.name.split(" (")[0]}</button>`;
      })
      .join("");

    const cur = DATA.worldRegions.find((x) => x.id === selectedRegionId) || DATA.worldRegions[0];
    const chipClass = cur.severity === "danger" ? "chip--danger" : cur.severity === "positive" ? "chip--positive" : "chip--amber";

    worldDetailEl.innerHTML = `
      <div>
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
          <span class="chip ${chipClass}">${cur.tag}</span>
          <span class="tabular" style="font-size:12.5px; color:var(--ink-dark-3);">${cur.stage}</span>
        </div>
        <h4 class="card-title" style="margin-top:0;">${cur.name}</h4>
        <div class="kpi-value" style="font-size:1.25rem; margin:6px 0 10px; color:${severityColor(cur.severity)};">${cur.metric}</div>
        <p class="card-text">${cur.summary}</p>
      </div>
      <div class="world-detail__img-wrap">
        <img src="${cur.image}" alt="${cur.name}" class="world-detail__img" loading="lazy" />
      </div>
    `;

    document.querySelectorAll("[data-region-id]").forEach((el) => {
      const select = () => {
        selectedRegionId = el.dataset.regionId;
        renderWorldMap();
      };
      el.addEventListener("click", select);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      });
    });
  }
  renderWorldMap();

  /* ------------------------------------------------------------------------
     5. Étape 3 — Explorateur des 6 opérations Gigafactory + Chimies
     ------------------------------------------------------------------------ */
  const gigaListEl = document.getElementById("giga-step-list");
  const gigaStageEl = document.getElementById("giga-step-stage");
  let selectedGigaIdx = 3; // Par défaut : Dry Room (point clé visuel)

  function renderGigaSteps() {
    if (!gigaListEl || !gigaStageEl) return;

    gigaListEl.innerHTML = DATA.gigafactorySteps
      .map((s, idx) => {
        const active = idx === selectedGigaIdx;
        return `
          <button type="button" class="step-btn ${active ? "is-active" : ""}" data-giga-idx="${idx}" role="tab" aria-selected="${active}">
            <span class="step-index">${s.num}</span>
            <span class="step-btn__title">${s.title}</span>
            <span class="step-btn__tag">${s.temp}</span>
          </button>
        `;
      })
      .join("");

    const step = DATA.gigafactorySteps[selectedGigaIdx];
    gigaStageEl.innerHTML = `
      <div class="stepper-stage__img-wrap">
        <img src="${step.image}" alt="${step.title}" class="stepper-stage__img" />
      </div>
      <div class="stepper-stage__body">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
          <span class="chip chip--blue tabular">Opération ${step.num} / 06</span>
          <span class="chip chip--amber tabular">${step.temp}</span>
        </div>
        <h3 class="card-title" style="font-size:1.3rem;">${step.title}</h3>
        <p class="card-text">${step.summary}</p>
        <div class="alert-banner">
          <strong>Point de vigilance :</strong> ${step.alert}
        </div>
      </div>
    `;

    gigaListEl.querySelectorAll("[data-giga-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedGigaIdx = Number(btn.dataset.gigaIdx);
        renderGigaSteps();
      });
    });
  }
  renderGigaSteps();

  /* Sélecteur de chimies (NMC classique / NMC 811 / LFP) */
  const chemTabsEl = document.getElementById("chemistry-tabs");
  const chemPanelEl = document.getElementById("chemistry-panel");
  let selectedChemId = "nmc-811";

  function renderChemistries() {
    if (!chemTabsEl || !chemPanelEl) return;

    chemTabsEl.innerHTML = DATA.chemistries
      .map((c) => {
        const active = c.id === selectedChemId;
        return `<button type="button" class="segmented__btn ${active ? "is-active" : ""}" data-chem-id="${c.id}" aria-pressed="${active}">${c.label}</button>`;
      })
      .join("");

    const c = DATA.chemistries.find((x) => x.id === selectedChemId) || DATA.chemistries[0];
    const barColor =
      c.badgeTone === "danger" ? "#FF453A" : c.badgeTone === "warning" ? "#FF9F0A" : "#30D158";

    chemPanelEl.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px;">
        <span class="chip chip--${c.badgeTone}">${c.badge}</span>
        <span class="tabular" style="font-size:14px; font-weight:700; color:${barColor};">${c.cobaltPct} % de cobalt</span>
      </div>
      <div class="meter-bar" style="margin-bottom:14px;">
        <div class="meter-bar__fill" style="width:${Math.max(4, c.cobaltPct * 4)}%; background:${barColor};"></div>
      </div>
      <p class="card-text">${c.desc}</p>
    `;

    chemTabsEl.querySelectorAll("[data-chem-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedChemId = btn.dataset.chemId;
        renderChemistries();
      });
    });
  }
  renderChemistries();

  /* ------------------------------------------------------------------------
     6. Étape 5 — Sélecteur interactif des 4 ateliers d'assemblage
     ------------------------------------------------------------------------ */
  const workshopTabsEl = document.getElementById("workshop-tabs");
  const workshopPanelEl = document.getElementById("workshop-panel");
  let selectedWorkshopId = "montage";

  function renderWorkshops() {
    if (!workshopTabsEl || !workshopPanelEl) return;

    workshopTabsEl.innerHTML = DATA.workshops
      .map((w) => {
        const active = w.id === selectedWorkshopId;
        return `<button type="button" class="segmented__btn ${active ? "is-active" : ""}" data-ws-id="${w.id}" role="tab" aria-selected="${active}">${w.num} · ${w.name}</button>`;
      })
      .join("");

    const w = DATA.workshops.find((x) => x.id === selectedWorkshopId) || DATA.workshops[0];
    workshopPanelEl.innerHTML = `
      <div>
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:10px;">
          <span class="chip chip--blue tabular">${w.tempRange}</span>
          <span class="chip chip--danger">${w.riskBadge}</span>
        </div>
        <h4 class="card-title" style="font-size:1.32rem; margin-top:4px;">Atelier ${w.num} — ${w.name}</h4>
        <p class="card-text">${w.process}</p>

        <div class="gauge-list">
          <div>
            <div class="gauge-row__head"><span>Niveau de robotisation</span><strong class="tabular">${w.automation} %</strong></div>
            <div class="gauge-track"><div class="gauge-fill" style="width:${w.automation}%; background:#0071E3;"></div></div>
          </div>
          <div>
            <div class="gauge-row__head"><span>Intensité énergétique &amp; thermique</span><strong class="tabular">${w.energyLevel} %</strong></div>
            <div class="gauge-track"><div class="gauge-fill" style="width:${w.energyLevel}%; background:#D97706;"></div></div>
          </div>
          <div>
            <div class="gauge-row__head"><span>Pénibilité &amp; intervention humaine</span><strong class="tabular">${w.humanIntensity} %</strong></div>
            <div class="gauge-track"><div class="gauge-fill" style="width:${w.humanIntensity}%; background:#D70015;"></div></div>
          </div>
        </div>

        <div class="bento-2" style="gap:10px;">
          <div style="padding:12px 14px; border-radius:12px; background:var(--surface-alt); border:1px solid var(--border); font-size:13.5px; color:var(--ink-2);">
            <strong style="display:block; color:var(--ink-1); margin-bottom:4px;">Énergie &amp; pollutions</strong>
            ${w.envImpact}
          </div>
          <div style="padding:12px 14px; border-radius:12px; background:rgba(215,0,21,0.06); border:1px solid rgba(215,0,21,0.16); font-size:13.5px; color:var(--ink-2);">
            <strong style="display:block; color:var(--danger); margin-bottom:4px;">Risques professionnels</strong>
            ${w.socialRisk}
          </div>
        </div>
      </div>

      <div style="border-radius:var(--r-inner); overflow:hidden; border:1px solid var(--border); background:#0F1115; min-height:260px;">
        <img src="${w.image}" alt="Atelier ${w.name}" style="width:100%; height:100%; object-fit:cover;" />
      </div>
    `;

    workshopTabsEl.querySelectorAll("[data-ws-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedWorkshopId = btn.dataset.wsId;
        renderWorkshops();
      });
    });
  }
  renderWorkshops();

  /* ------------------------------------------------------------------------
     7. Synthèse ACV — 5 phases du cycle de vie (VE vs Thermique)
     ------------------------------------------------------------------------ */
  const acvTrackEl = document.getElementById("acv-track");
  const acvDetailEl = document.getElementById("acv-detail");
  let selectedAcvIdx = 0;

  function renderACV() {
    if (!acvTrackEl || !acvDetailEl) return;

    acvTrackEl.innerHTML = DATA.acvPhases
      .map((p, idx) => {
        const active = idx === selectedAcvIdx;
        return `
          <button type="button" class="acv-node ${active ? "is-active" : ""}" data-acv-idx="${idx}" role="tab" aria-selected="${active}">
            <span class="acv-node__num">Phase ${p.num}</span>
            <span class="acv-node__title">${p.title}</span>
            <span class="acv-node__scope">${p.scope}</span>
          </button>
        `;
      })
      .join("");

    const cur = DATA.acvPhases[selectedAcvIdx];
    acvDetailEl.innerHTML = `
      <div style="padding:18px; border-radius:var(--r-inner); background:rgba(41,151,255,0.09); border:1px solid rgba(41,151,255,0.25);">
        <span class="chip chip--blue">Voiture électrique · Phase ${cur.num}</span>
        <h4 class="card-title">${cur.title}</h4>
        <p class="card-text">${cur.evFocus}</p>
      </div>
      <div style="padding:18px; border-radius:var(--r-inner); background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.10);">
        <span class="chip chip--amber">Voiture thermique · Phase ${cur.num}</span>
        <h4 class="card-title">${cur.title}</h4>
        <p class="card-text">${cur.iceFocus}</p>
      </div>
    `;

    acvTrackEl.querySelectorAll("[data-acv-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedAcvIdx = Number(btn.dataset.acvIdx);
        renderACV();
      });
    });
  }
  renderACV();

  /* ------------------------------------------------------------------------
     8. Fiches / Pages d'approfondissement (Modale Origin-Aware Apple Sheet)
     ------------------------------------------------------------------------ */
  const sheetBackdrop = document.getElementById("dossier-backdrop");
  const sheetDialog = document.getElementById("dossier-dialog");
  const sheetKicker = document.getElementById("sheet-kicker");
  const sheetBody = document.getElementById("sheet-body");
  const sheetCounter = document.getElementById("sheet-counter");
  const sheetClose = document.getElementById("sheet-close");
  const sheetPrev = document.getElementById("sheet-prev");
  const sheetNext = document.getElementById("sheet-next");
  let currentDossierIdx = 0;

  function applyOrigin(triggerEl) {
    if (!sheetDialog) return;
    if (!triggerEl) {
      sheetDialog.style.transformOrigin = "center center";
      return;
    }
    const r = triggerEl.getBoundingClientRect();
    const ox = Math.min(92, Math.max(8, ((r.left + r.width / 2) / window.innerWidth) * 100));
    const oy = Math.min(92, Math.max(8, ((r.top + r.height / 2) / window.innerHeight) * 100));
    sheetDialog.style.transformOrigin = `${ox.toFixed(1)}% ${oy.toFixed(1)}%`;
  }

  function renderDossierContent(key) {
    const d = DATA.dossiers[key];
    if (!d) return;
    currentDossierIdx = DOSSIER_KEYS.indexOf(key);
    sheetKicker.textContent = d.kicker;
    sheetCounter.textContent = `Fiche ${currentDossierIdx + 1} / ${DOSSIER_KEYS.length}`;

    sheetBody.innerHTML = `
      <div>
        <h2 class="sheet-title" id="sheet-title">${d.title}</h2>
        <p class="sheet-lead" style="margin-top:10px;">${d.lead}</p>
      </div>
      <figure class="sheet-hero" style="margin:0;">
        <img src="${d.heroImage}" alt="${d.title}" />
        <figcaption>${d.heroCaption}</figcaption>
      </figure>
      <div class="sheet-metrics">
        ${d.metrics
          .map(
            (m) => `
          <div class="sheet-metric">
            <div class="sheet-metric__val">${m.value}</div>
            <div class="sheet-metric__lbl">${m.label}</div>
          </div>
        `
          )
          .join("")}
      </div>
      ${d.sections
        .map(
          (sec) => `
        <section class="sheet-section">
          <h4>${sec.heading}</h4>
          <p>${sec.body}</p>
        </section>
      `
        )
        .join("")}
    `;
    sheetBody.scrollTop = 0;
  }

  function openDossier(key, triggerEl) {
    if (!DATA.dossiers[key]) return;
    lastTriggerEl = triggerEl || document.activeElement;
    applyOrigin(triggerEl);
    renderDossierContent(key);
    sheetBackdrop.classList.add("is-open");
    sheetBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (history.replaceState) {
      history.replaceState(null, "", `#fiche/${key}`);
    }
    sheetClose.focus();
  }

  function closeDossier() {
    sheetBackdrop.classList.remove("is-open");
    sheetBackdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (history.replaceState && location.hash.startsWith("#fiche/")) {
      history.replaceState(null, "", location.pathname + location.search);
    }
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll("[data-open-dossier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openDossier(btn.dataset.openDossier, btn);
    });
  });

  sheetClose.addEventListener("click", closeDossier);
  sheetBackdrop.addEventListener("click", (e) => {
    if (e.target === sheetBackdrop) closeDossier();
  });

  sheetPrev.addEventListener("click", () => {
    const prevIdx = (currentDossierIdx - 1 + DOSSIER_KEYS.length) % DOSSIER_KEYS.length;
    renderDossierContent(DOSSIER_KEYS[prevIdx]);
  });

  sheetNext.addEventListener("click", () => {
    const nextIdx = (currentDossierIdx + 1) % DOSSIER_KEYS.length;
    renderDossierContent(DOSSIER_KEYS[nextIdx]);
  });

  /* Support des liens profonds #fiche/... */
  if (location.hash.startsWith("#fiche/")) {
    const slug = location.hash.replace("#fiche/", "");
    if (DATA.dossiers[slug]) openDossier(slug, null);
  }

  /* ------------------------------------------------------------------------
     9. Lightbox Photo plein écran (22 images vérifiées)
     ------------------------------------------------------------------------ */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbStage = document.getElementById("lb-stage");
  const lbCounter = document.getElementById("lb-counter");
  const lbTitle = document.getElementById("lb-title");
  const lbCaption = document.getElementById("lb-caption");
  const lbSource = document.getElementById("lb-source");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  let currentPhotoIdx = 0;

  function renderLightbox(index) {
    const total = DATA.gallery.length;
    currentPhotoIdx = ((index % total) + total) % total;
    const item = DATA.gallery[currentPhotoIdx];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbStage.textContent = item.stage;
    lbCounter.textContent = `${currentPhotoIdx + 1} / ${total}`;
    lbTitle.textContent = item.title;
    lbCaption.textContent = item.caption;
    lbSource.textContent = `Source : ${item.source}`;
  }

  function openLightbox(index, triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    renderLightbox(index);
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    lbClose.focus();
  }

  function closeLightbox() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll("[data-open-gallery]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(Number(btn.dataset.openGallery || 0), btn);
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => renderLightbox(currentPhotoIdx - 1));
  lbNext.addEventListener("click", () => renderLightbox(currentPhotoIdx + 1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });

  /* Clavier global : Escape + flèches gauche/droite */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lb.classList.contains("is-open")) closeLightbox();
      else if (sheetBackdrop.classList.contains("is-open")) closeDossier();
    } else if (lb.classList.contains("is-open")) {
      if (e.key === "ArrowRight") renderLightbox(currentPhotoIdx + 1);
      if (e.key === "ArrowLeft") renderLightbox(currentPhotoIdx - 1);
    } else if (sheetBackdrop.classList.contains("is-open")) {
      if (e.key === "ArrowRight") {
        const nextIdx = (currentDossierIdx + 1) % DOSSIER_KEYS.length;
        renderDossierContent(DOSSIER_KEYS[nextIdx]);
      }
      if (e.key === "ArrowLeft") {
        const prevIdx = (currentDossierIdx - 1 + DOSSIER_KEYS.length) % DOSSIER_KEYS.length;
        renderDossierContent(DOSSIER_KEYS[prevIdx]);
      }
    }
  });
})();
