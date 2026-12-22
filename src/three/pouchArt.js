// The pouch artwork, redrawn as vector on a canvas so it stays sharp at any size. Follows the
// packaging mock-up: chocolate wrapper, crimped ends, gold-foil bear and wordmark, and a cream
// perforated stamp sticker. Each side is drawn twice: once in colour, once as a
// roughness/metalness map (green = roughness, blue = metalness, as three.js reads them), so the
// gold foil shines and the paper sticker stays matte.
import { BATCH, BRAND, INGREDIENTS, POUCH, PRODUCT } from '../config';
import { drawMascot, MASCOT_H, MASCOT_W } from '../brand/mascotPath';

// Fonts the artwork is drawn with. The canvases are redrawn once these are ready.
export const POUCH_FONTS = ['500 semi-expanded 40px Archivo', '400 40px Archivo', '400 40px "Courier Prime"'];

// Pouch proportions (scene units) and the artwork canvas (1024 design units wide).
export const POUCH_W = 1.24;
export const POUCH_L = 3.4;
export const CRIMP = 0.18; // sealed, ridged strip at each end
export const ART_W = 1024;
export const ART_H = Math.round((ART_W * POUCH_L) / POUCH_W); // keeps texels square
const CRIMP_PX = (CRIMP / POUCH_L) * ART_H;
const TEETH = 24; // depth of the zigzag cut at the very ends

// Back fin seal, as a fraction of the width (seen from behind, it sits left of centre).
export const FIN_U = 0.3;

const COLOR = {
  base: ['#3c2a21', '#34251d', '#2c1f18'],
  gold: '#c9a15f',
  goldSoft: '#dcc08a',
  cream: '#e7d8bc',
  sticker: '#efe9dc',
  ink: '#232c1f',
  red: '#c2372b',
};
// Roughness (G) / metalness (B). Wrapper: satin film. Foil: polished metal. Sticker: paper.
const RM = {
  base: 'rgb(0,118,0)',
  crimpHi: 'rgb(0,90,0)',
  crimpLo: 'rgb(0,150,0)',
  gold: 'rgb(0,105,255)',
  print: 'rgb(0,128,0)',
  sticker: 'rgb(0,235,0)',
};

const wide = (weight, px, stretch = 'semi-expanded') => `${weight} ${stretch} ${px}px Archivo, "Arial", sans-serif`;
const mono = (weight, px) => `${weight} ${px}px "Courier Prime", "Courier New", monospace`;

