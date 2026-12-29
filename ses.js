/* 3 boyut ya da yükleme sorunu olursa boş ekran yerine açıklama gösterilir. */
window.__yok = b => { const u = document.querySelector('#ust'); if (!u || u.innerHTML) return; u.innerHTML = '<div class="yetiskin"><h1></h1><p></p><p><button class="dugme">Yeniden dene</button></p></div>'; u.querySelector('h1').textContent = b ? 'Uygulama açılamadı' : 'Bu tarayıcı 3 boyutlu görüntüyü açamıyor'; u.querySelector('p').textContent = b ? 'İnternetinizi kontrol edip yeniden deneyin.' : 'Uygulamayı telefonunuzun kendi tarayıcısında açın: iPhone için Safari, Android için Chrome. Telefonunuz çok eskiyse güncelleme gerekebilir.'; u.querySelector('button').onclick = () => location.reload(); };
setTimeout(() => { if (!window.__acildi) window.__yok(1); }, 15000);
/* Ses: hazır konuşmalar, ailenin kendi kayıtları (yalnızca bu telefonda, IndexedDB), yumuşak tınılar. */
(function () {
'use strict';
let ctx, veri, dizin = {}, calan = null, jeton = 0, db = null;
const oturum = t => { try { navigator.audioSession.type = t; } catch (e) {} };
const kendi = new Set(), bellek = new Map();
const ac = () => {
  if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); oturum('playback'); }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  return ctx;
};
addEventListener('pointerdown', ac, true); addEventListener('pointerup', ac, true);
document.addEventListener('visibilitychange', () => { if (!ctx) return; document.hidden ? ctx.suspend().catch(() => {}) : ctx.resume().catch(() => {}); });

const yukle = Promise.all([fetch('ses.json').then(r => r.json()), fetch('ses.mp3').then(r => r.arrayBuffer())]).then(([j, b]) => { dizin = j; veri = b; });
yukle.catch(() => {});

const dbAc = new Promise(res => {
  try {
    const i = indexedDB.open('minik-kirpi', 1);
    i.onupgradeneeded = () => i.result.createObjectStore('ses');
    i.onsuccess = () => { db = i.result; const k = db.transaction('ses').objectStore('ses').getAllKeys(); k.onsuccess = () => { k.result.forEach(x => kendi.add(x)); res(); }; k.onerror = res; };
    i.onerror = i.onblocked = () => res();
  } catch (e) { res(); }
});
const istek = (mod, f) => new Promise((ok, no) => {
  if (!db) return no(new Error('depo yok'));
  const t = db.transaction('ses', mod), r = f(t.objectStore('ses')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => no(t.error);
});

async function tampon(m) {
  if (bellek.has(m)) return bellek.get(m);
  await yukle; await dbAc;
  let ham;
  if (kendi.has(m)) { try { const k = await istek('readonly', s => s.get(m)); ham = k.veri.slice(0); } catch (e) {} }
  if (!ham) { const d = dizin[m]; if (!d) return null; ham = veri.slice(d[0], d[0] + d[1]); }
  const b = await new Promise((ok, no) => { const p = ac().decodeAudioData(ham, ok, no); if (p && p.catch) p.catch(no); });
  if (bellek.size > 60) bellek.delete(bellek.keys().next().value);
  bellek.set(m, b); return b;
}
const bekle = ms => new Promise(r => setTimeout(r, ms));
const sus = () => { jeton++; if (calan) { try { calan.stop(); } catch (e) {} calan = null; } document.body.dispatchEvent(new CustomEvent('konus', { detail: false })); };

/* Cümleleri sırayla söyler. Yeni bir söz gelirse öncekini keser ve false döner. */
async function soyle(liste) {
  sus(); const j = jeton; liste = [].concat(liste).filter(Boolean);
  for (const m of liste) {
    let b = null; try { b = await tampon(m); } catch (e) {}
    if (j !== jeton) return false;
    if (!b) { await bekle(700); if (j !== jeton) return false; continue; }
    document.body.dispatchEvent(new CustomEvent('konus', { detail: true }));
    await new Promise(r => {
      const k = ctx.createBufferSource(), g = ctx.createGain(); k.buffer = b; g.gain.value = m.startsWith('fx:') ? .7 : 1; k.connect(g).connect(ctx.destination);
      k.onended = r; calan = k; k.start(); setTimeout(r, b.duration * 1000 + 1500);
    });
    if (j !== jeton) return false;
    await bekle(170); if (j !== jeton) return false;
  }
  document.body.dispatchEvent(new CustomEvent('konus', { detail: false }));
  return true;
}
function tini(f, gec = 0, uz = 1.1, g = .16) {
  const c = ac(), t = c.currentTime + gec, a = c.createGain(); a.connect(c.destination);
  a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .02); a.gain.exponentialRampToValueAtTime(.0008, t + uz);
  [[1, 1], [2, .22], [3.98, .07]].forEach(([k, s]) => { const o = c.createOscillator(), h = c.createGain(); o.type = 'sine'; o.frequency.value = f * k; h.gain.value = s; o.connect(h).connect(a); o.start(t); o.stop(t + uz + .05); });
}
const dogru = () => { tini(523.25); tini(659.25, .14); tini(783.99, .28, 1.5); };

