import * as THREE from 'three';

export interface ProceduralTextureSet {
  terrainDetail: THREE.CanvasTexture;
  terrainBump: THREE.CanvasTexture;
  terrainNormal: THREE.CanvasTexture;
  whiteStone: THREE.CanvasTexture;
  stoneBump: THREE.CanvasTexture;
  stoneNormal: THREE.CanvasTexture;
  darkBasalt: THREE.CanvasTexture;
  cottageTimber: THREE.CanvasTexture;
  dragonScales: THREE.CanvasTexture;
  scaleBump: THREE.CanvasTexture;
  scaleNormal: THREE.CanvasTexture;
  softGlow: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  setAnisotropyQuality: (quality: 'low' | 'medium' | 'high') => void;
  disposeAll: () => void;
}

/**
 * Generates a linear tangent-space RGB Normal Map from a grayscale height canvas
 * using a fast Sobel gradient filter for crisp mobile-ready PBR lighting.
 */
function createNormalCanvasFromHeight(
  srcCanvas: HTMLCanvasElement,
  strength = 2.4
): HTMLCanvasElement {
  const w = srcCanvas.width;
  const h = srcCanvas.height;
  const sctx = srcCanvas.getContext('2d')!;
  const srcData = sctx.getImageData(0, 0, w, h).data;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const octx = outCanvas.getContext('2d')!;
  const outImg = octx.createImageData(w, h);
  const dst = outImg.data;

  const sample = (x: number, y: number): number => {
    const cx = (x + w) % w;
    const cy = (y + h) % h;
    return srcData[(cy * w + cx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dX = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const dY = (bl + 2 * b + br) - (tl + 2 * t + tr);
      const nx = -dX * strength;
      const ny = -dY * strength;
      const nz = 1.0;
      const invLen = 1.0 / Math.hypot(nx, ny, nz);

      const idx = (y * w + x) * 4;
      dst[idx] = Math.round((nx * invLen * 0.5 + 0.5) * 255);
      dst[idx + 1] = Math.round((ny * invLen * 0.5 + 0.5) * 255);
      dst[idx + 2] = Math.round((nz * invLen * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }
  octx.putImageData(outImg, 0, 0);
  return outCanvas;
}

function configureTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = Math.max(1, Math.min(maxAnisotropy, 8));
  tex.needsUpdate = true;
  return tex;
}

export function createProceduralTextures(renderer: THREE.WebGLRenderer): ProceduralTextureSet {
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  // 1. Rich organic ground grain + matching height relief bump map (512x512)
  const terrainCanvas = document.createElement('canvas');
  terrainCanvas.width = 512;
  terrainCanvas.height = 512;
  const tctx = terrainCanvas.getContext('2d')!;
  tctx.fillStyle = '#dddad0';
  tctx.fillRect(0, 0, 512, 512);

  const terrainBumpCanvas = document.createElement('canvas');
  terrainBumpCanvas.width = 512;
  terrainBumpCanvas.height = 512;
  const tbctx = terrainBumpCanvas.getContext('2d')!;
  tbctx.fillStyle = '#808080';
  tbctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 9500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const v = 188 + Math.floor(Math.random() * 64);
    const w = 2 + Math.random() * 5;
    const h = 2 + Math.random() * 5;
    tctx.fillStyle = `rgb(${v},${v - 2},${v - 7})`;
    tctx.fillRect(x, y, w, h);

    const b = 85 + Math.floor(Math.random() * 90);
    tbctx.fillStyle = `rgb(${b},${b},${b})`;
    tbctx.fillRect(x, y, w, h);
  }
  // Subtle organic grass/pebble striations
  for (let i = 0; i < 700; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    tctx.strokeStyle = 'rgba(155,152,138,0.22)';
    tctx.lineWidth = 1.2;
    tctx.beginPath();
    tctx.moveTo(x, y);
    tctx.lineTo(x + (Math.random() - 0.5) * 8, y - 4 - Math.random() * 7);
    tctx.stroke();
  }
  const terrainDetail = configureTexture(terrainCanvas, maxAniso, 34, 34, true);
  const terrainBump = configureTexture(terrainBumpCanvas, maxAniso, 34, 34, false);
  const terrainNormal = configureTexture(
    createNormalCanvasFromHeight(terrainBumpCanvas, 2.2),
    maxAniso,
    34,
    34,
    false
  );

  // 2. Aurevian carved white ashlar stone blocks + carved mortar bump map (512x512)
  const stoneCanvas = document.createElement('canvas');
  stoneCanvas.width = 512;
  stoneCanvas.height = 512;
  const sctx = stoneCanvas.getContext('2d')!;
  sctx.fillStyle = '#d8d3c8';
  sctx.fillRect(0, 0, 512, 512);

  const stoneBumpCanvas = document.createElement('canvas');
  stoneBumpCanvas.width = 512;
  stoneBumpCanvas.height = 512;
  const sbctx = stoneBumpCanvas.getContext('2d')!;
  sbctx.fillStyle = '#303030';
  sbctx.fillRect(0, 0, 512, 512);

  for (let row = 0; row < 12; row++) {
    const bh = 512 / 12;
    const y = row * bh;
    const offset = (row % 2) * 44;
    for (let col = -1; col < 7; col++) {
      const x = col * 88 + offset;
      const shade = 212 + Math.floor(Math.random() * 28);
      sctx.fillStyle = `rgb(${shade},${shade - 3},${shade - 10})`;
      sctx.fillRect(x + 2, y + 2, 84, bh - 4);
      // Warm bevel highlight on top edge
      sctx.fillStyle = 'rgba(255,252,244,0.32)';
      sctx.fillRect(x + 2, y + 2, 84, 3);
      // Subtle chiselled speckle
      for (let k = 0; k < 14; k++) {
        const sp = 180 + Math.floor(Math.random() * 50);
        sctx.fillStyle = `rgba(${sp},${sp - 4},${sp - 8},0.28)`;
        sctx.fillRect(x + 4 + Math.random() * 76, y + 4 + Math.random() * (bh - 8), 3, 2);
      }
      sctx.strokeStyle = 'rgba(84,78,68,0.42)';
      sctx.lineWidth = 2;
      sctx.strokeRect(x + 1, y + 1, 86, bh - 2);

      sbctx.fillStyle = '#d4d4d4';
      sbctx.fillRect(x + 3, y + 3, 82, bh - 6);
    }
  }
  const whiteStone = configureTexture(stoneCanvas, maxAniso, 3, 3, true);
  const stoneBump = configureTexture(stoneBumpCanvas, maxAniso, 3, 3, false);
  const stoneNormal = configureTexture(
    createNormalCanvasFromHeight(stoneBumpCanvas, 2.6),
    maxAniso,
    3,
    3,
    false
  );

  // 3. Dark volcanic basalt & magma-veined obsidian (512x512)
  const basaltCanvas = document.createElement('canvas');
  basaltCanvas.width = 512;
  basaltCanvas.height = 512;
  const bctx = basaltCanvas.getContext('2d')!;
  bctx.fillStyle = '#22242c';
  bctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2800; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const c = 22 + Math.floor(Math.random() * 38);
    bctx.fillStyle = `rgb(${c},${c},${c + 6})`;
    bctx.fillRect(x, y, 4 + Math.random() * 11, 3 + Math.random() * 8);
  }
  bctx.strokeStyle = 'rgba(232,106,51,0.22)';
  bctx.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    bctx.beginPath();
    let cx = Math.random() * 512;
    bctx.moveTo(cx, 0);
    for (let seg = 1; seg <= 6; seg++) {
      cx += (Math.random() - 0.5) * 44;
      bctx.lineTo(cx, (seg / 6) * 512);
    }
    bctx.stroke();
  }
  const darkBasalt = configureTexture(basaltCanvas, maxAniso, 2, 2, true);

  // 4. Briar Glen half-timbered plaster & carved oak beams (512x512)
  const timberCanvas = document.createElement('canvas');
  timberCanvas.width = 512;
  timberCanvas.height = 512;
  const wctx = timberCanvas.getContext('2d')!;
  wctx.fillStyle = '#dbd1ba';
  wctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1600; i++) {
    const sh = 195 + Math.floor(Math.random() * 34);
    wctx.fillStyle = `rgba(${sh},${sh - 8},${sh - 22},0.25)`;
    wctx.fillRect(Math.random() * 512, Math.random() * 512, 6, 4);
  }
  wctx.fillStyle = '#473121';
  wctx.fillRect(0, 0, 512, 32);
  wctx.fillRect(0, 240, 512, 30);
  wctx.fillRect(0, 478, 512, 34);
  wctx.fillRect(0, 0, 32, 512);
  wctx.fillRect(240, 0, 30, 512);
  wctx.fillRect(478, 0, 34, 512);
  wctx.strokeStyle = '#473121';
  wctx.lineWidth = 20;
  wctx.beginPath();
  wctx.moveTo(30, 30);
  wctx.lineTo(240, 240);
  wctx.moveTo(482, 30);
  wctx.lineTo(272, 240);
  wctx.stroke();
  const cottageTimber = configureTexture(timberCanvas, maxAniso, 1, 1, true);

  // 5. High-relief iridescent Dragon Scales + Scale Bump Map (512x512)
  const scaleCanvas = document.createElement('canvas');
  scaleCanvas.width = 512;
  scaleCanvas.height = 512;
  const dctx = scaleCanvas.getContext('2d')!;
  dctx.fillStyle = '#12131a';
  dctx.fillRect(0, 0, 512, 512);

  const scaleBumpCanvas = document.createElement('canvas');
  scaleBumpCanvas.width = 512;
  scaleBumpCanvas.height = 512;
  const dbctx = scaleBumpCanvas.getContext('2d')!;
  dbctx.fillStyle = '#181818';
  dbctx.fillRect(0, 0, 512, 512);

  for (let row = 0; row < 18; row++) {
    for (let col = -1; col < 15; col++) {
      const cx = col * 38 + (row % 2) * 19;
      const cy = row * 30;
      const grad = dctx.createRadialGradient(cx, cy - 6, 2, cx, cy, 22);
      grad.addColorStop(0, '#44485c');
      grad.addColorStop(0.55, '#1d202b');
      grad.addColorStop(1, '#090a10');
      dctx.fillStyle = grad;
      dctx.beginPath();
      dctx.moveTo(cx, cy - 18);
      dctx.quadraticCurveTo(cx + 20, cy - 4, cx + 16, cy + 16);
      dctx.quadraticCurveTo(cx, cy + 24, cx - 16, cy + 16);
      dctx.quadraticCurveTo(cx - 20, cy - 4, cx, cy - 18);
      dctx.fill();
      dctx.strokeStyle = 'rgba(232,188,108,0.28)';
      dctx.lineWidth = 1.4;
      dctx.stroke();

      const bGrad = dbctx.createRadialGradient(cx, cy - 4, 2, cx, cy, 20);
      bGrad.addColorStop(0, '#f0f0f0');
      bGrad.addColorStop(0.75, '#787878');
      bGrad.addColorStop(1, '#101010');
      dbctx.fillStyle = bGrad;
      dbctx.beginPath();
      dbctx.arc(cx, cy, 18, 0, Math.PI * 2);
      dbctx.fill();
    }
  }
  const dragonScales = configureTexture(scaleCanvas, maxAniso, 3.5, 3.5, true);
  const scaleBump = configureTexture(scaleBumpCanvas, maxAniso, 3.5, 3.5, false);
  const scaleNormal = configureTexture(
    createNormalCanvasFromHeight(scaleBumpCanvas, 3.1),
    maxAniso,
    3.5,
    3.5,
    false
  );

  // 6. Soft radial glow sprite for flames, sun halo, spores, magic bolts
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 128;
  glowCanvas.height = 128;
  const gctx = glowCanvas.getContext('2d')!;
  const ggrad = gctx.createRadialGradient(64, 64, 3, 64, 64, 62);
  ggrad.addColorStop(0, 'rgba(255,255,255,1)');
  ggrad.addColorStop(0.28, 'rgba(255,244,210,0.75)');
  ggrad.addColorStop(0.62, 'rgba(255,212,140,0.22)');
  ggrad.addColorStop(1, 'rgba(255,200,120,0)');
  gctx.fillStyle = ggrad;
  gctx.fillRect(0, 0, 128, 128);
  const softGlow = new THREE.CanvasTexture(glowCanvas);
  softGlow.colorSpace = THREE.SRGBColorSpace;

  // 7. Grounding radial ambient-occlusion contact shadow plane
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const shctx = shadowCanvas.getContext('2d')!;
  const sgrad = shctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  sgrad.addColorStop(0, 'rgba(0,0,0,0.62)');
  sgrad.addColorStop(0.62, 'rgba(0,0,0,0.24)');
  sgrad.addColorStop(1, 'rgba(0,0,0,0)');
  shctx.fillStyle = sgrad;
  shctx.fillRect(0, 0, 128, 128);
  const contactShadow = new THREE.CanvasTexture(shadowCanvas);

  const allTex = [
    terrainDetail,
    terrainBump,
    terrainNormal,
    whiteStone,
    stoneBump,
    stoneNormal,
    darkBasalt,
    cottageTimber,
    dragonScales,
    scaleBump,
    scaleNormal,
  ];

  const setAnisotropyQuality = (quality: 'low' | 'medium' | 'high') => {
    const level =
      quality === 'low' ? 1 : quality === 'medium' ? Math.min(4, maxAniso) : Math.min(16, maxAniso);
    for (const tex of allTex) {
      tex.anisotropy = Math.max(1, level);
      tex.minFilter = quality === 'low' ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter;
      tex.needsUpdate = true;
    }
  };

  return {
    terrainDetail,
    terrainBump,
    terrainNormal,
    whiteStone,
    stoneBump,
    stoneNormal,
    darkBasalt,
    cottageTimber,
    dragonScales,
    scaleBump,
    scaleNormal,
    softGlow,
    contactShadow,
    setAnisotropyQuality,
    disposeAll: () => {
      for (const tex of [...allTex, softGlow, contactShadow]) {
        tex.dispose();
      }
    },
  };
}
