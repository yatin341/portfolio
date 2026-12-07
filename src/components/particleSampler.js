/**
 * Annulo-matched lavender-silver pointillist portrait & volumetric 3D icon sampler.
 * Pure cool periwinkle-lavender midtones (#8f7ff0) to pearlescent white highlights (#f8f7ff)
 * with zero brown tint, crisp facial contrast, and dense glowing orbiting 3D icons.
 */

function sampleStudioBackgroundLuma(data, w, h) {
  let topLeft = 0, topCenter = 0, topRight = 0, midLeft = 0, midRight = 0;
  let cTL = 0, cTC = 0, cTR = 0, cML = 0, cMR = 0;

  const lumaAt = (x, y) => {
    const i = (y * w + x) * 4;
    return 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
  };

  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < w; x++) {
      const l = lumaAt(x, y);
      if (x < w * 0.25) { topLeft += l; cTL++; }
      else if (x > w * 0.75) { topRight += l; cTR++; }
      else { topCenter += l; cTC++; }
    }
  }
  for (let y = Math.floor(h * 0.22); y < Math.floor(h * 0.58); y++) {
    for (let x = 0; x < 8; x++) { midLeft += lumaAt(x, y); cML++; }
    for (let x = w - 8; x < w; x++) { midRight += lumaAt(x, y); cMR++; }
  }

  const avgTL = topLeft / Math.max(1, cTL);
  const avgTC = topCenter / Math.max(1, cTC);
  const avgTR = topRight / Math.max(1, cTR);
  const avgML = midLeft / Math.max(1, cML);
  const avgMR = midRight / Math.max(1, cMR);

  return (nx, ny) => {
    const topBlend = nx < 0.5
      ? avgTL * (1 - nx * 2) + avgTC * (nx * 2)
      : avgTC * (1 - (nx - 0.5) * 2) + avgTR * ((nx - 0.5) * 2);
    const sideAvg = avgML * (1 - nx) + avgMR * nx;
    const base = topBlend * (1 - Math.min(1, ny * 1.4)) + sideAvg * Math.min(1, ny * 1.4);
    const centerGlow = Math.max(0, 1 - Math.hypot(nx - 0.5, ny - 0.42) * 1.6) * 14;
    return base + centerGlow;
  };
}

function buildForegroundMask(data, w, h, sobel) {
  const n = w * h;
  const isBg = new Uint8Array(n);
  const visited = new Uint8Array(n);
  const queue = new Int32Array(n);
  let head = 0;
  let tail = 0;

  const expectedBg = sampleStudioBackgroundLuma(data, w, h);

  const isStudioLike = (x, y) => {
    const idx = y * w + x;
    const i = idx * 4;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    const bgEst = expectedBg(x / w, y / h);
    const edge = sobel[idx];

    if (chroma > 16) return false;
    if (edge > 18) return false;
    if (y > h * 0.54 && luma < 26) return false;
    if (luma > 90) return false;
    return Math.abs(luma - bgEst) < 26;
  };

  const pushIfBg = (x, y) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isStudioLike(x, y)) {
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) pushIfBg(x, 0);
  const sideMaxY = Math.floor(h * 0.80);
  for (let y = 0; y < sideMaxY; y++) {
    pushIfBg(0, y);
    pushIfBg(w - 1, y);
  }

  while (head < tail) {
    const cur = queue[head++];
    const cx = cur % w;
    const cy = (cur - cx) / w;
    pushIfBg(cx + 1, cy);
    pushIfBg(cx - 1, cy);
    pushIfBg(cx, cy + 1);
    pushIfBg(cx, cy - 1);
  }

  const fgMask = new Float32Array(n);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      if (isBg[idx]) {
        fgMask[idx] = 0;
        continue;
      }
      let bgNeighbors = 0;
      for (let dy = -3; dy <= 3; dy++) {
        for (let dx = -3; dx <= 3; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
            if (isBg[ny * w + nx]) bgNeighbors++;
          }
        }
      }
      fgMask[idx] = bgNeighbors > 0 ? Math.max(0.12, 1 - bgNeighbors / 30) : 1;
    }
  }
  return fgMask;
}

