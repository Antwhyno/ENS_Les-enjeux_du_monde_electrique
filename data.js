/* ==========================================================================
   Données structurées vérifiées — Présentation « Les enjeux du monde électrique »
   Sources intégrées :
   - texte_ENS_SVT_Voitures_elec_une_solution_au_rechauffement.odt
   - TEXTE_ens_source_IA.odt (version mise à jour avec tableau thermique)
   - ADEME (2024 / 2026), ICCT (2025), Projet Celsius, WWF France, Bpifrance,
     Geotab (2024–2026, > 22 700 VE), Règlement (UE) 2023/1542.
   ========================================================================== */

window.EV_DATA = {
  /* ------------------------------------------------------------------------
     1. Métadonnées des 20 slides (navigation rail droit & compteur topbar)
     ------------------------------------------------------------------------ */
  slideMeta: [
    { id: "slide-01", num: "01", chapter: "Problématique", label: "Accueil", theme: "dark" },
    { id: "slide-02", num: "02", chapter: "Contexte", label: "Contexte 1/2", theme: "light" },
    { id: "slide-03", num: "03", chapter: "Contexte", label: "Contexte 2/2", theme: "light" },
    { id: "slide-04", num: "04", chapter: "Cycle de vie", label: "Intro ACV", theme: "dark" },
    { id: "slide-05", num: "05", chapter: "Étape 1 · Extraction", label: "1. Mines & salars", theme: "dark" },
    { id: "slide-06", num: "06", chapter: "Étape 2 · Raffinage", label: "2. Raffinage", theme: "light" },
    { id: "slide-07", num: "07", chapter: "Étape 3 · Gigafactories", label: "3. Gigafactory", theme: "dark" },
    { id: "slide-08", num: "08", chapter: "Étape 4 · Moteur & puces", label: "4. Moteur & puces", theme: "light" },
    { id: "slide-09", num: "09", chapter: "Étape 5 · Assemblage", label: "5. Usine (4 ateliers)", theme: "dark" },
    { id: "slide-10", num: "10", chapter: "Étape 6 · Monde & emploi", label: "6. Logistique & social", theme: "light" },
    { id: "slide-11", num: "11", chapter: "Fin cycle · Vue globale", label: "Dézoom cycle", theme: "dark" },
    { id: "slide-12", num: "12", chapter: "Fin cycle · Bilan chiffré", label: "VE vs Thermique", theme: "light" },
    { id: "slide-13", num: "13", chapter: "Utilisation", label: "Mix & particules", theme: "dark" },
    { id: "slide-14", num: "14", chapter: "Utilisation", label: "Bilan d'usage", theme: "light" },
    { id: "slide-15", num: "15", chapter: "Fin de vie · Batterie", label: "Principe Li-ion", theme: "dark" },
    { id: "slide-16", num: "16", chapter: "Fin de vie · Usure", label: "Critères d'usure", theme: "light" },
    { id: "slide-17", num: "17", chapter: "Fin de vie · Simulation", label: "Simulateur usure", theme: "dark" },
    { id: "slide-18", num: "18", chapter: "Fin de vie · Solutions", label: "2nde vie & recyclage", theme: "light" },
    { id: "slide-19", num: "19", chapter: "Bilan global ACV", label: "CO₂ sur 20 ans", theme: "dark" },
    { id: "slide-20", num: "20", chapter: "Conclusion & Sources", label: "Verdict & sources", theme: "light" }
  ],

  /* ------------------------------------------------------------------------
     2. Les 6 étapes de fabrication (Slides 05 à 10) avec carrousels ← / →
     ------------------------------------------------------------------------ */
  stages: {
    1: {
      num: "01",
      short: "Extraction",
      title: "Extraction des matières premières (mines et salars)",
      lead: "Un véhicule électrique concentre près de 394 kg de matériaux stratégiques (WWF France) extraits dans quelques régions hyperspécialisées, bien plus qu'un modèle thermique.",
      kpis: [
        { value: "394 kg", label: "Matériaux stratégiques / VE" },
        { value: "~66 %", label: "du cobalt mondial en RDC" },
        { value: "≥ 75 000 ha", label: "Forêts rasées en Indonésie" }
      ],
      bullets: [
        { tag: "Énergie", tone: "amber", text: "Engins lourds au diesel, concassage massif et pompage. En Indonésie, le nickel repose sur de nouvelles centrales à charbon sur site." },
        { tag: "Pollutions", tone: "danger", text: "Stress hydrique et affaissement du salar d'Atacama (Chili) ; métaux lourds et chrome cancérigène en Indonésie ; acides et boues des terres rares en Chine." },
        { tag: "Impact social", tone: "danger", text: "Travail d'enfants documenté autour de Kolwezi (RDC), glissements de boues mortels à Morowali (mars 2025, fév. 2026), droits des peuples autochtones (Colla au Chili)." }
      ],
      thumb: "img_production/lithium.jpg",
      slides: [
        {
          type: "image",
          src: "img_production/lithium.jpg",
          title: "Lithium de roche dure (modèle australien)",
          caption: "Plus de la moitié du lithium mondial provient d'Australie (roche dure en carrière) et d'Amérique du Sud (saumures). Le concassage mobilise des engins lourds au diesel.",
          credit: "Archive du dossier · Étape 1"
        },
        {
          type: "world-map",
          title: "Carte mondiale d'une extraction hyper-concentrée",
          caption: "2/3 du cobalt en RDC, > 50 % du lithium en Australie et Amérique du Sud, essentiel du nickel en Indonésie, ~65 % du graphite et des terres rares en Chine."
        },
        {
          type: "metals-chart",
          title: "Anatomie des 394 kg de matériaux stratégiques (WWF France)",
          caption: "251 kg aluminium, 55 kg cuivre, 44 kg graphite, 24 kg nickel, 8 kg manganèse, 7 kg cobalt et 5 kg lithium, plus terres rares (néodyme) et tantale."
        },
        {
          type: "image",
          src: "img_web/atacama-esa.jpg",
          title: "Salar d'Atacama (Chili) — Stress hydrique",
          caption: "Le pompage des saumures et d'eau douce assèche les zones humides, provoque un affaissement localisé du salar observé par satellite et menace l'eau du peuple Colla.",
          credit: "Wikimedia Commons · ESA (CC BY-SA 3.0 IGO)"
        },
        {
          type: "image",
          src: "img_web/morowali-indonesia.jpg",
          title: "Complexe de Morowali (Indonésie) — Nickel & charbon",
          caption: "Au moins 75 000 ha de forêts rasés, contamination au chrome cancérigène, expropriations et glissements de boues toxiques mortels (mars 2025 et février 2026).",
          credit: "Wikimedia Commons · PUPR Indonésie (Domaine public)"
        },
        {
          type: "image",
          src: "img_production/congocobalt.jpg",
          title: "Kolwezi (RDC) — Cobalt artisanal & droits humains",
          caption: "Des enquêtes documentent le travail d'enfants (charges lourdes, remblais instables). L'industrie réduit le cobalt (NMC 811 : 10 %, LFP : 0 %).",
          credit: "Archive du dossier · Étape 1"
        },
        {
          type: "image",
          src: "img_production/cobalt-mine.jpg",
          title: "Bassins artisanaux de cobalt en RDC",
          caption: "Près des deux tiers du cobalt mondial proviennent de République démocratique du Congo, dans des conditions sanitaires et de sécurité très précaires.",
          credit: "Archive du dossier · Étape 1"
        }
      ]
    },
    2: {
      num: "02",
      short: "Raffinage",
      title: "Raffinage et fabrication des matériaux actifs",
      lead: "Les minerais bruts sont purifiés chimiquement au micron près pour devenir des poudres de cathode, du graphite purifié et des feuilles de cuivre et d'aluminium.",
      kpis: [
        { value: "1er poste", label: "CO₂ batterie (ADEME)" },
        { value: "Au micron", label: "Pureté chimique exigée" },
        { value: "Asie / Chine", label: "Cœur du raffinage mondial" }
      ],
      bullets: [
        { tag: "Composants", tone: "blue", text: "Poudres de cathode (NMC ou LFP), graphite naturel/synthétique d'anode, électrolytes liquides, et lingots d'acier et d'aluminium pour la caisse." },
        { tag: "Énergie & CO₂", tone: "amber", text: "Fusion de l'aluminium, raffinage du nickel et graphite synthétique demandent des températures extrêmes sur un réseau électrique asiatique encore très carboné." },
        { tag: "Pollution & Social", tone: "danger", text: "Rejets atmosphériques, boues toxiques et déchets dangereux. Dépendance géopolitique de l'Europe et exposition des travailleurs aux poussières métalliques." }
      ],
      thumb: "img_production/Rafinerie.jpg",
      slides: [
        {
          type: "image",
          src: "img_production/Rafinerie.jpg",
          title: "Unité industrielle de raffinage chimique",
          caption: "Selon l'ADEME, les matériaux actifs constituent les principaux responsables de l'empreinte carbone d'une batterie avant même l'assemblage.",
          credit: "Archive du dossier · Étape 2"
        },
        {
          type: "image",
          src: "img_production/ecrp-system-keinci-sumatra-indonesia-448.jpg.webp",
          title: "Traitement chimique haute température (Indonésie)",
          caption: "La purification du nickel et des métaux critiques génère de fortes émissions de CO₂, des effluents industriels et des boues chimiques dangereuses.",
          credit: "Archive du dossier · Étape 2"
        },
        {
          type: "image",
          src: "img_production/Emili-Lithium-Allier-France-Mine.avif",
          title: "Vers une relocalisation européenne ?",
          caption: "Limiter la dépendance massive de l'Europe vis-à-vis de l'Asie implique de développer des filières d'extraction et de conversion locales encadrées.",
          credit: "Archive du dossier · Étape 2"
        }
      ]
    },
    3: {
      num: "03",
      short: "Gigafactory",
      title: "Cellules et pack batterie (Gigafactories)",
      lead: "Dans des usines de 200 000 à 500 000 m², six opérations clés transforment les matériaux actifs en milliers de cellules regroupées en modules puis en pack complet.",
      kpis: [
        { value: "3 200 L", label: "Éq. essence / pack 100 kWh" },
        { value: "< 1 %", label: "Humidité en Dry Room" },
        { value: "−15 à −25 %", label: "CO₂ si produite en France" }
      ],
      bullets: [
        { tag: "6 opérations", tone: "blue", text: "1. Slurry & enduction · 2. Séchage 100–130 °C · 3. Calandrage & découpe · 4. Assemblage Dry Room · 5. Formation (cycles) · 6. Pack + refroidissement + BMS." },
        { tag: "Énergie & Risques", tone: "amber", text: "Point de rosée −40 à −60 °C (risque d'acide fluorhydrique au contact de l'eau). La déshumidification absorbe 20 à 30 % de l'électricité de l'usine." },
        { tag: "Solvants & Social", tone: "danger", text: "Solvant toxique NMP capté en circuit fermé et rebuts de début de ligne. Création d'emplois qualifiés en Europe sous atmosphère anhydre et forte cadence." }
      ],
      thumb: "img_production/usine%20batt.jpg",
      slides: [
        {
          type: "image",
          src: "img_production/usine%20batt.jpg",
          title: "Salle sèche (Dry Room) — Point de rosée −40 à −60 °C",
          caption: "L'humidité est l'ennemi absolu du lithium (risque d'acide fluorhydrique). La déshumidification et filtration pèsent 20 % à 30 % de l'énergie de l'usine.",
          credit: "Archive du dossier · Étape 3"
        },
        {
          type: "image",
          src: "img_production/usine_batt%C3%A9.avif",
          title: "Enduction, séchage (100–130 °C) & calandrage",
          caption: "Les poudres actives sont étalées sur aluminium (cathode) et cuivre (anode). Le solvant toxique NMP doit être capturé et distillé en circuit fermé.",
          credit: "Archive du dossier · Étape 3"
        },
        {
          type: "image",
          src: "img_production/gigafactory-a.webp",
          title: "Une échelle industrielle de 200 000 à 500 000 m²",
          caption: "Relocaliser la production des cellules en France (électricité ~37 g CO₂/kWh) plutôt qu'en Asie abaisse déjà le bilan batterie de 15 % à 25 %.",
          credit: "Archive du dossier · Étape 3"
        },
        {
          type: "image",
          src: "img_production/images.jpeg",
          title: "Assemblage final du pack batterie et du BMS",
          caption: "Opérateurs et robots intègrent des milliers de cellules dans un boîtier rigide avec circuit de refroidissement et système électronique de gestion (BMS).",
          credit: "Archive du dossier · Étape 3"
        }
      ]
    },
    4: {
      num: "04",
      short: "Moteur & puces",
      title: "Moteur, électronique de puissance et équipements",
      lead: "En parallèle de la batterie, les équipementiers de rang 1 fabriquent un moteur plus simple mécaniquement, mais entouré d'une électronique très gourmande en ressources.",
      kpis: [
        { value: "Cuivre", label: "Bobinages du moteur" },
        { value: "Néodyme", label: "Aimants (terres rares)" },
        { value: "Tantale", label: "Condensateurs du BMS" }
      ],
      bullets: [
        { tag: "Composants", tone: "blue", text: "Moteur compact (sans boîte complexe ni pot d'échappement), onduleur, chargeur embarqué, convertisseur, semi-conducteurs, sièges, vitrages et pneus." },
        { tag: "Énergie & Matériaux", tone: "amber", text: "Les puces électroniques consomment eau ultra-pure, électricité et gaz fluorés. Le poids élevé impose pneus renforcés (pétrochimie) et châssis aluminium." },
        { tag: "Impact social", tone: "danger", text: "Forte pression sur la sous-traitance électronique (souvent asiatique) et perte de débouchés pour les équipementiers thermiques européens (fonderies, injection)." }
      ],
      thumb: "img_web/electric-motor-stator.jpg",
      slides: [
        {
          type: "image",
          src: "img_web/electric-motor-stator.jpg",
          title: "Stator bobiné en cuivre et rotor électrique",
          caption: "Certains moteurs utilisent des aimants permanents aux terres rares (néodyme, dysprosium) ; d'autres, à rotor bobiné, parviennent à s'en passer.",
          credit: "Wikimedia Commons · Zureks (CC BY-SA 3.0)"
        },
        {
          type: "image",
          src: "img_web/silicon-wafer.jpg",
          title: "Wafer de silicium pour l'électronique de puissance",
          caption: "Onduleur, convertisseur et BMS : la gravure des semi-conducteurs mobilise eau ultra-pure, électricité continue et gaz fluorés à fort pouvoir réchauffant.",
          credit: "Wikimedia Commons · DrHughManning (CC BY-SA 4.0)"
        },
        {
          type: "image",
          src: "img_production/Miners-working-at-the-D4-Gakombe-coltan-mine.jpeg",
          title: "Métaux rares de la chaîne électronique (tantale)",
          caption: "Le tantale présent dans certains condensateurs électroniques (dont ceux du BMS) illustre l'enchevêtrement minier et social en amont du véhicule.",
          credit: "Archive du dossier · Étape 4"
        }
      ]
    },
    5: {
      num: "05",
      short: "Usine finale",
      title: "Assemblage final en usine automobile (4 ateliers)",
      lead: "La caisse et les sous-ensembles convergent vers quatre grands ateliers où cohabitent haute robotisation, fours énergivores et cadence humaine soutenue.",
      kpis: [
        { value: "> 90 %", label: "Robotisation au ferrage" },
        { value: "60–180 °C", label: "Fours de peinture" },
        { value: "60 sec", label: "Cadence montage final" }
      ],
      bullets: [
        { tag: "Emboutissage & Ferrage", tone: "blue", text: "Presses de milliers de tonnes (bruit > 85 dB, écrasement) puis soudure robotisée de la coque (> 90 %, 25–40 °C, fumées métalliques, brûlures, UV)." },
        { tag: "Atelier Peinture", tone: "amber", text: "Cataphorèse, apprêt, couleur, vernis et fours 60–180 °C : forte consommation d'énergie et d'eau, émissions de COV/isocyanates, allergies chimiques." },
        { tag: "Montage final", tone: "danger", text: "Étape la plus humaine : faisceaux, habitacle et « mariage » caisse–batterie–moteur. Gestes répétitifs (1 voiture / 60 s) exposant aux TMS." }
      ],
      thumb: "img_production/tesla_assembly.jpg",
      slides: [
        {
          type: "image",
          src: "img_production/tesla-gigafactory-texas.jpg",
          title: "Atelier de ferrage (> 90 % robotisé)",
          caption: "Soudure de précision de la coque aluminium/acier par bras robotisés. Risques : fumées métalliques, chaleur (25 à 40 °C), brûlures et rayonnement UV.",
          credit: "Archive du dossier · Étape 5"
        },
        {
          type: "image",
          src: "img_production/construction-model-scaled.jpg",
          title: "Sortie d'atelier peinture & convoyeurs",
          caption: "Cataphorèse et fours entre 60 °C et 180 °C : poste le plus énergivore et chimique de l'usine (COV, isocyanates, eau traitée en station sur site).",
          credit: "Archive du dossier · Étape 5"
        },
        {
          type: "image",
          src: "img_production/tesla_assembly.jpg",
          title: "Montage final : le « mariage » caisse et batterie",
          caption: "Boulonnage du pack batterie sous le plancher et pose du moteur électrique avant les tests d'étanchéité. Rythme soutenu (~60 s) exposant aux TMS.",
          credit: "Archive du dossier · Étape 5"
        }
      ]
    },
    6: {
      num: "06",
      short: "Logistique & Social",
      title: "Logistique mondiale et bouleversement social",
      lead: "Avant le premier kilomètre, les composants ont parcouru des dizaines de milliers de kilomètres, tandis que la transition redessine brutalement l'industrie européenne.",
      kpis: [
        { value: "350–400k", label: "Emplois directs en France" },
        { value: "~66 %", label: "Production VE en Chine" },
        { value: "−30 %", label: "Écart de prix chinois" }
      ],
      bullets: [
        { tag: "Logistique", tone: "blue", text: "Minerais d'Afrique, Amérique du Sud ou Océanie → raffinage et cellules en Asie → porte-conteneurs au fioul lourd et camions vers les usines européennes." },
        { tag: "Emploi & Concurrence", tone: "danger", text: "Moins de pièces mécaniques : restructurations d'équipementiers thermiques face à une Chine assurant ~2/3 de la production mondiale à prix ~30 % inférieurs." },
        { tag: "Reconversion & UE", tone: "positive", text: "Bascule vers électrochimie, mécatronique et logiciel. Passeport batterie UE et devoir de vigilance (échéance repoussée de 2 ans / août 2025)." }
      ],
      thumb: "img_web/container-ship.jpg",
      slides: [
        {
          type: "image",
          src: "img_web/container-ship.jpg",
          title: "Transport maritime par porte-conteneurs",
          caption: "Des dizaines de milliers de kilomètres parcourus par les minerais, cellules et composants au fioul lourd avant même la livraison au client.",
          credit: "Wikimedia Commons · Muhammad Mahdi Karim (GFDL 1.2)"
        },
        {
          type: "image",
          src: "img_production/usine-byd-zhenghzou-chine-2025-012.jpg",
          title: "Méga-complexe BYD de Zhengzhou (Chine)",
          caption: "La Chine domine près des deux tiers de la production mondiale de VE avec des prix environ 30 % inférieurs, fragilisant la filière européenne.",
          credit: "Archive du dossier · Étape 6"
        },
        {
          type: "image",
          src: "img_production/gyga_tesla%20factiry.jpeg",
          title: "Giga-usine d'exportation & reconversion européenne",
          caption: "Face à ce choc industriel, les 350 000 à 400 000 emplois français de la filière exigent d'importants plans de formation et de reconversion.",
          credit: "Archive du dossier · Étape 6"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------------
     3. 394 kg de matériaux stratégiques (WWF France) & Carte mondiale
     ------------------------------------------------------------------------ */
  materials: [
    { id: "aluminium", name: "Aluminium", kg: 251, share: 63.7, color: "#6E7681", role: "Châssis, carrosserie allégée & feuilles de cathode" },
    { id: "cuivre", name: "Cuivre", kg: 55, share: 14.0, color: "#C86D3B", role: "Câblage haute tension, moteur & anode" },
    { id: "graphite", name: "Graphite", kg: 44, share: 11.2, color: "#3A3F4B", role: "Anodes des cellules (~65 % Chine)" },
    { id: "nickel", name: "Nickel", kg: 24, share: 6.1, color: "#0A84FF", role: "Densité énergétique NMC (Indonésie)" },
    { id: "manganese", name: "Manganèse", kg: 8, share: 2.0, color: "#8B5CF6", role: "Stabilisation des cathodes NMC" },
    { id: "cobalt", name: "Cobalt", kg: 7, share: 1.8, color: "#FF453A", role: "Stabilité thermique (~2/3 RDC)" },
    { id: "lithium", name: "Lithium", kg: 5, share: 1.3, color: "#30D158", role: "Ion conducteur (Australie / Chili)" }
  ],

  worldRegions: [
    { id: "atacama", name: "Chili / Argentine", tag: "Lithium (saumures)", metric: "> 50 % avec l'Australie", x: 258, y: 312, sev: "danger", desc: "Pompage dans l'Atacama : assèchement des zones humides, affaissement du salar et menace sur l'eau des Colla." },
    { id: "rdc", name: "RDC (Kolwezi)", tag: "Cobalt", metric: "~66 % mondial", x: 528, y: 266, sev: "danger", desc: "Travail d'enfants documenté dans les mines artisanales ; risques d'ensevelissement sur remblais instables." },
    { id: "indonesie", name: "Indonésie (Morowali)", tag: "Nickel", metric: "≥ 75 000 ha rasés", x: 770, y: 256, sev: "danger", desc: "Centrales à charbon, chrome cancérigène, expropriations et glissements de boues mortels (2025 & 2026)." },
    { id: "australie", name: "Australie", tag: "Lithium (roche)", metric: "1er producteur", x: 822, y: 326, sev: "warning", desc: "Carrières à ciel ouvert et concassage au diesel avant expédition vers les raffineries asiatiques." },
    { id: "chine", name: "Chine & Asie", tag: "Raffinage & VE", metric: "~65 % mat. · ~66 % VE", x: 742, y: 170, sev: "warning", desc: "Graphite naturel, terres rares, raffinage carboné et deux tiers de la production mondiale de VE." },
    { id: "europe", name: "Europe / France", tag: "Assemblage & UE", metric: "37 g CO₂/kWh (FR)", x: 486, y: 132, sev: "positive", desc: "Relocalisation batterie (−15 à −25 % CO₂), reconversion de 350–400k emplois et passeport batterie UE." }
  ],

  /* ------------------------------------------------------------------------
     4. Bilan fabrication : VE vs Thermique (Slide 12 — tableau source ODT)
     ------------------------------------------------------------------------ */
  manufacturingComparison: [
    {
      id: "citadine",
      label: "Citadine",
      sub: "Petite batterie (~40 kWh)",
      evMin: 5,
      evMax: 8,
      evAvg: 6.5,
      evBatteryShare: 0.38,
      evDisplay: "5 à 8 t",
      iceMin: 4,
      iceMax: 4,
      iceAvg: 4.0,
      iceDisplay: "~4 t",
      iceSource: "ADEME (2026) / Projet Celsius"
    },
    {
      id: "compacte",
      label: "Berline / Compacte",
      sub: "Batterie moyenne (~60 kWh)",
      evMin: 10,
      evMax: 10,
      evAvg: 10.0,
      evBatteryShare: 0.45,
      evDisplay: "~10 t",
      iceMin: 4.5,
      iceMax: 7.2,
      iceAvg: 6.7,
      iceDisplay: "4,5 à 7,2 t",
      iceSource: "ADEME (2024) / ICCT (2025) / Bpifrance (6,7 t ess. ; 7,1 t diesel)"
    },
    {
      id: "suv",
      label: "SUV grande autonomie",
      sub: "Grosse batterie (80–100 kWh)",
      evMin: 15,
      evMax: 20,
      evAvg: 17.5,
      evBatteryShare: 0.48,
      evDisplay: "15 à 20 t",
      iceMin: 10,
      iceMax: 10,
      iceAvg: 10.0,
      iceDisplay: "~10 t",
      iceSource: "Projet Celsius d'après ADEME (2026)"
    }
  ],

  /* ------------------------------------------------------------------------
     5. Utilisation quotidienne (Slide 13 — ADEME, ICCT 2025, RTE/EEA)
     ------------------------------------------------------------------------ */
  usePhase: {
    gridMixes: [
      { id: "fr", label: "France", intensity: 37, gPerKm: 7, note: "Mix nucléaire + renouvelables très décarboné (RTE / ADEME). Amortissement batterie en 30 000–40 000 km pour une compacte." },
      { id: "eu", label: "Moyenne UE", intensity: 250, gPerKm: 43, note: "Mix européen moyen (~55 % renouvelables projetés — ICCT 2025). Amortissement en ~17 000 km sur la base d'un mix en décarbonation." },
      { id: "de", label: "Allemagne", intensity: 380, gPerKm: 65, note: "Part encore importante de gaz et de charbon dans la production électrique : le gain reste très net face au thermique." },
      { id: "pl", label: "Pologne (charbon)", intensity: 650, gPerKm: 111, note: "Réseau très carboné au charbon : l'avantage climatique à l'usage diminue fortement, mais demeure inférieur à une essence." }
    ],
    iceBaseline: {
      gasoline: 195, // g CO2e/km puits-à-la-roue (WTW)
      diesel: 175
    },
    icctLifecycle: {
      evEu: 63,        // g CO2e/km cycle de vie complet (ICCT 2025)
      evRenewables: 52,
      gasoline: 235
    },
    particles: [
      { id: "pm10", label: "Particules PM10 (hors échappement)", ev: 50, ice: 100, note: "≈ −50 % grâce au freinage régénératif (ADEME)" },
      { id: "pm25", label: "Particules fines PM2,5", ev: 65, ice: 100, note: "> −33 % en usage mixte malgré des pneus plus lourds (ADEME)" },
      { id: "nox", label: "Émissions locales d'échappement (NOx / CO)", ev: 0, ice: 100, note: "0 émission directe à l'échappement en ville" }
    ]
  },

  /* ------------------------------------------------------------------------
     6. Usure batterie — 6 facteurs (Slide 16 — Geotab 2024–2026, > 22 700 VE)
     ------------------------------------------------------------------------ */
  batteryWearFactors: [
    {
      factor: "Recharge rapide DC (> 100 kW)",
      impact: "3,0 % / an",
      baseline: "vs 1,5 % / an en AC lente",
      level: 95,
      tone: "danger",
      detail: "Facteur n°1 d'usure selon Geotab (22 700 VE) : l'échauffement répété à haute puissance double la dégradation annuelle par rapport à une charge lente domestique."
    },
    {
      factor: "Climat chaud / températures extrêmes",
      impact: "+0,4 % / an",
      baseline: "en climat chaud vs tempéré",
      level: 58,
      tone: "amber",
      detail: "La chaleur accélère les réactions parasites (épaississement de la couche SEI). Le grand froid favorise le « lithium plating » lors des charges rapides."
    },
    {
      factor: "Plage de charge (SoC 0–100 %)",
      impact: "+0,3 à +0,5 % / an",
      baseline: "si stockée > 80 % / < 10 %",
      level: 66,
      tone: "amber",
      detail: "Maintenir une batterie NMC longtemps pleine (100 %) ou presque vide accroît le stress électrochimique. La zone optimale quotidienne reste 20–80 %."
    },
    {
      factor: "Vieillissement calendaire (temps)",
      impact: "~0,8 à 1,0 % / an",
      baseline: "même à l'arrêt",
      level: 44,
      tone: "blue",
      detail: "Indépendamment des kilomètres, la chimie interne se dégrade lentement dès la sortie d'usine par oxydation progressive des électrolytes."
    },
    {
      factor: "Kilométrage & cycles complets",
      impact: "+0,2 à +0,5 % / an",
      baseline: "usage intensif (> 25k km/an)",
      level: 52,
      tone: "blue",
      detail: "Chaque cycle de charge/décharge dilate et contracte légèrement les électrodes. Un gros rouleur en charge lente use souvent moins qu'un petit rouleur en DC rapide."
    },
    {
      factor: "Chimie (LFP vs NMC)",
      impact: "LFP −20 % d'usure",
      baseline: "> 3 000 cycles vs ~1 500–2 000",
      level: 28,
      tone: "positive",
      detail: "Les batteries LFP (fer-phosphate, 0 % cobalt) tolèrent davantage de cycles et les charges à 100 % que les cathodes NMC, mais sont plus lourdes et denses."
    }
  ],

  /* ------------------------------------------------------------------------
     7. Recyclage & Seconde vie (Slide 18 — Règlement (UE) 2023/1542 & ADEME)
     ------------------------------------------------------------------------ */
  recyclingData: {
    recoveryTargets: [
      { metal: "Cobalt", y2027: 90, y2031: 95, color: "#FF453A" },
      { metal: "Nickel", y2027: 90, y2031: 95, color: "#2997FF" },
      { metal: "Cuivre", y2027: 90, y2031: 95, color: "#D97706" },
      { metal: "Lithium", y2027: 50, y2031: 80, color: "#30D158" }
    ],
    efficiencyGlobal: { y2025: 65, y2030: 70 },
    minRecycledContent2031: [
      { metal: "Cobalt", pct: 16, y2036: 26 },
      { metal: "Nickel", pct: 6, y2036: 15 },
      { metal: "Lithium", pct: 6, y2036: 12 },
      { metal: "Plomb", pct: 85, y2036: 85 }
    ],
    processes: [
      {
        name: "Pyrométallurgie (fusion haute T°)",
        pros: "Procédé mature, accepte divers formats de batteries.",
        cons: "Très énergivore, émissions directes de CO₂ élevées, lithium souvent perdu dans les scories."
      },
      {
        name: "Hydrométallurgie (bains d'acides)",
        pros: "Meilleur taux de récupération (Co, Ni, Mn et Li) à pureté batterie.",
        cons: "Coûteuse, grande consommation de réactifs chimiques et traitement strict des effluents toxiques."
      }
    ],
    pollutionEstimate: {
      co2PerPack: "0,5 à 1,5 t CO₂e",
      label: "Estimé pour collecter, sécuriser et recycler un pack de 60 kWh (ADEME / filière EU) — contre ~4,5 t CO₂e pour produire des métaux neufs, mais avec effluents acides et coût net encore supérieur à la valeur des métaux."
    }
  },

  /* ------------------------------------------------------------------------
     8. Paramètres du graphique ACV cumulé 0–20 ans (Slide 19)
     ------------------------------------------------------------------------ */
  lcaPresets: {
    vehicles: {
      citadine: { label: "Citadine", evMfg: 6.5, iceMfg: 4.0, evKwh100: 14.5, iceGkm: 155, batSwapCO2: 3.0, recycleCO2: 0.7 },
      compacte: { label: "Compacte", evMfg: 10.0, iceMfg: 6.7, evKwh100: 17.0, iceGkm: 195, batSwapCO2: 4.5, recycleCO2: 1.0 },
      suv: { label: "SUV", evMfg: 17.5, iceMfg: 10.0, evKwh100: 21.5, iceGkm: 245, batSwapCO2: 7.5, recycleCO2: 1.5 }
    },
    mixes: {
      fr: { label: "France (37 g/kWh)", gKwh: 37 },
      eu: { label: "Moyenne UE (250 g/kWh)", gKwh: 250 },
      coal: { label: "Charbon / PL (650 g/kWh)", gKwh: 650 }
    }
  },

  /* ------------------------------------------------------------------------
     9. Bibliographie & sources vérifiées (Slide 20 — Dernière page)
     ------------------------------------------------------------------------ */
  sources: [
    {
      category: "Institutions & Analyses du Cycle de Vie (ACV)",
      items: [
        { title: "ADEME (2022–2026) — Étude ACV & véhicules électriques", detail: "Dette carbone de fabrication (~2× le thermique), part de la batterie (30–50 %), amortissement 30 000–70 000 km en France, particules hors échappement (−50 % PM10, > −33 % PM2,5)." },
        { title: "ICCT (2025) — Life-cycle GHG emissions of passenger cars in Europe", detail: "Compacte VE moyenne UE : ~63 g CO₂e/km sur cycle de vie (52 g en 100 % renouvelable) vs ~235 g CO₂e/km pour une essence (−73 %), amortissement ~17 000 km UE." },
        { title: "Projet Celsius / Bpifrance / RTE", detail: "Ordres de grandeur thermique (citadine ~4 t, compacte 4,5–7,2 t dont 6,7 t essence / 7,1 t diesel, SUV ~10 t CO₂e) et intensité électrique française (~37 g CO₂/kWh)." }
      ]
    },
    {
      category: "Ressources, Extraction & Impacts sociaux",
      items: [
        { title: "WWF France — Matériaux stratégiques d'un véhicule électrique", detail: "394 kg / VE (251 kg Al, 55 kg Cu, 44 kg graphite, 24 kg Ni, 8 kg Mn, 7 kg Co, 5 kg Li) + terres rares et tantale." },
        { title: "Enquêtes minières (RDC, Indonésie, Chili, Chine)", detail: "Travail d'enfants à Kolwezi (RDC), déforestation (≥ 75 000 ha) et glissements de boues à Morowali (mars 2025 & fév. 2026), stress hydrique à Atacama (peuple Colla)." },
        { title: "Documents du projet (dépôt Git)", detail: "texte_ENS_SVT_Voitures_elec_une_solution_au_rechauffement.odt (Tom & élève, contexte 2026, 1 972 kg CO₂/an) et TEXTE_ens_source_IA.odt." }
      ]
    },
    {
      category: "Usure Batterie & Fin de Vie",
      items: [
        { title: "Geotab (2024–2026) — EV Battery Degradation Study", detail: "Analyse télématique sur plus de 22 700 VE : moyenne 2,3 %/an, recharge rapide DC (> 100 kW) ~3,0 %/an vs AC lente ~1,5 %/an, climat chaud +0,4 %/an." },
        { title: "Règlement (UE) 2023/1542 relatif aux batteries", detail: "Passeport batterie, efficacité de recyclage (65 % en 2025 → 70 % en 2030), récupération (Co/Ni/Cu 90→95 %, Li 50→80 % en 2027/2031) et contenu recyclé minimal (2031/2036)." },
        { title: "Interdiction thermique UE 2035 & Devoir de vigilance", detail: "Fin de vente de véhicules thermiques neufs en 2035 dans l'UE ; report de deux ans de l'échéance initiale (août 2025) pour l'audit des chaînes d'approvisionnement." }
      ]
    },
    {
      category: "Crédits photographiques (Wikimedia Commons & archives)",
      items: [
        { title: "Nouvelles photos libres (img_web/)", detail: "Tesla Model 3 (Wlb5V, CC0) · Traffic Jam (epSos.de, CC BY 2.0) · Urban Smog (Martin Vorel, CC0) · Recharge Sancé (Jvillafruela, CC BY-SA 4.0) · Pack Li-ion BMW i3 (RudolfSimon, CC BY-SA 3.0) · Stockage BESS (Nicolasrodel, CC BY-SA 4.0) · TGV Avignon (Marianne Casamance, CC BY-SA 3.0)." },
        { title: "Photos documentaires (img_web/ & img_production/)", detail: "Salar d'Atacama (ESA, CC BY-SA 3.0 IGO) · Morowali (PUPR Indonésie, Domaine public) · Stator moteur (Zureks, CC BY-SA 3.0) · Wafer silicium (DrHughManning, CC BY-SA 4.0) · Porte-conteneurs (Muhammad Mahdi Karim, GFDL 1.2) + 17 photos du dossier local img_production/." }
      ]
    }
  ]
};
