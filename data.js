/* ==========================================================================
   Données structurées — Les Enjeux du Monde Électrique (Phase de production)
   Fidèle au document source TEXTE_ens_source_IA.odt
   ========================================================================== */

window.EV_DATA = {
  /* 1. Empreinte carbone de fabrication (tonnes CO2e) */
  carbonFootprint: [
    {
      id: "thermique",
      label: "Compacte thermique",
      category: "Référence essence / diesel",
      min: 4.2,
      max: 4.8,
      display: "< 5 t",
      batteryShareMin: 0,
      batteryShareMax: 0,
      isEV: false,
      note: "Moins de 5 tonnes de CO₂e à la fabrication : le châssis et le moteur thermique sont moins énergivores à produire qu'une batterie lithium-ion."
    },
    {
      id: "citadine",
      label: "Citadine électrique",
      category: "Petite batterie",
      min: 5,
      max: 8,
      display: "5 à 8 t",
      batteryShareMin: 30,
      batteryShareMax: 42,
      isEV: true,
      note: "Entre 5 et 8 tonnes de CO₂e dès la sortie d'usine, dont 30 % à 50 % proviennent directement de la fabrication de la batterie."
    },
    {
      id: "compacte",
      label: "Compacte électrique",
      category: "Batterie intermédiaire",
      min: 10,
      max: 10,
      display: "~10 t",
      batteryShareMin: 38,
      batteryShareMax: 48,
      isEV: true,
      note: "Environ 10 tonnes de CO₂e — soit plus du double d'une compacte thermique avant même le premier kilomètre parcouru."
    },
    {
      id: "suv",
      label: "SUV grande autonomie",
      category: "Batterie très haute capacité",
      min: 15,
      max: 20,
      display: "15 à 20 t",
      batteryShareMin: 42,
      batteryShareMax: 50,
      isEV: true,
      note: "Jusqu'à 15 à 20 tonnes de CO₂e à la fabrication : le surdimensionnement de la batterie et du châssis alourdit massivement la « dette écologique »."
    }
  ],

  /* 2. 394 kg de matériaux stratégiques par VE (étude WWF France) */
  materials: [
    {
      id: "aluminium",
      name: "Aluminium",
      kg: 251,
      share: 63.7,
      color: "#6E7681",
      role: "Allègement du châssis, carrosserie renforcée et feuilles de cathode",
      origin: "Extraction & fusion mondiale (forte intensité électrique)",
      envImpact: "La fusion de l'aluminium demande des températures très élevées et d'énormes quantités d'électricité, faisant grimper le bilan carbone lorsqu'elle est produite au charbon.",
      socialImpact: "Poids élevé des véhicules électriques imposant des structures renforcées et une forte consommation énergétique industrielle."
    },
    {
      id: "cuivre",
      name: "Cuivre",
      kg: 55,
      share: 14.0,
      color: "#C86D3B",
      role: "Câblage haute tension, bobinages du moteur électrique et feuilles d'anode",
      origin: "Mines à ciel ouvert (Amérique latine, Afrique, Asie)",
      envImpact: "Concassage massif de roches au diesel et forte consommation énergétique lors de l'extraction et du raffinage.",
      socialImpact: "Mobilisation minière nettement supérieure à celle d'un véhicule thermique classique."
    },
    {
      id: "graphite",
      name: "Graphite",
      kg: 44,
      share: 11.2,
      color: "#3A3F4B",
      role: "Anodes des cellules de batterie (naturel ou synthétique)",
      origin: "~65 % du graphite naturel provient de Chine",
      envImpact: "La production de graphite synthétique et la purification au micron près consomment massivement une électricité encore très carbonée en Asie.",
      socialImpact: "Dépendance géopolitique et économique majeure de l'Europe vis-à-vis de la Chine ; exposition aux poussières fines."
    },
    {
      id: "nickel",
      name: "Nickel",
      kg: 24,
      share: 6.1,
      color: "#0A84FF",
      role: "Densité énergétique des cathodes (batteries NMC)",
      origin: "Essentiel de la production mondiale en Indonésie",
      envImpact: "Au moins 75 000 hectares de forêts rasés en Indonésie ; nouvelles centrales à charbon sur site ; contamination des rivières et de la mer aux métaux lourds et au chrome cancérigène.",
      socialImpact: "Glissements de boues toxiques mortels à Morowali (mars 2025 et février 2026), maladies chroniques, expropriations et perte de la pêche et de l'agriculture."
    },
    {
      id: "manganese",
      name: "Manganèse",
      kg: 8,
      share: 2.0,
      color: "#8B5CF6",
      role: "Stabilisation électrochimique des cathodes NMC",
      origin: "Extraction minière concentrée et raffinage chimique en Asie",
      envImpact: "Purification chimique lourde générant des rejets atmosphériques et des boues résiduelles toxiques.",
      socialImpact: "Exposition des travailleurs aux poussières métalliques dans les zones industrielles de raffinage."
    },
    {
      id: "cobalt",
      name: "Cobalt",
      kg: 7,
      share: 1.8,
      color: "#FF453A",
      role: "Stabilité thermique des cathodes NMC (en voie de réduction)",
      origin: "Près des 2/3 proviennent de République démocratique du Congo (RDC)",
      envImpact: "Boues et remblais miniers instables, contamination locale des eaux et des sols.",
      socialImpact: "Travail documenté d'enfants dans les mines artisanales autour de Kolwezi (charges lourdes, risques d'ensevelissement). L'industrie tend vers le NMC 811 (10 % de cobalt) ou les batteries LFP (0 %)."
    },
    {
      id: "lithium",
      name: "Lithium",
      kg: 5,
      share: 1.3,
      color: "#30D158",
      role: "Ion conducteur central des batteries lithium-ion",
      origin: "> 50 % d'Australie (roche dure) et d'Amérique du Sud (saumures au Chili et en Argentine)",
      envImpact: "Dans le désert d'Atacama (Chili), le pompage des saumures et d'eau douce assèche les zones humides et provoque un affaissement localisé du salar observé par satellite.",
      socialImpact: "Menaces directes sur les ressources en eau vitales des communautés autochtones, notamment le peuple Colla au Chili."
    }
  ],

  /* 3. Régions clés de la chaîne d'approvisionnement mondiale */
  worldRegions: [
    {
      id: "atacama",
      name: "Chili & Argentine (Salar d'Atacama)",
      tag: "Lithium (saumures)",
      metric: "> 50 % avec l'Australie",
      coords: { x: 258, y: 312 },
      severity: "danger",
      summary: "Pompage intensif des saumures et de l'eau douce dans le désert d'Atacama : assèchement des zones humides, affaissement localisé du salar mesuré par satellite, et menace sur l'eau des communautés autochtones Colla.",
      image: "img_web/atacama-esa.jpg",
      stage: "Étape 1 — Extraction"
    },
    {
      id: "rdc",
      name: "République démocratique du Congo (Kolwezi)",
      tag: "Cobalt",
      metric: "~66 % de l'offre mondiale",
      coords: { x: 528, y: 266 },
      severity: "danger",
      summary: "Près des deux tiers du cobalt mondial. Des enquêtes documentent le travail d'enfants dans les mines artisanales (port de charges lourdes, risques d'ensevelissement sur remblais instables).",
      image: "img_production/cobalt-mine.jpg",
      stage: "Étape 1 — Extraction"
    },
    {
      id: "indonesie",
      name: "Indonésie (Complexe de Morowali)",
      tag: "Nickel & raffinage",
      metric: "≥ 75 000 ha déforestés",
      coords: { x: 770, y: 256 },
      severity: "danger",
      summary: "L'essentiel du nickel mondial, traité via de nouvelles centrales à charbon. Déforestation massive, contamination au chrome cancérigène, expropriations et glissements de boues toxiques mortels (mars 2025, février 2026).",
      image: "img_web/morowali-indonesia.jpg",
      stage: "Étapes 1 & 2 — Extraction & Raffinage"
    },
    {
      id: "australie",
      name: "Australie",
      tag: "Lithium (roche dure)",
      metric: "> 50 % avec l'Am. du Sud",
      coords: { x: 822, y: 326 },
      severity: "warning",
      summary: "Extraction en carrière à ciel ouvert par concassage de roches massives et engins lourds au diesel, avant expédition maritime du minerai brut vers l'Asie pour le raffinage.",
      image: "img_production/lithium.jpg",
      stage: "Étape 1 — Extraction"
    },
    {
      id: "chine",
      name: "Chine & Asie",
      tag: "Raffinage, Graphite, Terres rares & VE",
      metric: "~65 % matériaux · ~66 % VE",
      coords: { x: 742, y: 170 },
      severity: "warning",
      summary: "Environ 65 % du graphite naturel et des terres rares (acides et boues résiduelles), cœur du raffinage chimique sur réseau carboné, et près des deux tiers de la production mondiale de VE à prix ~30 % inférieurs.",
      image: "img_production/usine-byd-zhenghzou-chine-2025-012.jpg",
      stage: "Étapes 2, 3 & 6 — Raffinage & Gigafactories"
    },
    {
      id: "europe",
      name: "Europe & France",
      tag: "Assemblage, relocalisation & régulation",
      metric: "37 g CO₂/kWh · 350–400k emplois",
      coords: { x: 486, y: 132 },
      severity: "positive",
      summary: "Destination finale après des dizaines de milliers de km en porte-conteneurs. Relocaliser les cellules en France réduit l'empreinte batterie de 15 à 25 %. Reconversion de 350 000 à 400 000 emplois et déploiement du passeport batterie UE.",
      image: "img_production/usine%20batt.jpg",
      stage: "Étapes 3, 5 & 6 — Assemblage & Régulation"
    }
  ],

  /* 4. Les 6 opérations en Gigafactory (Étape 3) */
  gigafactorySteps: [
    {
      num: "01",
      title: "Mélange (slurry) et enduction",
      summary: "Les poudres actives sont mélangées à un liant et à un solvant (souvent le NMP, toxique) pour former une pâte étalée sur de fines feuilles d'aluminium (cathode) et de cuivre (anode).",
      alert: "Solvant NMP toxique : doit être capturé, condensé et distillé en circuit fermé.",
      temp: "Ambiance contrôlée",
      image: "img_production/usine_batt%C3%A9.avif"
    },
    {
      num: "02",
      title: "Séchage en fours longs",
      summary: "Les feuilles enduites traversent de longs fours industriels chauffés entre 100 °C et 130 °C afin d'évaporer le solvant sans altérer la couche active.",
      alert: "Forte demande thermique en continu + récupération des vapeurs de solvants.",
      temp: "100 °C à 130 °C",
      image: "img_production/usine_batt%C3%A9.avif"
    },
    {
      num: "03",
      title: "Calandrage et découpe",
      summary: "Les électrodes sont comprimées sous rouleaux haute pression (calandrage) pour optimiser leur densité, puis découpées aux dimensions micrométriques exactes.",
      alert: "Les débuts de production entraînent d'importants taux de rebuts non conformes.",
      temp: "Précision au micron",
      image: "img_production/usine%20batt.jpg"
    },
    {
      num: "04",
      title: "Assemblage des cellules en Dry Room",
      summary: "Empilement ou enroulement des électrodes avec un séparateur isolant, injection sous vide de l'électrolyte et scellage (format cylindrique, prismatique ou pouch).",
      alert: "Humidité < 1 % (point de rosée −40 °C à −60 °C) : au contact de l'eau, le lithium produit de l'acide fluorhydrique.",
      temp: "Rosée −40 °C à −60 °C",
      image: "img_production/usine%20batt.jpg"
    },
    {
      num: "05",
      title: "Formation électrochimique",
      summary: "Les cellules subissent plusieurs cycles contrôlés de charge et de décharge pendant plusieurs jours ou semaines pour activer la chimie et écarter les éléments défectueux.",
      alert: "Très forte immobilisation énergétique et contrôle qualité rigoureux.",
      temp: "Jours / semaines",
      image: "img_production/gigafactory-a.webp"
    },
    {
      num: "06",
      title: "Assemblage du pack et BMS",
      summary: "Intégration de milliers de cellules regroupées en modules dans un boîtier renforcé doté d'un circuit de refroidissement et du système électronique de gestion (BMS).",
      alert: "Opérateurs et bras robotisés connectent les faisceaux haute tension sous cadence élevée.",
      temp: "Pack complet + BMS",
      image: "img_production/images.jpeg"
    }
  ],

  /* 5. Chimies de batterie mentionnées dans le texte */
  chemistries: [
    {
      id: "nmc-legacy",
      label: "NMC classique",
      cobaltPct: 20,
      badge: "Forte dépendance cobalt",
      badgeTone: "danger",
      desc: "Cathode Nickel-Manganèse-Cobalt riche en cobalt (RDC) et en nickel (Indonésie). Forte densité énergétique, mais exposition maximale aux risques sociaux et miniers."
    },
    {
      id: "nmc-811",
      label: "NMC 811",
      cobaltPct: 10,
      badge: "Cobalt réduit à 10 %",
      badgeTone: "warning",
      desc: "Évolution industrielle citée dans le texte : le cobalt descend à 10 %, mais la teneur en nickel augmente, déplaçant la pression vers les mines et centrales à charbon d'Indonésie."
    },
    {
      id: "lfp",
      label: "LFP (Fer-Phosphate)",
      cobaltPct: 0,
      badge: "0 % cobalt · 0 % nickel",
      badgeTone: "positive",
      desc: "Suppression totale du cobalt grâce au phosphate de fer lithié. Réduit fortement les tensions sociales liées à la RDC, tout en restant très dépendante du raffinage chinois."
    }
  ],

  /* 6. Les 4 grands ateliers d'assemblage final (Étape 5) */
  workshops: [
    {
      id: "emboutissage",
      num: "01",
      name: "Emboutissage",
      subtitle: "Découpe & formage des bobines d'acier ou d'aluminium",
      automation: 80,
      energyLevel: 85,
      humanIntensity: 35,
      tempRange: "Presses de milliers de tonnes",
      process: "Des bobines d'acier ou d'aluminium sont découpées puis formées sous des presses de plusieurs milliers de tonnes pour façonner les portes, le toit, les ailes et le capot.",
      envImpact: "Presses hydrauliques et mécaniques très gourmandes en électricité et en matériaux métalliques renforcés pour supporter la masse du pack batterie.",
      socialRisk: "Bruit supérieur à 85 dB et risques mécaniques d'écrasement à proximité des presses industrielles.",
      riskBadge: "Bruit > 85 dB · Écrasement",
      image: "img_production/tesla-gigafactory-texas.jpg"
    },
    {
      id: "ferrage",
      num: "02",
      name: "Ferrage",
      subtitle: "Soudure robotisée de la coque du véhicule",
      automation: 92,
      energyLevel: 75,
      humanIntensity: 20,
      tempRange: "25 °C à 40 °C",
      process: "Les pièces embouties sont assemblées et soudées au millimètre pour constituer la coque rigide du véhicule. Plus de 90 % des opérations sont entièrement robotisées.",
      envImpact: "Émission de fumées métalliques lors des soudures par points et forte sollicitation électrique des robots et pinces de soudage.",
      socialRisk: "Chaleur ambiante de 25 à 40 °C, risques de brûlures par projections incandescentes et exposition au rayonnement UV des arcs de soudage.",
      riskBadge: "Chaleur 25–40 °C · Brûlures & UV",
      image: "img_production/tesla-gigafactory-texas.jpg"
    },
    {
      id: "peinture",
      num: "03",
      name: "Peinture",
      subtitle: "Cataphorèse, apprêt, couleur, vernis et fours",
      automation: 85,
      energyLevel: 95,
      humanIntensity: 25,
      tempRange: "Fours 60 °C à 180 °C",
      process: "La caisse plonge dans un bain de cataphorèse anticorrosion, puis reçoit l'apprêt, la teinte et le vernis avant une cuisson dans des fours chauffés entre 60 °C et 180 °C.",
      envImpact: "Fours très énergivores (gaz ou électricité), émissions de composés organiques volatils (COV) et d'isocyanates, et forte consommation d'eau (traitée en station sur site).",
      socialRisk: "Risques d'allergies chimiques et d'exposition respiratoire ou cutanée aux solvants et isocyanates.",
      riskBadge: "COV · Isocyanates · Allergies",
      image: "img_production/construction-model-scaled.jpg"
    },
    {
      id: "montage",
      num: "04",
      name: "Montage final",
      subtitle: "Le « mariage » caisse, batterie et moteur",
      automation: 25,
      energyLevel: 45,
      humanIntensity: 92,
      tempRange: "Cadence ~1 voiture / 60 s",
      process: "L'étape la plus humaine : pose des faisceaux électriques et de l'habitacle, puis « mariage » entre la caisse, le pack batterie boulonné sous le plancher et le moteur électrique, suivi des tests d'étanchéité et bancs d'essai.",
      envImpact: "Tests électriques, bancs d'essai et contrôles d'étanchéité haute pression avant expédition.",
      socialRisk: "Troubles musculo-squelettiques (TMS) liés aux gestes répétitifs et au rythme soutenu de la chaîne — souvent une voiture toutes les 60 secondes.",
      riskBadge: "TMS · 1 voiture / 60 s",
      image: "img_production/tesla_assembly.jpg"
    }
  ],

  /* 7. Les 5 phases de l'Analyse du Cycle de Vie (ACV) */
  acvPhases: [
    {
      num: "01",
      title: "Extraction & raffinage des métaux",
      scope: "Traité dans cette partie",
      highlighted: true,
      evFocus: "Point critique du VE : 394 kg de matériaux stratégiques, stress hydrique (Atacama), déforestation (Indonésie), raffinage très carboné en Asie et tensions sociales (RDC).",
      iceFocus: "Quantité nettement moindre de métaux critiques ; extraction pétrolière continue déportée vers la phase d'usage."
    },
    {
      num: "02",
      title: "Fabrication des composants & assemblage",
      scope: "Traité dans cette partie",
      highlighted: true,
      evFocus: "Gigafactories en dry room (3 200 L eq. essence pour 100 kWh), semi-conducteurs, 5 à 20 t CO₂e avant le 1er km, solvants NMP et COV en peinture.",
      iceFocus: "Moins de 5 t CO₂e pour une compacte thermique ; mécanique moteur et boîte de vitesses plus complexes."
    },
    {
      num: "03",
      title: "Transport & distribution",
      scope: "Traité dans cette partie",
      highlighted: true,
      evFocus: "Dizaines de milliers de kilomètres parcourus par les minerais, cellules et véhicules entre Afrique, Amérique du Sud, Océanie, Asie et Europe (porte-conteneurs au fioul lourd).",
      iceFocus: "Chaînes d'approvisionnement mondiales également, mais moins concentrées sur la filière chimique asiatique des batteries."
    },
    {
      num: "04",
      title: "Utilisation quotidienne",
      scope: "Phase suivante de l'ACV",
      highlighted: false,
      evFocus: "Aucune émission à l'échappement, mais empreinte dépendante du mix électrique utilisé pour la recharge, plus entretien et usure des pneus (alourdis) et des freins.",
      iceFocus: "Combustion continue de carburants fossiles concentrant la majeure partie des émissions de CO₂ sur la durée de vie."
    },
    {
      num: "05",
      title: "Fin de vie & recyclage",
      scope: "Phase suivante de l'ACV",
      highlighted: false,
      evFocus: "Seconde vie éventuelle des batteries (stockage stationnaire), démontage sécurisé, recyclage hydrométallurgique/pyrométallurgique et traitement des déchets.",
      iceFocus: "Filières historiques de démontage et recyclage des métaux ferreux, traitement des fluides et déchets automobiles."
    }
  ],

  /* 8. Catalogue complet des 22 photos documentaires (Lightbox) */
  gallery: [
    {
      id: "lithium-pit",
      src: "img_production/lithium.jpg",
      title: "Mine de lithium en roche dure à ciel ouvert",
      caption: "Extraction massive en gradins : concassage de roches et engins lourds au diesel mobilisés dès l'amont de la filière.",
      stage: "Étape 1 · Extraction",
      source: "Archive du dossier"
    },
    {
      id: "atacama-esa",
      src: "img_web/atacama-esa.jpg",
      title: "Bassins d'évaporation de lithium — Salar d'Atacama (Chili)",
      caption: "Vue satellite ESA : le pompage des saumures et d'eau douce assèche les zones humides et provoque un affaissement localisé du salar.",
      stage: "Étape 1 · Extraction",
      source: "Wikimedia Commons · ESA (CC BY-SA 3.0 IGO)"
    },
    {
      id: "emili-mine",
      src: "img_production/Emili-Lithium-Allier-France-Mine.avif",
      title: "Excavation minière et transport par tombereaux diesel",
      caption: "Les engins lourds au diesel assurent le déblaiement et le concassage des minerais stratégiques.",
      stage: "Étape 1 · Extraction",
      source: "Archive du dossier"
    },
    {
      id: "morowali-web",
      src: "img_web/morowali-indonesia.jpg",
      title: "Complexe industriel de nickel de Morowali (Indonésie)",
      caption: "Au moins 75 000 hectares de forêts rasés en Indonésie pour le nickel, adossés à des centrales à charbon et des bassins de résidus à risque.",
      stage: "Étape 1 · Extraction",
      source: "Wikimedia Commons · Ministère PUPR Indonésie (Domaine public)"
    },
    {
      id: "cobalt-mine",
      src: "img_production/cobalt-mine.jpg",
      title: "Extraction artisanale du cobalt en RDC",
      caption: "Près des deux tiers du cobalt mondial proviennent de République démocratique du Congo, avec de lourds risques sanitaires et sociaux.",
      stage: "Étape 1 · Extraction",
      source: "Archive du dossier"
    },
    {
      id: "cobalt-dig",
      src: "img_production/cobalt.webp",
      title: "Creusement manuel sur un site artisanal de cobalt",
      caption: "Travail à la main sur des remblais instables exposant les creuseurs à des risques d'ensevelissement.",
      stage: "Étape 1 · Extraction",
      source: "Archive du dossier"
    },
    {
      id: "congo-child",
      src: "img_production/congocobalt.jpg",
      title: "Enfants dans les mines artisanales autour de Kolwezi (RDC)",
      caption: "Des enquêtes documentent le travail des enfants et le port de charges lourdes dans la filière artisanale du cobalt.",
      stage: "Étape 1 · Impact social",
      source: "Archive du dossier"
    },
    {
      id: "gakombe-miners",
      src: "img_production/Miners-working-at-the-D4-Gakombe-coltan-mine.jpeg",
      title: "Exploitation artisanale de minerais pour l'électronique",
      caption: "Outre le cobalt et le lithium, le tantale et d'autres métaux critiques alimentent les composants électroniques embarqués.",
      stage: "Étape 1 · Extraction",
      source: "Archive du dossier"
    },
    {
      id: "rafinerie",
      src: "img_production/Rafinerie.jpg",
      title: "Unité industrielle de raffinage chimique",
      caption: "Purification au micron près des minerais en poudres de cathode, graphite et lingots : un poste majeur du bilan carbone selon l'ADEME.",
      stage: "Étape 2 · Raffinage",
      source: "Archive du dossier"
    },
    {
      id: "sumatra-refining",
      src: "img_production/ecrp-system-keinci-sumatra-indonesia-448.jpg.webp",
      title: "Tours de traitement chimique industriel (Indonésie)",
      caption: "Raffinage à haute température générant rejets atmosphériques, boues chimiques toxiques et déchets dangereux.",
      stage: "Étape 2 · Raffinage",
      source: "Archive du dossier"
    },
    {
      id: "gigafactory-aerial",
      src: "img_production/gigafactory-a.webp",
      title: "Gigafactory de batteries (200 000 à 500 000 m²)",
      caption: "Usines géantes dédiées à la production en masse de cellules électrochimiques et de packs complets.",
      stage: "Étape 3 · Gigafactories",
      source: "Archive du dossier"
    },
    {
      id: "dryroom-saft",
      src: "img_production/usine%20batt.jpg",
      title: "Salle sèche (Dry Room) de production de cellules",
      caption: "Maintenue à moins de 1 % d'humidité (point de rosée −40 °C à −60 °C) : la déshumidification représente 20 à 30 % de la consommation de l'usine.",
      stage: "Étape 3 · Gigafactories",
      source: "Archive du dossier"
    },
    {
      id: "coating-calendering",
      src: "img_production/usine_batt%C3%A9.avif",
      title: "Enduction, calandrage et découpe d'électrodes",
      caption: "Les poudres actives sont étalées sur des feuilles d'aluminium et de cuivre puis séchées entre 100 °C et 130 °C avec captation du solvant NMP.",
      stage: "Étape 3 · Gigafactories",
      source: "Archive du dossier"
    },
    {
      id: "pack-assembly",
      src: "img_production/images.jpeg",
      title: "Ligne d'assemblage d'un pack batterie avec BMS",
      caption: "Opérateurs et bras robotisés intègrent des milliers de cellules dans un châssis-pack rigide avant de raccorder la haute tension et la gestion thermique.",
      stage: "Étape 3 · Gigafactories",
      source: "Archive du dossier"
    },
    {
      id: "motor-stator",
      src: "img_web/electric-motor-stator.jpg",
      title: "Stator bobiné en cuivre et rotor d'un moteur électrique",
      caption: "Plus compact qu'un moteur thermique (sans boîte complexe ni échappement), mais gourmand en cuivre et parfois en aimants aux terres rares.",
      stage: "Étape 4 · Moteur & Électronique",
      source: "Wikimedia Commons · Zureks (CC BY-SA 3.0)"
    },
    {
      id: "silicon-wafer",
      src: "img_web/silicon-wafer.jpg",
      title: "Wafer de silicium pour l'électronique de puissance",
      caption: "Onduleur, chargeur embarqué, convertisseur et BMS : la fabrication des puces consomme eau ultra-pure, électricité et gaz fluorés.",
      stage: "Étape 4 · Moteur & Électronique",
      source: "Wikimedia Commons · DrHughManning (CC BY-SA 4.0)"
    },
    {
      id: "ferrage-robots",
      src: "img_production/tesla-gigafactory-texas.jpg",
      title: "Atelier de ferrage automatisé (> 90 % robotisé)",
      caption: "Soudure de la coque du véhicule par bras robotisés : fumées métalliques, chaleur (25 à 40 °C), brûlures et rayonnement UV.",
      stage: "Étape 5 · Assemblage final",
      source: "Archive du dossier"
    },
    {
      id: "peinture-caisse",
      src: "img_production/construction-model-scaled.jpg",
      title: "Caisses peintes sur convoyeurs automatisés",
      caption: "Après la cataphorèse et les fours de peinture (60 à 180 °C, émissions de COV et d'isocyanates), la carrosserie rejoint le montage final.",
      stage: "Étape 5 · Assemblage final",
      source: "Archive du dossier"
    },
    {
      id: "mariage-montage",
      src: "img_production/tesla_assembly.jpg",
      title: "Montage final : le « mariage » caisse et batterie",
      caption: "Étape la plus humaine : boulonnage du pack sous le plancher et pose du moteur au rythme d'une voiture toutes les 60 secondes (risques de TMS).",
      stage: "Étape 5 · Assemblage final",
      source: "Archive du dossier"
    },
    {
      id: "container-ship",
      src: "img_web/container-ship.jpg",
      title: "Transport maritime intercontinental par porte-conteneurs",
      caption: "Avant le premier kilomètre, minerais et cellules parcourent des dizaines de milliers de kilomètres par porte-conteneurs au fioul lourd et camions.",
      stage: "Étape 6 · Logistique mondiale",
      source: "Wikimedia Commons · Muhammad Mahdi Karim (GFDL 1.2)"
    },
    {
      id: "byd-zhengzhou",
      src: "img_production/usine-byd-zhenghzou-chine-2025-012.jpg",
      title: "Méga-complexe BYD à Zhengzhou (Chine)",
      caption: "La Chine assure près des deux tiers de la production mondiale de VE avec des prix environ 30 % inférieurs, bousculant la filière européenne.",
      stage: "Étape 6 · Concurrence mondiale",
      source: "Archive du dossier"
    },
    {
      id: "giga-shanghai",
      src: "img_production/gyga_tesla%20factiry.jpeg",
      title: "Giga-usine d'exportation en Asie",
      caption: "Concentration industrielle en Asie illustrant l'ampleur des investissements et le défi de reconversion des 350 000 à 400 000 emplois français.",
      stage: "Étape 6 · Bouleversement industriel",
      source: "Archive du dossier"
    }
  ],

  /* 9. Les 8 Fiches / Pages d'approfondissement (Modales origin-aware) */
  dossiers: {
    "dette-carbone": {
      id: "dette-carbone",
      kicker: "Dossier 01 · Vue d'ensemble",
      title: "La « dette écologique » avant le premier kilomètre",
      lead: "La fabrication d'une voiture électrique repose sur deux chaînes industrielles parallèles et concentre l'essentiel de son empreinte carbone initiale et de ses tensions sociales.",
      heroImage: "img_production/images.jpeg",
      heroCaption: "Assemblage d'un pack batterie : à elle seule, la batterie représente 30 % à 50 % de l'empreinte de fabrication d'un VE.",
      metrics: [
        { value: "5 à 8 t", label: "CO₂e · Citadine électrique" },
        { value: "10 t", label: "CO₂e · Compacte électrique" },
        { value: "15 à 20 t", label: "CO₂e · SUV grande autonomie" },
        { value: "30–50 %", label: "Part de la batterie seule" }
      ],
      sections: [
        {
          heading: "Deux chaînes industrielles parallèles",
          body: "Contrairement à une idée répandue, produire un véhicule électrique ne remplace pas simplement un moteur par un autre : cela superpose deux filières entières. D'un côté, la chaîne automobile classique du châssis et de la carrosserie (renforcée en aluminium pour compenser le poids) ; de l'autre, une filière minière, chimique et électronique lourde entièrement dédiée à la batterie et au groupe motopropulseur."
        },
        {
          heading: "Un déficit initial face au thermique",
          body: "Alors qu'une compacte thermique génère moins de 5 tonnes de CO₂e lors de sa fabrication, une citadine électrique atteint déjà 5 à 8 tonnes, une compacte environ 10 tonnes, et un SUV à grande autonomie culmine entre 15 et 20 tonnes de CO₂e. Le mythe du « zéro émission » ignore ainsi le passif environnemental accumulé en amont."
        },
        {
          heading: "Pourquoi la batterie pèse si lourd",
          body: "La batterie représente 30 % à 50 % de toute l'empreinte carbone de fabrication. L'extraction minière, le raffinage chimique en Asie (souvent alimenté au charbon) et la mise en forme en salle sèche (dry room) expliquent cette concentration."
        }
      ]
    },
    "extraction-metaux": {
      id: "extraction-metaux",
      kicker: "Dossier 02 · Étape 1",
      title: "Mines et salars : le coût réel de 394 kg de métaux",
      lead: "Selon l'étude du WWF France, un véhicule électrique concentre près de 394 kg de matériaux stratégiques extraits dans quelques régions hyperspécialisées du globe.",
      heroImage: "img_web/atacama-esa.jpg",
      heroCaption: "Salar d'Atacama (Chili) : les bassins de saumures de lithium vus par satellite (ESA).",
      metrics: [
        { value: "394 kg", label: "Matériaux stratégiques / VE" },
        { value: "~66 %", label: "du cobalt mondial en RDC" },
        { value: "≥ 75 000 ha", label: "Forêts rasées en Indonésie" },
        { value: "~65 %", label: "Graphite & terres rares en Chine" }
      ],
      sections: [
        {
          heading: "Composition métallique (WWF France)",
          body: "Les 394 kg se répartissent entre 251 kg d'aluminium (allègement châssis et carrosserie), 55 kg de cuivre (câblage, moteur, anode), 44 kg de graphite, 24 kg de nickel, 8 kg de manganèse, 7 kg de cobalt et 5 kg de lithium — auxquels s'ajoutent des terres rares (comme le néodyme) et du tantale pour l'électronique."
        },
        {
          heading: "Stress hydrique, déforestation et contamination",
          body: "L'extraction s'appuie sur des engins lourds au diesel, le concassage de roches massives et, en Indonésie, de nouvelles centrales à charbon construites près des mines de nickel. Au Chili (désert d'Atacama), le pompage des saumures assèche les zones humides et provoque un affaissement localisé du salar mesuré par satellite. En Indonésie, les résidus miniers chargés en métaux lourds et en chrome cancérigène contaminent rivières, mer et eau potable ; en Chine, l'extraction des terres rares génère acides et boues résiduelles."
        },
        {
          heading: "Dérives sociales et droits humains",
          body: "En RDC (autour de Kolwezi), des enquêtes documentent le travail d'enfants dans les mines artisanales de cobalt (charges lourdes, risques d'ensevelissement). À Morowali en Indonésie, la mauvaise gestion des bassins de boues toxiques a provoqué des glissements de terrain mortels en mars 2025 et février 2026 ainsi que des maladies professionnelles chroniques. Les peuples autochtones subissent expropriations en Indonésie et menaces sur leur eau vitale au Chili (communautés Colla)."
        },
        {
          heading: "Une piste d'atténuation : réduire le cobalt",
          body: "Sous pression, l'industrie cherche à limiter le cobalt en passant à 10 % dans les cathodes NMC 811, ou en le supprimant totalement dans les batteries LFP (lithium-fer-phosphate). Toutefois, cela ne supprime ni la demande en lithium/graphite, ni la pression sur le nickel indonésien."
        }
      ]
    },
    "raffinage-chimie": {
      id: "raffinage-chimie",
      kicker: "Dossier 03 · Étape 2",
      title: "Raffinage chimique : le gouffre énergétique asiatique",
      lead: "Les minerais bruts sont inutilisables tels quels : leur purification au micron près en « matériaux actifs » constitue, selon l'ADEME, le premier responsable de l'empreinte carbone d'une batterie.",
      heroImage: "img_production/Rafinerie.jpg",
      heroCaption: "Raffinerie chimique et bassins de traitement : purification haute température des métaux critiques.",
      metrics: [
        { value: "1er poste", label: "CO₂ batterie selon l'ADEME" },
        { value: "Au micron", label: "Degré de pureté exigé" },
        { value: "Asie / Chine", label: "Cœur mondial du raffinage" },
        { value: "Charbon", label: "Mix électrique dominant sur site" }
      ],
      sections: [
        {
          heading: "Des minerais aux matériaux actifs",
          body: "Cette étape transforme les roches et saumures en poudres chimiques pour cathodes (NMC ou LFP), en graphite naturel ou synthétique pour les anodes, en électrolytes liquides, ainsi qu'en lingots d'acier et d'aluminium destinés à la caisse du véhicule."
        },
        {
          heading: "Pourquoi le bilan carbone explose ici",
          body: "La fusion de l'aluminium, le raffinage du nickel et la synthèse du graphite exigent des températures extrêmes et des volumes colossaux d'électricité. Comme la quasi-totalité de cette transformation a lieu aujourd'hui en Asie — particulièrement en Chine — sur un réseau électrique encore très carboné, les émissions de CO₂ s'envolent."
        },
        {
          heading: "Pollutions chimiques et dépendance géopolitique",
          body: "Au-delà du CO₂, le raffinage rejette des polluants atmosphériques industriels et produit des boues chimiques toxiques et déchets dangereux devant être confinés. Sur le plan humain et stratégique, l'Europe se retrouve en dépendance massive vis-à-vis de l'Asie, tandis que les ouvriers des zones de raffinage restent exposés aux poussières métalliques et substances chimiques."
        }
      ]
    },
    "gigafactory-dryroom": {
      id: "gigafactory-dryroom",
      kicker: "Dossier 04 · Étape 3",
      title: "Dans une Gigafactory : 6 étapes, Dry Rooms et NMP",
      lead: "Entre 200 000 et 500 000 m² d'usines ultra-contrôlées où fabriquer une batterie de 100 kWh engloutit autant d'énergie qu'environ 3 200 litres d'essence.",
      heroImage: "img_production/usine%20batt.jpg",
      heroCaption: "Salle sèche (Dry Room) : opérateurs en combinaison intégrale dans une atmosphère maintenue sous 1 % d'humidité.",
      metrics: [
        { value: "< 1 %", label: "Humidité en Dry Room" },
        { value: "−40 à −60 °C", label: "Point de rosée imposé" },
        { value: "3 200 L", label: "Éq. essence pour 100 kWh" },
        { value: "−15 à −25 %", label: "CO₂ si produite en France" }
      ],
      sections: [
        {
          heading: "Pourquoi l'humidité est l'ennemi absolu",
          body: "Au contact de l'eau, les sels de lithium réagissent violemment en produisant de l'acide fluorhydrique (HF), hautement toxique et corrosif. Les lignes doivent donc opérer dans d'immenses salles sèches (dry rooms) à moins de 1 % d'humidité relative. La seule déshumidification et filtration absorbe 20 % à 30 % de toute l'électricité de la gigafactory."
        },
        {
          heading: "Solvant NMP et taux de rebuts",
          body: "Lors de l'enduction des cathodes, on utilise généralement du NMP (N-méthyl-2-pyrrolidone), un solvant toxique évaporé dans des fours entre 100 °C et 130 °C, qui doit être capturé, condensé et distillé en circuit fermé pour éviter toute contamination de l'air et de l'eau. De plus, lors de la montée en cadence, les taux de cellules non conformes (rebuts) alourdissent le bilan matière et énergie."
        },
        {
          heading: "L'effet décisif du lieu de production",
          body: "Relocaliser la fabrication des cellules en France — où l'électricité avoisine 37 g CO₂/kWh — plutôt qu'en Asie permet déjà de réduire l'empreinte carbone de la batterie de 15 % à 25 %. C'est aussi un levier de création d'emplois industriels qualifiés en Europe (opérateurs en salle sèche, techniciens en électrochimie, automaticiens), malgré des conditions contraignantes en atmosphère anhydre et sous forte cadence."
        }
      ]
    },
    "moteur-electronique": {
      id: "moteur-electronique",
      kicker: "Dossier 05 · Étape 4",
      title: "Moteur électrique, semi-conducteurs et sous-traitance",
      lead: "En parallèle de la batterie, les équipementiers de rang 1 fabriquent un groupe motopropulseur mécaniquement plus simple, mais technologiquement très gourmand en électronique et métaux rares.",
      heroImage: "img_web/silicon-wafer.jpg",
      heroCaption: "Wafer de semi-conducteurs : la fabrication des puces mobilise eau ultra-pure, électricité et gaz fluorés.",
      metrics: [
        { value: "Cuivre", label: "Bobinages du moteur" },
        { value: "Néodyme", label: "Aimants permanents (terres rares)" },
        { value: "Tantale", label: "Condensateurs du BMS" },
        { value: "Gaz fluorés", label: "Fabrication des puces" }
      ],
      sections: [
        {
          heading: "Moins de mécanique, plus d'électronique de puissance",
          body: "Le moteur électrique est plus simple et compact qu'un moteur thermique : plus besoin de boîte de vitesses complexe ni de pot d'échappement. En revanche, la voiture intègre une électronique de puissance dense (onduleur, chargeur embarqué, convertisseur, semi-conducteurs) ainsi que des équipements spécifiques (pneus renforcés face au surpoids, châssis aluminium renforcé, sièges, vitrages, plastiques)."
        },
        {
          heading: "Terres rares : une dépendance évitable ?",
          body: "Une partie des moteurs utilise des aimants permanents au néodyme et au dysprosium (terres rares), tandis que d'autres architectures — comme les moteurs à rotor bobiné — parviennent à s'en passer. L'électronique reste néanmoins tributaire du silicium et de métaux rares comme le tantale dans les condensateurs du BMS."
        },
        {
          heading: "Eau ultra-pure et choc sur les équipementiers",
          body: "La production de puces consomme énormément d'eau ultra-pure, d'électricité et de gaz fluorés. Socialement, cette bascule accentue la pression sur la sous-traitance électronique (souvent asiatique) tout en privant de débouchés les fournisseurs européens historiques de pièces thermiques (fonderies, boîtes de vitesses, injection, échappement)."
        }
      ]
    },
    "ateliers-usine": {
      id: "ateliers-usine",
      kicker: "Dossier 06 · Étape 5",
      title: "Dans l'usine d'assemblage : 4 ateliers, 4 profils de risques",
      lead: "Emboutissage, ferrage, peinture et montage final réunissent carrosserie et batterie : si les robots dominent la tôlerie, l'assemblage final demeure une étape très humaine et exigeante.",
      heroImage: "img_production/tesla_assembly.jpg",
      heroCaption: "Montage final : les opérateurs réalisent le « mariage » entre la caisse, le pack batterie sous plancher et le moteur.",
      metrics: [
        { value: "> 90 %", label: "Robotisation au ferrage" },
        { value: "60–180 °C", label: "Fours de peinture" },
        { value: "> 85 dB", label: "Bruit à l'emboutissage" },
        { value: "60 sec", label: "Cadence type au montage" }
      ],
      sections: [
        {
          heading: "Emboutissage & Ferrage : force mécanique et robots",
          body: "À l'emboutissage, des presses de plusieurs milliers de tonnes découpent et forment acier et aluminium (bruit > 85 dB, risques d'écrasement). Au ferrage, plus de 90 % des soudures de coque sont robotisées, mais l'atelier génère fumées métalliques, chaleur (25 à 40 °C), risques de brûlures et rayonnement UV."
        },
        {
          heading: "Peinture : le poste le plus énergivore et chimique de l'usine",
          body: "Cataphorèse, apprêt, couleur et vernis passent dans des fours chauffés entre 60 °C et 180 °C (gaz ou électricité). L'atelier émet des composés organiques volatils (COV) et des isocyanates, consomme de grands volumes d'eau (traités sur site) et expose aux risques d'allergies chimiques."
        },
        {
          heading: "Montage final : le « mariage » sous contrainte de cadence",
          body: "Les opérateurs posent les faisceaux électriques et l'habitacle, puis boulonnent le pack batterie sous le plancher avec le moteur avant les tests d'étanchéité et bancs d'essai. Le rythme — souvent une voiture toutes les 60 secondes — expose fortement aux troubles musculo-squelettiques (TMS)."
        }
      ]
    },
    "logistique-social": {
      id: "logistique-social",
      kicker: "Dossier 07 · Étape 6",
      title: "Logistique mondiale, emploi français et réponse européenne",
      lead: "Avant le premier tour de roue, les composants ont traversé plusieurs océans, tandis qu'en Europe la transition redessine brutalement l'industrie et l'emploi.",
      heroImage: "img_production/usine-byd-zhenghzou-chine-2025-012.jpg",
      heroCaption: "Méga-usine BYD de Zhengzhou : la Chine concentre près des deux tiers de la production mondiale de VE.",
      metrics: [
        { value: "350–400k", label: "Emplois directs en France" },
        { value: "~66 %", label: "Production mondiale VE en Chine" },
        { value: "−30 %", label: "Écart de prix chinois" },
        { value: "+2 ans", label: "Report du devoir de vigilance UE" }
      ],
      sections: [
        {
          heading: "Des dizaines de milliers de kilomètres avant le client",
          body: "Minerais extraits en Afrique, en Amérique du Sud ou en Océanie, raffinés et assemblés en cellules en Asie, puis acheminés par porte-conteneurs au fioul lourd et camions jusqu'aux usines européennes : la mondialisation de la filière alourdit encore l'empreinte avant même la livraison."
        },
        {
          heading: "Restructuration de l'emploi et choc concurrentiel",
          body: "Avec beaucoup moins de pièces mécaniques qu'un modèle thermique, la filière française (350 000 à 400 000 emplois directs) voit les équipementiers du thermique subir fermetures et restructurations. Dans le même temps, la concurrence chinoise — près des deux tiers de la production mondiale de VE à des prix environ 30 % inférieurs — fragilise les constructeurs européens."
        },
        {
          heading: "Reconversion des métiers et cadre européen",
          body: "Les compétences basculent de la mécanique pure vers l'électrochimie, la mécatronique, la thermique batterie et le logiciel embarqué, exigeant de vastes plans de formation. Pour encadrer les dérives sociales et environnementales, l'Union européenne déploie un passeport batterie (traçabilité de l'origine et du bilan carbone) et un devoir de vigilance sur le travail forcé et le travail des enfants — bien que son échéance ait été repoussée de deux ans par rapport à août 2025."
        }
      ]
    },
    "methode-acv": {
      id: "methode-acv",
      kicker: "Dossier 08 · Méthode scientifique",
      title: "L'Analyse du Cycle de Vie (ACV) : éviter le transfert de pollution",
      lead: "Pour répondre rigoureusement à la problématique, il faut dépasser le seul pot d'échappement et mesurer tous les flux du berceau à la tombe.",
      heroImage: "img_production/lithium.jpg",
      heroCaption: "L'ACV comptabilise toutes les ressources consommées et tous les rejets depuis le premier matériau extrait.",
      metrics: [
        { value: "5 étapes", label: "De l'extraction à la fin de vie" },
        { value: "Multi-critères", label: "CO₂, eau, sols, chimie, déchets" },
        { value: "Normalisée", label: "Méthode objective de comparaison" },
        { value: "Transfert", label: "CO₂ → pollution chimique & sols" }
      ],
      sections: [
        {
          heading: "Définition de l'Analyse du Cycle de Vie",
          body: "L'ACV est une méthode d'évaluation normalisée qui quantifie les impacts environnementaux d'un produit sur toute son existence. Elle comptabilise de façon exhaustive les ressources consommées (matières premières, eau, énergie) et les rejets générés (gaz à effet de serre, polluants, déchets)."
        },
        {
          heading: "Le cœur du constat sur la voiture électrique",
          body: "L'approche multi-critères vise à comparer objectivement la voiture électrique et la voiture thermique sans céder à l'illusion du « zéro émission ». Elle révèle un phénomène central : pour une voiture électrique, une partie de la pollution en CO₂ se transforme en pollution chimique et dans les sols lors de sa production."
        },
        {
          heading: "Les 5 phases à comparer dans la suite de l'étude",
          body: "1. Extraction des matières premières et raffinage des métaux · 2. Fabrication des composants (batterie, moteur, carrosserie) et assemblage · 3. Transport et distribution · 4. Utilisation quotidienne (électricité ou carburant, entretien, pneus et freins) · 5. Fin de vie (seconde vie des batteries, démontage, recyclage et traitement des déchets)."
        }
      ]
    }
  }
};
