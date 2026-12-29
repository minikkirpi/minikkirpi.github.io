/* Ortak akış: kesilebilir turlar, tekrarsız seçim, zorluk, kayıtlı durum. */
import { karis } from './motor.js';
export class Kesildi extends Error {}
let tur = 0; export const kes = () => { tur++; }, simdi = () => tur, canli = t => { if (t !== tur) throw new Kesildi(); };
const AD = 'minik-kirpi:';
export const oku = (k, v) => { try { const x = JSON.parse(localStorage.getItem(AD + k)); return x === null ? v : x; } catch (e) { return v; } };
export const yaz = (k, v) => { try { localStorage.setItem(AD + k, JSON.stringify(v)); } catch (e) {} };
const gecici = {};
/* Torba: bir listedeki her şey çıkmadan hiçbiri tekrar gelmez; uygulama kapansa da hatırlar. */
export function torba(ad, liste) {
  if (!liste.length) return null; const k = 't2:' + ad; let t = gecici[k] || oku(k, null); if (!t || t.n !== liste.length) t = { n: liste.length, kalan: [], son: -1 };
  if (!t.kalan.length) { t.kalan = karis(liste.map((_, i) => i)); if (t.kalan.length > 1 && t.kalan[0] === t.son) t.kalan.push(t.kalan.shift()); }
  const x = t.kalan.shift(); t.son = x; gecici[k] = t; yaz(k, t); return liste[x];
}
export const torbaN = (ad, liste, n) => { const s = []; for (let i = 0; i < liste.length * 3 && s.length < Math.min(n, liste.length); i++) { const x = torba(ad, liste); if (!s.includes(x)) s.push(x); } return s; };
export const seviye = (ad, en) => Math.max(0, Math.min(en, oku('s2:' + ad, { s: 0 }).s));
export function puan(ad, hata, en = 3) { const z = oku('s2:' + ad, { s: 0, iyi: 0 }); if (!hata) { if (++z.iyi >= 3) { z.s = Math.min(en, z.s + 1); z.iyi = 0; } } else { z.iyi = 0; if (hata > 3) z.s = Math.max(0, z.s - 1); } yaz('s2:' + ad, z); }
const { soyle } = window.Ses; export const bekle = ms => new Promise(r => setTimeout(r, ms));
export const bek = async (t, ms) => { await bekle(ms); canli(t); };
export const de = async (t, ...l) => { const r = await soyle(l.flat().filter(Boolean)); canli(t); return r; };
let son = []; export const sor = l => { son = [].concat(l).filter(Boolean); return soyle(son); }; export const tekrar = () => son.length ? soyle(son) : null; export const unut = () => { son = []; };
export function hatirlat(ms = 12000, f) { let n = 0; const id = setInterval(() => { if (document.hidden) return; if (++n > 3) return clearInterval(id); f ? f(n) : tekrar(); }, ms); return () => clearInterval(id); }
/* Bir olay beklerken tur kesilirse vazgeçer */
export const bekleOlay = (t, kur) => new Promise((ok, no) => { let bitti = false; const id = setInterval(() => { if (t !== tur && !bitti) { bitti = true; clearInterval(id); kapat && kapat(); no(new Kesildi()); } }, 150); const kapat = kur(v => { if (bitti) return; bitti = true; clearInterval(id); kapat && kapat(); t === tur ? ok(v) : no(new Kesildi()); }); });
