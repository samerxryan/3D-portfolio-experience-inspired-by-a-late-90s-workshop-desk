import * as THREE from 'three';
import {
  createCassetteLabelTexture,
  createCuttingMatTexture,
  createFloppyLabelTexture,
  createPlaqueTexture,
  createPosterTexture,
  createRadialShadowTexture,
  createRolodexCardTexture,
  createWalnutDeskTextures,
  createWoodSlatWallTexture,
} from './workshop-textures';

export interface InteractiveDiskHandle {
  id: string;
  title: string;
  group: THREE.Group;
  basePosition: THREE.Vector3;
  hoverOffset: number;
}

export interface WorkshopBuildResult {
  root: THREE.Group;
  lampBulbMaterial: THREE.MeshStandardMaterial;
  lampSpotTarget: THREE.Object3D;
  diskHandles: InteractiveDiskHandle[];
  updateRolodexCard: (cardTitle: string, value: string, heading: string) => void;
  disposables: {
    geometries: THREE.BufferGeometry[];
    materials: THREE.Material[];
    textures: THREE.Texture[];
  };
}

function createRoundedBoxGeometry(
  width: number,
  height: number,
  depth: number,
  radius: number,
  bevel = 0.02,
): THREE.ExtrudeGeometry {
  const hw = width / 2 - radius;
  const hh = height / 2 - radius;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hh - radius);
  shape.lineTo(hw, -hh - radius);
  shape.quadraticCurveTo(hw + radius, -hh - radius, hw + radius, -hh);
  shape.lineTo(hw + radius, hh);
  shape.quadraticCurveTo(hw + radius, hh + radius, hw, hh + radius);
  shape.lineTo(-hw, hh + radius);
  shape.quadraticCurveTo(-hw - radius, hh + radius, -hw - radius, hh);
  shape.lineTo(-hw - radius, -hh);
  shape.quadraticCurveTo(-hw - radius, -hh - radius, -hw, -hh - radius);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, depth - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 6,
  });
  geo.center();
  return geo;
}

