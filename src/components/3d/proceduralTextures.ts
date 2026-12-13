"use client";

import * as THREE from "three";

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  roughnessMap?: THREE.CanvasTexture;
  bumpMap?: THREE.CanvasTexture;
  alphaMap?: THREE.CanvasTexture;
}

const textureCache = new Map<string, PBRTextureSet>();

function createCanvas(size = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("2D canvas context unavailable for procedural textures.");
  }
  return [canvas, ctx];
}

function makeTexture(
  canvas: HTMLCanvasElement,
  colorSpace: THREE.ColorSpace = THREE.NoColorSpace,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = colorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

// Deterministic pseudo-random helper for consistent luxury surface detail
function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function getCeramicPlateTextures(): PBRTextureSet {
  const key = "ceramic-plate";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 512;
  const rand = seededRandom(42);

  // Diffuse stoneware map (warm dark obsidian-charcoal clay with subtle mineral flecks)
  const [cMap, ctxMap] = createCanvas(size);
  const grad = ctxMap.createRadialGradient(size / 2, size / 2, 20, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "#231f1b");
  grad.addColorStop(0.55, "#1b1714");
  grad.addColorStop(0.88, "#15120f");
  grad.addColorStop(1, "#2a231c");
  ctxMap.fillStyle = grad;
  ctxMap.fillRect(0, 0, size, size);

  // Concentric wheel-thrown stoneware grooves
  for (let r = 16; r < size / 2; r += 3) {
    ctxMap.beginPath();
    ctxMap.arc(size / 2, size / 2, r, 0, Math.PI * 2);
    ctxMap.strokeStyle =
      r % 6 === 0 ? "rgba(198, 164, 106, 0.045)" : "rgba(255, 245, 230, 0.025)";
    ctxMap.lineWidth = 1;
    ctxMap.stroke();
  }

  // Subtle mineral ceramic speckles
  for (let i = 0; i < 2600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const radius = 0.5 + rand() * 1.4;
    ctxMap.fillStyle =
      rand() > 0.72 ? "rgba(198, 164, 106, 0.14)" : "rgba(10, 8, 6, 0.32)";
    ctxMap.beginPath();
    ctxMap.arc(x, y, radius, 0, Math.PI * 2);
    ctxMap.fill();
  }

  // Roughness & bump maps
  const [cRough, ctxRough] = createCanvas(size);
  ctxRough.fillStyle = "#8a8a8a";
  ctxRough.fillRect(0, 0, size, size);
  for (let r = 10; r < size / 2; r += 4) {
    ctxRough.beginPath();
    ctxRough.arc(size / 2, size / 2, r, 0, Math.PI * 2);
    ctxRough.strokeStyle = r % 8 === 0 ? "rgba(210,210,210,0.18)" : "rgba(70,70,70,0.18)";
    ctxRough.lineWidth = 1.5;
    ctxRough.stroke();
  }

  const set: PBRTextureSet = {
    map: makeTexture(cMap, THREE.SRGBColorSpace),
    roughnessMap: makeTexture(cRough),
    bumpMap: makeTexture(cRough),
  };
  textureCache.set(key, set);
  return set;
}

export function getScallopSearTextures(): PBRTextureSet {
  const key = "scallop-sear";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 512;
  const rand = seededRandom(108);

  const [cMap, ctxMap] = createCanvas(size);
  // Creamy pearl ivory base with caramelized golden-brown Maillard crust
  const grad = ctxMap.createRadialGradient(size / 2, size / 2, 15, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "#d89a4c");
  grad.addColorStop(0.35, "#b76e29");
  grad.addColorStop(0.68, "#7e3d12");
  grad.addColorStop(0.88, "#e6d8be");
  grad.addColorStop(1, "#efe5d2");
  ctxMap.fillStyle = grad;
  ctxMap.fillRect(0, 0, size, size);

  // Delicate cross-hatch pan sear & caramelized blistering
  ctxMap.strokeStyle = "rgba(62, 24, 6, 0.36)";
  ctxMap.lineWidth = 5;
  for (let i = -size; i < size * 1.5; i += 44) {
    ctxMap.beginPath();
    ctxMap.moveTo(i, 0);
    ctxMap.lineTo(i + size * 0.65, size);
    ctxMap.stroke();

    ctxMap.beginPath();
    ctxMap.moveTo(i + size * 0.65, 0);
    ctxMap.lineTo(i, size);
    ctxMap.stroke();
  }

  // Organic Maillard micro-crust spots
  for (let i = 0; i < 1800; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * (size * 0.44);
    const x = size / 2 + Math.cos(angle) * dist;
    const y = size / 2 + Math.sin(angle) * dist;
    const rad = 1 + rand() * 4.5;
    ctxMap.fillStyle =
      rand() > 0.45 ? "rgba(74, 29, 7, 0.24)" : "rgba(230, 178, 96, 0.22)";
    ctxMap.beginPath();
    ctxMap.arc(x, y, rad, 0, Math.PI * 2);
    ctxMap.fill();
  }

  // Bump/roughness map for juicy glistening texture
  const [cBump, ctxBump] = createCanvas(size);
  ctxBump.fillStyle = "#707070";
  ctxBump.fillRect(0, 0, size, size);
  for (let i = 0; i < 1400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctxBump.fillStyle = rand() > 0.5 ? "rgba(230,230,230,0.22)" : "rgba(35,35,35,0.22)";
    ctxBump.beginPath();
    ctxBump.arc(x, y, 1 + rand() * 3.5, 0, Math.PI * 2);
    ctxBump.fill();
  }

  const set: PBRTextureSet = {
    map: makeTexture(cMap, THREE.SRGBColorSpace),
    bumpMap: makeTexture(cBump),
    roughnessMap: makeTexture(cBump),
  };
  textureCache.set(key, set);
  return set;
}

export function getTruffleTextures(): PBRTextureSet {
  const key = "black-truffle";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 256;
  const rand = seededRandom(77);

  const [cMap, ctxMap] = createCanvas(size);
  ctxMap.fillStyle = "#171412";
  ctxMap.fillRect(0, 0, size, size);

  // Characteristic marbled white-beige truffle veins
  ctxMap.strokeStyle = "rgba(184, 166, 140, 0.34)";
  ctxMap.lineWidth = 1.4;
  for (let i = 0; i < 42; i++) {
    ctxMap.beginPath();
    let x = rand() * size;
    let y = rand() * size;
    ctxMap.moveTo(x, y);
    for (let s = 0; s < 5; s++) {
      x += (rand() - 0.5) * 60;
      y += (rand() - 0.5) * 60;
      ctxMap.lineTo(x, y);
    }
    ctxMap.stroke();
  }

  const [cBump, ctxBump] = createCanvas(size);
  ctxBump.fillStyle = "#505050";
  ctxBump.fillRect(0, 0, size, size);
  for (let i = 0; i < 900; i++) {
    ctxBump.fillStyle = rand() > 0.5 ? "rgba(220,220,220,0.3)" : "rgba(20,20,20,0.35)";
    ctxBump.fillRect(rand() * size, rand() * size, 3 + rand() * 5, 3 + rand() * 5);
  }

  const set: PBRTextureSet = {
    map: makeTexture(cMap, THREE.SRGBColorSpace),
    bumpMap: makeTexture(cBump),
  };
  textureCache.set(key, set);
  return set;
}

export function getCoralTuileTextures(): PBRTextureSet {
  const key = "coral-tuile";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 256;
  const rand = seededRandom(99);

  const [cMap, ctxMap] = createCanvas(size);
  const grad = ctxMap.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "#e2a84b");
  grad.addColorStop(0.65, "#c6812d");
  grad.addColorStop(1, "#9c5b17");
  ctxMap.fillStyle = grad;
  ctxMap.fillRect(0, 0, size, size);

  const [cAlpha, ctxAlpha] = createCanvas(size);
  ctxAlpha.fillStyle = "#ffffff";
  ctxAlpha.fillRect(0, 0, size, size);

  // Organic delicate coral tuile perforations
  for (let i = 0; i < 110; i++) {
    const x = 18 + rand() * (size - 36);
    const y = 18 + rand() * (size - 36);
    const r = 3 + rand() * 14;
    ctxAlpha.fillStyle = "#000000";
    ctxAlpha.beginPath();
    ctxAlpha.arc(x, y, r, 0, Math.PI * 2);
    ctxAlpha.fill();

    // Subtle toasted rim around holes
    ctxMap.strokeStyle = "rgba(92, 42, 8, 0.35)";
    ctxMap.lineWidth = 1.5;
    ctxMap.beginPath();
    ctxMap.arc(x, y, r + 1, 0, Math.PI * 2);
    ctxMap.stroke();
  }

  const set: PBRTextureSet = {
    map: makeTexture(cMap, THREE.SRGBColorSpace),
    alphaMap: makeTexture(cAlpha),
  };
  textureCache.set(key, set);
  return set;
}

