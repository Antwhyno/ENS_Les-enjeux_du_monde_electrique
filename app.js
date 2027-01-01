/* ==========================================================================
   Moteur de présentation interactive (20 pages) — /apple-design
   - Navigation molette + flèches clavier ↑ / ↓ (et ← / → dans les étapes)
   - Rail vertical droit + compteur tabulaire XX / 20
   - Carrousels d'étapes 1 à 6 (avec carte mondiale SVG & 394 kg WWF)
   - Dézoom slide 11, graphiques Fabrication, Utilisation, Cellule Li-ion,
     Simulateur d'usure Geotab & décote, Recyclage UE 2023/1542, ACV 20 ans
   - Lightbox photo & Modale plein écran Modèle 3D (ev3d.js)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.EV_DATA;
  if (!DATA) return;

  const slides = Array.from(document.querySelectorAll(".deck-slide"));
  const topbar = document.getElementById("topbar");
  const chapterLabel = document.getElementById("current-chapter-label");
  const counterEl = document.getElementById("slide-counter");
  const progressBar = document.getElementById("scroll-progress");
  const railEl = document.getElementById("slide-rail");
  const btnPrevSlide = document.getElementById("btn-prev-slide");
  const btnNextSlide = document.getElementById("btn-next-slide");

  let activeSlideIdx = 0;

  /* ------------------------------------------------------------------------
     1. Rail vertical droit & suivi de la slide active
     ------------------------------------------------------------------------ */
  if (railEl) {
    railEl.innerHTML = DATA.slideMeta
      .map(
        (m, idx) =>
          `<button type="button" class="rail-dot ${idx === 0 ? "is-active" : ""}" data-go-slide="${idx}" data-label="${m.num} · ${m.label}" aria-label="Aller à la page ${m.num} : ${m.label}"></button>`
      )
      .join("");
    railEl.querySelectorAll("[data-go-slide]").forEach((btn) => {
      btn.addEventListener("click", () => goToSlide(Number(btn.dataset.goSlide)));
    });
  }

  function updateDeckChrome(idx) {
    activeSlideIdx = Math.max(0, Math.min(slides.length - 1, idx));
    const meta = DATA.slideMeta[activeSlideIdx];
    if (meta) {
      topbar.classList.toggle("topbar--light", meta.theme === "light");
      if (chapterLabel) chapterLabel.textContent = meta.chapter;
      if (counterEl) counterEl.textContent = `${meta.num} / ${String(slides.length).padStart(2, "0")}`;
    }
    if (progressBar) {
      const ratio = (activeSlideIdx + 1) / Math.max(1, slides.length);
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (railEl) {
      railEl.querySelectorAll(".rail-dot").forEach((d, i) => {
        d.classList.toggle("is-active", i === activeSlideIdx);
      });
    }
  }

  function goToSlide(idx) {
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    slides[clamped].scrollIntoView({ behavior: "smooth", block: "start" });
    updateDeckChrome(clamped);
  }

  if (btnPrevSlide) btnPrevSlide.addEventListener("click", () => goToSlide(activeSlideIdx - 1));
  if (btnNextSlide) btnNextSlide.addEventListener("click", () => goToSlide(activeSlideIdx + 1));

  if ("IntersectionObserver" in window) {
    const slideIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index || 0);
            updateDeckChrome(idx);
          }
        });
      },
      { threshold: 0.48 }
    );
    slides.forEach((s) => slideIO.observe(s));
  }

  /* ------------------------------------------------------------------------
     2. Rendu des 6 slides d'étapes (Slides 05–10) avec carrousel ← / →
     ------------------------------------------------------------------------ */
  const stageCarouselState = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

  function buildWorldMapHTML() {
    const pins = DATA.worldRegions
      .map((r) => {
        const col = r.sev === "danger" ? "#FF453A" : r.sev === "positive" ? "#30D158" : "#FF9F0A";
        const isEastEdge = r.id === "australie" || r.id === "indonesie";
        const tx = isEastEdge ? -11 : 11;
        const anchor = isEastEdge ? "end" : "start";
        return `
          <g transform="translate(${r.x}, ${r.y})">
            <circle r="15" fill="${col}" opacity="0.22"></circle>
            <circle r="6" fill="${col}" stroke="#0A0B0E" stroke-width="2"></circle>
            <text x="${tx}" y="4" fill="#F5F5F7" font-size="11.5" font-weight="600" text-anchor="${anchor}" font-family="-apple-system, Inter, sans-serif">${r.name} · ${r.tag}</text>
          </g>
        `;
      })
      .join("");
    return `
      <div class="carousel-special" style="padding: 12px 48px;">
        <svg viewBox="0 0 960 420" style="width:100%; height:auto;" role="img" aria-label="Carte mondiale des zones d'extraction et de fabrication">
          <g fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.14)" stroke-width="1">
            <path d="M90,68 L225,54 L272,92 L235,152 L190,174 L166,200 L142,172 L108,132 Z" />
            <path d="M214,214 L278,218 L318,262 L286,342 L250,388 L234,338 L222,270 Z" />
            <path d="M438,72 L532,64 L552,112 L522,146 L452,148 L434,116 Z" />
            <path d="M448,162 L546,160 L590,218 L564,310 L516,350 L486,298 L468,236 L436,202 Z" />
            <path d="M542,70 L795,66 L842,122 L802,190 L732,216 L666,204 L618,220 L566,168 Z" />
            <path d="M726,240 L798,238 L810,258 L734,260 Z" />
            <path d="M768,290 L856,286 L878,336 L836,368 L772,348 Z" />
          </g>
          <g fill="none" stroke="rgba(41,151,255,0.48)" stroke-width="1.8" stroke-dasharray="5 5">
            <path d="M258,312 Q510,350 742,170" />
            <path d="M528,266 Q650,242 742,170" />
            <path d="M770,256 Q764,212 742,170" />
            <path d="M822,326 Q790,240 742,170" />
            <path d="M742,170 Q625,112 486,132" stroke="rgba(255,159,10,0.68)" />
          </g>
          ${pins}
        </svg>
      </div>
    `;
  }

  function buildMetalsChartHTML() {
    const total = 394;
    const rows = DATA.materials
      .map(
        (m) => `
        <div style="display:grid; grid-template-columns:86px 1fr 56px; align-items:center; gap:8px; font-size:12.5px;">
          <strong style="color:#F5F5F7;">${m.name}</strong>
          <div class="bar-track" style="height:12px;">
            <div class="bar-seg" style="width:${Math.max(2.5, (m.kg / total) * 100).toFixed(1)}%; background:${m.color};"></div>
          </div>
          <span class="tabular" style="text-align:right; color:#CBD5E1;">${m.kg} kg</span>
        </div>
      `
      )
      .join("");
    return `
      <div class="carousel-special" style="justify-content:center; padding:18px 62px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
          <strong style="font-size:14px;">394 kg de matériaux stratégiques / VE</strong>
          <span class="chip chip--blue">WWF France</span>
        </div>
        <div style="display:grid; gap:8px;">${rows}</div>
        <p style="margin:4px 0 0; font-size:11.5px; color:#94A3B8;">+ terres rares (néodyme) pour certains moteurs &amp; tantale pour l'électronique.</p>
      </div>
    `;
  }

  function renderStageCarousel(stageNum) {
    const section = document.querySelector(`.stage-slide[data-stage="${stageNum}"]`);
    const st = DATA.stages[stageNum];
    if (!section || !st) return;

    const idx = stageCarouselState[stageNum] || 0;
    const cur = st.slides[idx];
    const mediaBox = section.querySelector(".carousel-media-inner");
    const titleEl = section.querySelector(".carousel-title");
    const capEl = section.querySelector(".carousel-caption");
    const creditEl = section.querySelector(".carousel-credit");
    const counter = section.querySelector(".carousel-counter");
    const dotsWrap = section.querySelector(".carousel-dots");

    if (mediaBox) {
      if (cur.type === "world-map") {
        mediaBox.innerHTML = buildWorldMapHTML();
      } else if (cur.type === "metals-chart") {
        mediaBox.innerHTML = buildMetalsChartHTML();
      } else {
        mediaBox.innerHTML = `<img src="${cur.src}" alt="${cur.title}" data-lb-stage="${stageNum}" data-lb-idx="${idx}" />`;
        const img = mediaBox.querySelector("img");
        if (img) {
          img.addEventListener("click", () =>
            openLightbox(cur.src, cur.title, cur.caption, cur.credit || `Étape ${stageNum}`)
          );
        }
      }
    }
    if (titleEl) titleEl.textContent = cur.title;
    if (capEl) capEl.textContent = cur.caption;
    if (creditEl) creditEl.textContent = cur.credit || "";
    if (counter) counter.textContent = `${idx + 1} / ${st.slides.length}`;
    if (dotsWrap) {
      dotsWrap.innerHTML = st.slides
        .map(
          (_, i) =>
            `<button type="button" class="c-dot ${i === idx ? "is-active" : ""}" data-stage-dot="${i}" aria-label="Image ${i + 1}"></button>`
        )
        .join("");
      dotsWrap.querySelectorAll("[data-stage-dot]").forEach((dot) => {
        dot.addEventListener("click", () => {
          stageCarouselState[stageNum] = Number(dot.dataset.stageDot);
          renderStageCarousel(stageNum);
        });
      });
    }
  }

  function stepStageCarousel(stageNum, delta) {
    const st = DATA.stages[stageNum];
    if (!st) return;
    const total = st.slides.length;
    stageCarouselState[stageNum] = ((stageCarouselState[stageNum] + delta) % total + total) % total;
    renderStageCarousel(stageNum);
  }

  function initStages() {
    Object.keys(DATA.stages).forEach((key) => {
      const stageNum = Number(key);
      const st = DATA.stages[stageNum];
      const section = document.querySelector(`.stage-slide[data-stage="${stageNum}"]`);
      if (!section) return;

      section.innerHTML = `
        <div class="container slide-inner">
          <div class="stage-grid reveal">
            <div class="stage-left">
              <span class="chip chip--blue tabular">Cycle de vie · Étape ${st.num} / 06</span>
              <h2 class="section-title" style="font-size:clamp(1.55rem, 2.7vw, 2.25rem);">${st.title}</h2>
              <p class="section-lead" style="font-size:0.95rem;">${st.lead}</p>
              <div class="stage-kpis">
                ${st.kpis.map((k) => `<div class="stage-kpi"><strong>${k.value}</strong><span>${k.label}</span></div>`).join("")}
              </div>
              <div class="stage-bullets">
                ${st.bullets
                  .map(
                    (b) => `
                  <div class="stage-bullet">
                    <span class="chip chip--${b.tone}">${b.tag}</span>
                    <div>${b.text}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div class="carousel-card">
              <div class="carousel-media">
                <div class="carousel-media-inner" style="width:100%; height:100%;"></div>
                <button type="button" class="carousel-btn carousel-btn--prev" aria-label="Image précédente">←</button>
                <button type="button" class="carousel-btn carousel-btn--next" aria-label="Image suivante">→</button>
              </div>
              <div class="carousel-meta">
                <div class="carousel-meta__top">
                  <h4 class="carousel-title"></h4>
                  <span class="tabular chip chip--blue carousel-counter" style="font-size:11px;"></span>
                </div>
                <p class="carousel-caption"></p>
                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-top:4px;">
                  <span class="carousel-credit"></span>
                  <div class="carousel-dots"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      section.querySelector(".carousel-btn--prev").addEventListener("click", () => stepStageCarousel(stageNum, -1));
      section.querySelector(".carousel-btn--next").addEventListener("click", () => stepStageCarousel(stageNum, 1));
      renderStageCarousel(stageNum);
    });
  }
  initStages();

  /* ------------------------------------------------------------------------
     3. Slide 11 — Dézoom & vision globale sur les 6 étapes
     ------------------------------------------------------------------------ */
  const dezoomGrid = document.getElementById("dezoom-grid");
  if (dezoomGrid) {
    dezoomGrid.innerHTML = Object.keys(DATA.stages)
      .map((k) => {
        const st = DATA.stages[k];
        const targetSlideIdx = 3 + Number(k); // Étape 1 = index 4 (slide-05)
        return `
          <button type="button" class="dezoom-card" data-jump-slide="${targetSlideIdx}">
            <div class="dezoom-card__img">
              <img src="${st.thumb}" alt="${st.title}" loading="lazy" />
            </div>
            <div class="dezoom-card__body">
              <h3 class="dezoom-card__title">${st.short}</h3>
              <span class="dezoom-card__num">Étape ${st.num}</span>
            </div>
            <div class="dezoom-card__kpi tabular">${st.kpis[0].value} · ${st.kpis[0].label}</div>
          </button>
        `;
      })
      .join("");

    dezoomGrid.querySelectorAll("[data-jump-slide]").forEach((btn) => {
      btn.addEventListener("click", () => goToSlide(Number(btn.dataset.jumpSlide)));
    });
  }

  /* ------------------------------------------------------------------------
     4. Slide 12 — Bilan fabrication VE vs Thermique (toggle Asie / France)
     ------------------------------------------------------------------------ */
  const mfgChartEl = document.getElementById("mfg-chart");
  const mfgModeBtns = Array.from(document.querySelectorAll("[data-mfg-mode]"));
  let mfgMode = "asia";

  function renderMfgChart() {
    if (!mfgChartEl) return;
    const maxVal = 20.5;
    const frFactor = mfgMode === "france" ? 0.8 : 1.0;

    mfgChartEl.innerHTML = DATA.manufacturingComparison
      .map((item) => {
        const chassisT = item.evAvg * (1 - item.evBatteryShare);
        const batT = item.evAvg * item.evBatteryShare * frFactor;
        const evAdjLow = (item.evMin * (1 - item.evBatteryShare * (1 - frFactor))).toFixed(1).replace(".", ",");
        const evAdjHigh = (item.evMax * (1 - item.evBatteryShare * (1 - frFactor))).toFixed(1).replace(".", ",");
        const evLbl =
          mfgMode === "france"
            ? item.evMin === item.evMax
              ? `~${evAdjLow} t`
              : `${evAdjLow}–${evAdjHigh} t`
            : item.evDisplay;

        return `
          <div class="mfg-group">
            <div class="mfg-group__head">
              <strong>${item.label} <span style="font-weight:400; color:var(--ink-3); font-size:12.5px;">· ${item.sub}</span></strong>
              <span style="font-size:11.5px; color:var(--ink-3);">${item.iceSource}</span>
            </div>
            <div class="mfg-row">
              <span style="font-weight:600;">Électrique</span>
              <div class="bar-track">
                <div class="bar-seg" style="width:${((chassisT / maxVal) * 100).toFixed(1)}%; background:linear-gradient(90deg,#0071E3,#2997FF);"></div>
                <div class="bar-seg" style="width:${((batT / maxVal) * 100).toFixed(1)}%; background:linear-gradient(90deg,#FF9F0A,#FF453A);"></div>
              </div>
              <strong class="tabular" style="text-align:right;">${evLbl}</strong>
            </div>
            <div class="mfg-row">
              <span style="color:var(--ink-2);">Thermique</span>
              <div class="bar-track">
                <div class="bar-seg" style="width:${((item.iceAvg / maxVal) * 100).toFixed(1)}%; background:#71717A;"></div>
              </div>
              <span class="tabular" style="text-align:right; color:var(--ink-2);">${item.iceDisplay}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  mfgModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      mfgMode = btn.dataset.mfgMode;
      mfgModeBtns.forEach((b) => {
        const active = b.dataset.mfgMode === mfgMode;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderMfgChart();
    });
  });
  renderMfgChart();

  /* ------------------------------------------------------------------------
     5. Slide 13 — Utilisation : Mix électrique & Particules fines (ADEME)
     ------------------------------------------------------------------------ */
  const useMixTabsEl = document.getElementById("use-mix-tabs");
  const useCo2ChartEl = document.getElementById("use-co2-chart");
  const useMixNoteEl = document.getElementById("use-mix-note");
  const useParticlesEl = document.getElementById("use-particles-chart");
  let activeMixId = "fr";

  function renderUsePhase() {
    if (!useMixTabsEl || !useCo2ChartEl) return;
    useMixTabsEl.innerHTML = DATA.usePhase.gridMixes
      .map(
        (m) => `<button type="button" class="segmented__btn ${m.id === activeMixId ? "is-active" : ""}" data-mix-id="${m.id}" aria-pressed="${m.id === activeMixId}">${m.label}</button>`
      )
      .join("");

    const mix = DATA.usePhase.gridMixes.find((m) => m.id === activeMixId) || DATA.usePhase.gridMixes[0];
    const maxG = 210;
    const rows = [
      { label: `Électrique (${mix.label} · ${mix.intensity} g/kWh)`, val: mix.gPerKm, color: "linear-gradient(90deg,#30D158,#2997FF)" },
      { label: "Diesel (puits à la roue)", val: DATA.usePhase.iceBaseline.diesel, color: "#94A3B8" },
      { label: "Essence (puits à la roue)", val: DATA.usePhase.iceBaseline.gasoline, color: "#FF453A" }
    ];

    useCo2ChartEl.innerHTML = rows
      .map(
        (r) => `
        <div class="use-bar-row">
          <div class="use-bar-row__head">
            <span>${r.label}</span>
            <strong class="tabular">${r.val} g CO₂e/km</strong>
          </div>
          <div class="bar-track" style="height:14px;">
            <div class="bar-seg" style="width:${((r.val / maxG) * 100).toFixed(1)}%; background:${r.color};"></div>
          </div>
        </div>
      `
      )
      .join("");

    const saving = Math.round((1 - mix.gPerKm / DATA.usePhase.iceBaseline.gasoline) * 100);
    if (useMixNoteEl) {
      useMixNoteEl.innerHTML = `<strong>−${saving} %</strong> d'émissions à l'usage par rapport à une essence. ${mix.note}`;
    }

    if (useParticlesEl) {
      useParticlesEl.innerHTML = DATA.usePhase.particles
        .map(
          (p) => `
          <div class="use-bar-row">
            <div class="use-bar-row__head">
              <span>${p.label}</span>
              <strong class="tabular" style="color:var(--positive);">${p.ev === 0 ? "0 %" : "−" + (100 - p.ev) + " %"} vs thermique</strong>
            </div>
            <div class="bar-track" style="height:12px;">
              <div class="bar-seg" style="width:${p.ev}%; background:#30D158;"></div>
            </div>
            <span style="font-size:11.5px; color:var(--ink-3);">${p.note}</span>
          </div>
        `
        )
        .join("");
    }

    useMixTabsEl.querySelectorAll("[data-mix-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMixId = btn.dataset.mixId;
        renderUsePhase();
      });
    });
  }
  renderUsePhase();

  /* ------------------------------------------------------------------------
     6. Slide 15 — Schéma interactif cellule lithium-ion
     ------------------------------------------------------------------------ */
  const cellTabs = Array.from(document.querySelectorAll("[data-cell-mode]"));
  const cellIonsLayer = document.getElementById("cell-ions-layer");
  const cellSeiLayer = document.getElementById("cell-sei-layer");
  const cellElectronLbl = document.getElementById("cell-electron-label");
  const cellCapLbl = document.getElementById("cell-state-caption");
  const cellExpEl = document.getElementById("cell-explanation");

  const CELL_MODES = {
    discharge: {
      electron: "e⁻ → Moteur",
      caption: "En roulant : les ions Li⁺ migrent vers la cathode (+) ; les électrons alimentent le moteur.",
      seiOpacity: 0.12,
      title: "Décharge : quand la voiture roule",
      body: "Les atomes de lithium logés dans le graphite (anode −) libèrent un électron e⁻ qui traverse le circuit externe pour faire tourner le moteur électrique. En parallèle, les ions Li⁺ traversent l'électrolyte et le séparateur pour s'insérer dans la cathode (+).",
      tag: "Réaction réversible",
      tone: "positive"
    },
    charge: {
      electron: "← e⁻ Borne",
      caption: "En recharge : la borne force les électrons et les ions Li⁺ à revenir vers le graphite (−).",
      seiOpacity: 0.18,
      title: "Recharge : stockage de l'énergie",
      body: "Le courant électrique inverse le mouvement : les ions Li⁺ quittent la cathode (+) et reviennent se loger dans les feuillets de graphite de l'anode (−). Une recharge rapide à haute puissance (> 100 kW) accélère ce flux et chauffe la cellule.",
      tag: "Sensibilité à la puissance",
      tone: "blue"
    },
    wear: {
      electron: "e⁻ freinés",
      caption: "Usure : la couche SEI s'épaissit et piège définitivement une partie des ions Li⁺.",
      seiOpacity: 0.88,
      title: "Pourquoi la batterie s'use-t-elle ?",
      body: "Avec le temps, la chaleur et les charges rapides, une couche parasite (SEI) épaissit sur l'anode et consomme du lithium actif qui ne peut plus circuler. Des micro-fissures et le « lithium plating » réduisent définitivement la capacité disponible (SoH) et donc l'autonomie.",
      tag: "Dégradation irréversible",
      tone: "danger"
    }
  };

  let cellMode = "discharge";
  function renderCellDiagram() {
    const info = CELL_MODES[cellMode];
    if (!info || !cellIonsLayer) return;

    if (cellElectronLbl) cellElectronLbl.textContent = info.electron;
    if (cellCapLbl) cellCapLbl.textContent = info.caption;
    if (cellSeiLayer) {
      cellSeiLayer.setAttribute("fill", `rgba(255,69,58,${info.seiOpacity})`);
      cellSeiLayer.setAttribute("stroke", `rgba(255,159,10,${info.seiOpacity})`);
    }

    const xs = cellMode === "discharge" ? [245, 360, 405, 488, 520, 275] : cellMode === "charge" ? [125, 165, 225, 275, 360, 398] : [192, 194, 193, 250, 495, 525];
    const ys = [92, 128, 164, 198, 108, 182];
    const arrows =
      cellMode === "discharge"
        ? `<path d="M210,140 L430,140" stroke="#30D158" stroke-width="2" stroke-dasharray="6 5" opacity="0.65"/><polygon points="436,140 424,134 424,146" fill="#30D158"/>`
        : cellMode === "charge"
        ? `<path d="M430,140 L210,140" stroke="#2997FF" stroke-width="2" stroke-dasharray="6 5" opacity="0.65"/><polygon points="204,140 216,134 216,146" fill="#2997FF"/>`
        : `<text x="200" y="146" fill="#FF9F0A" font-size="11" font-weight="700" text-anchor="middle">SEI</text>`;

    cellIonsLayer.innerHTML =
      arrows +
      xs
        .map(
          (x, i) => `
        <g transform="translate(${x}, ${ys[i]})">
          <circle r="11" fill="${cellMode === "wear" && i < 3 ? "#FF453A" : "#30D158"}" stroke="#0A0B0E" stroke-width="1.5"></circle>
          <text y="3.5" fill="#0A0B0E" font-size="9.5" font-weight="700" text-anchor="middle">Li⁺</text>
        </g>
      `
        )
        .join("");

    if (cellExpEl) {
      cellExpEl.innerHTML = `
        <span class="chip chip--${info.tone}">${info.tag}</span>
        <h3 class="card-title" style="font-size:1.3rem;">${info.title}</h3>
        <p class="card-text" style="font-size:14.5px;">${info.body}</p>
        <div class="callout-box" style="margin-top:6px;">
          <strong>À retenir :</strong> une batterie n'est pas «&nbsp;morte&nbsp;» à 70–80&nbsp;% de capacité — elle perd surtout de l'autonomie sur long trajet, et reste exploitable en stockage stationnaire.
        </div>
      `;
    }
  }

  cellTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      cellMode = btn.dataset.cellMode;
      cellTabs.forEach((b) => {
        const active = b.dataset.cellMode === cellMode;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderCellDiagram();
    });
  });
  renderCellDiagram();

  /* ------------------------------------------------------------------------
     7. Slide 16 — 6 critères d'usure batterie (Geotab)
     ------------------------------------------------------------------------ */
  const wearGrid = document.getElementById("wear-factors-grid");
  if (wearGrid) {
    wearGrid.innerHTML = DATA.batteryWearFactors
      .map(
        (f) => `
        <article class="surface-card wear-card">
          <div class="wear-card__head">
            <strong style="font-size:0.98rem;">${f.factor}</strong>
            <span class="chip chip--${f.tone} tabular">${f.impact}</span>
          </div>
          <div class="bar-track" style="height:8px;">
            <div class="bar-seg" style="width:${f.level}%; background:${f.tone === "danger" ? "#FF453A" : f.tone === "amber" ? "#FF9F0A" : f.tone === "positive" ? "#30D158" : "#2997FF"};"></div>
          </div>
          <span style="font-size:11.5px; color:var(--ink-3);">${f.baseline}</span>
          <p class="card-text" style="font-size:13px;">${f.detail}</p>
        </article>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     8. Slide 17 — Simulateur d'usure batterie & perte de valeur
     ------------------------------------------------------------------------ */
  const simState = { years: 8, km: 15000, dc: 20, climate: "mild", chem: "nmc", soc: "opt" };
  const simSvg = document.getElementById("sim-svg");
  const simInfos = document.getElementById("sim-infos");
  const simValueBanner = document.getElementById("sim-value-banner");
  const simYearInline = document.getElementById("sim-year-inline");

  function computeAnnualWear() {
    // Modèle calibré sur l'étude télématique Geotab (> 22 700 VE)
    let rate = 1.5 + (simState.dc / 100) * 1.5; // AC 1,5 %/an -> DC 100 % = 3,0 %/an
    rate += Math.max(0, (simState.km - 12000) / 10000) * 0.25;
    if (simState.climate === "hot") rate += 0.4;
    if (simState.soc === "full") rate += simState.chem === "lfp" ? 0.12 : 0.45;
    if (simState.chem === "lfp") rate *= 0.78;
    return Math.min(5.2, Math.max(1.0, rate));
  }

  function renderWearSim() {
    if (!simSvg || !simInfos || !simValueBanner) return;
    const annual = computeAnnualWear();
    const refAnnual = 2.3;
    const maxY = 15;
    const baseRangeKm = 450;
    const basePrice = 38000;

    const sohAt = (y, r) => Math.max(40, 100 - r * y - (y > 0 ? 1.5 * Math.min(1, y / 2) : 0));
    const curSoH = sohAt(simState.years, annual);
    const curRange = Math.round((baseRangeKm * curSoH) / 100);
    const thresholdYear = Math.ceil((100 - 1.5 - 70) / annual);

    // Estimation perte de valeur (décote véhicule + malus batterie si usure forte)
    const normalAgeDep = 1 - Math.pow(0.89, simState.years);
    const batteryPenalty = Math.max(0, (88 - curSoH) * 0.0085);
    const totalDepPct = Math.min(0.88, normalAgeDep + batteryPenalty);
    const lostEur = Math.round((basePrice * totalDepPct) / 100) * 100;
    const resEur = basePrice - lostEur;

    // SVG plot
    const W = 640, H = 310, padL = 46, padR = 20, padT = 20, padB = 34;
    const xOf = (y) => padL + (y / maxY) * (W - padL - padR);
    const yOf = (p) => padT + ((100 - p) / 50) * (H - padT - padB); // 100% -> 50%

    let userPath = "";
    let refPath = "";
    let areaPath = `M ${xOf(0)},${yOf(50)}`;
    for (let y = 0; y <= maxY; y++) {
      const xu = xOf(y), yu = yOf(Math.max(50, sohAt(y, annual)));
      const yr = yOf(Math.max(50, sohAt(y, refAnnual)));
      userPath += (y === 0 ? "M " : " L ") + `${xu.toFixed(1)},${yu.toFixed(1)}`;
      refPath += (y === 0 ? "M " : " L ") + `${xu.toFixed(1)},${yr.toFixed(1)}`;
      areaPath += ` L ${xu.toFixed(1)},${yu.toFixed(1)}`;
    }
    areaPath += ` L ${xOf(maxY)},${yOf(50)} Z`;

    const gridLines = [100, 90, 80, 70, 60, 50]
      .map(
        (p) =>
          `<line x1="${padL}" y1="${yOf(p)}" x2="${W - padR}" y2="${yOf(p)}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
           <text x="${padL - 8}" y="${yOf(p) + 4}" fill="rgba(255,255,255,0.52)" font-size="11" text-anchor="end">${p}%</text>`
      )
      .join("");
    const xTicks = [0, 3, 6, 9, 12, 15]
      .map((y) => `<text x="${xOf(y)}" y="${H - 10}" fill="rgba(255,255,255,0.52)" font-size="11" text-anchor="middle">${y} an${y > 1 ? "s" : ""}</text>`)
      .join("");

    const hx = xOf(simState.years);
    const hy = yOf(Math.max(50, curSoH));

    simSvg.innerHTML = `
      <defs>
        <linearGradient id="sohFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2997FF" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#2997FF" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      ${gridLines}${xTicks}
      <line x1="${padL}" y1="${yOf(70)}" x2="${W - padR}" y2="${yOf(70)}" stroke="#FF453A" stroke-width="1.5" stroke-dasharray="5 5"/>
      <text x="${padL + 8}" y="${yOf(70) - 6}" fill="#FF847A" font-size="10.5" text-anchor="start">Seuil 70 %</text>
      <path d="${areaPath}" fill="url(#sohFill)"/>
      <path d="${refPath}" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.8" stroke-dasharray="4 4"/>
      <path d="${userPath}" fill="none" stroke="#2997FF" stroke-width="3" stroke-linecap="round"/>
      <line x1="${hx}" y1="${padT}" x2="${hx}" y2="${yOf(50)}" stroke="rgba(255,255,255,0.22)" stroke-dasharray="3 3"/>
      <circle cx="${hx}" cy="${hy}" r="7" fill="#2997FF" stroke="#FFFFFF" stroke-width="2.5"/>
    `;

    if (simYearInline) simYearInline.textContent = String(simState.years);
    simInfos.innerHTML = `
      <p class="sim-kicker">Infos courbe à ${simState.years} an${simState.years > 1 ? "s" : ""}</p>
      <div class="sim-infos-grid">
        <div class="sim-stat"><strong>${curSoH.toFixed(1).replace(".", ",")} %</strong><span>Capacité restante</span></div>
        <div class="sim-stat"><strong>${curRange} km</strong><span>Autonomie (vs 450 km)</span></div>
        <div class="sim-stat"><strong>${annual.toFixed(2).replace(".", ",")} %/an</strong><span>Usure annuelle</span></div>
        <div class="sim-stat"><strong>${thresholdYear > 15 ? "> 15 ans" : "~" + thresholdYear + " ans"}</strong><span>Passage sous 70 %</span></div>
      </div>
    `;

    simValueBanner.innerHTML = `
      <div>
        <span class="chip chip--amber">Perte de valeur au bout de ${simState.years} an${simState.years > 1 ? "s" : ""}</span>
        <h3 class="card-title" style="margin:6px 0 2px;">Décote estimée : −${Math.round(totalDepPct * 100)} % (−${lostEur.toLocaleString("fr-FR")} €)</h3>
        <p class="card-text">Valeur résiduelle estimée : <strong class="tabular">${resEur.toLocaleString("fr-FR")} €</strong> sur un véhicule neuf à 38 000 € (inclut l'usure batterie ${curSoH < 80 ? "marquée" : "normale"}).</p>
      </div>
      <div style="text-align:right; font-size:12.5px; color:var(--ink-dark-2);">
        <div>Remplacement pack batterie hors garantie :</div>
        <strong class="tabular" style="font-size:1.15rem; color:#FFCA6B;">10 000 € à 18 000 €</strong>
      </div>
    `;
  }

  function bindSimInputs() {
    const rYears = document.getElementById("sim-years");
    const rKm = document.getElementById("sim-km");
    const rDc = document.getElementById("sim-dc");
    if (rYears)
      rYears.addEventListener("input", () => {
        simState.years = Number(rYears.value);
        document.getElementById("lbl-sim-years").textContent = `${simState.years} an${simState.years > 1 ? "s" : ""}`;
        renderWearSim();
      });
    if (rKm)
      rKm.addEventListener("input", () => {
        simState.km = Number(rKm.value);
        document.getElementById("lbl-sim-km").textContent = `${simState.km.toLocaleString("fr-FR")} km`;
        renderWearSim();
      });
    if (rDc)
      rDc.addEventListener("input", () => {
        simState.dc = Number(rDc.value);
        document.getElementById("lbl-sim-dc").textContent = `${simState.dc} %`;
        renderWearSim();
      });

    [
      ["data-sim-climate", "climate"],
      ["data-sim-chem", "chem"],
      ["data-sim-soc", "soc"]
    ].forEach(([attr, key]) => {
      const btns = Array.from(document.querySelectorAll(`[${attr}]`));
      btns.forEach((b) => {
        b.addEventListener("click", () => {
          simState[key] = b.getAttribute(attr);
          btns.forEach((o) => {
            const act = o === b;
            o.classList.toggle("is-active", act);
            o.setAttribute("aria-pressed", String(act));
          });
          renderWearSim();
        });
      });
    });
  }
  bindSimInputs();
  renderWearSim();

  /* ------------------------------------------------------------------------
     9. Slide 18 — Recyclage UE 2023/1542
     ------------------------------------------------------------------------ */
  const procEl = document.getElementById("recycling-processes");
  if (procEl) {
    procEl.innerHTML = DATA.recyclingData.processes
      .map(
        (p) => `
        <div class="process-mini">
          <strong style="display:block; margin-bottom:4px;">${p.name}</strong>
          <div style="color:var(--positive);">+ ${p.pros}</div>
          <div style="color:var(--danger); margin-top:3px;">− ${p.cons}</div>
        </div>
      `
      )
      .join("");
  }

  const recBarsEl = document.getElementById("recycling-bars");
  if (recBarsEl) {
    recBarsEl.innerHTML = DATA.recyclingData.recoveryTargets
      .map(
        (t) => `
        <div class="recycle-row">
          <strong>${t.metal}</strong>
          <div class="bar-track" style="height:12px; position:relative;">
            <div class="bar-seg" style="width:${t.y2031}%; background:${t.color}; opacity:0.38;"></div>
            <div class="bar-seg" style="position:absolute; left:0; top:0; width:${t.y2027}%; background:${t.color};"></div>
          </div>
          <span class="tabular" style="text-align:right; font-weight:600;">${t.y2027}% → ${t.y2031}%</span>
        </div>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     10. Slide 19 — Graphique ACV cumulé 0 à 20 ans (VE vs Thermique)
     ------------------------------------------------------------------------ */
  const lcaState = { vehicle: "compacte", mix: "fr", swapBat: false };
  const lcaVehTabs = document.getElementById("lca-vehicle-tabs");
  const lcaMixTabs = document.getElementById("lca-mix-tabs");
  const lcaSwap = document.getElementById("lca-swap-bat");
  const lcaSvg = document.getElementById("lca-svg");
  const lcaSummary = document.getElementById("lca-summary");

  function renderLCA() {
    if (!lcaSvg || !lcaSummary) return;

    if (lcaVehTabs) {
      lcaVehTabs.innerHTML = Object.keys(DATA.lcaPresets.vehicles)
        .map(
          (k) =>
            `<button type="button" class="segmented__btn ${k === lcaState.vehicle ? "is-active" : ""}" data-lca-veh="${k}">${DATA.lcaPresets.vehicles[k].label}</button>`
        )
        .join("");
      lcaVehTabs.querySelectorAll("[data-lca-veh]").forEach((b) =>
        b.addEventListener("click", () => {
          lcaState.vehicle = b.dataset.lcaVeh;
          renderLCA();
        })
      );
    }
    if (lcaMixTabs) {
      lcaMixTabs.innerHTML = Object.keys(DATA.lcaPresets.mixes)
        .map(
          (k) =>
            `<button type="button" class="segmented__btn ${k === lcaState.mix ? "is-active" : ""}" data-lca-mix="${k}">${DATA.lcaPresets.mixes[k].label.split(" ")[0]}</button>`
        )
        .join("");
      lcaMixTabs.querySelectorAll("[data-lca-mix]").forEach((b) =>
        b.addEventListener("click", () => {
          lcaState.mix = b.dataset.lcaMix;
          renderLCA();
        })
      );
    }

    const v = DATA.lcaPresets.vehicles[lcaState.vehicle];
    const m = DATA.lcaPresets.mixes[lcaState.mix];
    const kmPerYear = 15000;
    const evUsePerYr = (kmPerYear * (v.evKwh100 / 100) * m.gKwh) / 1e6; // tonnes/an
    const iceUsePerYr = (kmPerYear * v.iceGkm) / 1e6;

    const evAt = (y) => v.evMfg + y * evUsePerYr + (lcaState.swapBat && y >= 10 ? v.batSwapCO2 : 0) + (y === 20 ? v.recycleCO2 : 0);
    const iceAt = (y) => v.iceMfg + y * iceUsePerYr;

    const maxT = Math.ceil(Math.max(evAt(20), iceAt(20)) / 10) * 10 + 5;
    const W = 680, H = 310, padL = 50, padR = 24, padT = 22, padB = 34;
    const xOf = (y) => padL + (y / 20) * (W - padL - padR);
    const yOf = (t) => padT + ((maxT - t) / maxT) * (H - padT - padB);

    let evPath = "", icePath = "", breakevenYear = null;
    for (let y = 0; y <= 20; y++) {
      const ev = evAt(y), ic = iceAt(y);
      evPath += (y === 0 ? "M " : " L ") + `${xOf(y).toFixed(1)},${yOf(ev).toFixed(1)}`;
      icePath += (y === 0 ? "M " : " L ") + `${xOf(y).toFixed(1)},${yOf(ic).toFixed(1)}`;
      if (breakevenYear === null && y > 0 && ev < ic) {
        const prevDiff = evAt(y - 1) - iceAt(y - 1);
        const curDiff = ev - ic;
        breakevenYear = y - 1 + prevDiff / (prevDiff - curDiff);
      }
    }

    const yGrid = [0, 0.25, 0.5, 0.75, 1]
      .map((f) => {
        const t = Math.round(maxT * f);
        return `<line x1="${padL}" y1="${yOf(t)}" x2="${W - padR}" y2="${yOf(t)}" stroke="rgba(255,255,255,0.08)"/>
                <text x="${padL - 8}" y="${yOf(t) + 4}" fill="rgba(255,255,255,0.52)" font-size="11" text-anchor="end">${t} t</text>`;
      })
      .join("");
    const xGrid = [0, 5, 10, 15, 20]
      .map((y) => `<text x="${xOf(y)}" y="${H - 10}" fill="rgba(255,255,255,0.52)" font-size="11" text-anchor="middle">${y} ans</text>`)
      .join("");

    const beMarker =
      breakevenYear !== null
        ? `<circle cx="${xOf(breakevenYear)}" cy="${yOf(iceAt(breakevenYear))}" r="6" fill="#30D158" stroke="#FFFFFF" stroke-width="2"/>
           <text x="${xOf(breakevenYear) + 8}" y="${yOf(iceAt(breakevenYear)) + 16}" fill="#30D158" font-size="11" font-weight="700">Bascule : ${breakevenYear.toFixed(1).replace(".", ",")} ans</text>`
        : "";

    lcaSvg.innerHTML = `
      ${yGrid}${xGrid}
      <path d="${icePath}" fill="none" stroke="#FF453A" stroke-width="3" stroke-linecap="round"/>
      <path d="${evPath}" fill="none" stroke="#2997FF" stroke-width="3" stroke-linecap="round"/>
      ${beMarker}
      <text x="${W - padR - 4}" y="${yOf(iceAt(20)) - 8}" fill="#FF847A" font-size="11" font-weight="700" text-anchor="end">Thermique (${iceAt(20).toFixed(0)} t)</text>
      <text x="${W - padR - 4}" y="${yOf(evAt(20)) + 16}" fill="#7CC0FF" font-size="11" font-weight="700" text-anchor="end">Électrique (${evAt(20).toFixed(0)} t)</text>
    `;

    const saved = iceAt(20) - evAt(20);
    lcaSummary.innerHTML = `
      <div class="sim-stat"><strong>${breakevenYear !== null ? breakevenYear.toFixed(1).replace(".", ",") + " ans" : "> 20 ans"}</strong><span>Point de bascule (${breakevenYear !== null ? Math.round(breakevenYear * kmPerYear / 1000) + "k km" : "jamais"})</span></div>
      <div class="sim-stat"><strong style="color:#30D158;">${saved > 0 ? "−" + saved.toFixed(0) : "+" + Math.abs(saved).toFixed(0)} t CO₂e</strong><span>Écart cumulé à 20 ans (300k km)</span></div>
      <div class="sim-stat"><strong>${m.label}</strong><span>Mix électrique sélectionné</span></div>
    `;
  }

  if (lcaSwap) {
    lcaSwap.addEventListener("change", () => {
      lcaState.swapBat = lcaSwap.checked;
      renderLCA();
    });
  }
  renderLCA();

  /* ------------------------------------------------------------------------
     11. Slide 20 — Bibliographie & Sources vérifiées
     ------------------------------------------------------------------------ */
  const sourcesGrid = document.getElementById("sources-grid");
  if (sourcesGrid) {
    sourcesGrid.innerHTML = DATA.sources
      .map(
        (grp) => `
        <article class="surface-card source-group">
          <h3 class="card-title" style="margin:0; font-size:0.96rem;">${grp.category}</h3>
          ${grp.items.map((it) => `<div class="source-item"><strong>${it.title}</strong>${it.detail}</div>`).join("")}
        </article>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     12. Révélations au défilement + Dézoom Slide 11
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => revIO.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     13. Lightbox photo plein écran
     ------------------------------------------------------------------------ */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbCap = document.getElementById("lb-caption");
  const lbSource = document.getElementById("lb-source");
  const lbClose = document.getElementById("lb-close");

  function openLightbox(src, title, caption, credit) {
    lbImg.src = src;
    lbImg.alt = title || "";
    lbTitle.textContent = title || "";
    lbCap.textContent = caption || "";
    lbSource.textContent = credit ? `Source : ${credit}` : "";
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    lbClose.focus();
  }

  function closeLightbox() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(
        btn.dataset.lightboxSrc,
        btn.dataset.lightboxTitle,
        btn.dataset.lightboxCaption,
        btn.dataset.lightboxCredit
      );
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });

  /* ------------------------------------------------------------------------
     14. Modale Plein Écran Modèle 3D (ev3d.js)
     ------------------------------------------------------------------------ */
  const modal3d = document.getElementById("ev3d-modal");
  const btnOpen3d = document.getElementById("btn-open-3d");
  const btnClose3dAlt = document.getElementById("ev3d-btn-close-alt");
  const btnClose3d = document.getElementById("ev3d-modal-close");

  function open3DModal() {
    if (!modal3d) return;
    modal3d.classList.add("is-open");
    modal3d.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    window.dispatchEvent(new CustomEvent("ev3d:opened"));
  }

  function close3DModal() {
    if (!modal3d) return;
    modal3d.classList.remove("is-open");
    modal3d.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  if (btnOpen3d) btnOpen3d.addEventListener("click", open3DModal);
  document.querySelectorAll("[data-open-3d-trigger]").forEach((b) => b.addEventListener("click", open3DModal));
  if (btnClose3d) btnClose3d.addEventListener("click", close3DModal);
  if (btnClose3dAlt) btnClose3dAlt.addEventListener("click", close3DModal);

  /* ------------------------------------------------------------------------
     15. Navigation clavier globale (↑ / ↓ slides, ← / → carrousels, Échap)
     ------------------------------------------------------------------------ */
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (e.key === "Escape") {
      if (lb && lb.classList.contains("is-open")) closeLightbox();
      else if (modal3d && modal3d.classList.contains("is-open")) close3DModal();
      return;
    }

    if ((lb && lb.classList.contains("is-open")) || (modal3d && modal3d.classList.contains("is-open"))) {
      return;
    }

    if (e.key === "ArrowDown" || e.key === "PageDown") {
      e.preventDefault();
      goToSlide(activeSlideIdx + 1);
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      e.preventDefault();
      goToSlide(activeSlideIdx - 1);
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const activeSection = slides[activeSlideIdx];
      if (activeSection && activeSection.dataset.stage) {
        e.preventDefault();
        stepStageCarousel(Number(activeSection.dataset.stage), e.key === "ArrowRight" ? 1 : -1);
      }
    }
  });

  updateDeckChrome(0);
})();