function ign(x, y) {
  const f = 52.9829189 * ((0.06711056 * x + 0.00583715 * y) % 1);
  return f - Math.floor(f);
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export async function generatePortraitParticles(imageUrl) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = reject;
    img.src = imageUrl;
  });

  const targetSize = 500;
  const aspect = img.width / img.height;
  const w = aspect >= 1 ? targetSize : Math.round(targetSize * aspect);
  const h = aspect >= 1 ? Math.round(targetSize / aspect) : targetSize;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;
  const n = w * h;

  const lumaBuf = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const o = i * 4;
    lumaBuf[i] = 0.299 * data[o] + 0.587 * data[o + 1] + 0.114 * data[o + 2];
  }

  const smoothBuf = new Float32Array(n);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      smoothBuf[i] = (
        lumaBuf[i - w - 1] + lumaBuf[i - w] + lumaBuf[i - w + 1] +
        lumaBuf[i - 1] + lumaBuf[i] * 2 + lumaBuf[i + 1] +
        lumaBuf[i + w - 1] + lumaBuf[i + w] + lumaBuf[i + w + 1]
      ) / 10;
    }
  }

  const sobel = new Float32Array(n);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const gx =
        -lumaBuf[i - w - 1] + lumaBuf[i - w + 1] +
        -2 * lumaBuf[i - 1] + 2 * lumaBuf[i + 1] +
        -lumaBuf[i + w - 1] + lumaBuf[i + w + 1];
      const gy =
        -lumaBuf[i - w - 1] - 2 * lumaBuf[i - w] - lumaBuf[i - w + 1] +
        lumaBuf[i + w - 1] + 2 * lumaBuf[i + w] + lumaBuf[i + w + 1];
      sobel[i] = Math.hypot(gx, gy) * 0.25;
    }
  }

  const fgMask = buildForegroundMask(data, w, h, sobel);

  let seed = 429137;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const particles = [];

  for (let y = 1; y < h - 1; y++) {
    const ny = y / h;
    const bottomFade = ny > 0.82 ? Math.max(0, 1 - (ny - 0.82) / 0.17) : 1;
    if (bottomFade <= 0.01) continue;

    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x;
      const mask = fgMask[idx];
      if (mask <= 0.05) continue;

      const nx = x / w;
      const rawLuma = lumaBuf[idx] / 255;
      const highPass = (lumaBuf[idx] - smoothBuf[idx]) / 255;

      const lifted = smoothstep(0.05, 0.72, rawLuma) * 0.82 + rawLuma * 0.26;
      const luma = Math.min(1, Math.max(0, lifted + highPass * 0.78));
      const edge = Math.min(1, sobel[idx] / 48);

      const faceDist = Math.hypot((nx - 0.5) * 1.45, (ny - 0.44) * 1.25);
      const isFaceCore = faceDist < 0.35;
      const isWhiteShirt = rawLuma > 0.54 && ny > 0.60 && Math.abs(nx - 0.5) < 0.23;

      let density = Math.pow(luma, 0.80) * 2.25 + edge * 0.9;
      if (isFaceCore) {
        const pupilKeep = rawLuma < 0.085 ? 0.22 : 1.0;
        density = (Math.pow(luma, 0.76) * 2.55 + edge * 1.08) * pupilKeep;
      } else if (ny > 0.60 && rawLuma < 0.16) {
        const shoulderFade = Math.max(0, 1 - Math.pow(Math.abs(nx - 0.5) * 2.15, 2.8));
        density = (0.06 + edge * 1.35) * shoulderFade;
      } else if (rawLuma < 0.24) {
        density = 0.28 + Math.pow(luma, 0.62) * 1.25 + edge * 1.45;
      }

      density *= mask * bottomFade;

      const threshold = ign(x, y);
      const whole = Math.floor(density);
      const frac = density - whole;
      const count = Math.min(3, whole + (frac > threshold ? 1 : 0));

      if (count === 0) continue;

      const headBulge = Math.max(0, 1 - Math.hypot((nx - 0.5) * 1.35, (ny - 0.43) * 1.1) * 1.15);
      const zBase = headBulge * 0.26 + rawLuma * 0.15 - 0.12;

      for (let k = 0; k < count; k++) {
        const jx = (rand() - 0.5) * 0.85;
        const jy = (rand() - 0.5) * 0.85;

        const wx = ((x + jx) / w - 0.5) * 1.14 * (w / h);
        const wy = (0.5 - (y + jy) / h) * 1.14;
        const wz = zBase + (rand() - 0.5) * 0.028;

        // Exact Annulo video palette: deep cool periwinkle-lavender -> bright icy lavender-white
        const highlight = smoothstep(0.50, 0.96, luma);
        const midLavR = 0.55;
        const midLavG = 0.49;
        const midLavB = 0.92;

        const hiR = 0.96;
        const hiG = 0.95;
        const hiB = 1.00;

        let r = midLavR * (1 - highlight) + hiR * highlight;
        let g = midLavG * (1 - highlight) + hiG * highlight;
        let b = midLavB * (1 - highlight) + hiB * highlight;

        // Subtle ambient iridescence near eyes/cheeks like the video's prismatic catchlights
        const eyeDistL = Math.hypot(nx - 0.425, ny - 0.415);
        const eyeDistR = Math.hypot(nx - 0.575, ny - 0.415);
        const eyeCatch = Math.max(0, 1 - Math.min(eyeDistL, eyeDistR) / 0.085);
        if (eyeCatch > 0.05 && luma > 0.35) {
          const tintPhase = (nx - 0.5) * 18.0 + (ny - 0.41) * 12.0;
          r = Math.min(1, r + Math.max(0, Math.sin(tintPhase)) * 0.26 * eyeCatch);
          g = Math.min(1, g + 0.08 * eyeCatch);
          b = Math.min(1, b + Math.max(0, -Math.sin(tintPhase)) * 0.24 * eyeCatch);
        }

        const alpha =
          (0.58 + luma * 0.40 + edge * 0.18) *
          (isWhiteShirt ? 0.98 : 1.0) *
          mask *
          bottomFade;

        const size = isFaceCore
          ? 0.65 + rand() * 0.48 + highlight * 0.28
          : 0.72 + rand() * 0.56 + highlight * 0.28;

        particles.push({
          x: wx,
          y: wy,
          z: wz,
          r: Math.min(1, r),
          g: Math.min(1, g),
          b: Math.min(1, b),
          alpha: Math.min(0.98, alpha),
          size,
          phase: rand() * Math.PI * 2,
          iconIndex: -1,
        });
      }
    }
  }

  return particles;
}

