/* ==========================================================================
   Modèle 3D Interactif — Voiture Électrique (style Tesla fastback)
   - Géométrie procédurale Three.js haute précision (11 composants séparables)
   - Environnement studio réfléchissant (PMREM procedural softbox)
   - Animations : Vue éclatée globale, séparation individuelle par pièce,
     rotation individuelle par pièce, isolation solo, rayons X,
     cinématique « Le Mariage » et flux haute tension.
   ========================================================================== */

(function () {
  "use strict";

  const THREE = window.THREE;
  if (!THREE) return;

  const rootMount = document.getElementById("ev3d-canvas-wrap");
  if (!rootMount) return;

  /* ------------------------------------------------------------------------
     Métadonnées des 11 composants (fidèles au dossier documentaire)
     ------------------------------------------------------------------------ */
  const COMPONENTS_META = [
    {
      id: "carrosserie",
      name: "Carrosserie & coque aluminium",
      short: "Carrosserie",
      color: "#94A3B8",
      stage: "Étape 5 · Emboutissage, Ferrage & Peinture",
      explodeVec: [0, 1.58, 0],
      extractVec: [0, 1.55, 0],
      spinAxis: "y",
      summary: "Coque profilée en acier et aluminium renforcé (une grande part des 251 kg d'aluminium du véhicule). Emboutie sous presses de milliers de tonnes, soudée à > 90 % par robots au ferrage, puis peinte dans des fours à 60–180 °C.",
      materials: "Aluminium (251 kg), acier, peintures (COV / isocyanates)",
      dossier: "ateliers-usine"
    },
    {
      id: "vitrage",
      name: "Toit panoramique & vitrages",
      short: "Vitrage",
      color: "#38BDF8",
      stage: "Étape 4 · Équipementiers rang 1",
      explodeVec: [0, 2.22, 0],
      extractVec: [0, 1.85, 0],
      spinAxis: "y",
      summary: "Verrière continue pare-brise, toit panoramique et lunette arrière fastback, conçue pour l'aérodynamisme et la rigidité acoustique de l'habitacle.",
      materials: "Verre feuilleté et trempé haute énergie",
      dossier: "moteur-electronique"
    },
    {
      id: "habitacle",
      name: "Habitacle, sièges & écran central",
      short: "Habitacle",
      color: "#CBD5E1",
      stage: "Étape 4 & 5 · Équipements & Montage final",
      explodeVec: [0, 0.92, 0],
      extractVec: [0, 1.15, 0],
      spinAxis: "y",
      summary: "Planche de bord minimaliste avec écran central, console et 5 places posés par les opérateurs humains lors du montage final (cadence ~1 voiture / 60 s).",
      materials: "Plastiques intérieurs, mousses, textiles, électronique d'affichage",
      dossier: "ateliers-usine"
    },
    {
      id: "batterie",
      name: "Pack batterie (Cellules, modules & refroidissement)",
      short: "Pack batterie",
      color: "#30D158",
      stage: "Étapes 1 à 3 · Mines, Raffinage & Gigafactory",
      explodeVec: [0, 0.32, 0],
      extractVec: [0, 0.28, 1.55],
      spinAxis: "y",
      summary: "Cœur de la « dette écologique » : 30 % à 50 % de l'empreinte carbone de fabrication. Des milliers de cellules assemblées en dry room (< 1 % d'humidité) dans un boîtier renforcé muni d'un circuit de refroidissement.",
      materials: "Lithium (5 kg), Cobalt (7 kg), Nickel (24 kg), Manganèse (8 kg), Graphite (44 kg), Cuivre, Aluminium",
      dossier: "gigafactory-dryroom"
    },
    {
      id: "bms",
      name: "BMS (Battery Management System)",
      short: "BMS",
      color: "#22C55E",
      stage: "Étapes 3 & 4 · Électronique & Assemblage pack",
      explodeVec: [-0.72, 0.66, -0.78],
      extractVec: [-0.55, 0.82, -1.25],
      spinAxis: "y",
      summary: "Cerveau électronique du pack batterie : surveille en temps réel la tension, la température et l'équilibrage de chaque module, et coupe la haute tension en cas d'anomalie.",
      materials: "Silicium, tantale (condensateurs), cuivre, résines électroniques",
      dossier: "moteur-electronique"
    },
    {
      id: "moteur_ar",
      name: "Moteur électrique arrière (bobinages cuivre)",
      short: "Moteur arrière",
      color: "#D97706",
      stage: "Étape 4 · Groupe motopropulseur",
      explodeVec: [-1.25, 0.14, 0],
      extractVec: [-1.55, 0.32, 0],
      spinAxis: "y",
      summary: "Plus simple et compact qu'un moteur thermique (sans boîte complexe ni pot d'échappement). Bobinages en cuivre et aimants permanents aux terres rares (néodyme, dysprosium) ou rotor bobiné sans terres rares.",
      materials: "Cuivre (part des 55 kg), aluminium, acier magnétique, terres rares (néodyme)",
      dossier: "moteur-electronique"
    },
    {
      id: "moteur_av",
      name: "Moteur électrique avant (Dual Motor)",
      short: "Moteur avant",
      color: "#F59E0B",
      stage: "Étape 4 · Groupe motopropulseur",
      explodeVec: [1.25, 0.14, 0],
      extractVec: [1.55, 0.32, 0],
      spinAxis: "y",
      summary: "Second moteur compact sur l'essieu avant (transmission intégrale) assurant motricité et freinage régénératif, couplé à un réducteur simple.",
      materials: "Cuivre, aluminium moulé, acier électrique",
      dossier: "moteur-electronique"
    },
    {
      id: "electronique",
      name: "Électronique de puissance (Onduleur & chargeur)",
      short: "Onduleur & puces",
      color: "#2997FF",
      stage: "Étape 4 · Semi-conducteurs",
      explodeVec: [0.68, 0.72, 0.82],
      extractVec: [0.85, 0.92, 1.25],
      spinAxis: "y",
      summary: "Regroupe l'onduleur, le chargeur embarqué et le convertisseur DC/DC. La fabrication de ses puces semi-conductrices consomme eau ultra-pure, électricité et gaz fluorés.",
      materials: "Silicium (wafers), gaz fluorés en fabrication, aluminium de dissipation, cuivre",
      dossier: "moteur-electronique"
    },
    {
      id: "faisceaux",
      name: "Faisceaux haute tension & port de charge",
      short: "Faisceaux HT",
      color: "#FF6B00",
      stage: "Étape 5 · Montage final",
      explodeVec: [0, 0.58, -0.58],
      extractVec: [0, 0.78, -1.18],
      spinAxis: "y",
      summary: "Câblage blindé orange reliant la batterie, le BMS, l'onduleur, les deux moteurs et la prise de charge. Mobilise une part importante des 55 kg de cuivre du véhicule.",
      materials: "Cuivre haute pureté, gaines isolantes haute tension",
      dossier: "extraction-metaux"
    },
    {
      id: "chassis",
      name: "Châssis skateboard renforcé & suspensions",
      short: "Châssis",
      color: "#64748B",
      stage: "Étape 4 & 5 · Structures renforcées",
      explodeVec: [0, 0.0, 0],
      extractVec: [0, 0.08, -1.35],
      spinAxis: "y",
      summary: "Structure inférieure renforcée en aluminium (berceaux avant/arrière et longerons latéraux) dimensionnée pour protéger le pack batterie et supporter la masse élevée du véhicule électrique.",
      materials: "Aluminium moulé sous pression, acier haute limite élastique",
      dossier: "moteur-electronique"
    },
    {
      id: "roues",
      name: "Roues aéro, freins & pneus renforcés",
      short: "Roues & pneus",
      color: "#FF453A",
      stage: "Étape 4 & 5 · Équipements & Montage",
      explodeVec: [0, -0.05, 0], // Expansion radiale spéciale sur Z pour chaque roue
      extractVec: [0, 0, 0],
      spinAxis: "z",
      isRadialWheels: true,
      summary: "Le poids élevé des voitures électriques impose des pneus renforcés (caoutchouc, pétrochimie) et des jantes aérodynamiques associées à des freins à disque (moins sollicités grâce à la régénération).",
      materials: "Alliage d'aluminium, caoutchouc / pétrochimie, acier (disques)",
      dossier: "moteur-electronique"
    }
  ];

  /* ------------------------------------------------------------------------
     Initialisation Renderer (Fond transparent libre sur la page), Scène & PMREM
     ------------------------------------------------------------------------ */
  const scene = new THREE.Scene();
  scene.background = null;

  const camera = new THREE.PerspectiveCamera(36, 16 / 10, 0.1, 100);
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  rootMount.appendChild(renderer.domElement);

  /* Création d'une carte d'environnement studio Softbox (reflets Apple Keynote) */
  function createStudioEnvMap() {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x0d1017);

    const panels = [
      { pos: [0, 8, 0], rot: [Math.PI / 2, 0, 0], size: [14, 7], color: 0xffffff },
      { pos: [9, 3.5, 6], rot: [0, -Math.PI / 2.6, 0], size: [10, 4], color: 0xdbeafe },
      { pos: [-9, 4, -5], rot: [0, Math.PI / 2.4, 0], size: [10, 4], color: 0xffedd5 },
      { pos: [0, 2.5, -10], rot: [0, 0, 0], size: [14, 3], color: 0x38bdf8 },
      { pos: [0, 2.2, 10], rot: [0, Math.PI, 0], size: [12, 2.8], color: 0xe2e8f0 }
    ];
    panels.forEach((p) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(p.size[0], p.size[1]),
        new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
      );
      m.position.set(p.pos[0], p.pos[1], p.pos[2]);
      m.rotation.set(p.rot[0], p.rot[1], p.rot[2]);
      envScene.add(m);
    });

    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  scene.environment = createStudioEnvMap();

  /* Éclairage studio 3 points + lueur sol */
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x11131a, 0.75);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
  keyLight.position.set(6.5, 9.5, 6.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 24;
  keyLight.shadow.camera.left = -4.5;
  keyLight.shadow.camera.right = 4.5;
  keyLight.shadow.camera.top = 4.5;
  keyLight.shadow.camera.bottom = -4.5;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.85);
  rimLight.position.set(-7, 5, -6);
  scene.add(rimLight);

  const underLight = new THREE.PointLight(0x30d158, 0.55, 7);
  underLight.position.set(0, 0.15, 0);
  scene.add(underLight);

  /* Capteur d'ombre transparent (aucun sol gris ni horizon : le modèle flotte librement sur la page) */
  const floorGroup = new THREE.Group();
  const shadowCatcher = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 18),
    new THREE.ShadowMaterial({ opacity: 0.45 })
  );
  shadowCatcher.rotation.x = -Math.PI / 2;
  shadowCatcher.receiveShadow = true;
  floorGroup.add(shadowCatcher);

  // Halo lumineux ultra-subtil au sol sous la voiture (fondu doux sans bordure)
  const ringGeo = new THREE.RingGeometry(2.58, 2.605, 96);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x2997ff,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide
  });
  const studioRing = new THREE.Mesh(ringGeo, ringMat);
  studioRing.rotation.x = -Math.PI / 2;
  studioRing.position.y = 0.002;
  floorGroup.add(studioRing);
  scene.add(floorGroup);

  /* ------------------------------------------------------------------------
     Matériaux PBR partagés
     ------------------------------------------------------------------------ */
  const MAT = {
    bodyPaint: new THREE.MeshPhysicalMaterial({
      color: 0x4b586e, // Stealth Metallic Slate-Blue Tesla (fort contraste LED & verrière)
      metalness: 0.76,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transparent: false,
      opacity: 1
    }),
    bodyTrim: new THREE.MeshStandardMaterial({
      color: 0x15181e,
      metalness: 0.45,
      roughness: 0.38
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x071222,
      metalness: 0.22,
      roughness: 0.05,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.78
    }),
    headlight: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xe0f2fe,
      emissiveIntensity: 3.0,
      roughness: 0.08
    }),
    taillight: new THREE.MeshStandardMaterial({
      color: 0xff1e2d,
      emissive: 0xff2432,
      emissiveIntensity: 2.6,
      roughness: 0.12
    }),
    aluFrame: new THREE.MeshStandardMaterial({
      color: 0x9aa5b4,
      metalness: 0.85,
      roughness: 0.28
    }),
    darkSteel: new THREE.MeshStandardMaterial({
      color: 0x2c323d,
      metalness: 0.78,
      roughness: 0.36
    }),
    copper: new THREE.MeshStandardMaterial({
      color: 0xd4713b,
      metalness: 0.92,
      roughness: 0.22
    }),
    batteryCase: new THREE.MeshStandardMaterial({
      color: 0x202733,
      metalness: 0.72,
      roughness: 0.34
    }),
    cellEmerald: new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      metalness: 0.72,
      roughness: 0.22,
      emissive: 0x15803d,
      emissiveIntensity: 0.28
    }),
    coolantTube: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.55,
      roughness: 0.24,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35
    }),
    hvOrange: new THREE.MeshStandardMaterial({
      color: 0xff5a00,
      metalness: 0.22,
      roughness: 0.32,
      emissive: 0xea580c,
      emissiveIntensity: 0.42
    }),
    pcbGreen: new THREE.MeshStandardMaterial({
      color: 0x0f5132,
      metalness: 0.35,
      roughness: 0.42
    }),
    siliconChip: new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      metalness: 0.85,
      roughness: 0.16,
      emissive: 0x2563eb,
      emissiveIntensity: 0.35
    }),
    seatLeather: new THREE.MeshStandardMaterial({
      color: 0x262932,
      metalness: 0.08,
      roughness: 0.72
    }),
    screenGlow: new THREE.MeshStandardMaterial({
      color: 0x111827,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.75,
      roughness: 0.15
    }),
    tireRubber: new THREE.MeshStandardMaterial({
      color: 0x17191e,
      metalness: 0.05,
      roughness: 0.84
    }),
    rimAlloy: new THREE.MeshStandardMaterial({
      color: 0x4b5563,
      metalness: 0.88,
      roughness: 0.22
    }),
    caliperRed: new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      metalness: 0.55,
      roughness: 0.28
    })
  };

  /* ------------------------------------------------------------------------
     Construction de la voiture complète dans un groupe maître (carRoot)
     ------------------------------------------------------------------------ */
  const carRoot = new THREE.Group();
  scene.add(carRoot);

  const componentMap = {};
  const interactiveMeshes = [];
  const animatedRotors = [];
  const wheelSubGroups = [];
  const energyPulses = [];

  function registerComponent(meta, builderFn) {
    const outerGroup = new THREE.Group();
    outerGroup.name = meta.id;

    // Sous-groupe pivot pour la rotation individuelle sur place
    const spinPivot = new THREE.Group();
    outerGroup.add(spinPivot);

    builderFn(spinPivot);

    // Calcule le centre géométrique local pour un pivot de rotation naturel
    const box = new THREE.Box3().setFromObject(spinPivot);
    const center = new THREE.Vector3();
    box.getCenter(center);

    // Déplace les enfants autour du pivot et repositionne outerGroup au centre
    spinPivot.children.forEach((child) => {
      child.position.sub(center);
    });
    outerGroup.position.copy(center);

    // Enregistre tous les meshes pour le raycasting et l'isolation/surbrillance
    const meshMaterials = [];
    outerGroup.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.userData.componentId = meta.id;
        interactiveMeshes.push(obj);
        // Clone le matériau pour permettre transparence / émissivité indépendantes par composant
        if (Array.isArray(obj.material)) {
          obj.material = obj.material.map((m) => m.clone());
          obj.material.forEach((m) =>
            meshMaterials.push({
              mat: m,
              baseOpacity: m.opacity,
              baseTransparent: m.transparent,
              baseEmissive: m.emissive ? m.emissive.clone() : null,
              baseEmissiveInt: m.emissiveIntensity || 0
            })
          );
        } else if (obj.material) {
          obj.material = obj.material.clone();
          meshMaterials.push({
            mat: obj.material,
            baseOpacity: obj.material.opacity,
            baseTransparent: obj.material.transparent,
            baseEmissive: obj.material.emissive ? obj.material.emissive.clone() : null,
            baseEmissiveInt: obj.material.emissiveIntensity || 0
          });
        }
      }
    });

    carRoot.add(outerGroup);

    componentMap[meta.id] = {
      meta,
      outerGroup,
      spinPivot,
      basePos: center.clone(),
      explodeVec: new THREE.Vector3(...meta.explodeVec),
      extractVec: new THREE.Vector3(...meta.extractVec),
      currentOffset: new THREE.Vector3(),
      extractAmount: 0, // 0..1 individuel
      spinning: false,  // rotation individuelle
      spinAngle: 0,
      meshMaterials
    };
  }

  /* Helper : Construction profil latéral sculpté Tesla Model 3 / Y */
  function buildTeslaBodyGeometry() {
    // Profil latéral précis (X = arrière -2.30 -> avant +2.32, Y = hauteur)
    const shape = new THREE.Shape();
    shape.moveTo(-2.22, 0.36);
    // Pare-chocs arrière & diffuseur
    shape.lineTo(-2.28, 0.56);
    shape.quadraticCurveTo(-2.32, 0.82, -2.20, 0.96);
    // Becquet ducktail arrière & lunette fastback fluide
    shape.lineTo(-2.06, 0.99);
    shape.bezierCurveTo(-1.72, 1.06, -1.30, 1.38, -0.58, 1.43);
    // Sommet du toit panoramique
    shape.bezierCurveTo(-0.18, 1.45, 0.24, 1.41, 0.58, 1.24);
    // Pare-brise incliné vers le capot bas Tesla
    shape.bezierCurveTo(0.84, 1.09, 1.04, 0.96, 1.22, 0.92);
    // Capot plongeant aérodynamique
    shape.bezierCurveTo(1.62, 0.88, 2.02, 0.80, 2.26, 0.68);
    // Museau sans calandre (nez Tesla)
    shape.quadraticCurveTo(2.36, 0.56, 2.30, 0.36);
    shape.lineTo(2.14, 0.27);
    // Passage de roue avant (arche)
    shape.lineTo(1.82, 0.27);
    shape.absarc(1.42, 0.355, 0.415, 0, Math.PI, false);
    // Bas de caisse entre les essieux
    shape.lineTo(-1.04, 0.24);
    // Passage de roue arrière (arche)
    shape.absarc(-1.46, 0.355, 0.415, 0, Math.PI, false);
    shape.lineTo(-2.08, 0.29);
    shape.closePath();

    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth: 1.56,
      bevelEnabled: true,
      bevelThickness: 0.16,
      bevelSize: 0.085,
      bevelSegments: 7,
      curveSegments: 28
    });
    extrude.translate(0, 0, -0.78);

    // Sculptage 3D des flancs (tumblehome : serrage progressif du haut de cabine + galbe avant/arrière)
    const pos = extrude.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      let z = pos.getZ(i);

      // Resserrement élégant de la serre vitrée au-dessus de la ligne de caisse (y > 0.88)
      if (y > 0.86) {
        const t = Math.min(1, (y - 0.86) / 0.62);
        const taper = 1 - 0.22 * (t * t);
        z *= taper;
      }
      // Galbe aérodynamique du museau avant et de la poupe arrière
      if (x > 1.75) {
        const tf = Math.min(1, (x - 1.75) / 0.62);
        z *= 1 - 0.16 * tf * tf;
      } else if (x < -1.78) {
        const tr = Math.min(1, (-1.78 - x) / 0.56);
        z *= 1 - 0.14 * tr * tr;
      }
      pos.setZ(i, z);
    }
    extrude.computeVertexNormals();
    return extrude;
  }

  /* 1. CARROSSERIE & COQUE ALUMINIUM */
  registerComponent(COMPONENTS_META[0], (g) => {
    const bodyMesh = new THREE.Mesh(buildTeslaBodyGeometry(), MAT.bodyPaint);
    g.add(bodyMesh);

    // Lame diffuseur arrière et prise d'air inférieure avant
    const rearDiff = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 1.38), MAT.bodyTrim);
    rearDiff.position.set(-2.22, 0.31, 0);
    g.add(rearDiff);

    const frontIntake = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 1.18), MAT.bodyTrim);
    frontIntake.position.set(2.26, 0.34, 0);
    g.add(frontIntake);

    // Signatures lumineuses LED avant (optiques fines et sculptées type Tesla Model 3 Highland)
    [-0.56, 0.56].forEach((z) => {
      const sign = z > 0 ? 1 : -1;
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.052, 0.34), MAT.bodyTrim);
      bezel.position.set(2.24, 0.69, z);
      bezel.rotation.y = -sign * 0.38;
      bezel.rotation.z = -0.22;
      g.add(bezel);

      const drl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.026, 0.32), MAT.headlight);
      drl.position.set(2.265, 0.698, z);
      drl.rotation.y = -sign * 0.38;
      drl.rotation.z = -0.22;
      g.add(drl);
    });

    // Bandeau lumineux LED arrière pleine largeur (affleurant hors biseau)
    const tailHousing = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.078, 1.48), MAT.bodyTrim);
    tailHousing.position.set(-2.345, 0.88, 0);
    g.add(tailHousing);

    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.042, 1.44), MAT.taillight);
    tailBar.position.set(-2.37, 0.88, 0);
    g.add(tailBar);

    // Rétroviseurs aérodynamiques + poignées affleurantes
    [-1.02, 1.02].forEach((z) => {
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.09, 0.20), MAT.bodyPaint);
      mir.position.set(0.68, 1.00, z);
      mir.rotation.y = z > 0 ? -0.2 : 0.2;
      g.add(mir);

      [0.12, -0.68].forEach((hx) => {
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.026, 0.03), MAT.bodyTrim);
        handle.position.set(hx, 0.84, z > 0 ? 0.96 : -0.96);
        g.add(handle);
      });
    });
  });

  /* 2. TOIT PANORAMIQUE & VITRAGES */
  registerComponent(COMPONENTS_META[1], (g) => {
    const canopyShape = new THREE.Shape();
    canopyShape.moveTo(-1.86, 1.11);
    canopyShape.bezierCurveTo(-1.46, 1.27, -1.10, 1.49, -0.56, 1.535);
    canopyShape.bezierCurveTo(-0.16, 1.555, 0.26, 1.515, 0.60, 1.345);
    canopyShape.bezierCurveTo(0.86, 1.20, 1.05, 1.07, 1.22, 1.025);
    canopyShape.lineTo(0.96, 1.00);
    canopyShape.lineTo(-1.60, 1.06);
    canopyShape.closePath();

    const canopyGeo = new THREE.ExtrudeGeometry(canopyShape, {
      depth: 1.24,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.025,
      bevelSegments: 4,
      curveSegments: 24
    });
    canopyGeo.translate(0, 0, -0.62);

    const pos = canopyGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      let z = pos.getZ(i);
      const t = Math.max(0, Math.min(1, (y - 1.0) / 0.56));
      z *= 1 - 0.16 * t;
      pos.setZ(i, z);
    }
    canopyGeo.computeVertexNormals();
    const canopy = new THREE.Mesh(canopyGeo, MAT.glass);
    g.add(canopy);

    // Vitres latérales fumées profilées (sans coin dépassant du montant A)
    [-0.81, 0.81].forEach((z) => {
      const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.28, 0.03), MAT.glass);
      sideGlass.position.set(-0.26, 1.17, z);
      sideGlass.rotation.x = z > 0 ? -0.34 : 0.34;
      g.add(sideGlass);
    });
  });

  /* 3. HABITACLE, SIÈGES & ÉCRAN CENTRAL */
  registerComponent(COMPONENTS_META[2], (g) => {
    // Plancher habitacle
    const cabinFloor = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.05, 1.44), MAT.bodyTrim);
    cabinFloor.position.set(-0.1, 0.44, 0);
    g.add(cabinFloor);

    // Tableau de bord minimaliste Tesla + bandeau bois/gris
    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 1.42), MAT.bodyTrim);
    dash.position.set(0.76, 0.85, 0);
    g.add(dash);

    // Écran central flottant 15 pouces
    const screenFrame = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.36), MAT.bodyTrim);
    screenFrame.position.set(0.58, 0.92, 0);
    screenFrame.rotation.z = 0.16;
    g.add(screenFrame);

    const screenFace = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.21), MAT.screenGlow);
    screenFace.position.set(0.562, 0.92, 0);
    screenFace.rotation.y = -Math.PI / 2;
    screenFace.rotation.x = 0;
    g.add(screenFace);

    // Volant
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.022, 12, 28), MAT.bodyTrim);
    wheel.position.set(0.46, 0.91, -0.36);
    wheel.rotation.y = Math.PI / 2;
    wheel.rotation.x = 0.22;
    g.add(wheel);

    // Console centrale
    const consoleMesh = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.22, 0.24), MAT.bodyTrim);
    consoleMesh.position.set(0.24, 0.57, 0);
    g.add(consoleMesh);

    // 2 sièges avant sport + banquette arrière
    function makeSeat(x, z, width) {
      const seat = new THREE.Group();
      const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.11, width), MAT.seatLeather);
      cushion.position.set(x, 0.54, z);
      seat.add(cushion);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.56, width * 0.94), MAT.seatLeather);
      back.position.set(x - 0.22, 0.84, z);
      back.rotation.z = 0.18;
      seat.add(back);
      const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.16, width * 0.45), MAT.seatLeather);
      headrest.position.set(x - 0.29, 1.15, z);
      seat.add(headrest);
      return seat;
    }
    g.add(makeSeat(0.06, -0.38, 0.46));
    g.add(makeSeat(0.06, 0.38, 0.46));
    g.add(makeSeat(-0.76, 0, 1.24));
  });

  /* 4. PACK BATTERIE SOUS PLANCHER (CELLULES CYLINDRIQUES + REFROIDISSEMENT) */
  registerComponent(COMPONENTS_META[3], (g) => {
    // Boîtier renforcé aluminium / acier sous plancher
    const trayBase = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.045, 1.44), MAT.batteryCase);
    trayBase.position.set(-0.02, 0.22, 0);
    g.add(trayBase);

    // Bordures périmétriques de protection latérale
    [-0.70, 0.70].forEach((z) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.145, 0.05), MAT.aluFrame);
      rail.position.set(-0.02, 0.29, z);
      g.add(rail);
    });
    [-1.06, 1.02].forEach((x) => {
      const endWall = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.145, 1.44), MAT.aluFrame);
      endWall.position.set(x, 0.29, 0);
      g.add(endWall);
    });

    // Cloisons des 4 modules
    [-0.36, 0, 0.36].forEach((z) => {
      const div = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.11, 0.025), MAT.darkSteel);
      div.position.set(-0.02, 0.29, z);
      g.add(div);
    });

    // 288 cellules cylindriques (InstancedMesh ultra-fluide 120fps)
    const colsX = 24;
    const rowsZ = 12;
    const cellGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.105, 12);
    const instancedCells = new THREE.InstancedMesh(cellGeo, MAT.cellEmerald, colsX * rowsZ);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let ix = 0; ix < colsX; ix++) {
      for (let iz = 0; iz < rowsZ; iz++) {
        const cx = -0.96 + ix * 0.082;
        const cz = -0.59 + iz * 0.106 + (iz >= 6 ? 0.02 : -0.02);
        dummy.position.set(cx, 0.30, cz);
        dummy.updateMatrix();
        instancedCells.setMatrixAt(idx++, dummy.matrix);
      }
    }
    instancedCells.instanceMatrix.needsUpdate = true;
    g.add(instancedCells);

    // Serpentine de refroidissement liquide (tubes bleu cyan)
    [-0.52, -0.18, 0.18, 0.52].forEach((z) => {
      const tube = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.016, 0.032), MAT.coolantTube);
      tube.position.set(-0.02, 0.36, z);
      g.add(tube);
    });
    const manifold = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.026, 1.12), MAT.coolantTube);
    manifold.position.set(0.96, 0.36, 0);
    g.add(manifold);
  });

  /* 5. BMS (BATTERY MANAGEMENT SYSTEM) */
  registerComponent(COMPONENTS_META[4], (g) => {
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.56), MAT.darkSteel);
    housing.position.set(-0.88, 0.41, -0.18);
    g.add(housing);

    const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.018, 0.48), MAT.pcbGreen);
    pcb.position.set(-0.88, 0.455, -0.18);
    g.add(pcb);

    // Microcontrôleur + condensateurs tantale
    const mcu = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.024, 0.11), MAT.siliconChip);
    mcu.position.set(-0.86, 0.47, -0.18);
    g.add(mcu);

    for (let i = 0; i < 4; i++) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.032, 12), MAT.copper);
      cap.position.set(-0.98, 0.475, -0.32 + i * 0.09);
      g.add(cap);
    }

    // Barres bus cuivre
    const bus = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.025, 0.38), MAT.copper);
    bus.position.set(-0.72, 0.46, -0.18);
    g.add(bus);
  });

  /* Helper : Moteur électrique détaillé avec stator cuivre visible & rotor rotatif */
  function buildElectricMotor(g, xPos, scale) {
    // Carter aluminium nervuré (ouvert en coupe pour voir les bobinages cuivre!)
    const housing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18 * scale, 0.18 * scale, 0.44 * scale, 24, 1, true, 0, Math.PI * 1.45),
      MAT.aluFrame
    );
    housing.rotation.x = Math.PI / 2;
    housing.rotation.z = 0.4;
    housing.position.set(xPos, 0.36, 0);
    g.add(housing);

    // Flasques d'extrémité
    [-0.22 * scale, 0.22 * scale].forEach((z) => {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.18 * scale, 0.03, 24), MAT.aluFrame);
      cap.rotation.x = Math.PI / 2;
      cap.position.set(xPos, 0.36, z);
      g.add(cap);
    });

    // Couronne de 16 bobinages stator en cuivre métallique
    const coilCount = 16;
    const coilGeo = new THREE.BoxGeometry(0.032 * scale, 0.045 * scale, 0.34 * scale);
    for (let i = 0; i < coilCount; i++) {
      const a = (i / coilCount) * Math.PI * 2;
      const coil = new THREE.Mesh(coilGeo, MAT.copper);
      coil.position.set(
        xPos + Math.cos(a) * 0.135 * scale,
        0.36 + Math.sin(a) * 0.135 * scale,
        0
      );
      coil.rotation.z = a;
      g.add(coil);
    }

    // Rotor interne magnétique (animé en rotation!)
    const rotorGroup = new THREE.Group();
    rotorGroup.position.set(xPos, 0.36, 0);
    const rotorCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088 * scale, 0.088 * scale, 0.36 * scale, 18),
      MAT.darkSteel
    );
    rotorCore.rotation.x = Math.PI / 2;
    rotorGroup.add(rotorCore);

    // Aimants permanents sur le rotor
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.022 * scale, 0.016 * scale, 0.32 * scale), MAT.siliconChip);
      mag.position.set(Math.cos(a) * 0.086 * scale, Math.sin(a) * 0.086 * scale, 0);
      mag.rotation.z = a;
      rotorGroup.add(mag);
    }
    g.add(rotorGroup);
    animatedRotors.push(rotorGroup);

    // Demi-arbres de transmission vers les roues
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 1.48, 12), MAT.darkSteel);
    axle.rotation.x = Math.PI / 2;
    axle.position.set(xPos, 0.36, 0);
    g.add(axle);

    // Réducteur latéral compact
    const gearbox = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * scale, 0.12 * scale, 0.16 * scale, 18), MAT.darkSteel);
    gearbox.rotation.x = Math.PI / 2;
    gearbox.position.set(xPos + 0.14 * scale, 0.36, 0.25 * scale);
    g.add(gearbox);
  }

  /* 6. MOTEUR ÉLECTRIQUE ARRIÈRE */
  registerComponent(COMPONENTS_META[5], (g) => {
    buildElectricMotor(g, -1.46, 1.05);
  });

  /* 7. MOTEUR ÉLECTRIQUE AVANT */
  registerComponent(COMPONENTS_META[6], (g) => {
    buildElectricMotor(g, 1.42, 0.88);
  });

  /* 8. ÉLECTRONIQUE DE PUISSANCE (ONDULEUR, CHARGEUR, CONVERTISSEUR) */
  registerComponent(COMPONENTS_META[7], (g) => {
    // Boîtier principal onduleur SiC au-dessus du train arrière
    const invBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.11, 0.44), MAT.aluFrame);
    invBox.position.set(-1.38, 0.62, 0);
    g.add(invBox);

    // Ailettes de refroidissement
    for (let i = -4; i <= 4; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.03, 0.012), MAT.aluFrame);
      fin.position.set(-1.38, 0.69, i * 0.045);
      g.add(fin);
    }

    // Puces semi-conducteurs de puissance (SiC) visibles sur le côté
    for (let i = 0; i < 3; i++) {
      const chip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.08), MAT.siliconChip);
      chip.position.set(-1.38 + (i - 1) * 0.12, 0.68, 0.14);
      g.add(chip);
    }

    // Convertisseur DC/DC & chargeur embarqué à l'avant
    const obc = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.48), MAT.darkSteel);
    obc.position.set(1.24, 0.60, 0);
    g.add(obc);

    const obcChip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.025, 0.24), MAT.siliconChip);
    obcChip.position.set(1.24, 0.67, 0);
    g.add(obcChip);
  });

  /* 9. FAISCEAUX HAUTE TENSION (CÂBLES ORANGE + IMPULSIONS D'ÉNERGIE) */
  registerComponent(COMPONENTS_META[8], (g) => {
    const cablePaths = [
      // Batterie -> Onduleur arrière -> Moteur arrière
      [
        new THREE.Vector3(-0.76, 0.42, -0.18),
        new THREE.Vector3(-1.08, 0.56, -0.16),
        new THREE.Vector3(-1.38, 0.62, -0.12),
        new THREE.Vector3(-1.46, 0.44, -0.08)
      ],
      // Batterie -> Chargeur / Onduleur avant -> Moteur avant
      [
        new THREE.Vector3(0.86, 0.36, 0.22),
        new THREE.Vector3(1.06, 0.54, 0.18),
        new THREE.Vector3(1.24, 0.60, 0.12),
        new THREE.Vector3(1.42, 0.44, 0.06)
      ],
      // Port de charge arrière gauche -> BMS
      [
        new THREE.Vector3(-1.82, 0.72, -0.80),
        new THREE.Vector3(-1.54, 0.66, -0.58),
        new THREE.Vector3(-1.12, 0.52, -0.34),
        new THREE.Vector3(-0.88, 0.46, -0.22)
      ],
      // Bus haute tension central (aller/retour)
      [
        new THREE.Vector3(-0.78, 0.39, 0.18),
        new THREE.Vector3(0.0, 0.39, 0.22),
        new THREE.Vector3(0.86, 0.38, 0.22)
      ]
    ];

    cablePaths.forEach((pts) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.022, 10, false), MAT.hvOrange);
      g.add(tube);

      // Particule lumineuse d'énergie circulant sur le câble
      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.036, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xffd166 })
      );
      g.add(pulse);
      energyPulses.push({ curve, mesh: pulse, offset: Math.random() });
    });

    // Prise de charge arrière gauche
    const chargePort = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.06, 16), MAT.hvOrange);
    chargePort.rotation.x = Math.PI / 2;
    chargePort.position.set(-1.84, 0.72, -0.82);
    g.add(chargePort);
  });

  /* 10. CHÂSSIS SKATEBOARD RENFORCÉ & SUSPENSIONS */
  registerComponent(COMPONENTS_META[9], (g) => {
    // Longerons latéraux renforcés en aluminium
    [-0.79, 0.79].forEach((z) => {
      const sill = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.11, 0.09), MAT.aluFrame);
      sill.position.set(-0.02, 0.27, z);
      g.add(sill);
    });

    // Gigacasting avant et arrière (berceaux en aluminium moulé)
    [1.42, -1.46].forEach((x) => {
      const subframe = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 1.18), MAT.aluFrame);
      subframe.position.set(x, 0.26, 0);
      g.add(subframe);

      // Bras de suspension + amortisseurs vers les 4 moyeux
      [-1, 1].forEach((side) => {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, 0.42), MAT.darkSteel);
        arm.position.set(x, 0.31, side * 0.62);
        g.add(arm);

        const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.38, 12), MAT.darkSteel);
        strut.position.set(x, 0.54, side * 0.66);
        strut.rotation.x = side * 0.14;
        g.add(strut);
      });
    });

    // Traverses anti-choc avant et arrière
    const frontCrash = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.11, 1.38), MAT.aluFrame);
    frontCrash.position.set(2.04, 0.42, 0);
    g.add(frontCrash);

    const rearCrash = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.11, 1.38), MAT.aluFrame);
    rearCrash.position.set(-2.04, 0.42, 0);
    g.add(rearCrash);
  });

  /* 11. ROUES AÉRO, FREINS & PNEUS RENFORCÉS (4 roues avec expansion radiale Z) */
  registerComponent(COMPONENTS_META[10], (g) => {
    const wheelCoords = [
      { x: 1.42, z: 0.86, side: 1 },
      { x: 1.42, z: -0.86, side: -1 },
      { x: -1.46, z: 0.86, side: 1 },
      { x: -1.46, z: -0.86, side: -1 }
    ];

    wheelCoords.forEach((wc) => {
      const wg = new THREE.Group();
      wg.position.set(wc.x, 0.355, wc.z);

      // Pneu renforcé (tore + bande de roulement)
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.355, 0.355, 0.24, 32), MAT.tireRubber);
      tire.rotation.x = Math.PI / 2;
      wg.add(tire);

      // Jante alliage aéro
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.255, 0.248, 28), MAT.rimAlloy);
      rim.rotation.x = Math.PI / 2;
      wg.add(rim);

      // Moyeu central + 5 branches turbine orientées
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.26, 16), MAT.bodyTrim);
      hub.rotation.x = Math.PI / 2;
      wg.add(hub);

      for (let s = 0; s < 5; s++) {
        const a = (s / 5) * Math.PI * 2;
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.038, 0.025), MAT.aluFrame);
        spoke.position.set(Math.cos(a) * 0.13, Math.sin(a) * 0.13, wc.side * 0.122);
        spoke.rotation.z = a + 0.32;
        wg.add(spoke);
      }

      // Disque de frein ventilé + étrier rouge performance
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 24), MAT.aluFrame);
      disc.rotation.x = Math.PI / 2;
      disc.position.z = -wc.side * 0.04;
      wg.add(disc);

      const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 0.075), MAT.caliperRed);
      caliper.position.set(-0.14, 0.08, -wc.side * 0.02);
      wg.add(caliper);

      g.add(wg);
      wheelSubGroups.push({
        group: wg,
        baseLocalPos: new THREE.Vector3(wc.x, 0.355, wc.z),
        side: wc.side
      });
    });
  });

  // Ajuster baseLocalPos des roues après recentrage du spinPivot
  const wheelsComp = componentMap["roues"];
  if (wheelsComp) {
    wheelSubGroups.forEach((w) => {
      w.baseLocalPos.copy(w.group.position);
    });
  }

  /* ------------------------------------------------------------------------
     Caméra Orbitale Fluide (Inertie Apple, Zoom, Pan, Transitions douces)
     ------------------------------------------------------------------------ */
  const camState = {
    theta: 0.72,
    phi: 1.18,
    radius: 7.4,
    target: new THREE.Vector3(0, 0.72, 0),
    destTheta: 0.72,
    destPhi: 1.18,
    destRadius: 7.4,
    destTarget: new THREE.Vector3(0, 0.72, 0)
  };

  let isDragging = false;
  let dragButton = 0;
  let pointerDownPos = { x: 0, y: 0 };
  let lastPointerPos = { x: 0, y: 0 };
  let pointerMovedDist = 0;

  const PRESETS = {
    hero: { theta: 0.72, phi: 1.18, radius: 7.4, target: [0, 0.72, 0] },
    side: { theta: 0.0, phi: 1.38, radius: 7.6, target: [0, 0.74, 0] },
    under: { theta: 0.35, phi: 1.04, radius: 6.4, target: [0, 0.45, 0], xray: true },
    top: { theta: 0.0, phi: 0.22, radius: 8.2, target: [0, 0.55, 0] },
    rear: { theta: -0.78, phi: 1.2, radius: 7.4, target: [0, 0.76, 0] }
  };

  function setCameraPreset(name) {
    const p = PRESETS[name];
    if (!p) return;
    camState.destTheta = p.theta;
    camState.destPhi = p.phi;
    camState.destRadius = p.radius;
    camState.destTarget.set(...p.target);
    if (p.xray && !state.xray) {
      state.xray = true;
      syncToolbarUI();
    }
  }

  /* ------------------------------------------------------------------------
     États des animations & interactions
     ------------------------------------------------------------------------ */
  const state = {
    explodeTarget: 0,
    explodeCurrent: 0,
    autoRotate: true,
    xray: false,
    energyFlow: true,
    mariagePlaying: false,
    mariageTime: 0,
    selectedId: "batterie",
    isolated: false
  };

  /* ------------------------------------------------------------------------
     Raycasting (Clic 3D direct sur n'importe quel composant)
     ------------------------------------------------------------------------ */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  function pickComponentAt(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    if (hits.length > 0) {
      return hits[0].object.userData.componentId || null;
    }
    return null;
  }

  renderer.domElement.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragButton = e.button;
    pointerDownPos = { x: e.clientX, y: e.clientY };
    lastPointerPos = { x: e.clientX, y: e.clientY };
    pointerMovedDist = 0;
    renderer.domElement.setPointerCapture(e.pointerId);
  });

  renderer.domElement.addEventListener("pointermove", (e) => {
    if (!isDragging) {
      const hoverId = pickComponentAt(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hoverId ? "pointer" : "grab";
      return;
    }
    const dx = e.clientX - lastPointerPos.x;
    const dy = e.clientY - lastPointerPos.y;
    pointerMovedDist += Math.hypot(dx, dy);
    lastPointerPos = { x: e.clientX, y: e.clientY };

    if (dragButton === 2 || e.shiftKey) {
      // Pan fluide
      const panSpeed = camState.destRadius * 0.0014;
      const right = new THREE.Vector3(Math.cos(camState.theta), 0, -Math.sin(camState.theta));
      camState.destTarget.addScaledVector(right, -dx * panSpeed);
      camState.destTarget.y = Math.max(-0.5, Math.min(2.6, camState.destTarget.y + dy * panSpeed));
    } else {
      camState.destTheta -= dx * 0.0075;
      camState.destPhi = Math.max(0.18, Math.min(1.52, camState.destPhi - dy * 0.0065));
      if (pointerMovedDist > 10 && state.autoRotate) {
        // Met en pause la rotation auto quand l'utilisateur manipule manuellement
        state.autoRotate = false;
        syncToolbarUI();
      }
    }
  });

  renderer.domElement.addEventListener("pointerup", (e) => {
    if (isDragging && pointerMovedDist < 6) {
      const hitId = pickComponentAt(e.clientX, e.clientY);
      if (hitId) {
        selectComponent(hitId, true);
      }
    }
    isDragging = false;
  });

  renderer.domElement.addEventListener("contextmenu", (e) => e.preventDefault());

  // Molette libre pour faire défiler la page (Ctrl + molette ou boutons +/− pour zoomer la 3D)
  renderer.domElement.addEventListener(
    "wheel",
    (e) => {
      const isFs = elStudioShell && elStudioShell.classList.contains("is-fullscreen");
      if (e.ctrlKey || e.metaKey || isFs) {
        e.preventDefault();
        camState.destRadius = Math.max(3.2, Math.min(13.5, camState.destRadius + e.deltaY * 0.0045));
      }
    },
    { passive: false }
  );

  renderer.domElement.addEventListener("dblclick", () => {
    setCameraPreset("hero");
  });

  /* ------------------------------------------------------------------------
     Contrôles UI & Liaison DOM (Apple-Design Studio Panel)
     ------------------------------------------------------------------------ */
  const elExplodeSlider = document.getElementById("ev3d-explode-slider");
  const elExplodePct = document.getElementById("ev3d-explode-pct");
  const elBtnExplode = document.getElementById("ev3d-btn-explode");
  const elBtnSpinAll = document.getElementById("ev3d-btn-autorotate");
  const elBtnXray = document.getElementById("ev3d-btn-xray");
  const elBtnMariage = document.getElementById("ev3d-btn-mariage");
  const elBtnFlow = document.getElementById("ev3d-btn-flow");
  const elBtnReset = document.getElementById("ev3d-btn-reset");
  const elBtnFullscreen = document.getElementById("ev3d-btn-fullscreen");
  const elStudioShell = document.getElementById("ev3d-studio");
  const elCompList = document.getElementById("ev3d-comp-list");
  const elInspector = document.getElementById("ev3d-inspector");

  function syncToolbarUI() {
    if (elExplodeSlider) elExplodeSlider.value = String(Math.round(state.explodeTarget * 100));
    if (elExplodePct) elExplodePct.textContent = `${Math.round(state.explodeTarget * 100)} %`;
    if (elBtnExplode) {
      const expanded = state.explodeTarget > 0.5;
      elBtnExplode.textContent = expanded ? "Assembler" : "Vue éclatée";
      elBtnExplode.setAttribute("aria-pressed", String(expanded));
      elBtnExplode.classList.toggle("is-active", expanded);
    }
    if (elBtnSpinAll) {
      elBtnSpinAll.setAttribute("aria-pressed", String(state.autoRotate));
      elBtnSpinAll.classList.toggle("is-active", state.autoRotate);
    }
    if (elBtnXray) {
      elBtnXray.setAttribute("aria-pressed", String(state.xray));
      elBtnXray.classList.toggle("is-active", state.xray);
    }
    if (elBtnMariage) {
      elBtnMariage.setAttribute("aria-pressed", String(state.mariagePlaying));
      elBtnMariage.classList.toggle("is-active", state.mariagePlaying);
    }
    if (elBtnFlow) {
      elBtnFlow.setAttribute("aria-pressed", String(state.energyFlow));
      elBtnFlow.classList.toggle("is-active", state.energyFlow);
    }
  }

  function renderComponentList() {
    if (!elCompList) return;
    elCompList.innerHTML = COMPONENTS_META.map((m) => {
      const c = componentMap[m.id];
      const isSel = state.selectedId === m.id;
      const badges = [];
      if (c && c.extractAmount > 0.05) badges.push("Séparé");
      if (c && c.spinning) badges.push("↻");
      return `
        <button type="button" class="ev3d-comp-btn ${isSel ? "is-active" : ""}" data-ev3d-select="${m.id}" aria-pressed="${isSel}">
          <span class="ev3d-comp-dot" style="background:${m.color};"></span>
          <span class="ev3d-comp-name">${m.short}</span>
          ${badges.length ? `<span class="ev3d-comp-tag">${badges.join(" · ")}</span>` : ""}
        </button>
      `;
    }).join("");

    elCompList.querySelectorAll("[data-ev3d-select]").forEach((btn) => {
      btn.addEventListener("click", () => selectComponent(btn.dataset.ev3dSelect, false));
    });
  }

  function renderInspector() {
    if (!elInspector) return;
    const comp = componentMap[state.selectedId];
    if (!comp) return;
    const m = comp.meta;
    const isExtracted = comp.extractAmount > 0.5;

    elInspector.innerHTML = `
      <div class="ev3d-insp__head">
        <span class="chip chip--blue">${m.stage}</span>
        <span class="ev3d-comp-dot" style="width:10px; height:10px; background:${m.color};"></span>
      </div>
      <h4 class="ev3d-insp__title">${m.name}</h4>
      <p class="ev3d-insp__desc">${m.summary}</p>
      <div class="ev3d-insp__mat">
        <span>Matériaux clés :</span> ${m.materials}
      </div>

      <div class="ev3d-insp__controls">
        <div class="ev3d-slider-row">
          <label for="ev3d-part-extract">Séparation individuelle</label>
          <span class="tabular" id="ev3d-part-extract-val">${Math.round(comp.extractAmount * 100)} %</span>
        </div>
        <input id="ev3d-part-extract" class="ev3d-range" type="range" min="0" max="100" value="${Math.round(comp.extractAmount * 100)}" />

        <div class="ev3d-insp__btns">
          <button type="button" class="btn btn--sm ${isExtracted ? "btn--primary" : "btn--glass"}" id="ev3d-part-toggle-extract">
            ${isExtracted ? "Replacer la pièce" : "Séparer la pièce"}
          </button>
          <button type="button" class="btn btn--sm ${comp.spinning ? "btn--primary" : "btn--glass"}" id="ev3d-part-toggle-spin">
            ${comp.spinning ? "Arrêter rotation ↻" : "Faire tourner ↻"}
          </button>
          <button type="button" class="btn btn--sm ${state.isolated ? "btn--primary" : "btn--glass"}" id="ev3d-part-toggle-iso">
            ${state.isolated ? "Tout afficher" : "Isoler en solo"}
          </button>
          <button type="button" class="btn btn--glass btn--sm" data-open-dossier-inline="${m.dossier}">
            Fiche liée →
          </button>
        </div>
      </div>
    `;

    const partRange = document.getElementById("ev3d-part-extract");
    const partVal = document.getElementById("ev3d-part-extract-val");
    if (partRange) {
      partRange.addEventListener("input", () => {
        state.mariagePlaying = false;
        comp.extractAmount = Number(partRange.value) / 100;
        if (partVal) partVal.textContent = `${partRange.value} %`;
        renderComponentList();
      });
    }

    const btnExt = document.getElementById("ev3d-part-toggle-extract");
    if (btnExt) {
      btnExt.addEventListener("click", () => {
        state.mariagePlaying = false;
        comp.extractAmount = comp.extractAmount > 0.5 ? 0 : 1;
        renderInspector();
        renderComponentList();
      });
    }

    const btnSpin = document.getElementById("ev3d-part-toggle-spin");
    if (btnSpin) {
      btnSpin.addEventListener("click", () => {
        comp.spinning = !comp.spinning;
        renderInspector();
        renderComponentList();
      });
    }

    const btnIso = document.getElementById("ev3d-part-toggle-iso");
    if (btnIso) {
      btnIso.addEventListener("click", () => {
        state.isolated = !state.isolated;
        if (state.isolated) {
          focusCameraOnComponent(comp);
        } else {
          setCameraPreset("hero");
        }
        renderInspector();
      });
    }

    const btnDossier = elInspector.querySelector("[data-open-dossier-inline]");
    if (btnDossier) {
      btnDossier.addEventListener("click", () => {
        const key = btnDossier.dataset.openDossierInline;
        const mapToSlide = {
          "extraction-metaux": "#slide-05",
          "raffinage-chimie": "#slide-06",
          "gigafactory-dryroom": "#slide-07",
          "moteur-electronique": "#slide-08",
          "ateliers-usine": "#slide-09",
          "logistique-social": "#slide-10",
          "dette-carbone": "#slide-12"
        };
        const modal = document.getElementById("ev3d-modal");
        if (modal) {
          modal.classList.remove("is-open");
          modal.setAttribute("aria-hidden", "true");
          document.body.classList.remove("modal-open");
        }
        const target = document.querySelector(mapToSlide[key] || "#slide-11");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function focusCameraOnComponent(comp) {
    const worldPos = new THREE.Vector3();
    comp.outerGroup.getWorldPosition(worldPos);
    camState.destTarget.copy(worldPos);
    camState.destRadius = comp.meta.id === "carrosserie" || comp.meta.id === "chassis" ? 6.2 : 4.6;
  }

  function selectComponent(id, from3DClick) {
    if (!componentMap[id]) return;
    state.selectedId = id;
    if (state.isolated) {
      focusCameraOnComponent(componentMap[id]);
    }
    renderComponentList();
    renderInspector();
    if (from3DClick) {
      const btn = elCompList && elCompList.querySelector(`[data-ev3d-select="${id}"]`);
      if (btn) btn.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    }
  }

  /* Branchements des boutons globaux */
  if (elExplodeSlider) {
    elExplodeSlider.addEventListener("input", () => {
      state.mariagePlaying = false;
      state.explodeTarget = Number(elExplodeSlider.value) / 100;
      syncToolbarUI();
    });
  }
  if (elBtnExplode) {
    elBtnExplode.addEventListener("click", () => {
      state.mariagePlaying = false;
      const expanding = state.explodeTarget <= 0.5;
      state.explodeTarget = expanding ? 1 : 0;
      if (expanding) {
        camState.destRadius = Math.max(camState.destRadius, 9.2);
        camState.destTarget.set(0, 1.05, 0);
      } else {
        setCameraPreset("hero");
      }
      syncToolbarUI();
    });
  }
  if (elBtnSpinAll) {
    elBtnSpinAll.addEventListener("click", () => {
      state.autoRotate = !state.autoRotate;
      syncToolbarUI();
    });
  }
  if (elBtnXray) {
    elBtnXray.addEventListener("click", () => {
      state.xray = !state.xray;
      syncToolbarUI();
    });
  }
  if (elBtnFlow) {
    elBtnFlow.addEventListener("click", () => {
      state.energyFlow = !state.energyFlow;
      syncToolbarUI();
    });
  }
  if (elBtnMariage) {
    elBtnMariage.addEventListener("click", () => {
      state.mariagePlaying = !state.mariagePlaying;
      if (state.mariagePlaying) {
        state.mariageTime = 0;
        state.isolated = false;
        Object.values(componentMap).forEach((c) => {
          c.extractAmount = 0;
        });
        setCameraPreset("hero");
        renderComponentList();
        renderInspector();
      }
      syncToolbarUI();
    });
  }
  if (elBtnReset) {
    elBtnReset.addEventListener("click", () => {
      state.explodeTarget = 0;
      state.mariagePlaying = false;
      state.xray = false;
      state.isolated = false;
      state.autoRotate = true;
      Object.values(componentMap).forEach((c) => {
        c.extractAmount = 0;
        c.spinning = false;
        c.spinAngle = 0;
        c.spinPivot.rotation.set(0, 0, 0);
      });
      setCameraPreset("hero");
      syncToolbarUI();
      renderComponentList();
      renderInspector();
    });
  }

  document.querySelectorAll("[data-ev3d-cam]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setCameraPreset(btn.dataset.ev3dCam);
    });
  });

  document.querySelectorAll("[data-ev3d-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = Number(btn.dataset.ev3dZoom || 0);
      camState.destRadius = Math.max(3.2, Math.min(13.5, camState.destRadius + dir * 1.1));
    });
  });

  const elTogglePanel = document.getElementById("ev3d-btn-toggle-panel");
  if (elTogglePanel && elStudioShell) {
    elTogglePanel.addEventListener("click", () => {
      const hidden = elStudioShell.classList.toggle("panel-hidden");
      elTogglePanel.textContent = hidden ? "Afficher pièces" : "Masquer pièces";
      elTogglePanel.setAttribute("aria-pressed", String(!hidden));
      window.requestAnimationFrame(resizeRenderer);
    });
  }

  if (elBtnFullscreen && elStudioShell) {
    elBtnFullscreen.addEventListener("click", () => {
      const isFs = elStudioShell.classList.toggle("is-fullscreen");
      document.body.classList.toggle("modal-open", isFs);
      elBtnFullscreen.textContent = isFs ? "Quitter plein écran ✕" : "Plein écran ⤢";
      resizeRenderer();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && elStudioShell.classList.contains("is-fullscreen")) {
        elStudioShell.classList.remove("is-fullscreen");
        document.body.classList.remove("modal-open");
        elBtnFullscreen.textContent = "Plein écran ⤢";
        resizeRenderer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Dimensionnement adaptatif (ResizeObserver)
     ------------------------------------------------------------------------ */
  function resizeRenderer() {
    const w = Math.max(300, rootMount.clientWidth || window.innerWidth);
    const h = Math.max(320, rootMount.clientHeight || window.innerHeight);
    camera.aspect = w / h;
    const panelVisible =
      window.innerWidth >= 980 &&
      elStudioShell &&
      !elStudioShell.classList.contains("panel-hidden");
    if (panelVisible) {
      // Décale l'axe optique vers la gauche pour laisser respirer la voiture hors du panneau flottant droit
      camera.setViewOffset(w, h, Math.round(w * 0.12), 0, w, h);
    } else {
      camera.clearViewOffset();
    }
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("ev3d:opened", () => {
    window.requestAnimationFrame(resizeRenderer);
    window.setTimeout(resizeRenderer, 180);
  });
  resizeRenderer();
  if ("ResizeObserver" in window) {
    let resizeRaf = 0;
    new ResizeObserver(() => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(resizeRenderer);
    }).observe(rootMount);
  } else {
    window.addEventListener("resize", resizeRenderer);
  }

  /* ------------------------------------------------------------------------
     Boucle de rendu fluide 60/120fps (physique amortie)
     ------------------------------------------------------------------------ */
  const clock = new THREE.Clock();
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tmpTargetOffset = new THREE.Vector3();

  function applyVisualOpacityAndHighlight(comp, isSelected) {
    const id = comp.meta.id;
    const ghostBecauseIso = state.isolated && !isSelected;
    const ghostBecauseXray = state.xray && (id === "carrosserie" || id === "vitrage");

    comp.meshMaterials.forEach((entry) => {
      const m = entry.mat;
      const prevTransparent = m.transparent;
      if (ghostBecauseIso) {
        m.transparent = true;
        m.opacity = 0.08;
        m.depthWrite = false;
      } else if (ghostBecauseXray) {
        m.transparent = true;
        m.opacity = id === "carrosserie" ? 0.14 : 0.18;
        m.depthWrite = false;
      } else {
        m.transparent = entry.baseTransparent;
        m.opacity = entry.baseOpacity;
        m.depthWrite = true;
      }
      if (m.transparent !== prevTransparent) {
        m.needsUpdate = true;
      }

      if (m.emissive && entry.baseEmissive) {
        if (isSelected && !ghostBecauseIso && !ghostBecauseXray) {
          m.emissive.copy(entry.baseEmissive).lerp(new THREE.Color(comp.meta.color), 0.35);
          m.emissiveIntensity = Math.max(entry.baseEmissiveInt, 0.32);
        } else {
          m.emissive.copy(entry.baseEmissive);
          m.emissiveIntensity = entry.baseEmissiveInt;
        }
      }
    });
  }

  function animate() {
    window.requestAnimationFrame(animate);
    const dt = Math.min(0.05, clock.getDelta());

    // Séquence cinématique « Le Mariage » (Étape 5 : châssis/batterie puis descente carrosserie)
    if (state.mariagePlaying) {
      state.mariageTime += dt;
      const cycle = (state.mariageTime % 8.5) / 8.5; // 8.5 secondes par boucle
      let e = 0;
      if (cycle < 0.28) {
        e = cycle / 0.28; // Éclatement progressif
      } else if (cycle < 0.5) {
        e = 1; // Pause en vue éclatée
      } else if (cycle < 0.85) {
        e = 1 - (cycle - 0.5) / 0.35; // Mariage & fermeture
      } else {
        e = 0; // Pause assemblée
      }
      // Courbe ease-out / smoothstep
      state.explodeTarget = e * e * (3 - 2 * e);
      if (elExplodeSlider) elExplodeSlider.value = String(Math.round(state.explodeTarget * 100));
      if (elExplodePct) elExplodePct.textContent = `${Math.round(state.explodeTarget * 100)} %`;
    }

    // Lissage exponentiel du facteur d'éclatement global
    const damp = 1 - Math.exp(-8.5 * dt);
    state.explodeCurrent += (state.explodeTarget - state.explodeCurrent) * damp;

    // Rotation automatique du plateau
    if (state.autoRotate && !isDragging && !prefersReduced) {
      camState.destTheta += dt * 0.22;
    }

    // Lissage caméra
    camState.theta += (camState.destTheta - camState.theta) * damp;
    camState.phi += (camState.destPhi - camState.phi) * damp;
    camState.radius += (camState.destRadius - camState.radius) * damp;
    camState.target.lerp(camState.destTarget, damp);

    const sinPhi = Math.sin(camState.phi);
    camera.position.set(
      camState.target.x + camState.radius * sinPhi * Math.sin(camState.theta),
      camState.target.y + camState.radius * Math.cos(camState.phi),
      camState.target.z + camState.radius * sinPhi * Math.cos(camState.theta)
    );
    camera.lookAt(camState.target);

    // Mise à jour des 11 composants (éclatement global + séparation individuelle + rotation individuelle)
    Object.values(componentMap).forEach((comp) => {
      const isSelected = comp.meta.id === state.selectedId;
      applyVisualOpacityAndHighlight(comp, isSelected);

      if (comp.meta.isRadialWheels) {
        const radialSpread = Math.max(state.explodeCurrent, comp.extractAmount) * 0.72;
        wheelSubGroups.forEach((w) => {
          const targetZ = w.baseLocalPos.z + w.side * radialSpread;
          w.group.position.z += (targetZ - w.group.position.z) * damp;
          if (comp.spinning && !prefersReduced) {
            w.group.rotation.z -= dt * 3.4;
          } else if (state.energyFlow && !prefersReduced) {
            w.group.rotation.z -= dt * 0.45;
          }
        });
      } else {
        tmpTargetOffset
          .copy(comp.explodeVec)
          .multiplyScalar(state.explodeCurrent)
          .addScaledVector(comp.extractVec, comp.extractAmount);

        comp.currentOffset.lerp(tmpTargetOffset, damp);
        comp.outerGroup.position.copy(comp.basePos).add(comp.currentOffset);

        if (comp.spinning && !prefersReduced) {
          comp.spinAngle += dt * 1.15;
          if (comp.meta.spinAxis === "z") {
            comp.spinPivot.rotation.z = comp.spinAngle;
          } else {
            comp.spinPivot.rotation.y = comp.spinAngle;
          }
        } else {
          // Retour doux à l'angle 0 lorsqu'on arrête la rotation
          comp.spinPivot.rotation.y += (0 - comp.spinPivot.rotation.y) * damp;
          comp.spinPivot.rotation.z += (0 - comp.spinPivot.rotation.z) * damp;
          comp.spinAngle = comp.meta.spinAxis === "z" ? comp.spinPivot.rotation.z : comp.spinPivot.rotation.y;
        }
      }
    });

    // Animation des rotors internes et des impulsions électriques haute tension
    if (state.energyFlow && !prefersReduced) {
      animatedRotors.forEach((r) => {
        r.rotation.z -= dt * 4.8;
      });
      energyPulses.forEach((p) => {
        p.offset = (p.offset + dt * 0.42) % 1;
        p.mesh.visible = true;
        p.curve.getPointAt(p.offset, p.mesh.position);
        // Ajuster par le décalage du pivot faisceaux
        const faisc = componentMap["faisceaux"];
        if (faisc) p.mesh.position.sub(faisc.basePos);
      });
    } else {
      energyPulses.forEach((p) => {
        p.mesh.visible = false;
      });
    }

    renderer.render(scene, camera);
  }

  /* Initialisation UI et lancement */
  syncToolbarUI();
  renderComponentList();
  renderInspector();
  animate();
})();