/* Kayıt: mikrofon yalnızca düğmeye basınca açılır, bitince kapatılır. Ses hiçbir yere gönderilmez. */
let kayitci = null;
async function kaydet(m) {
  if (kayitci) return;
  sus();
  oturum('play-and-record');
  let akis; try { akis = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch (e) { oturum('playback'); throw e; }
  const parca = [], r = new MediaRecorder(akis);
  const son = new Promise((ok, no) => {
    r.ondataavailable = e => e.data.size && parca.push(e.data);
    r.onstop = async () => {
      clearTimeout(sinir); akis.getTracks().forEach(t => t.stop()); kayitci = null; oturum('playback');
      try {
        const v = await new Blob(parca, { type: r.mimeType }).arrayBuffer();
        await ac().decodeAudioData(v.slice(0)); // çalınabildiğinden emin ol
        await istek('readwrite', s => s.put({ veri: v, tur: r.mimeType }, m)); kendi.add(m); bellek.delete(m); ok();
      } catch (e) { no(e); }
    };
  });
  son.catch(() => {});
  const sinir = setTimeout(() => r.state === 'recording' && r.stop(), 20000);
  kayitci = r; r.start(); return son;
}
const kayitDur = () => kayitci && kayitci.state === 'recording' && kayitci.stop();
const kayitSil = async m => { await istek('readwrite', s => s.delete(m)); kendi.delete(m); bellek.delete(m); };
const hepsiniSil = async () => { await istek('readwrite', s => s.clear()); kendi.clear(); bellek.clear(); };
/* Doğa sesi: kısa kayıt, uçları birbirine karıştırılarak kesintisiz çalar. */
let ort = null, ortAd = null;
const ORT = { ciftlik: ['or:kus', .16], orman: ['or:kus', .22], savan: ['or:cir', .1], dinozor: ['or:cir', .12], deniz: ['or:su', .12], kar: ['or:ruz', .16], gece: ['or:cir', .13] };
async function ortam(ad) {
  if (ad === ortAd) return; ortAd = ad; const eski = ort; ort = null; if (eski) { eski.g.gain.setTargetAtTime(0, ctx.currentTime, .6); clearInterval(eski.id); }
  if (!ad || !ORT[ad]) return; let b; try { b = await tampon(ORT[ad][0]); } catch (e) {} if (!b || ortAd !== ad) return;
  const c = ac(), g = c.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(ORT[ad][1], c.currentTime, 1.5); g.connect(c.destination); const G = 1.1, L = b.duration - G; let s = c.currentTime + .05;
  const cal = () => { while (s < c.currentTime + 2.5) { const k = c.createBufferSource(), h = c.createGain(); k.buffer = b; h.gain.setValueAtTime(0, s); h.gain.linearRampToValueAtTime(1, s + G); h.gain.setValueAtTime(1, s + L); h.gain.linearRampToValueAtTime(0, s + L + G); k.connect(h).connect(g); k.start(s); s += L; } };
  cal(); ort = { g, id: setInterval(() => { if (c.state !== 'running') return; if (s < c.currentTime) s = c.currentTime + .05; cal(); }, 1000) };
}
/* Kısa malzeme sesleri: süzülmüş gürültü */
let gur; function vur(f, q, uz, g, gec = 0) { const c = ac(); if (!gur) { gur = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = gur.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const t = c.currentTime + gec, k = c.createBufferSource(), b = c.createBiquadFilter(), a = c.createGain(); k.buffer = gur; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0005, t + uz); k.connect(b).connect(a).connect(c.destination); k.start(t, Math.random() * .5, uz + .05); }
const tik = () => { vur(1150, 7, .09, 1.1); vur(420, 5, .13, .9); }, tok = () => vur(240, 4, .16, .8), cit = () => { for (let i = 0; i < 4; i++) vur(1900 + Math.random() * 1400, 2, .05, .22, i * .045); }, hisir = () => { for (let i = 0; i < 7; i++) vur(3200 + Math.random() * 2500, .9, .1, .13, i * .06); };
/* Ses kutuları: 0 pirinç … 5 çakıl */
const cing = k => { const K = [[6200, 1.2, .035, .12, 26], [420, 6, .11, 1, 4], [2500, 3, .05, .35, 13], [1150, 9, .09, .9, 6], [3900, 14, .3, .5, 5], [760, 3, .05, .6, 18]][k]; for (let i = 0; i < K[4]; i++) vur(K[0] * (.85 + Math.random() * .3), K[1], K[2], K[3] * (.5 + Math.random() * .5), Math.random() * .75); };
window.Ses = { ortam, tik, tok, cit, hisir, cing,  soyle, sus, tini, dogru, bekle, kaydet, kayitDur, kayitSil, hepsiniSil, kendi, hazir: Promise.all([yukle, dbAc]), kayitVar: () => !!(db && navigator.mediaDevices && window.MediaRecorder), varMi: m => !!dizin[m] };
})();
