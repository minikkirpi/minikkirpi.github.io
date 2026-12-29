/* 3 boyutlu motor: modeller, ışık, kamera, dokunma, hareket. */
import * as T from './three.module.min.js';
export { T };
const V3 = T.Vector3, $ = s => document.querySelector(s);
export const kis = (x, a, b) => Math.max(a, Math.min(b, x)), kar = (a, b, t) => a + (b - a) * t, yumus = t => t * t * (3 - 2 * t);
export const rast = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const karis = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export const tuval = $('#tuval3');
let _c; try { _c = new T.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance' }); } catch (e) { window.__yok(); throw e; }
export const cizer = _c;
cizer.shadowMap.enabled = true; cizer.shadowMap.type = T.PCFSoftShadowMap; cizer.toneMapping = T.ACESFilmicToneMapping; cizer.toneMappingExposure = 1.06;
export const kamera = new T.PerspectiveCamera(42, 1, .1, 120);
export const durum = { sahne: null, guncelle: null, zaman: 0, olcek: 1 };
let oran = Math.min(devicePixelRatio || 1, 2);
export function boyutla() { const w = innerWidth, h = innerHeight; cizer.setPixelRatio(oran); cizer.setSize(w, h, false); kamera.aspect = w / h; kamera.fov = w / h < .8 ? 42 : 34; kamera.updateProjectionMatrix(); durum.boyut && durum.boyut(); }
addEventListener('resize', boyutla); addEventListener('orientationchange', () => setTimeout(boyutla, 250));

/* ---- Model yükleme ---- */
async function indir(u) { const r = await fetch(u), top = +r.headers.get('content-length') || 7.4e6; if (!r.body) return r.arrayBuffer(); const o = r.body.getReader(), l = []; let n = 0; for (;;) { const { done, value } = await o.read(); if (done) break; l.push(value); n += value.length; document.documentElement.style.setProperty('--y', Math.min(1, .05 + n / top)); } const b = new Uint8Array(n); let k = 0; for (const x of l) { b.set(x, k); k += x.length; } return b.buffer; }
let MJ, MB; const geo = new Map();
export const govdeM = new T.MeshStandardMaterial({ vertexColors: true, roughness: .78, metalness: 0 });
export const gozM = new T.MeshStandardMaterial({ vertexColors: true, roughness: .12, metalness: 0 });
const dogrusal = new Float32Array(256).map((_, i) => { const c = i / 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; });
export const modeller = Promise.all([fetch('model.json').then(r => r.json()), indir('model.bin')]).then(([j, b]) => { MJ = j; MB = b; });
function geometri(p) {
  const k = p[3]; if (geo.has(k)) return geo.get(k);
  const [, nv, ni, a, b, c, d, lo, sz] = p, q = new Uint16Array(MB, a, nv * 4), pos = new Float32Array(nv * 3), col = new Float32Array(nv * 3), nb = new Int8Array(MB, b, nv * 4), nor = new Float32Array(nv * 3), cb = new Uint8Array(MB, c, nv * 4);
  for (let i = 0; i < nv; i++) for (let e = 0; e < 3; e++) { pos[i * 3 + e] = lo[e] + q[i * 4 + e] / 65535 * sz[e]; nor[i * 3 + e] = nb[i * 4 + e] / 127; col[i * 3 + e] = dogrusal[cb[i * 4 + e]]; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setIndex(new T.BufferAttribute(new Uint16Array(MB, d, ni), 1)); g.computeBoundingSphere(); g.kalici = true; geo.set(k, g); return g;
}
/* Bir modelin sahnede kullanılacak kopyası. Yükseklik verilirse o boya getirir. */
export function model(ad, boy, mat) {
  const kok = new T.Group(), p = {}; kok.name = ad;
  for (const [n, t, par, pr] of MJ[ad]) { const g = new T.Group(); g.name = n; g.position.fromArray(t); g.userData.y0 = t.slice(); for (const x of pr) { const m = new T.Mesh(geometri(x), mat || (x[0] ? gozM : govdeM)); m.castShadow = !mat; m.receiveShadow = !mat; g.add(m); } (par ? p[par] : kok).add(g); p[n] = g; }
  const b = new T.Box3().setFromObject(kok), s = b.getSize(new V3()); kok.userData = { ad, p, kutu: b, en: Math.max(s.x, s.z), boy: s.y, alt: b.min.y };
  if (boy) kok.scale.setScalar(boy / s.y); return kok;
}
/* En büyük kenarı b olacak şekilde, tabanı yerde ve ortalanmış */
export function esya(ad, b, mat) { const m = model(ad, 0, mat), k = m.userData.kutu, s = k.getSize(new V3()), o = b / Math.max(s.x, s.y, s.z), g = new T.Group(); m.scale.setScalar(o); m.position.set(-(k.min.x + s.x / 2) * o, -k.min.y * o, -(k.min.z + s.z / 2) * o); g.add(m); g.userData = { ad, ic: m, p: m.userData.p, yuk: s.y * o, en: Math.max(s.x, s.z) * o }; return g; }
/* Çok sayıda aynı nesne (ağaç, çalı) */
export function cogalt(ad, yerler, golge = true) {
  const g = new T.Group(), m = new T.Matrix4(), q = new T.Quaternion(), Y = new V3(0, 1, 0);
  for (const [, t, , pr] of MJ[ad]) for (const x of pr) { const I = new T.InstancedMesh(geometri(x), x[0] ? gozM : govdeM, yerler.length); yerler.forEach(([px, py, pz, s, d], i) => { q.setFromAxisAngle(Y, d || 0); const o = new V3(...t).multiplyScalar(s).applyQuaternion(q); m.compose(new V3(px, py, pz).add(o), q, new V3(s, s, s)); I.setMatrixAt(i, m); }); I.castShadow = golge; I.receiveShadow = true; I.frustumCulled = false; g.add(I); }
  return g;
}
export function temizle(s) { s.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.geometry && !o.geometry.kalici) o.geometry.dispose(); if (o.material && o.material !== govdeM && o.material !== gozM) for (const m of [].concat(o.material)) { m.map && !m.map.kalici && m.map.dispose(); m.dispose(); } if (o.isLight && o.shadow && o.shadow.map) { o.shadow.map.dispose(); o.shadow.map = null; } }); }

