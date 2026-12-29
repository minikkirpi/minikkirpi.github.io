/* Ana akış: ana ekran, yaş, dünyalar, atölye, boyama, süre, ebeveyn bölümü. */
import * as M from './motor.js'; import * as D from './dunya.js'; import * as A from './atolye.js';
import { S, C, yas as YAS, dunyalar, dunyaIs, isler, cumleler, renkKod } from './icerik.js';
import { Kesildi, kes, simdi, canli, oku, yaz, torba, tekrar, unut, bekle, sor } from './akis.js';
const $ = s => document.querySelector(s), Ses = window.Ses, soyle = Ses.soyle, goster = (id, v) => { $(id).hidden = !v; };
let yas = oku('yas', null), yer = null, kilit = false; const SURE = [15, 20, 30], ks = f => `<img src="r/${f}.webp" alt="" loading="lazy">`;
if (yas !== null && !YAS[yas]) yas = null;
const gun = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
document.body.addEventListener('konus', e => $('#kirpi').classList.toggle('konus', e.detail));
M.tuval.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload(); });

/* ---- Süre ---- */
let kul = oku('kullanim', { gun: gun(), sn: 0 }), otur = oku('oturum', { sn: 0, son: 0, uyku: false }), uyardi = false;
if (Date.now() - otur.son > (otur.uyku ? 180 : 45) * 60e3) otur = { sn: 0, son: Date.now(), uyku: false };
const sinir = () => oku('sure', SURE[yas || 0]) * 60, oturYaz = () => { otur.son = Date.now(); yaz('oturum', otur); }, doldu = () => otur.sn >= sinir();
setInterval(() => { if (document.hidden || yas === null || kilit || $('.yetiskin')) return; if (kul.gun !== gun()) kul = { gun: gun(), sn: 0 }; kul.sn++; otur.sn++; if (otur.sn % 5 === 0) { yaz('kullanim', kul); oturYaz(); } if (otur.sn > sinir() + 150) uyut(); }, 1000);
function hepsiKapat() { kes(); unut(); Ses.sus(); D.kapat(); A.kapat(); yer = null; ['#ana', '#menu', '#boya', '#isler', '#ev', '#kirpi', '#sil'].forEach(x => goster(x, 0)); }
async function uyut() { if (kilit) return; kilit = true; hepsiKapat(); otur.uyku = true; oturYaz(); yaz('kullanim', kul); $('#ust').innerHTML = `<div id="uyku"><button class="yuvarlak" aria-label="Yetişkin girişi">${AYARI}</button></div>`; $('#uyku button').onclick = () => gecit(ayarlar); await soyle(S.uyku); }
function uyandir() { kilit = false; uyardi = false; otur = { sn: 0, son: Date.now(), uyku: false }; oturYaz(); $('#ust').innerHTML = ''; ana(); }
async function sureBak() { if (doldu()) { await uyut(); throw new Kesildi(); } if (!uyardi && sinir() - otur.sn < 75) { uyardi = true; await soyle(S.azKaldi); } }

