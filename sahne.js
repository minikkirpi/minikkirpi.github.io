/* Sahne resimleri: katmanlı, sakin manzaralar (kodla çizilir). */
(function () {
'use strict';
let n = 0;
const W = 400, H = 800;
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const bulut = (x, y, s, o = .9) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M-62 18c-22 0-26-30-4-34 0-26 34-34 46-14 12-22 50-16 50 10 26-4 34 38 6 38z" fill="#fff"/><path d="M-62 18c-14 0-20-12-16-22 8 12 24 12 34 8 14 10 34 8 42-2 14 8 32 6 44-4 4 12-2 20-6 20z" fill="#dbe9f6" opacity=".7"/></g>`;
const cicek = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0c1 8 0 14 0 20" stroke="#4d8f45" stroke-width="3" stroke-linecap="round"/><g fill="${c}"><circle cx="-5" cy="-2" r="5"/><circle cx="5" cy="-2" r="5"/><circle cx="-3" cy="5" r="5"/><circle cx="4" cy="5" r="5"/><circle cy="-6" r="5"/></g><circle r="4" fill="#ffe08a"/></g>`;
const ot = (x, y, c, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-12 0c0-12-4-18-8-22 8 2 12 8 13 14 0-12 2-20 7-28 2 10 1 18 1 28 3-8 7-14 14-16-5 7-7 14-7 24z" fill="${c}"/>`;
const agac = (x, y, s, a, b, g) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0c4-30 3-60 2-90h14c-1 30-2 60 3 90z" fill="${g}"/><path d="M0-200c34-4 56 22 48 48 24 14 18 54-12 58-14 18-56 18-70 0-32-2-40-42-16-58-8-28 16-52 50-48z" fill="${a}"/><path d="M-50-152c-8 34 30 52 60 40 20 10 40 0 46-20 10 24-6 40-22 38-14 18-56 18-70 0-30-4-38-40-14-58z" fill="${b}"/></g>`;
const cam = (x, y, s, a, b, kar) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0h16v-24h-16z" fill="#6d4a35"/><path d="M0-190l34 62h-16l30 50h-18l32 58H-62l32-58h-18l30-50h-16z" fill="${a}" stroke="${a}" stroke-width="8" stroke-linejoin="round"/><path d="M0-190l34 62h-16l30 50h-18l32 58H8c10-60 0-110-8-170z" fill="${b}"/>${kar ? '<path d="M0-194l20 38c-8 6-12-2-20 4-8-6-12 2-20-4z" fill="#fff"/><path d="M-30-82c10 8 18-4 30 4 12-8 20 4 30-4l14 20c-14 8-24-4-44 4-20-8-30 4-44-4z" fill="#fff" opacity=".9"/>' : ''}</g>`;
function gok(id, a, b) { return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`; }
const parla = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="${c}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r * 1.32}" fill="${c}" opacity=".28"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const T = {
  ciftlik(i, r) {
    return gok(i, '#8fd0ee', '#fdf1cf') + parla(318, 118, 40, '#ffe58f') + bulut(96, 130, .95) + bulut(270, 214, .6, .7) +
      `<path d="M0 400c70-60 130-40 200-10 60-50 140-60 200-10v420H0z" fill="#b9dc9a"/><path d="M0 470c90-60 190-30 260 0 60-24 100-24 140-10v340H0z" fill="#93c973"/>` +
      `<g transform="translate(66 440)"><path d="M-42 10v-54l42-32 42 32v54z" fill="#d4574c"/><path d="M0-76l42 32v54H10c10-30 4-60-10-86z" fill="#b8433b"/><path d="M-50-40L0-80l50 40" fill="none" stroke="#fff6e6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16 10v-34h32v34z" fill="#fff6e6"/><path d="M-16 10l32-34M16 10l-32-34" stroke="#d4574c" stroke-width="4"/></g>` +
      agac(352, 470, .62, '#6bb35c', '#4f9a4b', '#8a5f41') +
      `<path d="M0 560c110-50 260-40 400 10v230H0z" fill="#77b95a"/><path d="M0 690c130-40 280-30 400 6v104H0z" fill="#62a74c"/>` +
      `<g stroke="#fff3dc" stroke-width="9" stroke-linecap="round"><path d="M-10 556h420M-10 580h420" stroke-width="7"/>${[20, 84, 148, 212, 276, 340, 396].map(x => `<path d="M${x} 540v56"/>`).join('')}</g>` +
      [0, 1, 2, 3, 4, 5, 6].map(k => cicek(20 + r() * 360, 720 + r() * 50, ['#f58aa8', '#fff', '#f6b93b', '#b58ae0'][k % 4], .8 + r() * .4)).join('') + [1, 2, 3, 4].map(() => ot(r() * 400, 740 + r() * 40, '#4c913d', 1)).join('');
  },
  orman(i, r) {
    return gok(i, '#a9dcd0', '#eef3cd') + parla(200, 150, 54, '#fff4bd') +
      [30, 100, 175, 250, 320, 385].map((x, k) => agac(x, 440 + (k % 2) * 16, .95 + (k % 3) * .12, '#a4d1a4', '#93c596', '#a99b7c')).join('') +
      `<path d="M0 440c120-30 260-30 400 0v360H0z" fill="#8cc281"/>` + agac(24, 560, 1.35, '#5fae66', '#469555', '#7d583c') + agac(388, 570, 1.45, '#58a660', '#418d50', '#7d583c') + cam(312, 520, .7, '#4b9a66', '#3b8557') +
      `<path d="M0 560c140-36 270-30 400 6v234H0z" fill="#69ac5e"/><path d="M150 800c-20-90 90-130 40-240h40c60 100-30 150 40 240z" fill="#e2cf9e"/><path d="M0 720c60-30 110-20 150 80H0zM400 716c-60-26-110 0-130 84h130z" fill="#4f954d"/>` +
      [40, 98, 330, 372].map(x => ot(x, 716 + r() * 24, '#3f8242', 1.2)).join('') + [66, 350].map((x, k) => cicek(x, 742, k ? '#fff' : '#f7a6c0', 1)).join('');
  },
  savan(i, r) {
    return gok(i, '#ffd08a', '#fff0c9') + parla(286, 190, 58, '#fff1ad') + `<path d="M0 420l70-70 60 40 80-90 90 100 100-50v450H0z" fill="#eebd7d"/><path d="M0 470c110-40 290-40 400 0v330H0z" fill="#ecc66a"/>` +
      `<g transform="translate(84 520)"><path d="M-5 0c6-40 0-70-16-96M4 0c-2-44 8-70 30-98" stroke="#7a5232" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-86-104c10-34 160-40 176-4 6 20-40 16-86 16-50 0-96 8-90-12z" fill="#7fa64a"/><path d="M-86-104c20 12 150 10 176-4 6 20-40 16-86 16-50 0-96 8-90-12z" fill="#668e3b"/></g>` +
      `<path d="M0 580c140-40 270-30 400 0v220H0z" fill="#dfae4e"/><path d="M0 700c130-30 280-24 400 0v100H0z" fill="#cf9a3f"/>` + [1, 2, 3, 4, 5, 6].map(() => ot(r() * 400, 610 + r() * 160, '#b98631', 1.2)).join('');
  },
  deniz(i, r) {
    return gok(i, '#9fe0ea', '#2f8fbd') + `<g fill="#fff" opacity=".16"><path d="M60 0h60L40 620h-100zM190 0h50l10 660H140zM310 0h60l110 600H370z"/></g><path d="M0 640c80-50 130-10 200-20 80-10 130-50 200-10v190H0z" fill="#f0d9a0"/><path d="M0 710c100-30 260-30 400 0v90H0z" fill="#e2c382"/>` +
      [[34, 660, '#f0788c'], [366, 654, '#f59b57'], [338, 690, '#d978b4']].map(([x, y, c]) => `<g transform="translate(${x} ${y})" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"><path d="M0 0v-70M0-24c-24 0-26-20-26-40M0-40c22 0 26-20 26-42"/></g>`).join('') +
      [78, 296, 318].map((x, k) => `<path d="M${x} 690c-18-40 18-60 0-100s14-60 0-90" stroke="${k % 2 ? '#3f9d74' : '#57b583'}" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('') +
      Array.from({ length: 12 }, () => `<circle cx="${r() * 400}" cy="${80 + r() * 480}" r="${4 + r() * 9}" fill="#fff" opacity=".35"/>`).join('') + `<ellipse cx="150" cy="742" rx="30" ry="15" fill="#c9a869"/><ellipse cx="246" cy="762" rx="20" ry="10" fill="#c9a869"/>`;
  },
  kar(i, r) {
    return gok(i, '#b7d6f0', '#f2f7fc') + bulut(300, 130, .8, .9) + bulut(80, 190, .6, .8) + `<path d="M0 440l90-130 60 70 90-140 160 200v360H0z" fill="#c3d7ea"/><path d="M90 310l-32 46c14 8 22-6 34 4 10-8 18 2 26-4zM240 240l-40 62c16 10 26-8 42 4 12-10 24 4 40-6z" fill="#fff"/>` +
      cam(50, 540, .85, '#4d9180', '#3e7d70', 1) + cam(352, 556, 1, '#478a7a', '#39766a', 1) + cam(296, 500, .5, '#6aa797', '#5b9789', 1) + `<path d="M0 510c130-40 280-20 400 6v284H0z" fill="#e8f1f9"/><path d="M0 640c140-40 260-30 400 0v160H0z" fill="#fff"/><path d="M0 730c120-20 260-20 400 6v64H0z" fill="#dce9f4"/>` +
      Array.from({ length: 26 }, () => `<circle cx="${r() * 400}" cy="${r() * 620}" r="${2 + r() * 4}" fill="#fff" opacity=".9"/>`).join('');
  },
  gok(i) {
    return gok(i, '#79c1ec', '#fbeecb') + parla(82, 130, 42, '#ffe58f') + bulut(280, 150, 1.1) + bulut(110, 300, .8, .85) + bulut(330, 380, .7, .75) + `<path d="M0 600c100-60 200-40 260-10 60-30 100-20 140-6v216H0z" fill="#a9d68c"/><path d="M0 680c140-50 270-36 400 0v120H0z" fill="#83c069"/>` + cicek(60, 728, '#fff') + cicek(330, 740, '#f58aa8') + cicek(200, 760, '#f6b93b');
  },
  gece(i, r) {
    return gok(i, '#243b6b', '#7a7fb8') + Array.from({ length: 34 }, () => `<circle cx="${r() * 400}" cy="${r() * 420}" r="${1 + r() * 2.4}" fill="#fff3c9" opacity="${.4 + r() * .6}"/>`).join('') + `<path d="M0 480c90-60 180-30 250-6 60-36 110-24 150-6v332H0z" fill="#4c639a"/>` + cam(40, 560, .8, '#33507f', '#2b456f') + agac(364, 570, .9, '#3a5a86', '#304d76', '#2b3d5f') + `<path d="M0 560c130-40 280-30 400 4v236H0z" fill="#3d5b83"/><path d="M0 690c140-34 270-26 400 4v106H0z" fill="#34506f"/>`;
  },
  oda(i) {
    return `<rect width="400" height="800" fill="#fbe3c8"/>${Array.from({ length: 7 }, (_, k) => `<path d="M${k * 66 + 20} 0v560" stroke="#f7d7b5" stroke-width="22"/>`).join('')}` + `<g transform="translate(200 190)"><rect x="-92" y="-92" width="184" height="184" rx="18" fill="#fff"/><rect x="-78" y="-78" width="156" height="156" rx="8" fill="#a8daf0"/><path d="M-78 40c40-30 100-26 156-4v42h-156z" fill="#a5d28a"/>${bulut(-20, -26, .5)}<path d="M0-78v156M-78 0h156" stroke="#fff" stroke-width="9"/><path d="M-104 92h208" stroke="#e9c49c" stroke-width="16" stroke-linecap="round"/><path d="M-120-108h240" stroke="#c98d5b" stroke-width="10" stroke-linecap="round"/><path d="M-112-104h56c0 90-20 130-54 178zM112-104h-56c0 90 20 130 54 178z" fill="#f4978e"/></g>` +
      `<rect y="556" width="400" height="244" fill="#d9a878"/><path d="M0 556h400v16H0z" fill="#fff4e4"/><g stroke="#cb9763" stroke-width="3"><path d="M0 630h400M0 710h400M110 572v58M290 630v80M70 710v90M230 710v90"/></g><ellipse cx="200" cy="700" rx="176" ry="56" fill="#8cc7bd"/><ellipse cx="200" cy="700" rx="136" ry="40" fill="#a6d8cf"/>`;
  },
  mutfak(i) {
    return `<rect width="400" height="800" fill="#dff0ea"/><g fill="#eef8f4">${Array.from({ length: 40 }, (_, k) => `<rect x="${(k % 5) * 82 - 4}" y="${Math.floor(k / 5) * 70 + 4}" width="74" height="62" rx="8"/>`).join('')}</g><path d="M0 210h400" stroke="#c98d5b" stroke-width="16"/>` +
      `<g transform="translate(70 202)"><path d="M-24 0v-46c0-8 48-8 48 0V0z" fill="#f4978e"/><path d="M-24-46h48" stroke="#c96a62" stroke-width="10" stroke-linecap="round"/></g><g transform="translate(142 202)"><path d="M-20 0v-60c0-8 40-8 40 0V0z" fill="#f7cf6b"/><path d="M-20-60h40" stroke="#d3a63c" stroke-width="10" stroke-linecap="round"/></g><g transform="translate(322 202)"><path d="M-24 0l-6-34h60l-6 34z" fill="#cf7f55"/><path d="M0-34c-30-10-34-36-26-48 14 6 22 20 26 34 0-24 8-40 22-48 8 20 0 46-22 62z" fill="#69ad5f"/></g>` +
      `<path d="M0 560h400v240H0z" fill="#f2c892"/><path d="M0 552h400v26H0z" fill="#fff6e9"/><g fill="none" stroke="#e0ad6e" stroke-width="5"><rect x="22" y="608" width="164" height="230" rx="12"/><rect x="214" y="608" width="164" height="230" rx="12"/></g><circle cx="168" cy="690" r="7" fill="#c98d5b"/><circle cx="232" cy="690" r="7" fill="#c98d5b"/>`;
  },
  sehir(i) {
    const ev = (x, y, w, h, c, d, t) => `<g transform="translate(${x} ${y})"><path d="M0 0v-${h}h${w}V0z" fill="${c}"/><path d="M${w * .7} 0v-${h}h${w * .3}V0z" fill="${d}"/><path d="M-8-${h}L${w / 2}-${h + 44}L${w + 8}-${h}z" fill="${t}" stroke="${t}" stroke-width="6" stroke-linejoin="round"/>${[0, 1].map(a => [0, 1, 2].filter(b => b * 52 + 60 < h).map(b => `<rect x="${w * (.16 + a * .42)}" y="${-h + 20 + b * 52}" width="${w * .26}" height="30" rx="5" fill="#fff3c4"/>`).join('')).join('')}</g>`;
    return gok(i, '#a5d8f0', '#fff2d6') + parla(330, 110, 34, '#ffe58f') + bulut(110, 120, .9) + bulut(290, 210, .55, .75) + ev(6, 560, 96, 210, '#f6b9a2', '#eba58c', '#c9695a') + ev(112, 560, 84, 160, '#f7d98b', '#ecc870', '#b9794a') + ev(206, 560, 92, 230, '#a8cfe0', '#94bfd2', '#577fa5') + ev(308, 560, 88, 170, '#c7dca6', '#b4cc90', '#7a9a58') +
      `<path d="M0 556h400v44H0z" fill="#d9e2c8"/><path d="M0 596h400v204H0z" fill="#8f98a6"/><path d="M0 592h400v14H0z" fill="#eef0f2"/><path d="M10 706h380" stroke="#fff" stroke-width="9" stroke-dasharray="46 34" stroke-linecap="round"/>`;
  }
};
window.sahne = function (ad, tohum) {
  const id = 'g' + (++n);
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(T[ad] || T.ciftlik)(id, rnd((tohum || 7) * 7919 + 11))}</svg>`;
};
window.sahneler = Object.keys(T);
})();
