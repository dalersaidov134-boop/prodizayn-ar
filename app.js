import * as THREE from 'three';
import { Font } from 'three/addons/loaders/FontLoader.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';

const $ = id => document.getElementById(id);
const mv = $('mv');
const V2 = THREE.Vector2, V3 = THREE.Vector3;
const MSM = THREE.MeshStandardMaterial;
const BLACK = new THREE.Color(0x000000);

/* ---------------- ma'lumotlar ---------------- */
const LISTS = {
  COLORS: [['Oq','#ffffff'],['Qora','#151515'],['Kulrang','#8a8f96'],['Kumush','#c0c4c9'],['Oltin','#c9a227'],['Qizil','#d0161e'],["To'q sariq",'#f06a0f'],['Sariq','#ffd400'],['Yashil','#14a24a'],["Ko'k",'#1e5bd8'],['Moviy','#21b5e8'],['Binafsha','#7a2bd1'],['Pushti','#ff3d8b'],['Jigarrang','#5b3a24']],
  GLOWS: [['Sovuq oq','#eaf4ff'],['Iliq oq','#ffd58a'],['Sariq','#ffb300'],['Qizil','#ff2a2a'],["Ko'k",'#2f6bff'],['Moviy','#27e1ff'],['Yashil','#2bff88'],['Pushti','#ff3fb0'],['Binafsha','#a24bff']],
  METALS: [['Kumush','#d9dde2'],['Oltin','#d4af37'],['Mis','#c27a4a'],['Qora metall','#2b2b2e']],
};
const FONTS = { montserrat:'Montserrat — qalin', russo:'Russo One — keng', oswald:'Oswald — tor', ptserif:'PT Serif — serifli', pacifico:'Pacifico — yozma', comfortaa:'Comfortaa — yumaloq', marck:'Marck Script — yozma' };
const PRODUCT_FONTS = {
  letters: ['montserrat','russo','oswald','ptserif','pacifico','comfortaa'],
  neon: ['comfortaa','marck','pacifico','oswald'],
  box: ['montserrat','russo','oswald','ptserif','pacifico','comfortaa','marck'],
};
const NUMERIC = ['height','line2','depth','logoSize','tube','boxSize','boxW','boxH','boxDepth'];

const S = {
  product: 'letters', night: false,
  text: 'PRODIZAYN', font: 'montserrat', height: 40, line2: 60,
  style: 'face', face: '#ffffff', side: '#151515', glow: '#eaf4ff', metal: '#d9dde2', depth: 8,
  panel: 'none', panelColor: '#151515', mount: 'wall',
  logo: null, logoPos: 'left', logoSize: 100,
  neonText: 'Neon', neonFont: 'marck', c1: '#ff3fb0', c2: '#27e1ff', iconColor: '#27e1ff', tube: 8, base: 'shape', frame: 'no', frameColor: '#2f6bff',
  boxText: 'YOUR\nBRAND', boxFont: 'montserrat', boxShape: 'circle', boxSize: 60, boxW: 120, boxH: 60, boxDepth: 10,
  boxMount: 'konsol2', boxBg: '#ffffff', boxFg: '#1e5bd8', boxRim: '#151515', boxImg: null, boxImgMode: 'logo', boxSideImg: null,
};
const TEXT_KEY = { letters: 'text', neon: 'neonText', box: 'boxText' };
const FONT_KEY = { letters: 'font', neon: 'neonFont', box: 'boxFont' };

const PRESETS = {
  letters: [
    ["Oq yorug'", '#ffffff', { style:'face', face:'#ffffff', side:'#151515', font:'montserrat', panel:'none' }],
    ['Qora + iliq nur', '#ffb300', { style:'halo', face:'#151515', side:'#151515', glow:'#ffb300', font:'montserrat', panel:'none' }],
    ['Kontr-ajur panelda', '#eaf4ff', { style:'halo', face:'#2a2f38', side:'#2a2f38', glow:'#eaf4ff', font:'russo', panel:'rect', panelColor:'#8a8f96' }],
    ["Qora yuz, oq bort", '#eaf4ff', { style:'side', face:'#151515', glow:'#eaf4ff', font:'russo', panel:'none' }],
    ["Qizil, oq bort", '#d0161e', { style:'side', face:'#d0161e', glow:'#eaf4ff', font:'montserrat', panel:'rect', panelColor:'#ffffff' }],
    ['Yozma kontr-ajur', '#eaf4ff', { style:'halo', face:'#151515', side:'#151515', glow:'#eaf4ff', font:'pacifico', panel:'rect', panelColor:'#ffffff' }],
    ['Kulrang, iliq nur', '#ffd58a', { style:'halo', face:'#8a8f96', side:'#8a8f96', glow:'#ffd58a', font:'montserrat', panel:'none' }],
    ["To'liq yorug'", '#7fe8ff', { style:'full', face:'#7fe8ff', font:'ptserif', panel:'rect', panelColor:'#151515' }],
    ['Rangli, panelda', '#f06a0f', { style:'flat', face:'#f06a0f', side:'#151515', font:'montserrat', panel:'round', panelColor:'#c0c4c9' }],
    ['Metall kumush', '#d9dde2', { style:'metal', metal:'#d9dde2', font:'ptserif', panel:'none' }],
    ['Serif, iliq nur', '#ffd58a', { style:'halo', face:'#5b3a24', side:'#5b3a24', glow:'#ffd58a', font:'ptserif', panel:'rect', panelColor:'#e8dccb' }],
    ['Qora panelda oq', '#ffffff', { style:'flat', face:'#ffffff', side:'#ffffff', font:'comfortaa', panel:'rect', panelColor:'#151515' }],
  ],
  neon: [
    ['Pushti yozma', '#ff3fb0', { neonFont:'marck', c1:'#ff3fb0', c2:'#ff3fb0', frame:'no', base:'shape' }],
    ['Qizil yozma', '#ff2a2a', { neonFont:'marck', c1:'#ff2a2a', c2:'#ff2a2a', frame:'no', base:'shape' }],
    ['Iliq oq', '#ffd58a', { neonFont:'comfortaa', c1:'#ffd58a', c2:'#ffd58a', frame:'no', base:'rect' }],
    ['Ikki rang', '#2bff88', { neonFont:'comfortaa', c1:'#2bff88', c2:'#eaf4ff', iconColor:'#eaf4ff', frame:'no', base:'rect' }],
    ['Qora korobda', '#eaf4ff', { neonFont:'comfortaa', c1:'#eaf4ff', c2:'#eaf4ff', iconColor:'#ffb300', frame:'no', base:'box' }],
    ['Ramkali', '#2f6bff', { neonFont:'comfortaa', c1:'#ff2a2a', c2:'#ff2a2a', frame:'yes', frameColor:'#2f6bff', base:'none' }],
  ],
  box: [
    ["Oq fon, ko'k yozuv", '#1e5bd8', { boxBg:'#ffffff', boxFg:'#1e5bd8', boxRim:'#151515', boxShape:'circle' }],
    ['Qora fon, oq yozuv', '#151515', { boxBg:'#151515', boxFg:'#ffffff', boxRim:'#151515', boxShape:'circle' }],
    ['Iliq, kumush bort', '#ffe9c7', { boxBg:'#fff1dc', boxFg:'#151515', boxRim:'#c0c4c9', boxShape:'circle', boxMount:'konsol2' }],
    ['Qizil kvadrat', '#d0161e', { boxBg:'#d0161e', boxFg:'#ffffff', boxRim:'#c0c4c9', boxShape:'square' }],
    ["Oq to'rtburchak", '#ffffff', { boxBg:'#ffffff', boxFg:'#151515', boxRim:'#c0c4c9', boxShape:'rect' }],
    ['Kub', '#fff8ec', { boxBg:'#fff8ec', boxFg:'#151515', boxRim:'#ffffff', boxShape:'cube', boxMount:'konsol2' }],
  ],
};