const AYARI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/><g fill="#fffaf0"><circle cx="9" cy="7" r="2.3"/><circle cx="15" cy="12" r="2.3"/><circle cx="8" cy="17" r="2.3"/></g></svg>';
const perde = v => $('#perde').classList.toggle('acik', v);
/* ---- Ana ekran ---- */
const DS = { ciftlik: 'Çiftlik', orman: 'Orman', deniz: 'Deniz', savan: 'Sıcak ülke', kar: 'Kar ülkesi', dinozor: 'Dinozorlar' };
function ana() {
  hepsiKapat(); if (yas === null) return yasSec(); if (doldu()) return uyut(); const y = YAS[yas], e = $('#ana');
  e.innerHTML = `<div class="ic"><div class="bas"><div class="k">${ks('kirpi')}</div><h1>Minik Kirpi</h1><button class="yasd" id="yasd" style="background:${y.renk}" aria-label="Yaşı değiştir"><span>${ks(y.res)}</span>${y.ad}<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6l5 5 5-5"/></svg></button></div>
  <div class="izgara"><button class="kart genis" data-g="atolye">${ks('atolye')}<b>Atölye</b></button>${Object.keys(DS).map((d, i) => `<button class="kart" data-d="${d}" style="animation-delay:${.05 * i}s">${ks('d_' + d)}<b>${DS[d]}</b></button>`).join('')}</div>
  <div class="alt"><button class="ayarb" id="ayar">${AYARI}Anne baba bölümü</button></div></div>`;
  goster('#ana', 1); e.scrollTop = 0; $('#yasd').onclick = yasSec; $('#ayar').onclick = () => gecit(ayarlar); e.querySelector('.k').onclick = () => soyle(S.merhaba);
  e.querySelectorAll('.kart').forEach(k => k.onclick = () => k.dataset.g ? atolye() : dunya(k.dataset.d));
}
function yasSec() {
  hepsiKapat(); soyle(S.yas); $('#ust').innerHTML = `<div class="yetiskin" style="background:#f6e6cb"><div style="width:130px;height:104px;margin:auto">${ks('kirpi')}</div><h1 style="text-align:center">Kaç yaşında?</h1><p style="text-align:center">Oyunlar yaşa göre değişir. Ana ekrandaki yaş düğmesinden istediğiniz an değiştirebilirsiniz.</p><div class="yas">${YAS.map((y, i) => `<button data-y="${i}" class="${i === yas ? 'on' : ''}" style="background:${y.renk}"><span>${ks(y.res)}</span><span><b>${y.ad}</b><small>${y.alt}</small></span></button>`).join('')}</div>${yas === null ? '<p class="not" style="margin-top:18px">Üyelik ve reklam yok. Uygulama hiçbir bilgiyi dışarı göndermez.</p>' : '<p style="text-align:center;margin-top:18px"><button class="dugme acik" id="vaz">Geri dön</button></p>'}</div>`;
  const ilk = yas === null; $('#ust').onclick = e => { if (e.target.closest('#vaz')) { $('#ust').onclick = null; $('#ust').innerHTML = ''; return ana(); } const b = e.target.closest('[data-y]'); if (!b) return; $('#ust').onclick = null; if (+b.dataset.y !== yas) { yas = +b.dataset.y; yaz('yas', yas); try { localStorage.removeItem('minik-kirpi:sure'); } catch (_) {} } $('#ust').innerHTML = ''; ana(); soyle(ilk ? S.merhaba : S.sec); };
}
/* ---- Dünya ---- */
async function dunya(ad) {
  kes(); const t = simdi(); perde(1); const s = soyle(dunyalar[ad].ad); await bekle(260);
  try { await D.ac(ad, yas); canli(t); goster('#ana', 0); goster('#menu', 0); yer = ad; const l = D.isListesi(ad), n = $('#isler'); n.innerHTML = l.map(i => `<button data-i="${i}" aria-label="${dunyaIs[i]}">${ks('i_' + i)}</button>`).join(''); n.className = l.length > 6 ? 'yedi' : ''; goster('#isler', 1); goster('#ev', 1); goster('#kirpi', 1); await bekle(350); perde(0); await s; canli(t); await bekle(300); canli(t); sor([S.dokun]); unut(); }
  catch (e) { perde(0); if (!(e instanceof Kesildi)) { console.error(e); ana(); } }
}
$('#isler').onclick = async e => { const b = e.target.closest('[data-i]'); if (!b || !yer) return; kes(); const t = simdi(), i = b.dataset.i; $('#isler').classList.add('oyunda'); try { D.toparla(); await soyle(dunyaIs[i]); canli(t); await D.yap(i); canli(t); await sureBak(); canli(t); await soyle(torba('bit', [S.bitti, S.dokun])); } catch (x) { if (!(x instanceof Kesildi)) { console.error(x); D.toparla(); } } finally { if (t === simdi()) $('#isler').classList.remove('oyunda'); } };
/* ---- Atölye ---- */
function atolye(sessiz) {
  hepsiKapat(); if (doldu()) return uyut(); yer = 'atolye'; const e = $('#menu'), l = Object.entries(isler).filter(([, i]) => i.y[0] <= yas && i.y[1] >= yas);
  e.innerHTML = `<div class="ic"><div class="izgara">${l.map(([k, i], q) => `<button class="kart" data-k="${k}" aria-label="${i.ad}" style="animation-delay:${Math.min(q, 8) * .05}s">${ks('a_' + k)}</button>`).join('')}</div></div>`; goster('#menu', 1); goster('#ev', 1); goster('#kirpi', 1); e.scrollTop = 0; e.querySelectorAll('.kart').forEach(k => k.onclick = () => calisma(k.dataset.k)); if (sessiz !== true) { sor(S.atolye); }
}
async function calisma(k) {
  if (k === 'boyama') return boyama(); kes(); unut(); const t = simdi(); perde(1); const s = soyle(isler[k].ad); await bekle(260);
  try { await A.ac(); canli(t); goster('#menu', 0); goster('#ana', 0); goster('#isler', 0); goster('#ev', 1); goster('#kirpi', 1); yer = 'calisma'; goster('#sil', k === 'kum'); await bekle(200); perde(0); await s; canli(t); await A.yap(k, yas); canli(t); await sureBak(); canli(t); await soyle(S.bitti); canli(t); atolye(true); }
  catch (e) { perde(0); if (!(e instanceof Kesildi)) { console.error(e); atolye(true); } }
}
$('#sil').onclick = () => yer === 'boya' ? boyaSil() : A.silKum();
/* ---- Boyama ---- */
let boyaSil = () => {}, renk = renkKod.mavi;
{ const c = $('#tuval'), g = c.getContext('2d'), p = new Map(); let k = 1;
  const boyutla = () => { const q = c.getBoundingClientRect(), o = Math.min(devicePixelRatio || 1, 2), w = Math.round(q.width * o), h = Math.round(q.height * o); if (!w || !h || (c.width === w && c.height === h)) return; const e = document.createElement('canvas'), k0 = k, dolu = c.dataset.v; if (dolu) { e.width = c.width; e.height = c.height; e.getContext('2d').drawImage(c, 0, 0); } c.width = w; c.height = h; c.dataset.v = 1; k = o; if (dolu) g.drawImage(e, 0, 0, e.width * k / k0, e.height * k / k0); };
  const yr = e => { const q = c.getBoundingClientRect(); return [(e.clientX - q.left) * c.width / q.width, (e.clientY - q.top) * c.height / q.height]; }, ciz = (a, b) => { g.lineCap = g.lineJoin = 'round'; g.lineWidth = 18 * k; g.strokeStyle = renk; g.beginPath(); g.moveTo(...a); g.lineTo(b[0] + .01, b[1]); g.stroke(); };
  new ResizeObserver(boyutla).observe(c); c.onpointerdown = e => { boyutla(); const a = yr(e); p.set(e.pointerId, a); ciz(a, a); }; c.onpointermove = e => { const a = p.get(e.pointerId); if (!a) return; const b = yr(e); ciz(a, b); p.set(e.pointerId, b); }; c.onpointerup = c.onpointercancel = e => p.delete(e.pointerId); boyaSil = () => g.clearRect(0, 0, c.width, c.height);
  $('#boyalar').innerHTML = Object.entries(renkKod).map(([n, r]) => `<button aria-label="${n}" data-c="${r}" class="${r === renk ? 'secili' : ''}" style="background:${r}"></button>`).join(''); $('#boyalar').onclick = e => { const b = e.target.closest('button'); if (!b) return; renk = b.dataset.c; $('#boyalar .secili').classList.remove('secili'); b.classList.add('secili'); Ses.tini(600, 0, .4, .07); const n = Object.keys(renkKod).find(x => renkKod[x] === renk); soyle(C.renkAd(n)); };
}
async function boyama() { hepsiKapat(); const t = simdi(); yer = 'boya'; goster('#boya', 1); goster('#ev', 1); goster('#kirpi', 1); goster('#sil', 1); await soyle(isler.boyama.ad); if (t === simdi()) sor(isler.boyama.s); }