/* ---- Zamanlı geçişler ---- */
let gecis = [];
export function gec(sn, f, ease = yumus) { return new Promise(r => gecis.push({ t: 0, sn, f, ease, r })); }
export const gecisSil = () => { gecis = []; };
export const git = (o, x, y, z, sn = .45, kavis = 0) => { const a = o.position.clone(), b = new V3(x, y, z); return gec(sn, t => { o.position.lerpVectors(a, b, t); if (kavis) o.position.y += Math.sin(t * Math.PI) * kavis; }); };
export const buyut = (o, s, sn = .4) => { const a = o.scale.x; return gec(sn, t => o.scale.setScalar(Math.max(.0001, kar(a, s, t)))); };
export const sevin = o => { const s = o.scale.x, y = o.position.y; return gec(.9, t => { const k = Math.sin(t * Math.PI); o.scale.setScalar(s * (1 + k * .12)); o.position.y = y + Math.abs(Math.sin(t * Math.PI * 2)) * .1 * (1 - t); if (t >= 1) { o.scale.setScalar(s); o.position.y = y; } }, t => t); };

/* ---- Pırıltı ---- */
const pirM = new T.MeshBasicMaterial({ color: '#fff3b0', transparent: true, depthWrite: false }), pirG = new T.SphereGeometry(.035, 8, 6); pirG.kalici = true;
export function pirilti(s, p, n = 12, renk) { for (let i = 0; i < n; i++) { const m = new T.Mesh(pirG, pirM.clone()); if (renk) m.material.color.set(renk); m.position.copy(p); s.add(m); const v = new V3(rast(-1, 1), rast(.4, 1.5), rast(-1, 1)).multiplyScalar(.75), a = p.clone(), b = rast(.6, 1.4); gec(rast(1.1, 1.8), t => { m.position.copy(a).addScaledVector(v, t); m.scale.setScalar(b * (1 - t * .8)); m.material.opacity = 1 - t; if (t >= 1) { s.remove(m); m.material.dispose(); } }, t => 1 - (1 - t) ** 2); } }