/**
 * Generates 7 dense, glowing lavender-violet volumetric 3D particle icons matching the video.
 */
export function generateOrbitingIconParticles() {
  const icons = [
    { id: 0, label: '@', cx: -0.68, cy: 0.30, cz: 0.08, scale: 0.108, draw: (ctx) => {
      ctx.font = '600 84px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('@', 64, 65);
    }},
    { id: 1, label: 'bars', cx: -0.40, cy: 0.38, cz: -0.05, scale: 0.098, draw: (ctx) => {
      ctx.fillRect(28, 68, 14, 32);
      ctx.fillRect(54, 38, 14, 62);
      ctx.fillRect(80, 52, 14, 48);
      ctx.beginPath();
      ctx.arc(61, 25, 7, 0, Math.PI * 2);
      ctx.fill();
    }},
    { id: 2, label: '#', cx: -0.80, cy: 0.04, cz: 0.12, scale: 0.118, draw: (ctx) => {
      ctx.font = '700 90px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('#', 64, 66);
    }},
    { id: 3, label: 'inf', cx: -0.82, cy: -0.22, cz: -0.04, scale: 0.122, draw: (ctx) => {
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(64, 64);
      ctx.bezierCurveTo(44, 35, 18, 38, 18, 64);
      ctx.bezierCurveTo(18, 90, 44, 93, 64, 64);
      ctx.bezierCurveTo(84, 35, 110, 38, 110, 64);
      ctx.bezierCurveTo(110, 90, 84, 93, 64, 64);
      ctx.stroke();
    }},
    { id: 4, label: '%', cx: 0.60, cy: 0.30, cz: 0.06, scale: 0.108, draw: (ctx) => {
      ctx.font = '700 84px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('%', 64, 66);
    }},
    { id: 5, label: 'tokens', cx: 0.78, cy: 0.04, cz: 0.1, scale: 0.112, draw: (ctx) => {
      ctx.font = '700 76px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('{}', 64, 66);
    }},
    { id: 6, label: 'search', cx: 0.72, cy: -0.19, cz: -0.02, scale: 0.112, draw: (ctx) => {
      ctx.lineWidth = 11.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(54, 54, 27, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(75, 75);
      ctx.lineTo(104, 104);
      ctx.stroke();
    }},
  ];

  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  let seed = 98765;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const particles = [];

  for (const icon of icons) {
    ctx.clearRect(0, 0, 128, 128);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#ffffff';
    icon.draw(ctx);

    const data = ctx.getImageData(0, 0, 128, 128).data;
    for (let y = 0; y < 128; y += 1) {
      for (let x = 0; x < 128; x += 1) {
        const alpha = data[(y * 128 + x) * 4 + 3] / 255;
        if (alpha < 0.25) continue;
        if (ign(x, y) > 0.88) continue;

        const layers = alpha > 0.72 ? 2 : 1;
        for (let l = 0; l < layers; l++) {
          const lx = ((x + (rand() - 0.5) * 1.1) / 128 - 0.5) * icon.scale * 2.25;
          const ly = (0.5 - (y + (rand() - 0.5) * 1.1) / 128) * icon.scale * 2.25;
          const lz = (l === 0 ? -0.016 : 0.016) + (rand() - 0.5) * 0.025;

          // Distinct cool lavender-violet icon hue matching the video's @, #, %, ∞ icons
          particles.push({
            x: lx,
            y: ly,
            z: lz,
            cx: icon.cx,
            cy: icon.cy,
            cz: icon.cz,
            r: 0.62 + rand() * 0.20,
            g: 0.56 + rand() * 0.20,
            b: 0.98,
            alpha: 0.88 + alpha * 0.12,
            size: 0.80 + rand() * 0.45,
            phase: rand() * Math.PI * 2,
            iconIndex: icon.id,
          });
        }
      }
    }
  }

  return particles;
}