/* ---------------- shriftlar ---------------- */
const fontCache = {};
function getFont(id) {
  return fontCache[id] ||= fetch(`fonts/${id}.json`).then(r => r.json()).then(j => {
    const f = new Font(j);
    const b = shapesBB(f.generateShapes('H', 1));
    f.cap = b.maxY - b.minY;
    return f;
  });
}
const SUBR = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-024F,U+0259,U+1E00-1EFF,U+20A0-20CF,U+2C60-2C7F,U+A720-A7FF',
  cyrillic: 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116',
  'cyrillic-ext': 'U+0460-052F,U+1C80-1C88,U+2DE0-2DFF,U+A640-A69F',
};
const cssCache = {};
async function cssFont(id) {
  cssCache[id] ||= Promise.all(Object.entries(SUBR).map(async ([s, r]) => {
    try { const ff = new FontFace('PZ_' + id, `url(fonts/${id}-${s}.woff)`, { unicodeRange: r }); await ff.load(); document.fonts.add(ff); } catch (e) {}
  }));
  await cssCache[id];
  return 'PZ_' + id;
}
const FALLBACK = { 'қ':'к','Қ':'К','ғ':'г','Ғ':'Г','ҳ':'х','Ҳ':'Х','ў':'у','Ў':'У' };
function fixText(str, font) {
  str = str.replace(/[ʻʼ‘’`´]/g, "'");
  const gl = font.data.glyphs;
  return [...str].map(c => (c === ' ' || c === '\n' || gl[c]) ? c : (FALLBACK[c] && gl[FALLBACK[c]]) ? FALLBACK[c] : gl[c.toUpperCase()] ? c.toUpperCase() : c).join('');
}
function textLines(str, max) {
  const l = str.split('\n').map(s => s.trim()).filter(Boolean).slice(0, max);
  return l.length ? l : ['A'];
}

/* ---------------- geometriya yordamchilari ---------------- */
function newBB() { return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity }; }
function addPt(b, x, y) { if (x < b.minX) b.minX = x; if (y < b.minY) b.minY = y; if (x > b.maxX) b.maxX = x; if (y > b.maxY) b.maxY = y; }
function shapesBB(shapes, b = newBB()) { for (const s of shapes) for (const p of s.getPoints(4)) addPt(b, p.x, p.y); return b; }
function ptsBB(lines, b = newBB(), pad = 0) { for (const l of lines) for (const p of l) { addPt(b, p.x - pad, p.y - pad); addPt(b, p.x + pad, p.y + pad); } return b; }
function xformShapes(shapes, f, seg = 8) {
  return shapes.map(sh => {
    const { shape, holes } = sh.extractPoints(seg);
    const s = new THREE.Shape(shape.map(f));
    s.holes = holes.map(h => new THREE.Path(h.map(f)));
    return s;
  });
}
function roundRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function lighten(c, t) { return new THREE.Color(c).lerp(new THREE.Color(0xffffff), t); }
function box(w, h, d, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; }

// Matn qatorlarini markazlab, pastdan tepaga joylash
function layoutLines(font, lines, capH, line2pct) {
  const gap = capH * 0.38, out = [];
  let cursor = 0;
  for (let i = lines.length - 1; i >= 0; i--) {
    const h = i === 0 ? capH : capH * line2pct / 100;
    const sh = font.generateShapes(lines[i], h / font.cap);
    const b = shapesBB(sh);
    const dx = -(b.minX + b.maxX) / 2, dy = cursor;
    out.unshift({ line: i, shapes: xformShapes(sh, p => new V2(p.x + dx, p.y + dy)) });
    cursor += h + gap;
  }
  return out;
}

/* ---------------- yorug'lik (glow) teksturasi ---------------- */
// items: [{shapes?, lines?: [[V2..]], closed?, lineW?, color}]
function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
// Har qanday brauzerda ishlaydigan blur: kichraytirib-kattalashtirish
function blurCanvas(src, r) {
  const steps = Math.max(0, Math.round(Math.log2(Math.max(1, r / 1.2))));
  const chain = [src];
  for (let i = 0; i < steps; i++) {
    const p = chain[chain.length - 1], n = mkCanvas(p.width / 2, p.height / 2);
    const g = n.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(p, 0, 0, n.width, n.height);
    chain.push(n);
  }
  let c = chain[chain.length - 1];
  for (let i = chain.length - 2; i >= 0; i--) {
    const n = mkCanvas(chain[i].width, chain[i].height);
    const g = n.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, n.width, n.height);
    c = n;
  }
  return c;
}
function glowPlane(items, bb, blur, z, passes = 2, strength = 1, spread = 0) {
  const m = blur * 2.2;
  const W = bb.maxX - bb.minX + 2 * m, H = bb.maxY - bb.minY + 2 * m;
  const ppm = Math.min(1024 / W, 1024 / H);
  const base = mkCanvas(W * ppm, H * ppm);
  const g = base.getContext('2d');
  const X = x => (x - bb.minX + m) * ppm, Y = y => (bb.maxY + m - y) * ppm;
  g.lineCap = g.lineJoin = 'round';
  for (const it of items) {
    g.fillStyle = g.strokeStyle = it.color;
    if (it.shapes) {
      g.beginPath();
      for (const s of it.shapes) {
        const { shape, holes } = s.extractPoints(6);
        for (const poly of [shape, ...holes]) { poly.forEach((p, i) => i ? g.lineTo(X(p.x), Y(p.y)) : g.moveTo(X(p.x), Y(p.y))); g.closePath(); }
      }
      g.fill('evenodd');
      if (spread > 0) { g.lineWidth = spread * ppm; g.stroke(); }
    }
    if (it.lines) {
      g.lineWidth = Math.max(1, (it.lineW + spread) * ppm);
      for (const l of it.lines) {
        g.beginPath(); l.forEach((p, i) => i ? g.lineTo(X(p.x), Y(p.y)) : g.moveTo(X(p.x), Y(p.y)));
        if (it.closed) g.closePath();
        g.stroke();
      }
    }
  }
  const out = mkCanvas(base.width, base.height);
  const o = out.getContext('2d');
  const layers = [[1, 1], [0.45, 1], [0.18, 1]].slice(0, Math.max(1, passes));
  for (const [rk, a] of layers) { o.globalAlpha = Math.min(1, a * strength); o.drawImage(blurCanvas(base, blur * ppm * rk), 0, 0); }
  const tex = new THREE.CanvasTexture(out); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new MSM({ color: 0xffffff, map: tex, emissive: 0xffffff, emissiveMap: tex, transparent: true, depthWrite: false, roughness: 1, metalness: 0 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H), mat);
  mesh.position.set(bb.minX - m + W / 2, bb.minY - m + H / 2, z);
  mesh.userData.glow = true;
  return mesh;
}

/* ---------------- logo va ikonkalar ---------------- */
let ICONS = null;
const iconsReady = fetch('icons.json').then(r => r.json()).then(j => (ICONS = j));

function parseSVG(text, { strokes = true } = {}) {
  text = text.replace(/currentColor/g, '#000000');
  const data = new SVGLoader().parse(text);
  const fills = [], lines = [];
  for (const p of data.paths) {
    const st = p.userData.style || {};
    const op = (st.opacity ?? 1) * (st.fillOpacity ?? 1);
    if (st.fill && st.fill !== 'none' && op > 0.05) {
      const shapes = SVGLoader.createShapes(p);
      if (shapes.length) fills.push({ shapes, color: '#' + p.color.getHexString() });
    }
    if (strokes && st.stroke && st.stroke !== 'none' && (st.strokeOpacity ?? 1) > 0.05) {
      for (const sp of p.subPaths) {
        const pts = sp.getPoints(12);
        if (pts.length > 1) lines.push({ pts, closed: pts[0].distanceTo(pts[pts.length - 1]) < 1e-3 });
      }
    }
  }
  const bb = newBB();
  for (const f of fills) shapesBB(f.shapes, bb);
  ptsBB(lines.map(l => l.pts), bb);
  if (!isFinite(bb.minX)) return null;
  return { fills, lines, bb };
}

const iconCache = {};
async function iconLogo(name, variant) {
  await iconsReady;
  const ic = ICONS[name]; if (!ic) return null;
  const svg = variant === 'f' ? ic.f : ic.o;
  if (!svg) return null;
  return iconCache[name + variant] ||= parseSVG(svg);
}
async function currentLogo(variant) {
  if (!S.logo) return null;
  if (S.logo.kind === 'icon') return iconLogo(S.logo.name, variant === 'f' ? (ICONS?.[S.logo.name]?.f ? 'f' : 'o') : 'o');
  return S.logo.data;
}
// Logoni dunyo koordinatalariga: balandlik targetH, markaz (cx, cy). SVG'da y pastga qarab.
function placeLogo(logo, targetH, cx, cy) {
  const b = logo.bb, s = targetH / Math.max(1e-6, b.maxY - b.minY);
  const mx = (b.minX + b.maxX) / 2, my = (b.minY + b.maxY) / 2;
  const f = p => new V2((p.x - mx) * s + cx, (my - p.y) * s + cy);
  return {
    fills: logo.fills.map(F => ({ color: F.color, shapes: xformShapes(F.shapes, f, 10) })),
    lines: logo.lines.map(L => ({ closed: L.closed, pts: L.pts.map(f) })),
  };
}
function logoAspect(logo) { const b = logo.bb; return (b.maxX - b.minX) / Math.max(1e-6, b.maxY - b.minY); }

function loadImage(file) {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
}
async function traceRaster(file) {
  const img = await loadImage(file);
  const sc = Math.min(1, 420 / Math.max(img.width, img.height));
  const w = Math.max(4, Math.round(img.width * sc)), h = Math.max(4, Math.round(img.height * sc));
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h);
  const imgd = g.getImageData(0, 0, w, h);
  // fon rangi: burchaklar
  const px = (x, y) => { const i = (y * w + x) * 4; return imgd.data.slice(i, i + 4); };
  const corners = [px(0, 0), px(w - 1, 0), px(0, h - 1), px(w - 1, h - 1)];
  const bg = corners[0];
  const svg = window.ImageTracer.imagedataToSVG(imgd, { numberofcolors: 4, colorsampling: 2, ltres: 1, qtres: 1, pathomit: 16, blurradius: 0, roundcoords: 1, viewbox: true, desc: false, strokewidth: 0 });
  const logo = parseSVG(svg, { strokes: false });
  if (!logo) return null;
  const transparentBg = bg[3] < 40;
  logo.fills = logo.fills.filter(f => {
    if (transparentBg) return true;
    const c = new THREE.Color(f.color);
    const d = Math.abs(c.r * 255 - bg[0]) + Math.abs(c.g * 255 - bg[1]) + Math.abs(c.b * 255 - bg[2]);
    return d > 60;
  });
  if (!logo.fills.length) return null;
  logo.bb = newBB(); for (const f of logo.fills) shapesBB(f.shapes, logo.bb);
  return logo;
}

/* ---------------- 3D HARFLAR ---------------- */
function letterMats(faceColor, { isIcon = false } = {}) {
  const n = S.night, st = S.style, fc = new THREE.Color(faceColor);
  let face, side;
  if (st === 'metal') {
    const m = new THREE.Color(S.metal);
    face = new MSM({ color: m, metalness: 1, roughness: 0.22 });
    side = new MSM({ color: m, metalness: 1, roughness: 0.38 });
  } else if (st === 'face') {
    face = new MSM({ color: fc, roughness: 0.35, emissive: n ? fc : BLACK });
    side = new MSM({ color: new THREE.Color(S.side), roughness: 0.45, metalness: 0.3 });
  } else if (st === 'halo') {
    face = new MSM({ color: fc, roughness: 0.55, metalness: 0.15 });
    side = new MSM({ color: new THREE.Color(S.side), roughness: 0.5, metalness: 0.25 });
  } else if (st === 'side') {
    const gc = new THREE.Color(S.glow);
    face = new MSM({ color: fc, roughness: 0.4 });
    side = new MSM({ color: n ? lighten(gc, 0.4) : new THREE.Color('#f3f3f3'), roughness: 0.35, emissive: n ? gc : BLACK });
  } else if (st === 'full') {
    const c = n ? lighten(fc, 0.35) : lighten(fc, 0.15);
    face = new MSM({ color: c, roughness: 0.3, emissive: n ? fc : BLACK });
    side = new MSM({ color: c, roughness: 0.3, emissive: n ? fc.clone().multiplyScalar(0.8) : BLACK });
  } else {
    face = new MSM({ color: fc, roughness: 0.45 });
    side = new MSM({ color: new THREE.Color(S.side), roughness: 0.5, metalness: 0.2 });
  }
  return [face, side];
}

async function buildLetters() {
  const font = await getFont(S.font);
  const H = S.height / 100;
  const lines = textLines(fixText(S.text, font), 2);
  const parts = layoutLines(font, lines, H, S.line2).map(l => ({ shapes: l.shapes, color: S.face }));
  let bb = newBB(); parts.forEach(p => shapesBB(p.shapes, bb));

  const logo = await currentLogo('f');
  if (logo) {
    const blockH = bb.maxY - bb.minY;
    let placed;
    if (S.logoPos === 'left') {
      const lh = Math.max(blockH, H) * S.logoSize / 100, lw = lh * logoAspect(logo);
      placed = placeLogo(logo, lh, bb.minX - H * 0.3 - lw / 2, (bb.minY + bb.maxY) / 2);
    } else {
      const lh = H * 1.3 * S.logoSize / 100;
      placed = placeLogo(logo, lh, 0, bb.maxY + H * 0.35 + lh / 2);
    }
    const own = S.logo.kind !== 'icon';
    for (const f of placed.fills) { parts.push({ shapes: f.shapes, color: own ? f.color : S.face }); shapesBB(f.shapes, bb); }
  }

  const g = new THREE.Group();
  const D = S.depth / 100, bT = 0.003;
  const bevel = S.style === 'metal' ? 0.002 : Math.min(0.008, H * 0.03);
  const hasPanel = S.panel !== 'none';
  const surf = hasPanel ? 0.03 : 0;
  const gap = S.style === 'halo' ? 0.05 : 0.015;
  const opts = { depth: Math.max(0.01, D - 2 * bT), curveSegments: 8, bevelEnabled: true, bevelThickness: bT, bevelSize: bevel, bevelSegments: S.style === 'metal' ? 2 : 1 };
  for (const p of parts) {
    const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(p.shapes, opts), letterMats(p.color));
    mesh.position.z = surf + gap + bT;
    g.add(mesh);
  }

  if (hasPanel) {
    const pw = bb.maxX - bb.minX + H * 0.7, ph = bb.maxY - bb.minY + H * 0.7;
    const shp = roundRect(pw, ph, S.panel === 'round' ? Math.min(pw, ph) * 0.3 : 0.008);
    const pm = new THREE.Mesh(new THREE.ExtrudeGeometry(shp, { depth: 0.03, bevelEnabled: false, curveSegments: 12 }),
      new MSM({ color: new THREE.Color(S.panelColor), roughness: 0.45, metalness: 0.1 }));
    pm.position.set((bb.minX + bb.maxX) / 2, (bb.minY + bb.maxY) / 2, 0);
    g.add(pm);
  }

  const lit = S.night && ['face', 'halo', 'side', 'full'].includes(S.style);
  const onStructure = S.mount !== 'wall';
  if (lit && (!onStructure || hasPanel)) {
    const gcol = S.style === 'halo' || S.style === 'side' ? S.glow : null;
    const items = parts.map(p => ({ shapes: p.shapes, color: gcol || '#' + lighten(p.color, 0.25).getHexString() }));
    const k = Math.max(H, 0.25);
    const cfg = { halo: [0.5, 3, 1, 0.1], side: [0.3, 3, 0.9, 0.05], face: [0.22, 3, 0.75, 0.03], full: [0.28, 3, 0.9, 0.04] }[S.style];
    g.add(glowPlane(items, bb, cfg[0] * k, surf + 0.002, cfg[1], cfg[2], cfg[3] * k));
  }

  if (onStructure) addCarcass(g, bb, surf + gap);
  return g;
}

// Naves / tom ustiga: harflar ostida reling, orqada ustunlar va qiya tirgaklar
function addCarcass(g, bb, zBack) {
  const steel = new MSM({ color: '#3a3d42', metalness: 0.6, roughness: 0.5 });
  const W = bb.maxX - bb.minX + 0.1, cx = (bb.minX + bb.maxX) / 2;
  const textH = bb.maxY - bb.minY;
  const postH = Math.max(0.3, textH * 0.85), back = Math.max(0.35, postH * 0.7);
  const y0 = bb.minY;
  const zp = zBack - 0.03;
  g.add(box(W, 0.05, 0.05, steel, cx, y0 - 0.025, zBack + 0.03));
  g.add(box(W, 0.04, 0.04, steel, cx, y0 - 0.03, zp - back));
  const n = Math.max(2, Math.round(W / 1.2) + 1);
  for (let i = 0; i < n; i++) {
    const x = bb.minX - 0.05 + W * (n === 1 ? 0.5 : i / (n - 1));
    g.add(box(0.04, postH, 0.04, steel, x, y0 - 0.05 + postH / 2, zp));
    g.add(box(0.04, 0.04, back + 0.06, steel, x, y0 - 0.03, zp - back / 2));
    const a = new V3(x, y0 - 0.05 + postH * 0.9, zp), b = new V3(x, y0 - 0.03, zp - back);
    const len = a.distanceTo(b);
    const br = box(0.03, 0.03, len, steel, x, (a.y + b.y) / 2, (a.z + b.z) / 2);
    br.rotation.x = -Math.atan2(a.y - b.y, a.z - b.z);
    g.add(br);
  }
}

/* ---------------- NEON ---------------- */
function neonMat(color) {
  const c = new THREE.Color(color);
  return new MSM({ color: S.night ? lighten(c, 0.55) : lighten(c, 0.3), emissive: S.night ? c : BLACK, roughness: 0.35 });
}
function dedupe(pts) {
  const out = [];
  for (const p of pts) if (!out.length || out[out.length - 1].distanceTo(p) > 1e-4) out.push(p);
  return out;
}
function tubeMesh(pts, closed, r, mat, z) {
  pts = dedupe(pts);
  if (closed && pts.length > 2 && pts[0].distanceTo(pts[pts.length - 1]) < 1e-3) pts.pop();
  if (pts.length < 2) return null;
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new V3(p.x, p.y, z)), closed, 'catmullrom', 0);
  const seg = Math.min(800, Math.max(8, pts.length * 4));
  return new THREE.Mesh(new THREE.TubeGeometry(curve, seg, r, 8, closed), mat);
}
function shapeContours(shapes) {
  const out = [];
  for (const s of shapes) { const { shape, holes } = s.extractPoints(10); out.push(shape, ...holes); }
  return out;
}

async function buildNeon() {
  const font = await getFont(S.neonFont);
  const H = S.height / 100, T = S.tube / 1000;
  const lines = textLines(fixText(S.neonText, font), 2);
  const laid = layoutLines(font, lines, H, S.line2);
  const textParts = laid.map(l => ({ shapes: l.shapes, color: l.line === 0 ? S.c1 : S.c2 }));
  const bb = newBB(); textParts.forEach(p => shapesBB(p.shapes, bb));
  const tubes = []; // {pts, closed, color}

  const logo = await currentLogo('o');
  if (logo) {
    const blockH = bb.maxY - bb.minY;
    let placed;
    if (S.logoPos === 'left') {
      const lh = Math.max(blockH, H) * S.logoSize / 100, lw = lh * logoAspect(logo);
      placed = placeLogo(logo, lh, bb.minX - H * 0.35 - lw / 2, (bb.minY + bb.maxY) / 2);
    } else {
      const lh = H * 1.4 * S.logoSize / 100;
      placed = placeLogo(logo, lh, 0, bb.maxY + H * 0.4 + lh / 2);
    }
    for (const L of placed.lines) tubes.push({ pts: L.pts, closed: L.closed, color: S.iconColor });
    for (const F of placed.fills) for (const c of shapeContours(F.shapes)) tubes.push({ pts: c, closed: true, color: S.iconColor });
  }
  ptsBB(tubes.map(t => t.pts), bb, T);
  if (S.frame === 'yes') {
    const pad = H * 0.35, w = bb.maxX - bb.minX + 2 * pad, h = bb.maxY - bb.minY + 2 * pad;
    const fr = roundRect(w, h, Math.min(w, h) * 0.08).getPoints(16).map(p => new V2(p.x + (bb.minX + bb.maxX) / 2, p.y + (bb.minY + bb.maxY) / 2));
    tubes.push({ pts: fr, closed: true, color: S.frameColor });
    ptsBB([fr], bb, T);
  }

  const g = new THREE.Group();
  const margin = Math.max(0.03, H * 0.18);
  const baseT = 0.008, standoff = 0.03;
  let zFront = 0;
  const acrylic = new MSM({ color: 0xffffff, transparent: true, opacity: 0.3, roughness: 0.05, metalness: 0 });
  const metal = new MSM({ color: '#c9ccd1', metalness: 1, roughness: 0.25 });
  if (S.base === 'rect') {
    const w = bb.maxX - bb.minX + 2 * margin, h = bb.maxY - bb.minY + 2 * margin;
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(roundRect(w, h, 0.02), { depth: baseT, bevelEnabled: false }), acrylic);
    m.position.set((bb.minX + bb.maxX) / 2, (bb.minY + bb.maxY) / 2, standoff);
    g.add(m);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, standoff + baseT + 0.01, 16), metal);
      c.rotation.x = Math.PI / 2;
      c.position.set((bb.minX + bb.maxX) / 2 + sx * (w / 2 - 0.03), (bb.minY + bb.maxY) / 2 + sy * (h / 2 - 0.03), (standoff + baseT + 0.01) / 2);
      g.add(c);
    }
    zFront = standoff + baseT;
  } else if (S.base === 'shape') {
    const shapes = shapeBacker(textParts, tubes, bb, margin * 0.7, T);
    if (shapes.length) {
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(shapes, { depth: baseT, bevelEnabled: false, curveSegments: 4 }), acrylic);
      m.position.z = standoff; g.add(m);
    }
    zFront = standoff + baseT;
  } else if (S.base === 'box') {
    const w = bb.maxX - bb.minX + 2 * margin, h = bb.maxY - bb.minY + 2 * margin, d = 0.1;
    const kb = box(w, h, d, new MSM({ color: '#141414', roughness: 0.6 }), (bb.minX + bb.maxX) / 2, (bb.minY + bb.maxY) / 2, d / 2);
    g.add(kb);
    zFront = d;
  } else zFront = 0.01;

  const depth = T * 0.5;
  for (const p of textParts) {
    const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(p.shapes, { depth, curveSegments: 10, bevelEnabled: true, bevelThickness: T * 0.4, bevelSize: T * 0.22, bevelSegments: 3 }), neonMat(p.color));
    mesh.position.z = zFront + T * 0.4;
    g.add(mesh);
  }
  for (const t of tubes) {
    const m = tubeMesh(t.pts, t.closed, T / 2, neonMat(t.color), zFront + T / 2);
    if (m) g.add(m);
  }

  if (S.night) {
    const items = textParts.map(p => ({ shapes: p.shapes, color: p.color }));
    const byColor = {};
    for (const t of tubes) (byColor[t.color] ||= []).push(t);
    for (const [color, ts] of Object.entries(byColor)) {
      items.push({ lines: ts.filter(t => t.closed).map(t => t.pts), closed: true, lineW: T * 1.5, color });
      items.push({ lines: ts.filter(t => !t.closed).map(t => t.pts), closed: false, lineW: T * 1.5, color });
    }
    const z = S.base === 'box' ? zFront + 0.001 : 0.002;
    g.add(glowPlane(items, bb, 0.08 + H * 0.25, z, 3, 1, T * 3));
  }
  return g;
}

// Akril osnovani yozuv shakli bo'yicha kesish (kanvasda maska -> konturga aylantirish)
function shapeBacker(textParts, tubes, bb, margin, T) {
  const m = margin * 1.6;
  const W = bb.maxX - bb.minX + 2 * m, H = bb.maxY - bb.minY + 2 * m;
  const ppm = Math.min(512 / W, 512 / H);
  const cw = Math.ceil(W * ppm), ch = Math.ceil(H * ppm);
  const c = document.createElement('canvas'); c.width = cw; c.height = ch;
  const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, cw, ch);
  g.fillStyle = g.strokeStyle = '#fff'; g.lineJoin = g.lineCap = 'round';
  const X = x => (x - bb.minX + m) * ppm, Y = y => (bb.maxY + m - y) * ppm;
  g.lineWidth = 2 * margin * ppm;
  for (const p of textParts) for (const s of p.shapes) {
    const { shape } = s.extractPoints(6);
    g.beginPath(); shape.forEach((q, i) => i ? g.lineTo(X(q.x), Y(q.y)) : g.moveTo(X(q.x), Y(q.y))); g.closePath(); g.fill(); g.stroke();
  }
  g.lineWidth = (2 * margin + T) * ppm;
  for (const t of tubes) {
    g.beginPath(); t.pts.forEach((q, i) => i ? g.lineTo(X(q.x), Y(q.y)) : g.moveTo(X(q.x), Y(q.y)));
    if (t.closed) { g.closePath(); g.fill(); }
    g.stroke();
  }
  const imgd = g.getImageData(0, 0, cw, ch);
  const svg = window.ImageTracer.imagedataToSVG(imgd, { ltres: 1, qtres: 1, pathomit: 24, colorsampling: 0, numberofcolors: 2, pal: [{ r: 0, g: 0, b: 0, a: 255 }, { r: 255, g: 255, b: 255, a: 255 }], blurradius: 0, roundcoords: 1, viewbox: true, desc: false, strokewidth: 0 });
  const data = new SVGLoader().parse(svg);
  const out = [];
  const f = p => new V2(p.x / ppm + bb.minX - m, bb.maxY + m - p.y / ppm);
  for (const p of data.paths) {
    if (p.color.r < 0.5) continue;
    for (const s of SVGLoader.createShapes(p)) {
      const [ns] = xformShapes([s], f, 4);
      ns.holes = [];
      out.push(ns);
    }
  }
  return out;
}

/* ---------------- LAYTBOKS ---------------- */
async function faceTexture(w, h, img, mode, text, fontId, bg, fg, circle) {
  const P = 1024;
  const cw = w >= h ? P : Math.round(P * w / h), ch = h >= w ? P : Math.round(P * h / w);
  const c = document.createElement('canvas'); c.width = cw; c.height = ch;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, cw, ch);
  if (img && mode === 'cover') {
    const s = Math.max(cw / img.width, ch / img.height);
    g.drawImage(img, (cw - img.width * s) / 2, (ch - img.height * s) / 2, img.width * s, img.height * s);
  } else {
    const sw = circle ? cw * 0.68 : cw * 0.86, sh = circle ? ch * 0.68 : ch * 0.8;
    const sx = (cw - sw) / 2, sy = (ch - sh) / 2;
    const lines = text ? text.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 3) : [];
    let textTop = sy, textH = sh;
    if (img) {
      const ih = lines.length ? sh * 0.55 : sh;
      const s = Math.min(sw / img.width, ih / img.height);
      g.drawImage(img, sx + (sw - img.width * s) / 2, sy + (ih - img.height * s) / 2, img.width * s, img.height * s);
      textTop = sy + ih + sh * 0.04; textH = sh - ih - sh * 0.04;
    }
    if (lines.length) {
      const fam = await cssFont(fontId);
      g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
      const lh = textH / lines.length;
      lines.forEach((ln, i) => {
        let size = lh * 0.8;
        g.font = `${size}px ${fam}`;
        const mw = g.measureText(ln).width;
        if (mw > sw) { size *= sw / mw; g.font = `${size}px ${fam}`; }
        g.fillText(ln, cw / 2, textTop + lh * (i + 0.5));
      });
    }
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}

async function buildBox() {
  const shape = S.boxShape, cube = shape === 'cube', circle = shape === 'circle';
  const w = (shape === 'rect' ? S.boxW : S.boxSize) / 100;
  const h = (shape === 'rect' ? S.boxH : S.boxSize) / 100;
  const d = cube ? w : S.boxDepth / 100;
  const mount = S.boxMount;
  const konsol = mount !== 'wall';
  const twoSided = cube || mount === 'konsol2';
  const lit = S.night;

  const front = await faceTexture(w, h, S.boxImg, S.boxImgMode, S.boxText, S.boxFont, S.boxBg, S.boxFg, circle);
  const litMat = tex => new MSM({ color: 0xffffff, map: tex, emissive: lit ? 0xffffff : 0x000000, emissiveMap: tex, emissiveIntensity: lit ? 0.95 : 0, roughness: 0.3 });
  const rim = new MSM({ color: new THREE.Color(S.boxRim), metalness: 0.55, roughness: 0.35 });
  const fMat = litMat(front);

  const body = new THREE.Group();
  if (circle) {
    const r = w / 2;
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d, 96, 1, true), rim);
    ring.rotation.x = Math.PI / 2; body.add(ring);
    const fm = new THREE.Mesh(new THREE.CircleGeometry(r * 0.985, 96), fMat); fm.position.z = d / 2 + 0.002; body.add(fm);
    const bm = new THREE.Mesh(new THREE.CircleGeometry(r * 0.985, 96), twoSided ? fMat : rim); bm.rotation.y = Math.PI; bm.position.z = -d / 2 - 0.002; body.add(bm);
    for (const z of [d / 2, -d / 2]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.008, 8, 96), rim); t.position.z = z; body.add(t); }
  } else {
    let sideMat = rim, topMat = rim;
    if (cube) {
      const st = S.boxSideImg ? await faceTexture(d, h, S.boxSideImg, 'cover', '', S.boxFont, S.boxBg, S.boxFg, false) : null;
      const plain = new MSM({ color: new THREE.Color(S.boxBg), emissive: lit ? new THREE.Color(S.boxBg) : BLACK, emissiveIntensity: 0.9, roughness: 0.3 });
      sideMat = st ? litMat(st) : plain; topMat = plain;
    }
    const mats = [sideMat, sideMat, topMat, topMat, fMat, twoSided ? fMat : rim];
    body.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats));
    if (!cube) {
      // alyumin profil hoshiyasi
      const fr = roundRect(w + 0.012, h + 0.012, 0.006);
      fr.holes.push(new THREE.Path(roundRect(w - 0.03, h - 0.03, 0.004).getPoints(4).reverse()));
      for (const z of twoSided ? [d / 2, -d / 2 - 0.012] : [d / 2]) {
        const m = new THREE.Mesh(new THREE.ExtrudeGeometry(fr, { depth: 0.012, bevelEnabled: false }), rim);
        m.position.z = z; body.add(m);
      }
    }
  }

  const g = new THREE.Group();
  const dark = new MSM({ color: '#1b1b1d', metalness: 0.5, roughness: 0.5 });
  if (konsol) {
    const gap = 0.12;
    body.rotation.y = Math.PI / 2;
    body.position.set(0, h / 2, gap + w / 2);
    g.add(body);
    const ys = circle ? [h / 2 + h * 0.32, h / 2 - h * 0.32] : [h * 0.85, h * 0.15];
    for (const y of ys) {
      const L = gap + 0.05;
      g.add(box(0.03, 0.03, L, dark, 0, y, L / 2));
      g.add(box(0.06, 0.12, 0.008, dark, 0, y, 0.004));
    }
  } else {
    body.position.set(0, h / 2, d / 2 + 0.015);
    g.add(body);
    if (lit) {
      const bb = { minX: -w / 2, maxX: w / 2, minY: 0, maxY: h };
      const items = circle ? [{ shapes: [roundRect(w, h, w / 2)], color: S.boxBg }] : [{ shapes: [roundRect(w, h, 0.01)], color: S.boxBg }];
      g.add(glowPlane(items, bb, Math.max(0.05, Math.min(w, h) * 0.12), 0.002, 2, 0.5));
    }
  }
  return g;
}

/* ---------------- eksport ---------------- */
const exporter = new GLTFExporter();
let buildId = 0, lastUrl = null, timer = null;
function recenter(g) {
  const b = new THREE.Box3();
  g.updateMatrixWorld(true);
  g.traverse(o => { if (o.isMesh && !o.userData.glow) b.expandByObject(o); });
  const off = new V3(-(b.min.x + b.max.x) / 2, -b.min.y, 0);
  g.position.add(off);
  return b.getSize(new V3());
}
async function rebuild() {
  const id = ++buildId;
  $('loading').style.display = 'flex'; $('loading').textContent = 'Yasalmoqda…';
  try {
    const g = S.product === 'letters' ? await buildLetters() : S.product === 'neon' ? await buildNeon() : await buildBox();
    if (id !== buildId) return;
    const size = recenter(g);
    const scene = new THREE.Scene(); scene.add(g);
    const glb = await exporter.parseAsync(scene, { binary: true });
    if (id !== buildId) return;
    const url = URL.createObjectURL(new Blob([glb], { type: 'model/gltf-binary' }));
    mv.setAttribute('ar-placement', S.product === 'letters' && S.mount === 'roof' ? 'floor' : 'wall');
    mv.src = url;
    if (lastUrl) setTimeout(u => URL.revokeObjectURL(u), 5000, lastUrl);
    lastUrl = url;
    const cm = v => Math.round(v * 100);
    $('dims').textContent = `Eni ≈ ${cm(size.x)} sm · Bo'yi ≈ ${cm(size.y)} sm · Chuqurligi ≈ ${cm(size.z)} sm`;
    $('loading').style.display = 'none';
    $('arBtn').disabled = false;
  } catch (e) {
    console.error(e);
    if (id === buildId) { $('loading').style.display = 'flex'; $('loading').textContent = 'Xatolik: ' + (e.message || e); }
  }
}
function schedule() { clearTimeout(timer); timer = setTimeout(rebuild, 300); }

/* ---------------- UI ---------------- */
function cond(expr) {
  if (!expr) return true;
  if (expr === 'logo') return !!S.logo;
  if (expr === 'boxImg') return !!S.boxImg;
  if (expr === 'lines>1') return S[TEXT_KEY[S.product]].split('\n').filter(s => s.trim()).length > 1;
  const neg = expr.includes('!=');
  const [k, v] = expr.split(neg ? '!=' : '=');
  const hit = v.split('|').includes(String(S[k]));
  return neg ? !hit : hit;
}
function sync() {
  document.querySelectorAll('[data-show],[data-if]').forEach(el => {
    const d = el.dataset;
    el.hidden = (d.show && !d.show.split(',').includes(S.product)) || (d.if && !cond(d.if));
  });
  document.querySelectorAll('.chips[data-key]').forEach(el => el.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === String(S[el.dataset.key]))));
  document.querySelectorAll('.sw[data-key]').forEach(el => el.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v.toLowerCase() === String(S[el.dataset.key]).toLowerCase())));
  document.querySelectorAll('input[type=range][data-key]').forEach(el => { el.value = S[el.dataset.key]; });
  document.querySelectorAll('[data-val]').forEach(el => { el.textContent = S[el.dataset.val]; });
  const tk = TEXT_KEY[S.product];
  if (document.activeElement !== $('txt')) $('txt').value = S[tk];
  $('txt').rows = S.product === 'box' ? 3 : 2;
  const fs = $('fontSel');
  fs.innerHTML = PRODUCT_FONTS[S.product].map(f => `<option value="${f}">${FONTS[f]}</option>`).join('');
  fs.value = S[FONT_KEY[S.product]];
  if ($('presets').dataset.p !== S.product) { $('presets').dataset.p = S.product; $('presets').innerHTML = '';
  PRESETS[S.product].forEach(([name, col, vals]) => {
    const b = document.createElement('button');
    b.innerHTML = `<i style="background:${col};color:${col}"></i>${name}`;
    b.onclick = () => { Object.assign(S, vals); if (S.product === 'neon' || ['halo', 'side', 'full', 'face'].includes(S.style)) setNight(true, false); sync(); schedule(); };
    $('presets').appendChild(b);
  }); }
  $('logoName').textContent = S.logo ? (S.logo.kind === 'icon' ? 'Ikonka: ' + ICONS?.[S.logo.name]?.label : 'Logo: ' + S.logo.name) : "Logo yo'q. SVG fayl eng aniq chiqadi; PNG/JPG oddiy 1–3 rangli logolar uchun.";
  $('boxImgName').textContent = S.boxImg ? 'Rasm yuklandi.' : "Rasm yo'q.";
  $('sideImgName').textContent = S.boxSideImg ? 'Yon tomon rasmi yuklandi.' : 'Yon tomonlarda fon rangi yonadi.';
  $('dayBtn').classList.toggle('on', !S.night); $('nightBtn').classList.toggle('on', S.night);
  $('viewerBox').classList.toggle('night', S.night);
  mv.exposure = S.night ? 0.6 : 1;
  mv.shadowIntensity = S.night ? 0 : 1; // tun: soya nurni yopmasin
}
function setNight(v, rebuildNow = true) { S.night = v; sync(); if (rebuildNow) schedule(); }