export function getMarbleTextures(): PBRTextureSet {
  const key = "nero-marquina-marble";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 512;
  const rand = seededRandom(314);

  const [cMap, ctxMap] = createCanvas(size);
  ctxMap.fillStyle = "#161311";
  ctxMap.fillRect(0, 0, size, size);

  // Subtle dark stone mottling
  for (let i = 0; i < 320; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 18 + rand() * 60;
    const g = ctxMap.createRadialGradient(x, y, 2, x, y, rad);
    g.addColorStop(0, "rgba(38, 32, 27, 0.25)");
    g.addColorStop(1, "rgba(16, 13, 11, 0)");
    ctxMap.fillStyle = g;
    ctxMap.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  // Champagne-gold & warm ivory marble veins
  for (let v = 0; v < 18; v++) {
    ctxMap.beginPath();
    let x = rand() * size;
    let y = rand() * size;
    ctxMap.moveTo(x, y);
    const isGold = v % 3 === 0;
    ctxMap.strokeStyle = isGold
      ? "rgba(198, 164, 106, 0.32)"
      : "rgba(235, 224, 206, 0.24)";
    ctxMap.lineWidth = isGold ? 1.1 : 1.8;

    for (let step = 0; step < 10; step++) {
      x += (rand() - 0.35) * 90;
      y += (rand() - 0.5) * 70;
      ctxMap.lineTo(x, y);
    }
    ctxMap.stroke();
  }

  const [cRough, ctxRough] = createCanvas(size);
  ctxRough.fillStyle = "#333333"; // polished stone sheen
  ctxRough.fillRect(0, 0, size, size);

  const set: PBRTextureSet = {
    map: makeTexture(cMap, THREE.SRGBColorSpace, 2, 2),
    roughnessMap: makeTexture(cRough, THREE.NoColorSpace, 2, 2),
  };
  textureCache.set(key, set);
  return set;
}

export function getWalnutWoodTextures(): PBRTextureSet {
  const key = "smoked-walnut";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 512;
  const rand = seededRandom(512);

  const [cMap, ctxMap] = createCanvas(size);
  ctxMap.fillStyle = "#261b13";
  ctxMap.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 2) {
    const shade = Math.sin(y * 0.045) * 10 + (rand() - 0.5) * 8;
    const r = Math.max(15, Math.min(65, 38 + shade));
    const g = Math.max(10, Math.min(50, 26 + shade * 0.7));
    const b = Math.max(8, Math.min(40, 18 + shade * 0.5));
    ctxMap.fillStyle = `rgb(${r}, ${g}, ${b})`;
    ctxMap.fillRect(0, y, size, 2);
  }

  // Plank seams for herringbone / architectural flooring
  ctxMap.strokeStyle = "rgba(8, 6, 4, 0.55)";
  ctxMap.lineWidth = 2;
  for (let x = 0; x < size; x += 128) {
    ctxMap.beginPath();
    ctxMap.moveTo(x, 0);
    ctxMap.lineTo(x, size);
    ctxMap.stroke();
  }

  const [cRough, ctxRough] = createCanvas(size);
  ctxRough.fillStyle = "#707070";
  ctxRough.fillRect(0, 0, size, size);

  const set: PBRTextureSet = {
    map: makeTexture(cMap, THREE.SRGBColorSpace, 4, 4),
    roughnessMap: makeTexture(cRough, THREE.NoColorSpace, 4, 4),
    bumpMap: makeTexture(cRough, THREE.NoColorSpace, 4, 4),
  };
  textureCache.set(key, set);
  return set;
}
