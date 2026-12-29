/* Oyunlar. Her oyun tek bir tur oynatır; tur kesilirse Kesildi fırlatılır. y: 0 = 2 yaş, 1 = 3-4 yaş, 2 = 5-6 yaş */
(function () {
'use strict';
const { byId, items, C, S } = D, { soyle, bekle } = Ses;
const $ = s => document.querySelector(s);
const kutu = () => $('#oyun');
class Kesildi extends Error {}
let tur = 0, sonSoru = [];
const Kes = () => { tur++; sonSoru = []; };
const canli = t => { if (t !== tur) throw new Kesildi(); };
const r = n => Math.floor(Math.random() * n);
const karis = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sec = a => a[r(a.length)];

/* Kayıtlı durum */
const AD = 'minik-kirpi:';
const oku = (k, v) => { try { const x = JSON.parse(localStorage.getItem(AD + k)); return x === null ? v : x; } catch (e) { return v; } };
const yaz = (k, v) => { try { localStorage.setItem(AD + k, JSON.stringify(v)); } catch (e) {} };
/* Torba: bir listedeki her şey çıkmadan hiçbiri tekrar etmez (uygulama kapansa da hatırlar). */
function torba(ad, liste, uygun) {
  const k = 'torba:' + ad; let t = oku(k, null);
  if (!t || t.n !== liste.length) t = { n: liste.length, kalan: [], son: -1 };
  const yeni = () => { t.kalan = karis(liste.map((_, i) => i)); if (t.kalan.length > 1 && t.kalan[0] === t.son) t.kalan.push(t.kalan.shift()); };
  if (!t.kalan.length) yeni();
  let i = t.kalan.findIndex(x => !uygun || uygun(liste[x]));
  if (i < 0) { yeni(); i = t.kalan.findIndex(x => !uygun || uygun(liste[x])); }
  if (i < 0) return null;
  const [x] = t.kalan.splice(i, 1); t.son = x; yaz(k, t); return liste[x];
}
/* Zorluk: üst üste doğru gelince artar, zorlanınca azalır. */
const seviye = (ad, en) => Math.max(0, Math.min(en, (oku('sev:' + ad, { s: 0 }).s)));
function puan(ad, hata, en) { const z = oku('sev:' + ad, { s: 0, iyi: 0 }); if (!hata) { if (++z.iyi >= 4) { z.s = Math.min(en, z.s + 1); z.iyi = 0; } } else { z.iyi = 0; if (hata > 1) z.s = Math.max(0, z.s - 1); } yaz('sev:' + ad, z); }

const img = c => `<img src="img/${c}.webp" alt="">`;
const havuz = y => y ? items : items.filter(i => D.kolay.includes(i.id));
let sonSahne = '';
function zemin(ad) {
  if (!ad) { do ad = sec(['ciftlik', 'orman', 'savan', 'deniz', 'kar', 'gok']); while (ad === sonSahne); }
  sonSahne = ad; const z = $('#zemin'), eski = z.lastElementChild;
  z.insertAdjacentHTML('beforeend', sahne(ad, r(50) + 1)); const yeni = z.lastElementChild;
  yeni.style.opacity = 0; requestAnimationFrame(() => requestAnimationFrame(() => yeni.style.opacity = 1));
  setTimeout(() => { while (z.children.length > 1 && z.firstElementChild !== yeni) z.firstElementChild.remove(); }, 1000);
}
const koy = h => { kutu().classList.remove('git'); kutu().innerHTML = h; };
async function temizle(t) { kutu().classList.add('git'); await bekle(450); canli(t); kutu().innerHTML = ''; }
const sor = l => { sonSoru = [].concat(l); return soyle(sonSoru); };
/* Çocuk bir süre dokunmazsa soruyu en çok iki kez yineler */
function hatirlat(ms = 11000) { let n = 0; const id = setInterval(() => { if (!document.hidden && n++ < 2) soyle(sonSoru); if (n > 1) clearInterval(id); }, ms); return () => clearInterval(id); }
const dokunus = (kok, sec, f) => { kok.onclick = e => { const b = e.target.closest(sec); if (b && kok.contains(b)) f(b); }; };

/* Ortak seçmeli soru */
function secmeli(t, { soru, sec: s, ust, son = [], ovgusuz }) {
  return new Promise((ok, no) => {
    s = karis(s); let hata = 0, bitti = false;
    const kartlar = `<div class="sec n${s.length}">${s.map((x, i) => `<button class="kart" data-i="${i}" aria-label="seçenek" style="animation-delay:${i * .12}s">${x.html}</button>`).join('')}</div>`;
    koy(ust ? `<div class="soru"><div class="ust">${ust}</div>${kartlar}</div>` : kartlar);
    sor(soru); let dur = hatirlat();
    const bak = setInterval(() => { if (t !== tur) { clearInterval(bak); dur(); no(new Kesildi()); } }, 200);
    dokunus(kutu(), '.kart,.tekrar', async b => {
      if (bitti || t !== tur) return;
      if (b.classList.contains('tekrar')) return soyle(sonSoru);
      const x = s[b.dataset.i]; dur(); dur = hatirlat();
      if (x.dogru) {
        bitti = true; clearInterval(bak); dur(); b.classList.add('dogru'); kutu().querySelectorAll('.kart').forEach(k => k !== b && k.classList.add('soluk'));
        Ses.dogru(); await bekle(650); if (t !== tur) return no(new Kesildi());
        await soyle([ovgusuz ? '' : torba('ovgu', D.ovgu), x.ad, ...son]); await bekle(500);
        t === tur ? ok(hata) : no(new Kesildi());
      } else {
        hata++; b.classList.add('soluk');
        if (hata > 1) kutu().querySelectorAll('.kart[data-i]').forEach(k => s[k.dataset.i].dogru && k.classList.add('ipucu'));
        soyle([x.ad, S.gel, ...sonSoru]);
      }
    });
  });
}
const kart = (i, dogru, ad) => ({ html: img(i.img), dogru, ad: ad || (dogru ? C.ad(i) : C.bu(i)) });
/* n farklı şaşırtmaca */
const baska = (n, liste, haric, uygun) => { const s = [], v = new Set([].concat(haric).map(i => i.img)); for (const i of karis(liste)) { if (s.length === n) break; if (!v.has(i.img) && (!uygun || uygun(i, s))) { v.add(i.img); s.push(i); } } return s; };
const secenekSay = (ad, y) => y === 2 ? 4 : 2 + y + Math.min(seviye(ad + y, 2), 1);

/* Serbest yerleşim */
const YER = { 2: [[32, 38], [66, 66]], 3: [[30, 30], [70, 47], [34, 68]], 4: [[28, 28], [72, 34], [28, 62], [72, 68]], 5: [[27, 24], [73, 28], [50, 48], [26, 70], [74, 72]] };
const varlik = (i, x, y, b, ek = '') => `<button class="varlik ${ek}" data-id="${i.id || ''}" aria-label="resim" style="left:${x}%;top:${y}%;width:min(${b}%,${b * .55}vh)">${img(i.img)}</button>`;

const oyun = {
  async dokun(t, y) {
    const yer = torba('yer' + y, ['ciftlik', 'orman', 'savan', 'deniz', 'mutfak', 'sehir', 'oda', 'gok', 'kar', 'gece']), n = [3, 4, 5][y];
    let l = karis(items.filter(i => i.yer === yer && (y || D.kolay.includes(i.id)))); if (l.length < n) l = [...l, ...karis(items.filter(i => i.yer === yer && !l.includes(i)))]; l = l.slice(0, n);
    zemin(yer); koy(`<div class="alan">${l.map((i, k) => varlik(i, ...YER[l.length === 2 ? 2 : l.length][k], n > 4 ? 32 : 38)).join('')}</div>`);
    const gor = new Set(); sor(S.dokun);
    await new Promise((ok, no) => {
      let bos = 0, mesgul = false, say = 0; const id = setInterval(() => { if (t !== tur) { clearInterval(id); return no(new Kesildi()); } if (document.hidden) return; if (say > 30) { clearInterval(id); return ok(); } if (mesgul) return; bos += .25; if ((gor.size === l.length && bos > 2.5) || bos > 45) { clearInterval(id); ok(); } }, 250);
      dokunus(kutu(), '.varlik', async b => { const i = byId[b.dataset.id]; b.classList.remove('dogru'); void b.offsetWidth; b.classList.add('dogru'); gor.add(i.id); say++; bos = 0; mesgul = true; const d = await soyle([C.ad(i), D.sesli[i.id] && 'fx:' + i.id, D.yansima[i.id], y && i.bilgi]); if (d) { mesgul = false; bos = 0; } });
    }); return 0;
  },
  async bul(t, y) {
    zemin(); const p = havuz(y), h = torba('bul' + y, p), n = secenekSay('bul', y);
    // zorlaşınca aynı türden şaşırtmacalar gelir
    const zor = seviye('bul' + y, 3) > 1 || y === 2, d = baska(n - 1, p, h, i => zor ? i.tur === h.tur : true);
    return secmeli(t, { soru: C.nerede(h), sec: [kart(h, 1), ...d.map(i => kart(i))] });
  },
  async renk(t, y) {
    zemin(); const rk = torba('renk' + y, y ? Object.keys(D.renkler) : ['kirmizi', 'sari', 'mavi', 'yesil', 'turuncu', 'mor']), n = secenekSay('renk', y);
    const h = torba('renkli-' + rk, items.filter(i => i.renk === rk)), yakin = (D.renkYakin[rk] + ' ' + rk).split(' ');
    const d = baska(n - 1, items, h, (i, s) => i.renk && !yakin.includes(i.renk) && !s.some(a => a.renk === i.renk));
    return secmeli(t, { soru: C.renk(rk), sec: [kart(h, 1, C.buRenk(rk)), ...d.map(i => kart(i, 0, C.buRenk(i.renk)))] });
  },
  async sekil(t, y) {
    zemin(); const ciz = (s, k) => `<svg viewBox="0 0 100 100" fill="${D.renkKod[k]}" stroke="${D.renkKod[k]}" stroke-width="6" stroke-linejoin="round">${{ daire: '<circle cx="50" cy="50" r="45"/>', kare: '<path d="M10 10h80v80H10z"/>', ucgen: '<path d="M50 9l44 80H6z"/>', yildiz: '<path d="M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z"/>', kalp: '<path d="M50 90C10 62 4 42 8 28 14 8 40 8 50 28 60 8 86 8 92 28c4 14-2 34-42 62z"/>', dikdortgen: '<path d="M4 26h92v48H4z"/>' }[s]}</svg>`;
    const ss = Object.keys(D.sekiller).filter(s => y || s !== 'dikdortgen'), n = secenekSay('sekil', y);
    if (y < 2) { const h = torba('sekil' + y, ss), k = karis(D.sekilRenk); return secmeli(t, { soru: C.sekil(h), sec: [h, ...karis(ss.filter(s => s !== h && !(h === 'kare' && s === 'dikdortgen') && !(h === 'dikdortgen' && s === 'kare'))).slice(0, n - 1)].map((s, i) => ({ html: ciz(s, k[i]), dogru: s === h, ad: C.buSekil(s) })) }); }
    const hepsi = ss.flatMap(s => D.sekilRenk.map(k => [k, s])), [k, s] = torba('renksekil', hepsi), k2 = sec(D.sekilRenk.filter(x => x !== k)), s2 = sec(ss.filter(x => x !== s && !/kare|dik/.test(x)));
    return secmeli(t, { soru: C.renkSekil(k, s), sec: [[k, s], [k2, s], [k, s2], [k2, s2]].slice(0, Math.max(3, n)).map(([a, b], i) => ({ html: ciz(b, a), dogru: !i, ad: i === 1 ? C.buRenk(a) : C.buSekil(b) })) });
  },
  async boy(t, y) {
    zemin(); const i = torba('boy' + y, havuz(y).filter(x => x.tur !== 'beden')), b = r(2);
    const k = (s, buyuk) => ({ html: `<div style="width:${s}%;height:${s}%">${img(i.img)}</div>`, dogru: buyuk === !!b, ad: C.ad(i) });
    return secmeli(t, { soru: b ? S.buyuk : S.kucuk, sec: [k(118, true), k([46, 60, 68][y], false)] });
  },
  async sakla(t, y) {
    const yer = torba('sakla' + y, ['orman', 'ciftlik', 'kar', 'gok', 'oda', 'gece', 'savan']), ortu = { orman: '1f333', ciftlik: '1f333', kar: '1f332', gok: '2601-fe0f', gece: '2601-fe0f', oda: '1f381', savan: '1f333' }[yer];
    const n = [2, 3, 4][y], l = []; while (l.length < n) { const i = torba('saklanan' + y, havuz(y).filter(x => x.tur === 'hayvan')); if (!l.includes(i)) l.push(i); }
    zemin(yer); koy(`<div class="alan">${l.map((i, k) => { const [x, yy] = YER[n][k]; return varlik(i, x, yy, 32) + `<button class="perde" data-k="${k}" aria-label="saklanan" style="left:${x}%;top:${yy}%;width:min(52%,29vh);aspect-ratio:1">${img(ortu)}</button>`; }).join('')}</div>`);
    sor(S.nerede); let acik = 0; const dur = hatirlat();
    await new Promise((ok, no) => {
      const id = setInterval(() => { if (t !== tur) { clearInterval(id); dur(); no(new Kesildi()); } }, 200);
      dokunus(kutu(), '.perde:not(.acik),.varlik', async b => {
        dur(); if (b.classList.contains('varlik')) { const i = byId[b.dataset.id]; if (acik < n) soyle([C.ad(i), D.sesli[i.id] && 'fx:' + i.id]); return; }
        b.classList.add('acik'); acik++; const i = l[b.dataset.k], son = acik === n; const d = await soyle([S.ceee, C.ad(i), D.sesli[i.id] && 'fx:' + i.id]);
        if (son) { if (!d) await bekle(1500); await bekle(900); clearInterval(id); t === tur ? ok() : no(new Kesildi()); }
      });
    }); return 0;
  },
  async say(t, y) {
    const sv = seviye('say' + y, 3), en = [2 + Math.min(sv, 1), 4 + Math.min(sv, 2), 7 + sv][y], n = 1 + (y ? 1 : 0) + r(en - (y ? 1 : 0)), i = torba('sayilan' + y, havuz(y).filter(x => !['beden', 'doga'].includes(x.tur)));
    zemin(i.yer); const sut = n < 3 ? 1 : n < 7 ? 2 : 3, sat = Math.ceil(n / sut);
    koy(`<div class="alan">${Array.from({ length: n }, (_, k) => { const s = k % sut, q = Math.floor(k / sut), son = q === sat - 1 ? (n - q * sut) : sut; return varlik(i, 50 + (s - (son - 1) / 2) * (sut === 3 ? 30 : 42), 48 + (q - (sat - 1) / 2) * Math.min(27, 74 / sat), Math.min(sut === 3 ? 26 : 36, 118 / sat)); }).join('')}</div>`);
    sor(S.say); const dur = hatirlat(); let c = 0;
    await new Promise((ok, no) => {
      const id = setInterval(() => { if (t !== tur) { clearInterval(id); dur(); no(new Kesildi()); } }, 200);
      dokunus(kutu(), '.varlik:not(.sayildi)', async b => { dur(); b.classList.add('sayildi'); const m = ++c; Ses.tini(392 * Math.pow(2, m / 12), 0, .7, .1); await soyle(C.sayi(m)); if (m === n) { await bekle(300); clearInterval(id); t === tur ? ok() : no(new Kesildi()); } });
    });
    if (y < 1 || n < 2) { await soyle([C.tane(n), torba('ovgu', D.ovgu)]); await bekle(400); canli(t); return 0; }
    const ds = karis([n - 1, n + 1, n - 2, n + 2].filter(x => x > 0 && x <= 10)).slice(0, 2);
    const rakam = k => `<svg viewBox="0 0 100 100"><text x="50" y="66" text-anchor="middle" font-size="66" font-weight="800" fill="#e8674f">${k}</text>${Array.from({ length: k }, (_, q) => `<circle cx="${50 + (q % 5 - (Math.min(k - Math.floor(q / 5) * 5, 5) - 1) / 2) * 13}" cy="${81 + Math.floor(q / 5) * 13}" r="4.6" fill="#3f8fe0"/>`).join('')}</svg>`;
    return secmeli(t, { soru: S.kac, ust: `<div class="sayili" style="display:flex;justify-content:center;flex-wrap:wrap;gap:4px;max-width:320px">${Array.from({ length: n }, () => `<div style="width:${n > 6 ? 48 : 62}px;height:${n > 6 ? 48 : 62}px">${img(i.img)}</div>`).join('')}</div>`, sec: [n, ...ds].map(k => ({ html: rakam(k), dogru: k === n, ad: k === n ? C.tane(k) : C.sayi(k) })) });
  },
  async azcok(t, y) {
    zemin(); const i = torba('azcok' + y, havuz(y).filter(x => x.tur !== 'beden')), z = seviye('azcok' + y, 2), a = 1 + r([0, 3, 5][y]), b = a + (y === 2 ? 3 - z : 4 - z), cok = r(2);
    const k = n => { const s = n < 2 ? 1 : n < 5 ? 2 : 3; return `<div style="display:grid;grid-template-columns:repeat(${s},1fr);gap:4px;width:112%;height:112%;align-content:center">${Array.from({ length: n }, () => `<div style="aspect-ratio:1">${img(i.img)}</div>`).join('')}</div>`; };
    return secmeli(t, { soru: cok ? S.cok : S.az, sec: [a, b].map(n => ({ html: k(n), dogru: (n === b) === !!cok, ad: C.tane(n) })) });
  },
  async duygu(t, y) {
    zemin('oda'); const l = y ? D.duygular : D.duygular.slice(0, 5), h = torba('duygu' + y, l), n = secenekSay('duygu', y), d = karis(l.filter(x => x !== h)).slice(0, n - 1);
    return secmeli(t, { soru: C.duygu(h), sec: [h, ...d].map(x => ({ html: img(x[1]), dogru: x === h, ad: C.buDuygu(x) })), son: [h[2]] });
  },
  async ses(t, y) {
    zemin(); const l = Object.keys(D.sesli).filter(k => y || D.kolay.includes(k)).map(k => byId[k]), h = torba('ses' + y, l), kumes = i => /^(horoz|tavuk|kus)$/.test(i.id), d = baska(secenekSay('ses', y) - 1, l, h, (i, s) => !kumes(i) || (!kumes(h) && !s.some(kumes)));
    return secmeli(t, { soru: [S.dinle, 'fx:' + h.id], ust: `<button class="kart tekrar" aria-label="Sesi tekrar çal" style="width:auto;border-radius:50%;max-height:150px">${img('1f442')}</button>`, sec: [kart(h, 1), ...d.map(i => kart(i))] });
  },
  async golge(t, y) {
    zemin(); const p = havuz(y).filter(i => i.tur !== 'beden'), h = torba('golge' + y, p), n = secenekSay('golge', y), d = baska(n - 1, p, h, i => seviye('golge' + y, 2) ? i.tur === h.tur : true);
    return secmeli(t, { soru: S.golge, ust: `<div class="buyuk golge">${img(h.img)}</div>`, sec: [kart(h, 1), ...d.map(i => kart(i))] });
  },
  async ipucu(t, y) {
    zemin(); const l = D.ipucu.filter(x => x[0] <= y), x = torba('ipucu' + y, l), h = byId[x[1]], ayni = y === 2 && /^(zebra|baykus|ahtapot|kelebek|kirpi|limon|havuc|karpuz|uzum|fil)$/.test(h.id), d = baska(secenekSay('ipucu', y) - 1, items, h, i => ayni ? i.tur === h.tur : i.tur !== h.tur && !['beden', 'doga'].includes(i.tur));
    return secmeli(t, { soru: x[2], sec: [kart(h, 1), ...d.map(i => kart(i))], son: [h.bilgi] });
  },
  async farkli(t, y) {
    zemin(); const tl = Object.keys(D.turAd), a = torba('farkli', tl.flatMap(p => tl.filter(q => q !== p).map(q => [p, q]))), n = y === 2 && seviye('farkli2', 2) ? 5 : 3;
    const g = baska(n, items.filter(i => i.tur === a[0]), []), h = torba('farkli-' + a[1], items.filter(i => i.tur === a[1]));
    return secmeli(t, { soru: S.farkli, sec: [kart(h, 1), ...g.map(i => kart(i, 0, C.ad(i)))], son: [D.turAd[a[0]]], ovgusuz: true });
  },
  async sira(t, y) {
    zemin(); const tur1 = torba('siratur', ['yiyecek', 'hayvan', 'tasit', 'giysi', 'oyuncak', 'doga']), [a, b, c] = baska(3, items.filter(i => i.tur === tur1), []), z = seviye('sira', 2);
    const o = sec([[[a, b]], [[a, b], [a, a, b], [a, b, b]], [[a, b, c], [a, a, b], [a, b, b]]][z]), u = 5, dz = Array.from({ length: u + 1 }, (_, i) => o[i % o.length]), h = dz[u];
    return secmeli(t, { soru: S.sira, ust: dz.slice(0, u).map(i => `<div class="kucuk">${img(i.img)}</div>`).join('') + '<div class="kucuk bos"></div>', sec: [a, b, c].map(i => kart(i, i === h, C.ad(i))) });
  },
  async ilkses(t) {
    zemin(); const bas = i => i.ad[0].toLocaleLowerCase('tr-TR'), p = byId[torba('ilkses', D.benzer)], h = torba('ilk-' + p.id, items.filter(i => i !== p && bas(i) === bas(p) && i.ad.split(' ')[0] !== p.ad.split(' ')[0])), d = baska(2, items, [h, p], (i, s) => bas(i) !== bas(p) && !s.some(q => bas(q) === bas(i)));
    return secmeli(t, { soru: [C.ad(p), C.ilk(p)], ust: `<div class="buyuk">${img(p.img)}</div>`, sec: [kart(h, 1, C.ad(h)), ...d.map(i => kart(i, 0, C.ad(i)))], son: [C.ad(p)] });
  },
  async ikiadim(t, y) {
    zemin(); const l = baska(y === 2 ? 4 : 3, havuz(y), []), n = y === 2 && seviye('ikiadim2', 2) ? 3 : 2, hedef = l.slice(0, n); let k = 0, hata = 0, bitti = 0;
    koy(`<div class="sec n${l.length}">${karis(l).map(i => `<button class="kart" data-id="${i.id}" aria-label="seçenek">${img(i.img)}</button>`).join('')}</div>`);
    const soru = hedef.flatMap((i, q) => [q ? S.sonra : S.once, C.ad(i)]); sor(soru); const dur = hatirlat(13000);
    await new Promise((ok, no) => {
      const id = setInterval(() => { if (t !== tur) { clearInterval(id); dur(); no(new Kesildi()); } }, 200);
      dokunus(kutu(), '.kart:not(.dogru)', async b => {
        if (bitti) return; dur();
        if (b.dataset.id === hedef[k].id) { b.classList.add('dogru'); b.classList.remove('ipucu'); Ses.tini(523 + k * 130, 0, .8); if (hata > 1 && hedef[k + 1]) kutu().querySelector(`[data-id="${hedef[k + 1].id}"]`).classList.add('ipucu'); if (++k === n) { bitti = 1; await bekle(600); await soyle([torba('ovgu', D.ovgu)]); await bekle(400); clearInterval(id); t === tur ? ok() : no(new Kesildi()); } }
        else { hata++; k = 0; kutu().querySelectorAll('.kart').forEach(x => x.classList.remove('dogru', 'ipucu')); if (hata > 1) kutu().querySelector(`[data-id="${hedef[0].id}"]`).classList.add('ipucu'); soyle([S.gel, ...soru]); }
      });
    }); return hata;
  },
  async rutin(t, y) {
    const R = torba('rutin' + y, D.rutinler); zemin(R.yer); let hata = 0, alinan = []; await Promise.race([soyle(R.bas), bekle(6000)]); canli(t);
    for (let k = 0; k < R.adim.length; k++) {
      const h = byId[R.adim[k][0]], idler = R.adim.map(a => a[0]), d = baska([1, 1, 2][y], items.filter(i => ['hayvan', 'tasit'].includes(i.tur)), h), sonraki = R.adim[k + 1] && y ? [byId[R.adim[k + 1][0]]] : [];
      hata += await secmeli(t, { soru: R.adim[k][1], ust: `<div class="buyuk">${img(R.buyu ? R.buyu[k] : R.kim)}</div>${alinan.map(a => `<div class="kucuk">${img(a.img)}</div>`).join('')}`, sec: [kart(h, 1), ...[...sonraki, ...d].map(i => kart(i))], ovgusuz: true });
      alinan.push(h); await temizle(t);
    }
    koy(`<div class="soru" style="grid-template-rows:1fr"><div class="ust" style="flex-wrap:wrap"><div class="buyuk" style="max-height:240px;height:60%">${img(R.buyu ? R.buyu.at(-1) : R.kim)}</div>${alinan.map(a => `<div class="kucuk">${img(a.img)}</div>`).join('')}</div></div>`);
    Ses.dogru(); await bekle(700); canli(t); await soyle(R.son); await bekle(1500); canli(t); return hata;
  },
  async hikaye(t, y) {
    const l = D.hikayeler.filter(h => y === 0 ? h.yas === 0 : y === 1 ? h.yas < 2 : h.yas > 0), H = torba('hikaye' + y, l), ok = $('#sayfa'); let on = '';
    for (const [yer, cumle, ...ak] of H.s) {
      if (yer !== on) zemin(on = yer);
      koy(`<div class="alan">${ak.map(a => `<div class="varlik" style="left:${a[1]}%;top:${a[2]}%;width:min(${Math.min(a[3] * 1.25, 2 * Math.min(a[1], 100 - a[1]))}%,${a[3] * .72}vh)">${img(a[0])}</div>`).join('')}</div>`);
      await sor(cumle); await bekle(500); canli(t); ok.hidden = false;
      await new Promise((gec, no) => { const id = setInterval(() => { if (t !== tur) { clearInterval(id); no(new Kesildi()); } }, 200); ok.onclick = () => { clearInterval(id); gec(); }; });
      ok.hidden = true; await temizle(t);
    }
    if (H.soru && y) { const [s, d, yn] = H.soru; return secmeli(t, { soru: s, sec: [d, ...yn].map(c => ({ html: img(c), dogru: c === d, ad: c === d ? '' : (items.find(i => i.img === c) ? C.bu(items.find(i => i.img === c)) : '') })) }); }
    await soyle(torba('ovgu', D.ovgu)); canli(t); return 0;
  },
  async yapboz(t, y) {
    const sv = seviye('yapboz' + y, 2), [st, sr] = [[1, 2], [2, 2], [2, 3], [3, 3], [3, 4]][Math.min(y + sv, y + 1 + (y === 2 ? 1 : 0))];
    const i = torba('yapboz' + y, havuz(y).filter(x => x.yer && x.tur !== 'esya')); zemin('oda'); koy('<div id="yb" style="position:relative;width:100%;height:100%"></div>');
    const K = $('#yb'), en = K.clientWidth, boy = K.clientHeight, yatay = en > boy * 1.2, B = Math.floor(yatay ? Math.min(boy, en * .5) : Math.min(en - 16, boy * (st === 1 ? .48 : .56))), bx = yatay ? 8 : (en - B) / 2, tohum = r(40) + 1;
    const res = (x, yy) => `<div class="resim" style="width:${B}px;height:${B}px;left:${-x}px;top:${-yy}px">${sahne(i.yer, tohum)}<div style="left:50%;top:56%;width:66%">${img(i.img)}</div></div>`;
    const pw = B / st, ph = B / sr; K.innerHTML = `<div class="tahta" style="position:absolute;left:${bx}px;top:8px;width:${B}px;height:${B}px"><div class="silik">${res(0, 0)}</div></div>`;
    const yerler = karis(Array.from({ length: st * sr }, (_, k) => k)), P = [];
    yerler.forEach((k, q) => {
      const x = (k % st) * pw, yy = Math.floor(k / st) * ph, e = document.createElement('div'), N = st * sr; e.className = 'parca';
      const kol = st === 1 ? 1 : yatay ? 2 : Math.min(N, N <= 4 ? 2 : N <= 6 ? 3 : 4), ax = yatay ? B + 30 : 0, aw = en - ax, ay = yatay ? 0 : B + 26, ah = boy - ay, ss = Math.ceil(N / kol);
      const px = ax + (q % kol + .5) * aw / kol - pw / 2, py = ay + (Math.floor(q / kol) + .5) * ah / ss - ph / 2;
      Object.assign(e.style, { width: pw + 'px', height: ph + 'px', left: Math.max(0, Math.min(en - pw, px)) + 'px', top: Math.min(boy - ph + 60, Math.max(ay - 14, py)) + 'px' }); e.innerHTML = res(x, yy); e._h = [bx + x, 8 + yy]; K.append(e); P.push(e);
    });
    sor(S.yapboz); let kalan = P.length; const dur = hatirlat(16000);
    await new Promise((ok, no) => {
      const id = setInterval(() => { if (t !== tur) { clearInterval(id); dur(); no(new Kesildi()); } }, 200);
      P.forEach(e => {
        let b = null; const otur = () => { e.classList.remove('tut'); e.classList.add('yerde'); e.style.left = e._h[0] + 'px'; e.style.top = e._h[1] + 'px'; Ses.tini(523 + (P.length - kalan) * 60, 0, .7, .12); if (!--kalan) { clearInterval(id); dur(); setTimeout(() => t === tur ? ok() : no(new Kesildi()), 700); } };
        e.onpointerdown = v => { if (e.classList.contains('yerde')) return; b = [v.clientX, v.clientY, e.offsetLeft, e.offsetTop, 0]; try { e.setPointerCapture(v.pointerId); } catch (_) {} e.classList.add('tut'); };
        e.onpointermove = v => { if (!b) return; const dx = v.clientX - b[0], dy = v.clientY - b[1]; if (Math.hypot(dx, dy) > 8) b[4] = 1; e.style.left = b[2] + dx + 'px'; e.style.top = b[3] + dy + 'px'; };
        e.onpointerup = e.onpointercancel = () => { if (!b) return; const oyna = b[4], x0 = b[2], y0 = b[3]; b = null; e.classList.remove('tut'); const u = Math.hypot(e.offsetLeft - e._h[0], e.offsetTop - e._h[1]); if (u < Math.max(pw, ph) * .5 || (!oyna && y === 0)) otur(); else if (e.offsetLeft < -pw / 2 || e.offsetLeft > en - pw / 2 || e.offsetTop < -ph / 2 || e.offsetTop > boy) { e.style.left = x0 + 'px'; e.style.top = y0 + 'px'; } };
      });
    });
    Ses.dogru(); await bekle(700); canli(t); await soyle([S.yaptin, C.ad(i)]); await bekle(900); canli(t); return 0;
  },
  async hafiza(t, y) {
    zemin(); const n = y < 2 ? (seviye('hafiza' + y, 2) ? 4 : 3) : [4, 6, 6][seviye('hafiza2', 2)], l = baska(n, items, []), k = karis([...l, ...l]); let ac = [], bul = 0, hata = 0, mesgul = false;
    koy(`<div class="sec n${n * 2}">${k.map((i, q) => `<button class="kart" data-q="${q}" aria-label="kapalı kart" style="background:#f4978e">${img('2b50')}</button>`).join('')}</div>`);
    const goster = (b, a) => { b.style.opacity = 0; setTimeout(() => { b.innerHTML = img(a ? k[b.dataset.q].img : '2b50'); b.style.background = a ? '' : '#f4978e'; b.style.opacity = ''; }, 260); };
    sor(S.hafiza); const dur = hatirlat(15000);
    await new Promise((ok, no) => {
      const id = setInterval(() => { if (t !== tur) { clearInterval(id); dur(); no(new Kesildi()); } }, 200);
      dokunus(kutu(), '.kart:not(.dogru)', async b => {
        if (mesgul || ac.includes(b)) return; dur(); goster(b, 1); ac.push(b); const i = k[b.dataset.q];
        if (ac.length < 2) return soyle(C.ad(i));
        mesgul = true; const [p, q] = ac; await soyle(C.ad(i)); if (t !== tur) return;
        if (k[p.dataset.q] === i) { p.classList.add('dogru'); q.classList.add('dogru'); Ses.dogru(); bul++; await bekle(900); } else { hata++; await bekle(900); goster(p); goster(q); await bekle(500); }
        ac = []; mesgul = false; if (bul === n) { clearInterval(id); await soyle(torba('ovgu', D.ovgu)); t === tur ? ok() : no(new Kesildi()); }
      });
    }); return hata > n * 2 ? 2 : hata > n ? 1 : 0;
  },
  async ciz(t) {
    koy(`<canvas id="tuval"></canvas><div id="boyalar">${Object.values(D.renkKod).slice(0, 7).map((c, i) => `<button aria-label="renk" data-c="${c}" class="${i === 2 ? 'secili' : ''}" style="background:${c}"></button>`).join('')}<button class="sil" aria-label="Temizle">${img('1f9f9')}</button></div>`);
    const c = $('#tuval'), g = c.getContext('2d'); let renk = D.renkKod.mavi, k = 1; const p = new Map();
    // Tuvalin ekrandaki gerçek yerine göre çizer; ekran döner ya da boyu değişirse resim korunur.
    const boyutla = () => { const q = c.getBoundingClientRect(), o = Math.min(devicePixelRatio || 1, 2), w = Math.round(q.width * o), h = Math.round(q.height * o); if (!w || !h || (c.width === w && c.height === h)) return; const e = document.createElement('canvas'); e.width = c.width; e.height = c.height; e.getContext('2d').drawImage(c, 0, 0); const k0 = k, ilk = !c.dataset.v; c.width = w; c.height = h; c.dataset.v = 1; k = o; if (!ilk) g.drawImage(e, 0, 0, e.width * k / k0, e.height * k / k0); };
    const yer = e => { const q = c.getBoundingClientRect(); return [(e.clientX - q.left) * c.width / q.width, (e.clientY - q.top) * c.height / q.height]; };
    const cizgi = (a, b) => { g.lineCap = g.lineJoin = 'round'; g.lineWidth = 17 * k; g.strokeStyle = renk; g.beginPath(); g.moveTo(...a); g.lineTo(b[0] + .01, b[1]); g.stroke(); };
    boyutla(); const izle = new ResizeObserver(boyutla); izle.observe(c);
    c.onpointerdown = e => { const a = yer(e); p.set(e.pointerId, a); cizgi(a, a); };
    c.onpointermove = e => { const a = p.get(e.pointerId); if (!a) return; const b = yer(e); cizgi(a, b); p.set(e.pointerId, b); };
    c.onpointerup = c.onpointercancel = e => p.delete(e.pointerId);
    dokunus(kutu(), '#boyalar button', b => { if (b.dataset.c) { renk = b.dataset.c; $('#boyalar .secili').classList.remove('secili'); b.classList.add('secili'); Ses.tini(600, 0, .4, .07); } else g.clearRect(0, 0, c.width, c.height); });
    sor(S.ciz); try { await sonsuz(t); } finally { izle.disconnect(); }
  },
  async muzik(t) {
    zemin('gok'); const f = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25], c = ['#e5484d', '#f58a35', '#f7c531', '#48a860', '#3fb3b0', '#3f8fe0', '#8a5bc7', '#ef7fae'];
    koy(`<div class="tuslar">${f.map((_, i) => `<button aria-label="nota" data-i="${i}" style="background:${c[i]};width:${100 - i * 6}%"></button>`).join('')}</div>`); let son = null;
    const cal = b => { if (!b || b === son) return; son = b; Ses.tini(f[b.dataset.i], 0, 1.6, .24); b.classList.add('cal'); setTimeout(() => b.classList.remove('cal'), 350); }, T = $('.tuslar'); T.style.touchAction = 'none';
    T.onpointerdown = e => { son = null; if (e.target.releasePointerCapture) try { e.target.releasePointerCapture(e.pointerId); } catch (_) {} cal(e.target.closest('[data-i]')); }; T.onpointermove = e => { if (e.buttons) { const x = document.elementFromPoint(e.clientX, e.clientY); cal(x && x.closest('.tuslar [data-i]')); } };
    sor(S.muzik); await sonsuz(t);
  },
  async hareket(t, y) {
    zemin(sec(['ciftlik', 'gok', 'orman'])); const h = torba('hareket' + y, D.hareket.filter(x => x[0] <= y)); koy(`<div class="varlik" style="left:50%;top:44%;width:min(74%,42vh)">${img(byId[h[1]].img)}</div>`);
    await sor(h[2]); canli(t); await bekle(1200); canli(t); soyle(S.bittiHareket); const K = $('#kirpi');
    await new Promise((ok, no) => { K.dataset.bekle = 1; const son = () => { clearInterval(id); delete K.dataset.bekle; K.removeEventListener('click', bas); }, bas = () => { son(); ok(); }, id = setInterval(() => { if (t !== tur) { son(); no(new Kesildi()); } }, 200); K.addEventListener('click', bas); });
    await soyle(S.bravo); await bekle(300); canli(t); return 0;
  },
  async nefes(t) {
    zemin('gok'); koy(`<div class="balon">${img('1f388')}</div>`); await bekle(500); const b = $('.balon');
    for (let k = 0; k < 3; k++) { canli(t); b.style.transform = 'scale(1)'; await Promise.all([k < 2 ? soyle(S.al) : 0, bekle(4300)]); canli(t); b.style.transform = 'scale(.45)'; await Promise.all([k < 2 ? soyle(S.ver) : 0, bekle(4600)]); }
    canli(t); await soyle(torba('ovgu', D.ovgu)); return 0;
  }
};
const sonsuz = t => new Promise((_, no) => { const id = setInterval(() => { if (t !== tur) { clearInterval(id); no(new Kesildi()); } }, 200); });
const enSev = { bul: 3 };
window.Oyun = {
  Kesildi, Kes, zemin, oku, yaz, torba, karis, sec, img, temizle, canli, simdi: () => tur, tekrar: () => sonSoru.length && soyle(sonSoru), liste: oyun,
  async oyna(ad, y) { const t = tur, h = await oyun[ad](t, y); canli(t); puan(ad === 'sira' || ad === 'ilkses' ? ad : ad + y, h || 0, enSev[ad] || 2); await temizle(t); },
  tur: { dokun: 2, bul: 6, renk: 6, sekil: 6, boy: 5, sakla: 2, say: 4, azcok: 5, duygu: 5, ses: 5, golge: 5, ipucu: 5, farkli: 5, sira: 5, ilkses: 5, ikiadim: 4, rutin: 1, hikaye: 1, yapboz: 2, hafiza: 1, ciz: 1, muzik: 1, hareket: 3, nefes: 1 },
  sirala: [['dokun', 'bul', 'hikaye', 'sakla', 'renk', 'ciz', 'yapboz', 'ses', 'say', 'rutin', 'boy', 'muzik', 'duygu', 'hareket', 'nefes', 'golge', 'sekil', 'azcok'],
    ['bul', 'ipucu', 'hikaye', 'yapboz', 'say', 'ciz', 'hafiza', 'renk', 'golge', 'sekil', 'rutin', 'muzik', 'ses', 'duygu', 'azcok', 'farkli', 'ikiadim', 'hareket', 'dokun', 'sakla', 'nefes'],
    ['ipucu', 'hafiza', 'hikaye', 'sira', 'say', 'ciz', 'ilkses', 'yapboz', 'farkli', 'sekil', 'ikiadim', 'muzik', 'azcok', 'golge', 'duygu', 'ses', 'rutin', 'hareket', 'dokun', 'bul', 'nefes']]
};
})();
