/* Ana akış: ana ekran, gezi, süre, ebeveyn bölümü. */
(function () {
'use strict';
const O = Oyun, { oku, yaz, img, sec } = O, { soyle, bekle } = Ses, $ = s => document.querySelector(s), S = D.S;
let yas = oku('yas', null), sayfa = 0, oyunda = false, kilit = false;
const SURE = [15, 20, 30], YAS = [['2 yaş', '24-35 ay', '1f425', '#ffd98a'], ['3-4 yaş', '', '1f407', '#b9dfa0'], ['5-6 yaş', '', '1f98a', '#f9b795']];
const gun = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const goster = (id, v) => $(id).hidden = !v;
document.body.addEventListener('konus', e => $('#kirpi').classList.toggle('konus', e.detail));

/* ---- Süre ---- */
let kul = oku('kullanim', { gun: gun(), sn: 0 }), otur = oku('oturum', { sn: 0, son: 0, uyku: false }), uyardi = false;
if (Date.now() - otur.son > 45 * 60e3 && !otur.uyku) otur = { sn: 0, son: Date.now(), uyku: false };
if (otur.uyku && Date.now() - otur.son > 3 * 3600e3) otur = { sn: 0, son: Date.now(), uyku: false };
const sinir = () => oku('sure', SURE[yas || 0]) * 60;
const oturYaz = () => { otur.son = Date.now(); yaz('oturum', otur); };
setInterval(() => {
  if (document.hidden || yas === null || kilit || $('.yetiskin')) return;
  if (kul.gun !== gun()) kul = { gun: gun(), sn: 0 };
  kul.sn++; otur.sn++; if (otur.sn % 5 === 0) { yaz('kullanim', kul); oturYaz(); }
  if (otur.sn > sinir() + 100) uyut(); // tur uzarsa en çok 100 saniye beklenir
}, 1000);
const doldu = () => otur.sn >= sinir();
async function uyut() {
  if (kilit) return; kilit = true; oyunda = false; O.Kes(); $('#oyun').innerHTML = ''; ['#oyun', '#ana', '#ev', '#sayfa', '#kirpi'].forEach(x => goster(x, 0)); goster('#ayar', 1);
  otur.uyku = true; oturYaz(); yaz('kullanim', kul);
  $('#ust').innerHTML = `<div id="uyku">${sahne('gece', 9)}<div style="left:68%;top:20%;width:34%">${img('1f31c')}</div><div style="left:46%;top:68%;width:46%">${img('1f994')}</div></div>`;
  await soyle(S.uyku);
}
function uyandir() { kilit = false; uyardi = false; otur = { sn: 0, son: Date.now(), uyku: false }; oturYaz(); $('#ust').innerHTML = ''; ana(true); }

/* ---- Ana ekran ---- */
const SIMGE = { dokun: ['1f449', '#ffd98a'], bul: ['1f50d', '#a8d8f0'], renk: ['1f58d-fe0f', '#ffc9b5'], boy: ['1f418', '#cfe6b8'], sakla: ['1f333', '#ffe3a3'], say: ['_say', '#c9e4f5'], duygu: ['1f600', '#f9c6d2'], ses: ['1f442', '#d8ccf0'], rutin: ['1f6c1', '#bfe6dd'], yapboz: ['1f9e9', '#fbd3a6'], hikaye: ['1f4d6', '#f7c3b4'], ciz: ['1f3a8', '#fff1c4'], muzik: ['1f3b5', '#bfe3c5'], hareket: ['1f438', '#fde08d'], nefes: ['1f388', '#cfe9f7'], sekil: ['_sekil', '#ffe6b0'], golge: ['_golge', '#e7dcf5'], hafiza: ['_cift', '#f9cdb6'], ipucu: ['1f4a1', '#c5dff2'], farkli: ['_farkli', '#d5ebbf'], azcok: ['_azcok', '#fbd0d8'], sira: ['_sira', '#cdeae4'], ilkses: ['1f41d', '#fbe39a'], ikiadim: ['1f463', '#e4d6f2'] };
const im = (c, x, y, b, ek = '') => `<image href="img/${c}.webp" x="${x}" y="${y}" width="${b}" height="${b}" ${ek}/>`;
const cizim = {
  _say: '<g font-size="46" font-weight="800" text-anchor="middle"><text x="24" y="48" fill="#e5484d">1</text><text x="52" y="66" fill="#3f8fe0">2</text><text x="78" y="86" fill="#48a860">3</text></g>',
  _sekil: '<circle cx="30" cy="30" r="22" fill="#e5484d"/><path d="M56 12h36v36H56z" fill="#3f8fe0" stroke="#3f8fe0" stroke-width="5" stroke-linejoin="round"/><path d="M50 58l28 34H22z" fill="#48a860" stroke="#48a860" stroke-width="6" stroke-linejoin="round"/>',
  _golge: im('1f407', 26, 0, 72, 'style="filter:brightness(0) opacity(.45)"') + im('1f407', 0, 28, 72), _cift: '<rect x="2" y="12" width="44" height="58" rx="10" fill="#fffaf0"/><rect x="54" y="30" width="44" height="58" rx="10" fill="#fffaf0"/>' + im('1f353', 7, 24, 34) + im('1f353', 59, 42, 34),
  _farkli: im('1f34e', 4, 4, 44) + im('1f34e', 52, 4, 44) + im('1f34e', 4, 52, 44) + im('1f697', 50, 50, 50), _azcok: im('1f353', 0, 34, 34) + '<path d="M46 10v80" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' + im('1f353', 54, 6, 28) + im('1f353', 74, 34, 28) + im('1f353', 54, 34, 28) + im('1f353', 64, 64, 28),
  _sira: im('1f34c', 0, 8, 40) + im('1f34e', 42, 8, 40) + im('1f34c', 18, 52, 40) + '<rect x="62" y="54" width="36" height="36" rx="9" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="9 6"/>'
};
function ana(sessiz) {
  oyunda = false; O.Kes(); Ses.sus(); $('#oyun').innerHTML = ''; goster('#oyun', 0); goster('#ev', 0); goster('#ana', 1); goster('#kirpi', 1); goster('#ayar', 1);
  if (doldu()) return uyut();
  const l = O.sirala[yas], sy = Math.ceil(l.length / 6); sayfa %= sy; O.zemin(['ciftlik', 'orman', 'gok', 'deniz'][(sayfa + new Date().getDate()) % 4]);
  $('#ana').innerHTML = `<button id="gezi" aria-label="Bugünün gezisi">${sahne('orman', 5)}<img src="img/1f682.webp" alt="" style="height:62%;left:36%;bottom:3%"><img src="img/1f994.webp" alt="" style="height:44%;left:10%;bottom:4%"><img src="img/1f407.webp" alt="" style="height:46%;right:8%;bottom:4%"></button><div id="kutular">${l.slice(sayfa * 6, sayfa * 6 + 6).map((o, i) => { const [c, r] = SIMGE[o]; return `<button class="kutu" data-o="${o}" aria-label="${D.oyunAd[o]}" style="background:${r};animation-delay:${i * .07}s"><span>${cizim[c] ? `<svg viewBox="0 0 100 100" width="100%" height="100%">${cizim[c]}</svg>` : img(c)}</span></button>`; }).join('')}</div>`;
  goster('#sayfa', 1); $('#sayfa').onclick = () => { sayfa++; Ses.tini(440, 0, .5, .08); ana(true); };
  if (!sessiz) soyle(S.sec);
}
$('#ana').onclick = e => { const g = e.target.closest('#gezi'), k = e.target.closest('.kutu'); if (g) baslat('gezi'); else if (k) baslat(k.dataset.o); };
$('#ev').onclick = () => ana();
$('#kirpi').onclick = e => { if (e.currentTarget.dataset.bekle) return; oyunda ? O.tekrar() : soyle(S.merhaba); };

async function sureBak() { if (doldu()) { await uyut(); throw new O.Kesildi(); } if (!uyardi && sinir() - otur.sn < 75) { uyardi = true; await soyle(S.azKaldi); } }
async function baslat(ad) {
  if (oyunda) return; oyunda = true; O.Kes(); goster('#ana', 0); goster('#sayfa', 0); goster('#ayar', 0); goster('#ev', 1); goster('#oyun', 1); $('#oyun').innerHTML = ''; const t = O.simdi();
  try {
    await soyle(D.oyunAd[ad]); O.canli(t);
    if (ad === 'gezi') { for (const o of geziPlan()) { await O.oyna(o, yas); O.canli(t); await sureBak(); O.canli(t); } await soyle(S.bittiGezi); }
    else { for (let i = 0; i < O.tur[ad]; i++) { await O.oyna(ad, yas); O.canli(t); await sureBak(); O.canli(t); } await soyle(S.bittiOyun); }
    O.canli(t); ana(true);
  } catch (e) { if (!(e instanceof O.Kesildi)) { console.error(e); if (t === O.simdi()) ana(true); } }
}
/* Gezi: her seferinde farklı karışım; arada hareket, sonda sakinleşme */
function geziPlan() {
  const l = O.sirala[yas].filter(o => !['ciz', 'muzik', 'hareket', 'nefes', 'hikaye', 'rutin', 'dokun'].includes(o)), b = () => O.torba('gezi' + yas, l);
  return ['dokun', b(), b(), 'hareket', b(), sec(['hikaye', 'rutin']), b(), 'nefes'];
}

/* ---- Ebeveyn kilidi ---- */
function gecit(ok) {
  const a = 3 + Math.floor(Math.random() * 7), b = 4 + Math.floor(Math.random() * 6); let v = ''; Ses.sus();
  document.body.insertAdjacentHTML('beforeend', `<div id="gecit" role="dialog" aria-label="Ebeveyn kilidi"><div><b style="font-size:20px">Yetişkin misiniz?</b><p style="margin:6px 0">${a} × ${b} kaç eder?</p><output style="font-size:34px;font-weight:700;display:block;height:46px"></output><div class="tus">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'Vazgeç', 0, 'Sil'].map(k => `<button ${isNaN(k) ? 'style="font-size:16px"' : ''}>${k}</button>`).join('')}</div></div></div>`);
  const g = $('#gecit'), o = g.querySelector('output');
  g.onclick = e => { const k = e.target.closest('.tus button'); if (!k) return; const x = k.textContent; if (x === 'Vazgeç') return g.remove(); v = x === 'Sil' ? '' : (v + x).slice(0, 2); o.textContent = v; if (v.length === String(a * b).length) { if (+v === a * b) { g.remove(); ok(); } else setTimeout(() => { v = ''; o.textContent = ''; }, 500); } };
}
{ let z; const a = $('#ayar'), bas = e => { e.preventDefault(); a.classList.add('basili'); z = setTimeout(() => { a.classList.remove('basili'); gecit(ayarlar); }, 1100); }, bir = () => { clearTimeout(z); a.classList.remove('basili'); };
  a.onpointerdown = bas; a.onpointerup = a.onpointerleave = a.onpointercancel = bir; a.oncontextmenu = e => e.preventDefault(); a.onkeydown = e => { if (e.key === 'Enter') gecit(ayarlar); }; }

/* ---- Yetişkin ekranları ---- */
function yasSec() {
  $('#ust').innerHTML = `<div class="yetiskin"><div style="width:108px;height:100px;margin:auto">${img('1f994')}</div><h1 style="text-align:center">Minik Kirpi</h1><p style="text-align:center">Çocuğunuzun yaşını seçin. Oyunlar ona göre değişir, sonradan değiştirebilirsiniz.</p><div class="yas">${YAS.map((y, i) => `<button data-y="${i}" style="background:${y[3]}"><span style="width:92px;height:92px">${img(y[2])}</span><span><b>${y[0]}</b><small>${['Tanıma, dokunma, tek adımlı sorular', 'Renk, şekil, sayma, bilmece, yapboz', 'Sıralama, ilk ses, hafıza, uzun hikâyeler'][i]}</small></span></button>`).join('')}</div><p class="not" style="margin-top:18px">Üyelik ve reklam yok. Uygulama hiçbir bilgiyi dışarı göndermez.</p></div>`;
  $('#ust').onclick = e => { const b = e.target.closest('[data-y]'); if (!b) return; $('#ust').onclick = null; yas = +b.dataset.y; yaz('yas', yas); $('#ust').innerHTML = ''; ana(true); soyle(S.merhaba); };
}
const ik = { cal: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', mik: '<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></g>', dur: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>', sil: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' }, svg = k => `<svg viewBox="0 0 24 24">${ik[k]}</svg>`;
const P = D.phrases();
async function ayarlar() {
  O.Kes(); Ses.sus(); await Ses.hazir.catch(() => {});
  const dk = Math.floor(kul.gun === gun() ? kul.sn / 60 : 0), sr = oku('sure', SURE[yas]);
  $('#ust').innerHTML = `<div class="yetiskin"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><h1 style="margin:0">Ayarlar</h1><button class="dugme" id="bitti">Oyuna dön</button></div>
  <p>Bugün oynanan süre: <b>${dk} dakika</b></p>
  <h2>Yaş</h2><div class="secim" id="ysec">${YAS.map((y, i) => `<button data-y="${i}" class="${i === yas ? 'on' : ''}">${y[0]}</button>`).join('')}</div>
  <h2>Bir oturum kaç dakika sürsün?</h2><div class="secim" id="ssec">${[10, 15, 20, 30, 45].map(d => `<button data-d="${d}" class="${d === sr ? 'on' : ''}">${d}</button>`).join('')}</div>
  <p class="not" style="margin-top:10px">Süre dolunca kirpi uyur. Yeniden açmak için bu kilidi geçmeniz gerekir. Amerikan Pediatri Akademisi 2-5 yaş için günde yaklaşık 1 saat kaliteli içerik ve birlikte kullanım öneriyor. Yemekte ve uykudan önceki 1 saatte ekran önerilmiyor.</p>
  <h2>Kendi sesiniz</h2><p>İstediğiniz cümleyi siz söyleyin, uygulama sizin sesinizle konuşsun. Mikrofon düğmesine basın, cümleyi okuyun, bitince yeniden basın.</p>
  <p class="not">Kayıt yalnızca bu telefonda durur. İnternete gönderilmez, uygulamanın linkini açan başka biri duyamaz. Uygulamayı ya da tarayıcı verilerini silerseniz kayıtlar da silinir.</p>
  <select id="grup" aria-label="Cümle grubu">${Object.keys(P).map(g => `<option>${g}</option>`).join('')}</select><div id="liste"></div><p id="uyari" class="not" role="status"></p>
  <p style="margin-top:14px"><button class="dugme kirmizi" id="hepsi">Bütün ses kayıtlarımı sil</button></p>
  <h2>Başkasına gönder</h2><p>Karşınızdaki yalnızca boş uygulamayı alır. Sesiniz, ayarlarınız ve süreler gitmez.</p><button class="dugme acik" id="paylas">Linki paylaş</button>
  <h2>Güvenlik</h2><p>Üyelik, reklam, dış bağlantı ve takip yok. Uygulama kendi dosyaları dışında hiçbir adrese bağlanamaz, tarayıcı bunu engeller. Yüklendikten sonra internetsiz çalışır.</p>
  <h2>Kaynaklar</h2><p class="not">Resimler: Microsoft Fluent Emoji (MIT). Hayvan ve doğa sesleri: Freesound, ESC-50 derlemesi (CC0 ve CC BY), ayrıntısı KAYNAKLAR.txt dosyasında. Konuşma: yapay ses (Supertonic 3), gerçek bir kişiye ait değil.</p></div>`;
  const kok = $('#ust'), uy = m => $('#uyari').textContent = m;
  const ciz = () => { const s = [...new Set(P[$('#grup').value])], k = Ses.kayitVar(); $('#liste').innerHTML = s.map((m, i) => `<div class="satir"><span></span><button data-cal="${i}" aria-label="Dinle">${svg('cal')}</button>${k ? `<button data-mik="${i}" class="${Ses.kendi.has(m) ? 'var' : ''}" aria-label="Kaydet">${svg('mik')}</button>` : ''}${Ses.kendi.has(m) ? `<button data-sil="${i}" aria-label="Kaydı sil">${svg('sil')}</button>` : ''}</div>`).join(''); $('#liste').querySelectorAll('span').forEach((e, i) => e.textContent = s[i]); return s; };
  let s; $('#grup').value = 'Aferinler'; s = ciz(); $('#grup').onchange = () => { Ses.kayitDur(); s = ciz(); };
  if (!Ses.kayitVar()) uy('Bu tarayıcı ses kaydını desteklemiyor.');
  $('#liste').onclick = async e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.cal) return soyle(s[d.cal]);
    if (d.sil) { await Ses.kayitSil(s[d.sil]); return void (s = ciz()); }
    if (b.classList.contains('kayitta')) return Ses.kayitDur();
    if ($('.kayitta')) return;
    try { uy('Mikrofon açılıyor…'); b.classList.add('kayitta'); b.innerHTML = svg('dur'); const m = s[d.mik], p = Ses.kaydet(m); uy('Şimdi söyleyin. Bitince kırmızı düğmeye basın.'); await p; uy('Kaydedildi.'); const y = $('.yetiskin'), k = y && y.scrollTop; if (y) { s = ciz(); y.scrollTop = k; soyle(m); } }
    catch (x) { uy(x && x.name === 'NotAllowedError' ? 'Mikrofon izni verilmedi. Telefonun ayarlarından bu uygulamaya mikrofon izni verebilirsiniz.' : 'Kayıt yapılamadı. Bir daha deneyin.'); if ($('#liste')) s = ciz(); }
  };
  $('#ysec').onclick = e => { const b = e.target.closest('[data-y]'); if (!b) return; yas = +b.dataset.y; yaz('yas', yas); sayfa = 0; try { localStorage.removeItem('minik-kirpi:sure'); } catch (_) {} $('#ysec .on').classList.remove('on'); b.classList.add('on'); $('#ssec .on')?.classList.remove('on'); $(`#ssec [data-d="${SURE[yas]}"]`).classList.add('on'); };
  $('#ssec').onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return; yaz('sure', +b.dataset.d); $('#ssec .on')?.classList.remove('on'); b.classList.add('on'); };
  let emin = false; $('#hepsi').onclick = async e => { if (!emin) { emin = true; e.target.textContent = 'Emin misiniz? Silmek için bir daha basın'; return; } await Ses.hepsiniSil(); emin = false; e.target.textContent = 'Bütün kayıtlar silindi'; s = ciz(); };
  $('#paylas').onclick = async e => { const url = location.href.split(/[?#]/)[0]; try { if (navigator.share) await navigator.share({ title: 'Minik Kirpi', url }); else { await navigator.clipboard.writeText(url); e.target.textContent = 'Link kopyalandı'; } } catch (_) {} };
  $('#bitti').onclick = () => { Ses.kayitDur(); kok.innerHTML = ''; otur.uyku || doldu() ? uyandir() : ana(true); };
}

/* ---- Açılış ---- */
if ('serviceWorker' in navigator) { const eski = navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js').catch(() => {}); if (eski) navigator.serviceWorker.addEventListener('controllerchange', () => { const id = setInterval(() => { if (!oyunda && !$('.yetiskin') && !$('#gecit')) { clearInterval(id); location.reload(); } }, 500); }); }
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault());
O.zemin('ciftlik');
if (yas === null) yasSec(); else if (otur.uyku) uyut(); else ana(true);
window.__t = { baslat, ana, uyut, ayarlar };
})();