$('#ev').onclick = () => { perde(0); if (yer === 'calisma' || yer === 'boya') return atolye(true); if (yer && yer !== 'atolye' && $('#isler').classList.contains('oyunda')) { kes(); Ses.sus(); D.toparla(); $('#isler').classList.remove('oyunda'); return; } ana(); };
$('#kirpi').onclick = () => tekrar() || soyle(yer === 'atolye' ? S.atolye : S.dokun);

/* ---- Ebeveyn kilidi ve ayarlar ---- */
function gecit(ok) {
  if ($('#gecit')) return; const a = 3 + Math.floor(Math.random() * 7), b = 4 + Math.floor(Math.random() * 6); let v = ''; Ses.sus();
  document.body.insertAdjacentHTML('beforeend', `<div id="gecit" role="dialog" aria-label="Ebeveyn kilidi"><div><b style="font-size:20px">Yetişkin misiniz?</b><p style="margin:6px 0">${a} × ${b} kaç eder?</p><output style="font-size:34px;font-weight:700;display:block;height:46px"></output><div class="tus">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'Vazgeç', 0, 'Sil'].map(k => `<button ${isNaN(k) ? 'style="font-size:16px"' : ''}>${k}</button>`).join('')}</div></div></div>`);
  const g = $('#gecit'), o = g.querySelector('output'); g.onclick = e => { const k = e.target.closest('.tus button'); if (!k) return; const x = k.textContent; if (x === 'Vazgeç') return g.remove(); v = x === 'Sil' ? '' : (v + x).slice(0, 2); o.textContent = v; if (v.length === String(a * b).length) { if (+v === a * b) { g.remove(); ok(); } else setTimeout(() => { v = ''; o.textContent = ''; }, 500); } };
}
const ik = { cal: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', mik: '<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></g>', dur: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>', sil: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' }, svg = k => `<svg viewBox="0 0 24 24">${ik[k]}</svg>`;
async function ayarlar() {
  hepsiKapat(); await Ses.hazir.catch(() => {}); const P = cumleler(), dk = Math.floor(kul.gun === gun() ? kul.sn / 60 : 0), sr = oku('sure', SURE[yas]);
  $('#ust').onclick = null; $('#ust').innerHTML = `<div class="yetiskin"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><h1 style="margin:0">Anne baba bölümü</h1><button class="dugme" id="bitti">Oyuna dön</button></div><p style="margin-top:12px">Bugün oynanan süre: <b>${dk} dakika</b></p>
  <h2>Bir oturum kaç dakika sürsün?</h2><div class="secim" id="ssec">${[10, 15, 20, 30, 45].map(d => `<button data-d="${d}" class="${d === sr ? 'on' : ''}">${d}</button>`).join('')}</div>
  <p class="not" style="margin-top:10px">Süre dolunca kirpi uyur. Yeniden açmak için bu bölüme girmeniz gerekir. Amerikan Pediatri Akademisi 2-5 yaş için günde yaklaşık 1 saat kaliteli içerik ve birlikte kullanım öneriyor.</p>
  <h2>${YAS[yas].ad} için atölyede neler var?</h2><p class="not">Çalışmalar Montessori malzemelerinden esinlenir. Ekran gerçek malzemenin yerini tutmaz: evde kaşık, bardak, düğme ve kutularla da yapın.</p><ul class="liste">${Object.values(isler).filter(i => i.y[0] <= yas && i.y[1] >= yas).map(i => `<li>${i.a}</li>`).join('')}</ul>
  <h2>Kendi sesiniz</h2><p>İstediğiniz cümleyi siz söyleyin, uygulama sizin sesinizle konuşsun. Mikrofon düğmesine basın, cümleyi okuyun, bitince yeniden basın.</p><p class="not">Kayıt yalnızca bu telefonda durur. İnternete gönderilmez, uygulamanın linkini açan başka biri duyamaz. Uygulamayı ya da tarayıcı verilerini silerseniz kayıtlar da silinir.</p>
  <select id="grup" aria-label="Cümle grubu">${Object.keys(P).map(g => `<option>${g}</option>`).join('')}</select><div id="liste"></div><p id="uyari" class="not" role="status"></p><p style="margin-top:14px"><button class="dugme kirmizi" id="hepsi">Bütün ses kayıtlarımı sil</button></p>
  <h2>Başkasına gönder</h2><p>Karşınızdaki yalnızca boş uygulamayı alır. Sesiniz, ayarlarınız ve süreler gitmez.</p><button class="dugme acik" id="paylas">Linki paylaş</button>
  <h2>Güvenlik</h2><p>Üyelik, reklam, dış bağlantı ve takip yok. Uygulama kendi dosyaları dışında hiçbir adrese bağlanamaz, tarayıcı bunu engeller. Yüklendikten sonra internetsiz çalışır.</p>
  <h2>Kaynaklar</h2><p class="not">Bütün 3 boyutlu modeller bu uygulama için yapıldı. 3 boyut motoru: three.js (MIT). Hayvan ve doğa sesleri: Freesound, ESC-50 derlemesi (CC0 ve CC BY), ayrıntısı KAYNAKLAR.txt dosyasında. Konuşma: yapay ses (Supertonic 3), gerçek bir kişiye ait değil.</p></div>`;
  const uy = m => $('#uyari').textContent = m, ciz = () => { const s = [...new Set(P[$('#grup').value])], k = Ses.kayitVar(); $('#liste').innerHTML = s.map((m, i) => `<div class="satir"><span></span><button data-cal="${i}" aria-label="Dinle">${svg('cal')}</button>${k ? `<button data-mik="${i}" class="${Ses.kendi.has(m) ? 'var' : ''}" aria-label="Kaydet">${svg('mik')}</button>` : ''}${Ses.kendi.has(m) ? `<button data-sil="${i}" aria-label="Kaydı sil">${svg('sil')}</button>` : ''}</div>`).join(''); $('#liste').querySelectorAll('span').forEach((e, i) => e.textContent = s[i]); return s; };
  let s = ciz(); $('#grup').onchange = () => { Ses.kayitDur(); s = ciz(); }; if (!Ses.kayitVar()) uy('Bu tarayıcı ses kaydını desteklemiyor.');
  $('#liste').onclick = async e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.cal) return soyle(s[d.cal]); if (d.sil) { await Ses.kayitSil(s[d.sil]); return void (s = ciz()); } if (b.classList.contains('kayitta')) return Ses.kayitDur(); if ($('.kayitta')) return;
    try { uy('Mikrofon açılıyor…'); b.classList.add('kayitta'); b.innerHTML = svg('dur'); const m = s[d.mik], p = Ses.kaydet(m); uy('Şimdi söyleyin. Bitince kırmızı düğmeye basın.'); await p; uy('Kaydedildi.'); const y = $('.yetiskin'), k = y && y.scrollTop; if (y) { s = ciz(); y.scrollTop = k; soyle(m); } }
    catch (x) { uy(x && x.name === 'NotAllowedError' ? 'Mikrofon izni verilmedi. Telefonun ayarlarından bu uygulamaya mikrofon izni verebilirsiniz.' : 'Kayıt yapılamadı. Bir daha deneyin.'); if ($('#liste')) s = ciz(); } };
  $('#ssec').onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return; yaz('sure', +b.dataset.d); $('#ssec .on')?.classList.remove('on'); b.classList.add('on'); };
  let emin = false; $('#hepsi').onclick = async e => { if (!emin) { emin = true; e.target.textContent = 'Emin misiniz? Silmek için bir daha basın'; return; } await Ses.hepsiniSil(); emin = false; e.target.textContent = 'Bütün kayıtlar silindi'; s = ciz(); };
  $('#paylas').onclick = async e => { const url = location.href.split(/[?#]/)[0]; try { if (navigator.share) await navigator.share({ title: 'Minik Kirpi', url }); else { await navigator.clipboard.writeText(url); e.target.textContent = 'Link kopyalandı'; } } catch (_) {} };
  $('#bitti').onclick = () => { Ses.kayitDur(); $('#ust').innerHTML = ''; kilit || doldu() ? uyandir() : ana(); };
}
/* ---- Açılış ---- */
if ('serviceWorker' in navigator) { const eski = navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js').catch(() => {}); if (eski) navigator.serviceWorker.addEventListener('controllerchange', () => { const id = setInterval(() => { if (!yer && !$('.yetiskin') && !$('#gecit')) { clearInterval(id); location.reload(); } }, 500); }); }
navigator.storage?.persist?.().catch(() => {}); document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault());
if (otur.uyku && yas !== null) uyut(); else ana(); window.__acildi = 1;
window.__t = { ana, dunya, atolye, calisma, uyut, ayarlar, D, A, M, yas: v => { yas = v; }, yer: () => yer };