/* ---- Gökyüzü ---- */
export function gokyuzu(ust, alt, gunes) {
  const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { u: { value: new T.Color(ust) }, a: { value: new T.Color(alt) }, g: { value: new T.Color(gunes || '#fff4cf') }, d: { value: new V3(.45, .42, -.8).normalize() }, gu: { value: gunes ? 1 : 0 }, yl: { value: 0 } },
    vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 u,a,g,d;uniform float gu,yl;varying vec3 v;float h(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.71)))*43758.5);}
void main(){vec3 n=normalize(v);float t=smoothstep(-.02,.55,n.y);vec3 c=mix(a,u,t);float s=max(dot(n,d),0.);c+=g*gu*(pow(s,900.)*1.6+pow(s,14.)*.22);if(yl>0.){vec3 q=floor(n*90.);float r=h(q);vec3 f=fract(n*90.)-.5;c+=vec3(1.,.95,.8)*yl*step(.985,r)*smoothstep(.35,.0,length(f))*smoothstep(.02,.3,n.y);}gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
  const k = new T.Mesh(new T.SphereGeometry(60, 32, 20), m); k.frustumCulled = false; k.renderOrder = -1; return k;
}
export function isik(s, { gok = '#dff1ff', yer = '#8aa365', g = 1.25, gunes = '#ffe9c4', gg = 2.7, yon = [5, 9, 4], alan = 8 } = {}) {
  const h = new T.HemisphereLight(gok, yer, g), d = new T.DirectionalLight(gunes, gg); d.position.set(...yon); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); Object.assign(d.shadow.camera, { left: -alan, right: alan, top: alan, bottom: -alan, near: .5, far: 32 }); d.shadow.bias = -.0006; d.shadow.normalBias = .035; d.shadow.radius = 4; s.add(h, d, d.target); return { h, d };
}
/* ---- Dokunma: en yakın hedefi bulur (küçük parmak için geniş pay) ---- */
const _v = new V3();
export function ekran(p) { _v.copy(p).project(kamera); return [(_v.x + 1) / 2 * innerWidth, (1 - _v.y) / 2 * innerHeight, _v.z]; }
export function yakin(x, y, liste, pay = 26) { let iyi = null, en = 1; for (const o of liste) { const r = (o.r || .5), c = o.merkez(), e = ekran(c); if (e[2] > 1) continue; const u = kamera.position.distanceTo(c), R = r * innerHeight / (2 * Math.tan(kamera.fov * Math.PI / 360) * u) + pay, d = Math.hypot(e[0] - x, e[1] - y) / R; if (d < en - (iyi ? .001 : 0)) { en = d; iyi = o; } } return iyi; }
const isin = new T.Raycaster(), duz = new T.Plane();
export function duzlem(x, y, h) { isin.setFromCamera(new T.Vector2(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2), kamera); duz.set(new V3(0, 1, 0), -h); const p = new V3(); return isin.ray.intersectPlane(duz, p) ? p : null; }
/* giriş: {bas, surukle, birak} */
export let giris = {}; export const girisKur = g => { giris = g || {}; };
let aktif = null;
tuval.addEventListener('pointerdown', e => { if (aktif !== null) return; aktif = e.pointerId; try { tuval.setPointerCapture(e.pointerId); } catch (_) {} giris.x0 = e.clientX; giris.y0 = e.clientY; giris.bas && giris.bas(e.clientX, e.clientY); });
tuval.addEventListener('pointermove', e => { if (e.pointerId === aktif && giris.surukle) giris.surukle(e.clientX, e.clientY); });
const son = e => { if (e.pointerId !== aktif) return; aktif = null; giris.birak && giris.birak(e.clientX, e.clientY, Math.hypot(e.clientX - giris.x0, e.clientY - giris.y0) < 14); };
tuval.addEventListener('pointerup', son); tuval.addEventListener('pointercancel', son);