function initControls() {
  document.querySelectorAll('.chips[data-key]').forEach(el => {
    el.innerHTML = '';
    for (const opt of el.dataset.opts.split(/,(?=[^,:]+:)/)) {
      const i = opt.indexOf(':'), v = opt.slice(0, i), label = opt.slice(i + 1);
      const b = document.createElement('button'); b.dataset.v = v; b.textContent = label;
      b.onclick = () => {
        const k = el.dataset.key;
        S[k] = NUMERIC.includes(k) ? Number(v) : v;
        if (k === 'product' && v === 'neon') S.night = true;
        sync(); schedule();
      };
      el.appendChild(b);
    }
  });
  document.querySelectorAll('.sw[data-key]').forEach(el => {
    const k = el.dataset.key;
    for (const [name, hex] of LISTS[el.dataset.list]) {
      const b = document.createElement('button'); b.dataset.v = hex; b.title = name; b.style.background = hex;
      b.onclick = () => { S[k] = hex; sync(); schedule(); };
      el.appendChild(b);
    }
    if (!el.dataset.nocustom) {
      const inp = document.createElement('input'); inp.type = 'color'; inp.title = 'Boshqa rang';
      inp.oninput = () => { S[k] = inp.value; sync(); schedule(); };
      el.appendChild(inp);
    }
  });
  document.querySelectorAll('input[type=range][data-key]').forEach(el => {
    el.oninput = () => { S[el.dataset.key] = Number(el.value); document.querySelectorAll(`[data-val="${el.dataset.key}"]`).forEach(s => s.textContent = el.value); schedule(); };
  });
  $('txt').oninput = () => {
    const max = S.product === 'box' ? 3 : 2;
    const lines = $('txt').value.split('\n');
    if (lines.length > max) $('txt').value = lines.slice(0, max).join('\n');
    S[TEXT_KEY[S.product]] = $('txt').value;
    sync(); schedule();
  };
  $('fontSel').onchange = () => { S[FONT_KEY[S.product]] = $('fontSel').value; schedule(); };
  $('dayBtn').onclick = () => setNight(false);
  $('nightBtn').onclick = () => setNight(true);

  // logo
  $('logoBtn').onclick = () => $('logoFile').click();
  $('logoFile').onchange = async () => {
    const file = $('logoFile').files[0]; $('logoFile').value = '';
    if (!file) return;
    $('logoName').textContent = 'Logo tayyorlanmoqda…';
    try {
      const data = /svg/i.test(file.type) || /\.svg$/i.test(file.name) ? parseSVG(await file.text()) : await traceRaster(file);
      if (!data) throw new Error('bo\'sh');
      S.logo = { kind: 'file', name: file.name, data };
    } catch (e) { console.error(e); alert("Logoni o'qib bo'lmadi. Iloji bo'lsa SVG fayl yuklang yoki oddiyroq rasm tanlang."); }
    sync(); schedule();
  };
  $('logoDel').onclick = () => { S.logo = null; sync(); schedule(); };
  $('iconBtn').onclick = async () => {
    await iconsReady;
    const grid = $('iconGrid');
    if (!grid.hidden) { grid.hidden = true; return; }
    const variant = S.product === 'neon' ? 'o' : 'f';
    grid.innerHTML = '';
    for (const [name, ic] of Object.entries(ICONS)) {
      const svg = ic[variant]; if (!svg) continue;
      const b = document.createElement('button');
      b.innerHTML = svg.replace(/width="24" height="24"/, '') + ic.label;
      b.onclick = () => { S.logo = { kind: 'icon', name }; grid.hidden = true; sync(); schedule(); };
      grid.appendChild(b);
    }
    grid.hidden = false;
  };

  // laytboks rasmlari
  const imgInput = (btn, inp, del, key) => {
    $(btn).onclick = () => $(inp).click();
    $(inp).onchange = async () => { const f = $(inp).files[0]; $(inp).value = ''; if (!f) return; try { S[key] = await loadImage(f); } catch (e) { alert("Rasmni ochib bo'lmadi."); } sync(); schedule(); };
    $(del).onclick = () => { S[key] = null; sync(); schedule(); };
  };
  imgInput('boxImgBtn', 'boxImgFile', 'boxImgDel', 'boxImg');
  imgInput('sideImgBtn', 'sideImgFile', 'sideImgDel', 'boxSideImg');

  $('arBtn').onclick = () => {
    if (mv.canActivateAR) mv.activateAR();
    else if (/iPhone|iPad/.test(navigator.userAgent)) alert("AR faqat haqiqiy Safari'da ishlaydi. Telegram yoki boshqa ilova ichida ochilgan bo'lsa, pastdagi kompas belgisini yoki \"Safari'da ochish\"ni bosing.");
    else alert("AR ishlamadi. Android'da sahifani Google Chrome'da oching (ilova ichidagi brauzerda emas).");
  };
  mv.addEventListener('load', () => {
    const ios = /iPhone|iPad/.test(navigator.userAgent);
    $('safariBanner').classList.toggle('show', ios && !mv.canActivateAR);
  });
}

initControls();
sync();
rebuild();