export function buildWorkshopDesk(
  anisotropy: number,
  crtTexture: THREE.CanvasTexture,
  posterImageUrl: string,
): WorkshopBuildResult {
  const root = new THREE.Group();
  root.name = 'workshop-root';

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [crtTexture];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  // Shared PBR materials
  const macBeigeMat = trackMat(
    new THREE.MeshStandardMaterial({color: 0xcabfa6, roughness: 0.6, metalness: 0.03}),
  );
  const macBeigeDarkMat = trackMat(
    new THREE.MeshStandardMaterial({color: 0xafa389, roughness: 0.68, metalness: 0.04}),
  );
  const keycapCreamMat = trackMat(
    new THREE.MeshStandardMaterial({color: 0xbcb198, roughness: 0.56, metalness: 0.02}),
  );
  const keycapModMat = trackMat(
    new THREE.MeshStandardMaterial({color: 0x9b9078, roughness: 0.6, metalness: 0.03}),
  );
  const orangeCaddyMat = trackMat(
    new THREE.MeshStandardMaterial({color: 0xe05d1a, roughness: 0.42, metalness: 0.06}),
  );
  const darkFloppyMat = trackMat(
    new THREE.MeshStandardMaterial({color: 0x16191a, roughness: 0.48, metalness: 0.08}),
  );
  const brushedAluminumMat = trackMat(
    new THREE.MeshPhysicalMaterial({color: 0xcfd4d9, roughness: 0.24, metalness: 0.9}),
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({color: 0x191d1e, roughness: 0.42, metalness: 0.78}),
  );
  const tealTabMat = trackMat(
    new THREE.MeshStandardMaterial({color: 0x0b7a75, roughness: 0.44, metalness: 0.14}),
  );
  const darkPlasticMat = trackMat(
    new THREE.MeshStandardMaterial({color: 0x141718, roughness: 0.62, metalness: 0.12}),
  );

  // --- 1. Warm slatted wood back wall + thick walnut desk ---
  const wallTex = trackTex(createWoodSlatWallTexture(anisotropy));
  const wallMat = trackMat(
    new THREE.MeshStandardMaterial({map: wallTex, roughness: 0.85, metalness: 0.03}),
  );
  const backWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(12, 7.5, 0.25)), wallMat);
  backWall.position.set(0, 2.5, -1.9);
  backWall.receiveShadow = true;
  root.add(backWall);

  const {map: walnutMap, bumpMap: walnutBump} = createWalnutDeskTextures(anisotropy);
  trackTex(walnutMap);
  trackTex(walnutBump);
  const walnutMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: walnutMap,
      bumpMap: walnutBump,
      bumpScale: 0.014,
      roughness: 0.6,
      metalness: 0.04,
    }),
  );
  const deskTop = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(9.5, 0.22, 4.8, 0.08, 0.03)),
    walnutMat,
  );
  deskTop.position.set(0, -0.11, 0.2);
  deskTop.receiveShadow = true;
  deskTop.castShadow = true;
  root.add(deskTop);

  // Contact shadow helper
  const shadowTex = trackTex(createRadialShadowTexture());
  const addShadow = (x: number, z: number, w: number, d: number, opacity = 0.46) => {
    const plane = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(w, d)),
      trackMat(new THREE.MeshBasicMaterial({map: shadowTex, transparent: true, depthWrite: false, opacity})),
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(x, 0.002, z);
    root.add(plane);
  };

  // --- 2. Emerald-teal Self-Healing Cutting Mat ---
  const matTex = trackTex(createCuttingMatTexture(anisotropy));
  const cuttingMat = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(3.8, 0.022, 2.35, 0.06, 0.005)),
    trackMat(
      new THREE.MeshStandardMaterial({
        map: matTex,
        roughness: 0.85,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
    ),
  );
  cuttingMat.position.set(0, 0.011, 0.72);
  cuttingMat.receiveShadow = true;
  root.add(cuttingMat);

  // --- 3. Classic Beige Macintosh CRT (straight-on hero orientation!) ---
  const macGroup = new THREE.Group();
  macGroup.position.set(0, 0, -0.68);
  root.add(macGroup);
  addShadow(0, -0.68, 2.2, 2.0, 0.55);

  const macBody = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(1.56, 1.94, 1.46, 0.08, 0.04)),
    macBeigeMat,
  );
  macBody.position.set(0, 1.03, 0);
  macBody.castShadow = true;
  macBody.receiveShadow = true;
  macGroup.add(macBody);

  const macFoot = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(1.38, 0.14, 1.32, 0.04, 0.014)),
    macBeigeDarkMat,
  );
  macFoot.position.set(0, 0.07, 0.02);
  macFoot.castShadow = true;
  macGroup.add(macFoot);

  // Sloped top vent grille stripes
  for (let i = 0; i < 6; i++) {
    const vent = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.016, 0.028)), darkPlasticMat);
    vent.position.set(-0.42, 2.0, 0.44 - i * 0.05);
    macGroup.add(vent);
    const ventR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.016, 0.028)), darkPlasticMat);
    ventR.position.set(0.42, 2.0, 0.44 - i * 0.05);
    macGroup.add(ventR);
  }

  // Front CRT bezel & emissive bright teal System 7 screen
  const crtBezel = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(1.24, 0.96, 0.1, 0.06, 0.018)),
    macBeigeDarkMat,
  );
  crtBezel.position.set(0, 1.29, 0.72);
  macGroup.add(crtBezel);

  const crtWell = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(1.12, 0.84, 0.07, 0.05, 0.012)),
    darkPlasticMat,
  );
  crtWell.position.set(0, 1.29, 0.745);
  macGroup.add(crtWell);

  const crtScreen = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(1.04, 0.77)),
    trackMat(
      new THREE.MeshPhysicalMaterial({
        map: crtTexture,
        emissiveMap: crtTexture,
        emissive: new THREE.Color(0x95f0eb),
        emissiveIntensity: 0.75,
        roughness: 0.14,
        clearcoat: 0.9,
      }),
    ),
  );
  crtScreen.position.set(0, 1.29, 0.788);
  macGroup.add(crtScreen);

  // Floppy slot
  const slot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.042, 0.05)), darkPlasticMat);
  slot.position.set(0.32, 0.56, 0.735);
  macGroup.add(slot);

  // Rainbow badge
  const rainbow = [0x3aa34b, 0xf2c94c, 0xf2994a, 0xd94e3b, 0x7c52a5, 0x2f80ed];
  rainbow.forEach((hex, i) => {
    const stripe = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.088, 0.018, 0.018)),
      trackMat(new THREE.MeshStandardMaterial({color: hex, roughness: 0.4})),
    );
    stripe.position.set(-0.56, 0.45 - i * 0.018, 0.74);
    macGroup.add(stripe);
  });

  // Lower horizontal recess groove
  const groove = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.54, 0.04, 0.04)), darkPlasticMat);
  groove.position.set(0, 0.18, 0.72);
  macGroup.add(groove);

  // --- 4. Mechanical Keyboard centered on the green mat ---
  const kbGroup = new THREE.Group();
  kbGroup.position.set(0, 0.022, 0.72);
  root.add(kbGroup);

  const kbBase = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(2.26, 0.13, 0.88, 0.06, 0.025)),
    macBeigeMat,
  );
  kbBase.position.set(0, 0.065, 0);
  kbBase.rotation.x = 0.08;
  kbBase.castShadow = true;
  kbBase.receiveShadow = true;
  kbGroup.add(kbBase);

  const kbWell = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(2.08, 0.04, 0.68)),
    macBeigeDarkMat,
  );
  kbWell.position.set(0, 0.118, -0.02);
  kbWell.rotation.x = 0.08;
  kbGroup.add(kbWell);

  const keyGeo = trackGeo(createRoundedBoxGeometry(0.112, 0.065, 0.105, 0.014, 0.008));
  const rowCounts = [14, 13, 12, 10];
  rowCounts.forEach((count, r) => {
    const z = -0.24 + r * 0.136;
    const width = (count - 1) * 0.138;
    for (let k = 0; k < count; k++) {
      const cap = new THREE.Mesh(keyGeo, k === 0 || k === count - 1 ? keycapModMat : keycapCreamMat);
      cap.position.set(-width / 2 + k * 0.138, 0.155 - r * 0.01, z);
      cap.rotation.x = 0.08;
      cap.castShadow = true;
      kbGroup.add(cap);
    }
  });
  const space = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(0.84, 0.06, 0.105, 0.016, 0.008)),
    keycapCreamMat,
  );
  space.position.set(0, 0.115, 0.28);
  space.rotation.x = 0.08;
  kbGroup.add(space);

  // Coiled keyboard cable into Macintosh rear-left
  const coilPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 90; i++) {
    const t = i / 90;
    const ang = t * Math.PI * 2 * 14;
    coilPts.push(
      new THREE.Vector3(
        THREE.MathUtils.lerp(-0.48, -0.28, t) + Math.cos(ang) * 0.032,
        0.05 + Math.sin(ang) * 0.032,
        THREE.MathUtils.lerp(0.28, -0.25, t),
      ),
    );
  }
  const coil = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 96, 0.014, 8, false)),
    macBeigeDarkMat,
  );
  root.add(coil);

  // --- 5. Rubik's Cube left of the Macintosh (matching Hero screenshot!) ---
  const cubeGroup = new THREE.Group();
  cubeGroup.position.set(-1.32, 0.185, -0.28);
  cubeGroup.rotation.y = 0.14;
  root.add(cubeGroup);
  addShadow(-1.32, -0.28, 0.65, 0.65, 0.45);

  const cubeCore = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.36, 0.36, 0.36)), darkPlasticMat);
  cubeCore.castShadow = true;
  cubeGroup.add(cubeCore);

  const stickerColors = [0xd6362d, 0xf2efe6, 0x2663d6, 0xf2c94c, 0x27ae60, 0xf2994a];
  for (let gx = -1; gx <= 1; gx++) {
    for (let gy = -1; gy <= 1; gy++) {
      // Front red/blue/white mix
      const sFront = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(0.095, 0.095)),
        trackMat(new THREE.MeshStandardMaterial({color: stickerColors[(gx + 2 + gy * 2 + 6) % 6], roughness: 0.32})),
      );
      sFront.position.set(gx * 0.114, gy * 0.114, 0.182);
      cubeGroup.add(sFront);

      const sTop = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(0.095, 0.095)),
        trackMat(new THREE.MeshStandardMaterial({color: stickerColors[(gx + gy + 5) % 6], roughness: 0.32})),
      );
      sTop.rotation.x = -Math.PI / 2;
      sTop.position.set(gx * 0.114, 0.182, gy * 0.114);
      cubeGroup.add(sTop);

      const sLeft = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(0.095, 0.095)),
        trackMat(new THREE.MeshStandardMaterial({color: stickerColors[(gx + 3 + gy + 6) % 6], roughness: 0.32})),
      );
      sLeft.rotation.y = -Math.PI / 2;
      sLeft.position.set(-0.182, gy * 0.114, gx * 0.114);
      cubeGroup.add(sLeft);
    }
  }

  // --- 6. Foreground Orange/Black Cassette Tape (TAPEIFY FL-C60!) ---
  const tapeTex = trackTex(createCassetteLabelTexture(anisotropy));
  const tape = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(0.86, 0.08, 0.56, 0.025, 0.008)),
    trackMat(new THREE.MeshStandardMaterial({map: tapeTex, roughness: 0.42})),
  );
  tape.position.set(-0.34, 0.062, 1.48);
  tape.rotation.y = 0.08;
  tape.castShadow = true;
  root.add(tape);

  // Two tiny SD cards resting on right corner of green mat (matching Work & About screenshots!)
  for (let i = 0; i < 2; i++) {
    const sd = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.22, 0.022, 0.28)),
      trackMat(new THREE.MeshStandardMaterial({color: i === 0 ? 0x1a1e1f : 0xc0392b, roughness: 0.5})),
    );
    sd.position.set(1.22 + i * 0.03, 0.034 + i * 0.024, 0.08 + i * 0.04);
    sd.rotation.y = -0.35 + i * 0.55;
    sd.castShadow = true;
    root.add(sd);
  }

  // --- 7. Bright Orange Slotted Floppy Disk Caddy & Floating Active Disk (matching Work screenshot!) ---
  const caddyGroup = new THREE.Group();
  caddyGroup.name = 'floppy-caddy';
  caddyGroup.position.set(2.05, 0, -0.35);
  caddyGroup.rotation.y = -0.45;
  root.add(caddyGroup);
  addShadow(2.05, -0.35, 1.4, 1.2, 0.52);

  const caddyFloor = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(0.82, 0.06, 1.08, 0.04, 0.01)),
    orangeCaddyMat,
  );
  caddyFloor.position.y = 0.03;
  caddyGroup.add(caddyFloor);

  const caddyLeft = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(0.08, 0.26, 1.08, 0.03, 0.01)),
    orangeCaddyMat,
  );
  caddyLeft.position.set(-0.37, 0.14, 0);
  caddyGroup.add(caddyLeft);

  const caddyRight = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(0.08, 0.26, 1.08, 0.03, 0.01)),
    orangeCaddyMat,
  );
  caddyRight.position.set(0.37, 0.14, 0);
  caddyGroup.add(caddyRight);

  // Slotted ridges
  for (let s = 0; s < 6; s++) {
    const fin = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.74, 0.16, 0.03)), orangeCaddyMat);
    fin.position.set(0, 0.1, -0.42 + s * 0.165);
    caddyGroup.add(fin);
  }

  const buildFloppy = (id: string, label: string, sub: string, accent: string): THREE.Group => {
    const g = new THREE.Group();
    g.userData['diskId'] = id;

    const shell = new THREE.Mesh(
      trackGeo(createRoundedBoxGeometry(0.66, 0.72, 0.038, 0.024, 0.006)),
      darkFloppyMat,
    );
    shell.castShadow = true;
    g.add(shell);

    const shutter = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.34, 0.22, 0.042)),
      brushedAluminumMat,
    );
    shutter.position.set(0.04, 0.25, 0);
    g.add(shutter);

    const slit = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.08, 0.13, 0.046)),
      darkPlasticMat,
    );
    slit.position.set(0.11, 0.24, 0);
    g.add(slit);

    const lblTex = trackTex(createFloppyLabelTexture(label, sub, accent, anisotropy));
    const lblPlane = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.49, 0.37)),
      trackMat(new THREE.MeshStandardMaterial({map: lblTex, roughness: 0.85})),
    );
    lblPlane.position.set(0, -0.11, 0.022);
    g.add(lblPlane);

    g.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.userData['diskId'] = id;
        o.layers.enable(1);
      }
    });
    return g;
  };

  const floppyDefs = [
    {id: 'erp-cicd', label: 'ERP CI/CD', sub: 'DOCKER · GITLAB', accent: '#0b7a75', z: 0.36},
    {id: 'openstack-cloud', label: 'OPENSTACK', sub: 'PRIVATE CLOUD', accent: '#e05d1a', z: 0.19},
    {id: 'docker-proxmox', label: 'PROXMOX', sub: 'K8S · CONTAINERS', accent: '#2466f6', z: 0.02},
    {id: 'azure-iac', label: 'AZURE ARM', sub: 'IAC TEMPLATES', accent: '#1f5e42', z: -0.15},
    {id: 'aws-migration', label: 'AWS MIGRATE', sub: 'EC2 · S3 · RDS', accent: '#d96b27', z: -0.32},
  ];
  const diskHandles: InteractiveDiskHandle[] = [];
  floppyDefs.forEach((d) => {
    const f = buildFloppy(d.id, d.label, d.sub, d.accent);
    const basePos = new THREE.Vector3(0, 0.42, d.z);
    f.position.copy(basePos);
    caddyGroup.add(f);
    diskHandles.push({
      id: d.id,
      title: d.label,
      group: f,
      basePosition: basePos,
      hoverOffset: d.id === 'erp-cicd' ? 0.62 : 0,
    });
  });

  // --- 8. Physical 3D Desktop Rolodex (matching Contact screenshot!) ---
  const rolodexGroup = new THREE.Group();
  rolodexGroup.name = 'contact-rolodex';
  rolodexGroup.position.set(2.35, 0, 1.38);
  rolodexGroup.rotation.y = -0.38;
  root.add(rolodexGroup);
  addShadow(2.35, 1.38, 1.5, 1.0, 0.45);

  const rxBase = new THREE.Mesh(
    trackGeo(createRoundedBoxGeometry(1.42, 0.14, 0.92, 0.04, 0.015)),
    tealTabMat,
  );
  rxBase.position.y = 0.07;
  rxBase.castShadow = true;
  rolodexGroup.add(rxBase);

  // Two metal binding rings
  [-0.36, 0.36].forEach((rx) => {
    const ring = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.11, 0.016, 10, 20)),
      brushedAluminumMat,
    );
    ring.position.set(rx, 0.2, 0.14);
    ring.rotation.y = Math.PI / 2;
    rolodexGroup.add(ring);
  });

  // Index tabs across top back of Rolodex
  const tabLabels = [
    {x: -0.44, z: -0.14, color: 0x0b7a75},
    {x: -0.04, z: -0.18, color: 0x105b57},
    {x: 0.36, z: -0.22, color: 0x183c3b},
  ];
  tabLabels.forEach((tb) => {
    const cardBack = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.28, 0.68, 0.02)),
      trackMat(new THREE.MeshStandardMaterial({color: 0xe6e1d5, roughness: 0.85})),
    );
    cardBack.position.set(0, 0.52, tb.z);
    cardBack.rotation.x = -0.16;
    rolodexGroup.add(cardBack);

    const tab = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.36, 0.14, 0.025)),
      trackMat(new THREE.MeshStandardMaterial({color: tb.color, roughness: 0.48})),
    );
    tab.position.set(tb.x, 0.9, tb.z - 0.05);
    tab.rotation.x = -0.16;
    rolodexGroup.add(tab);
  });

  // Active front lined Rolodex card
  let rxTex = trackTex(
    createRolodexCardTexture('EMAIL', 'samerrayenncib@gmail.com', 'The fastest way to reach me', anisotropy),
  );
  const rxFrontMat = trackMat(
    new THREE.MeshStandardMaterial({map: rxTex, roughness: 0.88}),
  );
  const rxFront = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.28, 0.72, 0.025)), rxFrontMat);
  rxFront.position.set(0, 0.5, 0.02);
  rxFront.rotation.x = -0.24;
  rxFront.castShadow = true;
  rolodexGroup.add(rxFront);

  const updateRolodexCard = (cardTitle: string, value: string, heading: string) => {
    const nextTex = createRolodexCardTexture(cardTitle, value, heading, anisotropy);
    rxFrontMat.map = nextTex;
    rxFrontMat.needsUpdate = true;
    rxTex.dispose();
    rxTex = nextTex;
    textures.push(nextTex);
  };

  // --- 9. Back Wall Posters & Award Plaques (matching Hero screenshot!) ---
  const addFrame = (w: number, h: number, tex: THREE.Texture, x: number, y: number, z: number) => {
    const frame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.08)),
      darkMetalMat,
    );
    frame.position.set(x, y, z);
    root.add(frame);

    const art = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(w, h)),
      trackMat(new THREE.MeshStandardMaterial({map: tex, roughness: 0.85})),
    );
    art.position.set(x, y, z + 0.048);
    root.add(art);
  };

  const centerPosterMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: trackTex(createPosterTexture('MAKE IT WORK', '#e99d4c', '#181818', anisotropy)),
      roughness: 0.86,
    }),
  );
  const loader = new THREE.TextureLoader();
  loader.load(posterImageUrl, (loaded) => {
    loaded.colorSpace = THREE.SRGBColorSpace;
    loaded.anisotropy = anisotropy;
    centerPosterMat.map = loaded;
    centerPosterMat.needsUpdate = true;
    textures.push(loaded);
  });

  const cFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.42, 1.72, 0.08)), darkMetalMat);
  cFrame.position.set(0, 2.85, -1.72);
  root.add(cFrame);
  const cArt = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1.28, 1.58)), centerPosterMat);
  cArt.position.set(0, 2.85, -1.67);
  root.add(cArt);

  addFrame(1.18, 1.58, trackTex(createPosterTexture('PIXEL ART', '#c93a2b', '#f2efe6', anisotropy)), -1.85, 2.85, -1.72);
  addFrame(1.18, 1.58, trackTex(createPosterTexture('RETRO 98', '#222629', '#e05d1a', anisotropy)), 1.85, 2.85, -1.72);

  // Small brass-bordered plaques flanking Macintosh
  addFrame(0.82, 0.44, trackTex(createPlaqueTexture('<AA/>', 'FEATURED', anisotropy)), -1.62, 1.48, -1.72);
  addFrame(0.82, 0.44, trackTex(createPlaqueTexture('CSS', 'SHOWCASE', anisotropy)), -1.62, 0.88, -1.72);
  addFrame(0.86, 0.86, trackTex(createPlaqueTexture('WORK', 'DESK 98', anisotropy)), 1.62, 1.25, -1.72);

  // Warm lamp glow bulb reference (controlled by Lamp toggle)
  const lampBulbMaterial = trackMat(
    new THREE.MeshStandardMaterial({color: 0xffdfad, emissive: new THREE.Color(0xffb45c), emissiveIntensity: 1.6}),
  );
  const lampSpotTarget = new THREE.Object3D();
  lampSpotTarget.position.set(0, 0.2, 0.3);
  root.add(lampSpotTarget);

  return {
    root,
    lampBulbMaterial,
    lampSpotTarget,
    diskHandles,
    updateRolodexCard,
    disposables: {geometries, materials, textures},
  };
}