/* ---- Döngü ---- */
let once = 0, yavas = 0, sayac = 0;
function kare(z) {
  requestAnimationFrame(kare); const dt = Math.min(.05, (z - once) / 1000 || 0) * durum.olcek, ham = z - once; once = z; if (!durum.sahne || document.hidden) return;
  // yavaş telefonda çözünürlüğü bir kademe düşür
  if (++sayac > 60) { yavas = kar(yavas, ham, .04); if (yavas > 34 && oran > 1.05 && sayac > 200) { oran = Math.max(1, oran - .35); sayac = 0; yavas = 0; boyutla(); } }
  durum.zaman += dt; const g = gecis; gecis = []; for (const x of g) { x.t += dt; const t = Math.min(1, x.t / x.sn); x.f(x.ease(t)); if (t >= 1) x.r(); else gecis.push(x); }
  durum.guncelle && durum.guncelle(dt, durum.zaman); cizer.render(durum.sahne, kamera);
}
boyutla(); requestAnimationFrame(kare);

/* ---- Canlılar ---- */
const DORT = new Set(['inek', 'at', 'koyun', 'esek', 'kopek', 'kedi', 'geyik', 'tilki', 'kurt', 'ayi', 'fil', 'zurafa', 'aslan', 'zebra', 'deve', 'uzunboyun', 'ucboynuz', 'plakali']), KUSGIL = new Set(['tavuk', 'horoz', 'civciv', 'ordek', 'penguen', 'trex', 'baykus']), BALIK = new Set(['yunus', 'balina', 'kopekbaligi', 'palyaco', 'mavibalik', 'saribalik', 'vatoz']), UCAN = new Set(['kelebek', 'ari']);
export const BOY = { inek: 1.3, at: 1.6, koyun: 1.0, esek: 1.4, kopek: .85, kedi: .75, tavuk: .72, horoz: .85, civciv: .4, ordek: .7, geyik: 1.75, tilki: .75, kurt: .95, ayi: 1.35, tavsan: .72, kirpi: .46, baykus: .8, salyangoz: .46, kelebek: .12, ari: .3, fil: 1.75, zurafa: 2.6, aslan: 1.25, zebra: 1.45, deve: 1.75, penguen: 1.05, fok: .72, kartavsani: .72, uzunboyun: 2.1, ucboynuz: 1.2, plakali: 1.25, trex: 1.75, yunus: .62, balina: 1.25, kopekbaligi: .75, palyaco: .55, mavibalik: .55, saribalik: .58, vatoz: .28, kaplumbaga: .5, ahtapot: 1.0, yengec: .46, denizyildizi: .18 };
export class Canli {
  constructor(ad, boy) { this.ad = ad; this.o = model(ad, boy || BOY[ad]); this.p = this.o.userData.p; const s = this.o.scale.x; this.r = Math.max(.32, Math.min(1.1, Math.max(this.o.userData.boy, this.o.userData.en * .7) * s * .48)); this.orta = (this.o.userData.kutu.min.y + this.o.userData.kutu.max.y) / 2 * s; this.f = rast(6.28); this.hal = 'dur'; this.sure = rast(1, 4); this.hedef = null; this.hiz = ({ salyangoz: .06, kaplumbaga: .3, fil: .45, denizyildizi: 0, at: .8, uzunboyun: .5, ahtapot: .25 })[ad] ?? .5; this.tip = DORT.has(ad) ? 'dort' : KUSGIL.has(ad) ? 'kus' : BALIK.has(ad) ? 'balik' : UCAN.has(ad) ? 'ucan' : /tavsan/.test(ad) ? 'hop' : 'baska'; this.ye = 0; this.zip = 0; this.bak = 0; this.yuru = 0; this.yuk = ({ kelebek: 1.0, ari: 1.15 })[ad] || (this.tip === 'balik' ? rast(1.0, 2.3) : 0); this.serbest = true; this.yer = () => 0; if (this.tip === 'dort' || this.tip === 'hop') this.bas = this.p.bas; }
  merkez() { return _m.copy(this.o.position).setY(this.o.position.y + this.orta).clone(); }
  yuruGit(x, z, hiz) { this.hedef = [x, z]; this.hizli = hiz || 0; return new Promise(r => { this.varinca = r; }); }
  don(x, z) { this.bakis = Math.atan2(x - this.o.position.x, z - this.o.position.z); }
  selam() { this.zip = 1; this.hal = 'dur'; this.hedef = null; this.sure = 5; this.don(kamera.position.x, kamera.position.z); }
  guncel(dt, z) {
    const o = this.o, p = this.p; let yur = 0;
    if (this.hedef) { const dx = this.hedef[0] - o.position.x, dz = this.hedef[1] - o.position.z, u = Math.hypot(dx, dz), v = this.hizli || this.hiz; if (u < .06 + v * dt || !v) { this.hedef = null; const r = this.varinca; this.varinca = null; r && r(); } else { this.bakis = Math.atan2(dx, dz) + (this.ad === 'yengec' ? Math.PI / 2 : 0); o.position.x += dx / u * v * dt; o.position.z += dz / u * v * dt; yur = 1; } }
    else if (this.serbest && this.alan && (this.sure -= dt) < 0) { this.sure = rast(3, 9); if (Math.random() < .55) { const h = this.alan(); h && (this.hedef = h, this.hizli = 0); } else if (this.p.bas) this.ye = rast(2, 4); }
    if (this.bakis !== undefined) { let d = this.bakis - o.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); o.rotation.y += d * Math.min(1, dt * (this.tip === 'balik' ? 2.2 : 4)); if (!this.hedef && Math.abs(d) < .02) this.bakis = undefined; }
    this.yuru = kar(this.yuru, yur, Math.min(1, dt * 7)); const w = this.yuru, v = this.hizli || this.hiz; this.f += dt * (this.tip === 'kus' ? 11 : 7.5) * (.55 + v * .75) * (w > .02 ? 1 : 0); const f = this.f;
    this.ye = Math.max(0, this.ye - dt); this.zip = Math.max(0, this.zip - dt * 1.15); const zy = this.zip > 0 ? Math.abs(Math.sin(this.zip * Math.PI * 2)) * .22 * Math.min(1, this.zip * 2) : 0; let y = this.yer(o.position.x, o.position.z) + zy;
    const nef = 1 + Math.sin(z * 1.9 + this.o.id) * .012, yem = this.yemE = kar(this.yemE || 0, this.ye > 0 && !yur ? 1 : 0, Math.min(1, dt * 3.5));
    if (this.tip === 'dort') { const a = .5 * w; p.onL.rotation.x = Math.sin(f) * a; p.arkaR.rotation.x = Math.sin(f + .35) * a; p.onR.rotation.x = -Math.sin(f) * a; p.arkaL.rotation.x = -Math.sin(f + .35) * a; y += Math.abs(Math.sin(f)) * .025 * w; p.govde.scale.y = nef; p.bas.rotation.x = Math.sin(z * .7 + this.o.id) * .05 + Math.sin(f * 2) * .035 * w + yem * (.62 + Math.sin(z * 6) * .07); p.bas.rotation.y = Math.sin(z * .43 + this.o.id * 2) * .28 * (1 - w) * (1 - yem); }
    else if (this.tip === 'kus') { const a = .7 * w, B = p.bas; if (p.bacakL) { p.bacakL.rotation.x = Math.sin(f) * a; p.bacakR.rotation.x = -Math.sin(f) * a; } if (B) { B.rotation.x = yem * (1.0 + Math.sin(z * 9) * .22); B.position.z = B.userData.y0[2] + (Math.sin(f * 2) * .03) * w + yem * .05; B.rotation.y = Math.sin(z * .8 + this.o.id) * .45 * (1 - w) * (1 - yem) * (Math.sin(z * .37 + this.o.id) > 0 ? 1 : .2); } const k = this.zip > 0 ? Math.abs(Math.sin(z * 16)) * 1.1 : .03 + Math.sin(z * 1.4) * .03; if (p.kanatL) { p.kanatL.rotation.z = k; p.kanatR.rotation.z = -k; } p.govde.scale.y = nef; if (this.ad === 'penguen') o.rotation.z = Math.sin(f) * .13 * w; else y += Math.abs(Math.sin(f)) * .02 * w; }
    else if (this.tip === 'balik') { const q = Math.sin(z * (this.ad === 'balina' ? 1.6 : 3.6) * (1 + w * .5) + this.o.id), yat = /yunus|balina/.test(this.ad); if (p.kuyruk) p.kuyruk.rotation[yat ? 'x' : 'y'] = q * (yat ? .3 : .42); if (this.ad === 'vatoz') { p.kanatL.rotation.z = q * .4; p.kanatR.rotation.z = -q * .4; } else { p.kanatL.rotation.z = Math.sin(z * 2.4) * .2; p.kanatR.rotation.z = -Math.sin(z * 2.4) * .2; } if (!yat) p.govde.rotation.y = -q * .06; this.yukE = kar(this.yukE ?? this.yuk, this.yukH ?? this.yuk, Math.min(1, dt * 1.4)); y += this.yukE + Math.sin(z * .7 + this.o.id) * .14; }
    else if (this.tip === 'ucan') { const q = Math.sin(z * (this.ad === 'ari' ? 42 : 11)); p.kanatL.rotation.z = q * (this.ad === 'ari' ? .5 : .95); p.kanatR.rotation.z = -p.kanatL.rotation.z; y += (this.yukH ?? this.yuk) + Math.sin(z * 1.9 + this.o.id) * .13; }
    else if (this.tip === 'hop') { const h = Math.abs(Math.sin(f * .6)); y += h * .2 * w; p.govde.rotation.x = -(h - .4) * .22 * w; p.bas.rotation.x = Math.sin(z * 1.1) * .06 + yem * (.55 + Math.sin(z * 11) * .06); p.bas.rotation.y = Math.sin(z * .6 + this.o.id) * .3 * (1 - w); p.govde.scale.y = nef; }
    else { if (this.ad === 'ahtapot') for (let i = 0; i < 8; i++) { const k = p['kol' + i], a = i * Math.PI / 4 + Math.PI / 8, s = Math.sin(z * 1.7 + i * 1.3) * .2; k.rotation.set(-Math.cos(a) * s, 0, Math.sin(a) * s); } if (this.ad === 'ahtapot') p.govde.scale.y = 1 + Math.sin(z * 1.7) * .035; if (p.onL) for (const [n, k] of [['onL', 1], ['onR', -1], ['arkaL', .5], ['arkaR', -.5]]) p[n].rotation.z = Math.sin(z * 2 + k) * .28 * Math.sign(k); if (p.kiskacL) { p.kiskacL.rotation.y = Math.sin(z * 2.1) * .16; p.kiskacR.rotation.y = -Math.sin(z * 2.1 + 1) * .16; } if (p.bas) p.bas.rotation.y = Math.sin(z * .6 + this.o.id) * .3 * (1 - w); if (this.ad === 'fok') { o.rotation.z = Math.sin(f) * .05 * w; y += Math.abs(Math.sin(f * .7)) * .05 * w; } if (this.ad === 'kaplumbaga' && this.yuzer) { this.yukE = kar(this.yukE ?? 1.2, this.yukH ?? 1.2, Math.min(1, dt * 1.4)); y += this.yukE + Math.sin(z * .6) * .12; } if (this.ad === 'kirpi') y += Math.abs(Math.sin(f)) * .02 * w; }
    o.position.y = y - (this.tip === 'balik' || this.tip === 'ucan' ? 0 : o.userData.alt * o.scale.x);
  }
}
const _m = new V3();