function spaced(ctx, px) {
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${px}px`;
}

// Fit a single line of text to a target width by scaling the font size.
function fitFont(ctx, text, fontAt, targetW, start = 100) {
  ctx.font = fontAt(start);
  const w = ctx.measureText(text).width;
  const size = (start * targetW) / Math.max(1, w);
  ctx.font = fontAt(size);
  return size;
}

function wrap(ctx, text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

let grain;
function grainTile() {
  if (grain) return grain;
  grain = document.createElement('canvas');
  grain.width = grain.height = 128;
  const g = grain.getContext('2d');
  const img = g.createImageData(128, 128);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return grain;
}

// --- Shared wrapper: base film, crimped ends and the zigzag cut -----------------------------

function drawWrapper(ctx, map) {
  const W = ART_W, H = ART_H;
  ctx.clearRect(0, 0, W, H);
  if (map) {
    ctx.fillStyle = RM.base;
    ctx.fillRect(0, 0, W, H);
  } else {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, COLOR.base[0]); bg.addColorStop(0.5, COLOR.base[1]); bg.addColorStop(1, COLOR.base[2]);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 0.05;
    ctx.fillStyle = ctx.createPattern(grainTile(), 'repeat');
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 1;
  }

  // Crimp ridges: fine horizontal heat-seal lines at both ends
  for (const [y0, dir] of [[0, 1], [H, -1]]) {
    for (let i = 0; i < CRIMP_PX; i += 13) {
      const y = dir > 0 ? y0 + i : y0 - i - 13;
      ctx.fillStyle = map ? RM.crimpHi : 'rgba(255,236,210,0.07)';
      ctx.fillRect(0, y, W, 5);
      ctx.fillStyle = map ? RM.crimpLo : 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, y + 6, W, 3);
    }
    // Seal boundary line
    ctx.fillStyle = map ? RM.crimpLo : 'rgba(0,0,0,0.35)';
    ctx.fillRect(0, dir > 0 ? CRIMP_PX : H - CRIMP_PX - 3, W, 3);
  }

  // Zigzag cut at both ends (transparent; the material uses alphaTest)
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  const period = 30;
  for (const [edge, dir] of [[0, 1], [H, -1]]) {
    ctx.beginPath();
    ctx.moveTo(0, edge);
    for (let x = 0; x <= W + period; x += period) {
      ctx.lineTo(x + period / 2, edge + dir * TEETH);
      ctx.lineTo(x + period, edge);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// --- Stamp sticker (front) ---------------------------------------------------------------

function drawSeal(ctx, cx, cy, r, map) {
  const ink = map ? RM.sticker : COLOR.ink;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2); ctx.stroke();
  if (map) return;
  // Circular text around the ring
  const text = `${BRAND.toUpperCase()} · ${PRODUCT.toUpperCase()} · `;
  ctx.fillStyle = ink;
  ctx.font = wide(500, r * 0.15);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  spaced(ctx, 0);
  const chars = [...text];
  const step = (Math.PI * 2) / chars.length;
  chars.forEach((ch, i) => {
    const a = -Math.PI / 2 + i * step;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  });
  const mh = r * 1.0;
  drawMascot(ctx, cx - (mh * MASCOT_W) / MASCOT_H / 2, cy - mh / 2, mh, ink);
}

function drawSticker(ctx, x, y, w, h, map) {
  // Paper with perforated edges: the holes are painted in the wrapper colour.
  ctx.fillStyle = map ? RM.sticker : COLOR.sticker;
  ctx.fillRect(x, y, w, h);
  const r = 8, gap = 24;
  ctx.fillStyle = map ? RM.base : COLOR.base[1];
  const holes = (x0, y0, x1, y1) => {
    const len = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.round(len / gap);
    for (let i = 0; i <= n; i++) {
      ctx.beginPath();
      ctx.arc(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, r, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  holes(x, y, x + w, y); holes(x, y + h, x + w, y + h);
  holes(x, y, x, y + h); holes(x + w, y, x + w, y + h);
  if (map) return;

  const m = 34;
  const L = x + m, R = x + w - m;
  const ink = COLOR.ink;
  const line = (yy) => { ctx.fillStyle = ink; ctx.fillRect(L, yy, R - L, 2); };
  const vline = (xx, y0, y1) => { ctx.fillStyle = ink; ctx.fillRect(xx, y0, 2, y1 - y0); };
  const split = x + w * 0.69;

  ctx.fillStyle = ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // Row 1: wordmark | batch number
  const r1 = y + m + 6, r1b = y + m + 96;
  spaced(ctx, 5);
  fitFont(ctx, BRAND.toUpperCase(), (s) => wide(400, s), split - L - 28);
  ctx.fillText(BRAND.toUpperCase(), L, r1 + 66);
  vline(split, r1 - 6, r1b);
  spaced(ctx, 2);
  ctx.font = wide(400, 17);
  ctx.fillText('BATCH', split + 18, r1 + 34);
  ctx.fillText('NO.', split + 18, r1 + 56);
  spaced(ctx, 0);
  ctx.fillStyle = COLOR.red;
  ctx.font = mono(400, 46);
  ctx.textAlign = 'right';
  ctx.fillText(BATCH, R, r1 + 60);
  ctx.textAlign = 'left';
  line(r1b);

  // Row 2: size
  ctx.fillStyle = ink;
  spaced(ctx, 4);
  ctx.font = wide(400, 28);
  ctx.fillText(POUCH.size.toUpperCase(), L, r1b + 46);
  line(r1b + 68);

  // Row 3: ingredient count | storage
  const r3 = r1b + 68;
  ctx.font = wide(400, 50, 'normal');
  spaced(ctx, 0);
  ctx.fillText(String(INGREDIENTS.length), L, r3 + 64);
  spaced(ctx, 4);
  ctx.font = wide(400, 26);
  ctx.fillText('INGREDIENTS', L + 52, r3 + 60);
  vline(split, r3, r3 + 92);
  ctx.fillText(POUCH.storage.replace(' ', ''), split + 22, r3 + 60);
  line(r3 + 92);

  // Ingredient list and the seal
  const r4 = r3 + 92;
  ctx.font = wide(600, 17);
  spaced(ctx, 1.5);
  ctx.fillText('INGREDIENTS', L, r4 + 38);
  ctx.font = wide(500, 16.5);
  spaced(ctx, 0.6);
  const list = `${INGREDIENTS.map((i) => i.name.toUpperCase()).join(', ')}.`;
  wrap(ctx, list, w * 0.6).forEach((ln, i) => ctx.fillText(ln, L, r4 + 66 + i * 23));
  line(y + h - m);
  drawSeal(ctx, x + w * 0.83, r4 + (y + h - m - r4) / 2 + 2, 62, false);
  spaced(ctx, 0);
}

// --- Front ------------------------------------------------------------------------------

export function drawFront(ctx, map = false) {
  const W = ART_W, H = ART_H;
  drawWrapper(ctx, map);
  const gold = map ? RM.gold : COLOR.gold;

  // Bear, gold foil
  const bh = 400;
  drawMascot(ctx, W / 2 - (bh * MASCOT_W) / MASCOT_H / 2, H * 0.135, bh, gold);

  // Wordmark and descriptor
  ctx.fillStyle = gold;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  spaced(ctx, 6);
  fitFont(ctx, BRAND.toUpperCase(), (s) => wide(500, s), W * 0.7);
  ctx.fillText(BRAND.toUpperCase(), W / 2 + 3, H * 0.312);
  spaced(ctx, 9);
  ctx.font = wide(600, 34);
  ctx.fillText(PRODUCT.toUpperCase(), W / 2 + 4, H * 0.348);
  spaced(ctx, 0);
  ctx.fillRect(W / 2 - 34, H * 0.383, 68, 4);

  drawSticker(ctx, W * 0.15, H * 0.71, W * 0.7, H * 0.18, map);
}

// --- Back -------------------------------------------------------------------------------

function drawFin(ctx, map) {
  const W = ART_W, H = ART_H;
  const cx = W * FIN_U, half = W * 0.035;
  for (let i = -3; i <= 3; i++) {
    const x = cx + (i / 3) * half;
    ctx.fillStyle = map ? (i % 2 ? RM.crimpHi : RM.crimpLo) : i % 2 ? 'rgba(255,236,210,0.08)' : 'rgba(0,0,0,0.28)';
    ctx.fillRect(x - 2, 0, i % 2 ? 4 : 3, H);
  }
}

function recycleIcon(ctx, cx, cy, s) {
  ctx.lineWidth = s * 0.09;
  ctx.lineJoin = 'round';
  for (let i = 0; i < 3; i++) {
    const a0 = -Math.PI / 2 + (i * Math.PI * 2) / 3 + 0.35;
    const a1 = a0 + (Math.PI * 2) / 3 - 0.7;
    ctx.beginPath();
    ctx.arc(cx, cy, s * 0.42, a0, a1);
    ctx.stroke();
    const ax = cx + Math.cos(a1) * s * 0.42, ay = cy + Math.sin(a1) * s * 0.42;
    const t = a1 + Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(ax + Math.cos(t) * s * 0.16, ay + Math.sin(t) * s * 0.16);
    ctx.lineTo(ax + Math.cos(t + 2.3) * s * 0.13, ay + Math.sin(t + 2.3) * s * 0.13);
    ctx.lineTo(ax + Math.cos(t - 2.3) * s * 0.13, ay + Math.sin(t - 2.3) * s * 0.13);
    ctx.closePath();
    ctx.fill();
  }
}

function binIcon(ctx, cx, cy, s) {
  ctx.lineWidth = s * 0.08;
  ctx.strokeRect(cx - s * 0.28, cy - s * 0.18, s * 0.56, s * 0.6);
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.38, cy - s * 0.26); ctx.lineTo(cx + s * 0.38, cy - s * 0.26);
  ctx.moveTo(cx - s * 0.1, cy - s * 0.36); ctx.lineTo(cx + s * 0.1, cy - s * 0.36);
  for (const dx of [-0.12, 0, 0.12]) { ctx.moveTo(cx + dx * s, cy - s * 0.06); ctx.lineTo(cx + dx * s, cy + s * 0.32); }
  ctx.stroke();
}

function leafIcon(ctx, cx, cy, s) {
  ctx.lineWidth = s * 0.08;
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.4, cy + s * 0.4);
  ctx.quadraticCurveTo(cx - s * 0.45, cy - s * 0.4, cx + s * 0.42, cy - s * 0.42);
  ctx.quadraticCurveTo(cx + s * 0.4, cy + s * 0.42, cx - s * 0.4, cy + s * 0.4);
  ctx.moveTo(cx - s * 0.4, cy + s * 0.4);
  ctx.lineTo(cx + s * 0.15, cy - s * 0.15);
  ctx.stroke();
}

export function drawBack(ctx, map = false) {
  const W = ART_W, H = ART_H;
  drawWrapper(ctx, map);
  drawFin(ctx, map);

  const gold = map ? RM.gold : COLOR.gold;
  const print = map ? RM.print : COLOR.cream;
  const x0 = W * 0.41, colW = W * 0.47, cx = x0 + colW / 2;

  // Bear head only (the mascot clipped above the bar it carries)
  const bh = 470, bw = (bh * MASCOT_W) / MASCOT_H;
  ctx.save();
  ctx.beginPath();
  ctx.rect(cx - bw, H * 0.12, bw * 2, bh * 0.352);
  ctx.clip();
  drawMascot(ctx, cx - bw / 2, H * 0.12, bh, gold);
  ctx.restore();

  ctx.fillStyle = gold;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  spaced(ctx, 2);
  fitFont(ctx, BRAND, (s) => wide(400, s), colW * 0.92);
  ctx.fillText(BRAND, cx, H * 0.228);
  spaced(ctx, 6);
  ctx.font = wide(600, 24);
  ctx.fillText(PRODUCT.toUpperCase(), cx + 3, H * 0.252);
  spaced(ctx, 0);
  ctx.fillRect(cx - 26, H * 0.272, 52, 3);

  // Left-aligned copy column
  ctx.textAlign = 'left';
  ctx.fillStyle = print;
  ctx.font = wide(400, 27, 'normal');
  let y = H * 0.322;
  wrap(ctx, POUCH.blurb, colW).forEach((ln) => { ctx.fillText(ln, x0, y); y += 40; });
  y += 40;
  ctx.fillRect(x0, y, colW * 0.82, 2);
  y += 64;

  ctx.fillStyle = map ? RM.gold : COLOR.goldSoft;
  spaced(ctx, 2);
  ctx.font = wide(700, 24);
  ctx.fillText('INGREDIENTS:', x0, y);
  spaced(ctx, 0);
  y += 40;
  ctx.fillStyle = print;
  ctx.font = wide(400, 25, 'normal');
  INGREDIENTS.forEach((ing, i) => {
    ctx.fillText(`${ing.name}${i < INGREDIENTS.length - 1 ? ',' : '.'}`, x0, y);
    y += 38;
  });

  y += 70;
  ctx.strokeStyle = print;
  ctx.fillStyle = print;
  leafIcon(ctx, x0 + 22, y, 42);
  y += 64;
  spaced(ctx, 2);
  ctx.font = wide(600, 20);
  ctx.fillText('MADE WITH', x0, y);
  ctx.fillText('FINEST INGREDIENTS', x0, y + 28);
  y += 120;
  ctx.font = wide(600, 22);
  ctx.fillText(`STORE AT ${POUCH.storage}`, x0, y);
  y += 60;
  ctx.fillText(`NET QUANTITY: ${POUCH.size}`, x0, y);
  spaced(ctx, 0);

  // Batch panel (cream, where a barcode would go once there is a real one)
  y += 70;
  const ph = 170;
  ctx.fillStyle = map ? RM.sticker : COLOR.sticker;
  ctx.fillRect(x0, y, colW * 0.82, ph);
  if (!map) {
    ctx.fillStyle = COLOR.ink;
    spaced(ctx, 2);
    ctx.font = wide(500, 18);
    ctx.fillText('BATCH NO.', x0 + 24, y + 44);
    ctx.font = wide(500, 16);
    ctx.fillText('SIMPLYNOGH.COM', x0 + 24, y + ph - 26);
    spaced(ctx, 0);
    ctx.fillStyle = COLOR.red;
    ctx.font = mono(400, 64);
    ctx.textAlign = 'right';
    ctx.fillText(BATCH, x0 + colW * 0.82 - 24, y + 78);
    ctx.textAlign = 'left';
  }

  // Recycling marks
  y += ph + 120;
  ctx.strokeStyle = print;
  ctx.fillStyle = print;
  recycleIcon(ctx, x0 + 40, y, 58);
  binIcon(ctx, x0 + colW * 0.56, y, 58);
  spaced(ctx, 1.5);
  ctx.font = wide(600, 15);
  ctx.textAlign = 'center';
  ctx.fillText('PLEASE', x0 + 40, y + 60);
  ctx.fillText('RECYCLE', x0 + 40, y + 80);
  ctx.fillText('KEEP YOUR', x0 + colW * 0.56, y + 60);
  ctx.fillText('CITY CLEAN', x0 + colW * 0.56, y + 80);
  spaced(ctx, 0);
}
