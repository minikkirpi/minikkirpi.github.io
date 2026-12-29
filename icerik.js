/* Minik Kirpi 2 — içerik ve bütün konuşma cümleleri. */
const TR = 'tr-TR';
export const cap = s => s.charAt(0).toLocaleUpperCase(TR) + s.slice(1);
// id | ad | tür | renk | bilgi | sevdiği yiyecek
const HAM = `
inek|inek|hayvan||İnek ot yer, bize süt verir.|saman
at|at|hayvan||Atlar çok hızlı koşar.|elma
koyun|koyun|hayvan||Koyunun yününden kazak yapılır.|saman
esek|eşek|hayvan||Eşeğin kulakları upuzundur.|havuc
kopek|köpek|hayvan||Köpekler sevinince kuyruk sallar.|
kedi|kedi|hayvan||Kediler yumuşak patileriyle sessizce yürür.|
tavuk|tavuk|hayvan||Tavuk yumurta yapar.|misir
horoz|horoz|hayvan||Horoz sabah erkenden öter.|misir
civciv|civciv|hayvan|sari|Civciv yumurtadan çıkar.|misir
ordek|ördek|hayvan||Ördek suda yüzer.|misir
geyik|geyik|hayvan||Geyiğin boynuzları dala benzer.|elma
tilki|tilki|hayvan|turuncu|Tilkinin kuyruğu kabarıktır.|
kurt|kurt|hayvan||Kurtlar ailesiyle birlikte gezer.|
ayi|ayı|hayvan|kahverengi|Ayı kışın uzun uzun uyur.|armut
tavsan|tavşan|hayvan||Tavşan uzun kulaklarıyla iyi duyar.|havuc
kirpi|kirpi|hayvan||Kirpi korkunca top gibi yuvarlanır.|elma
baykus|baykuş|hayvan||Baykuş geceleri uyanıktır.|
salyangoz|salyangoz|hayvan||Salyangoz çok yavaş gider.|marul
kelebek|kelebek|hayvan||Kelebek önce bir tırtıldı.|
ari|arı|hayvan||Arı çiçeklerden bal yapar.|
fil|fil|hayvan||Fil hortumuyla su içer.|muz
zurafa|zürafa|hayvan||Zürafanın boynu upuzundur.|elma
aslan|aslan|hayvan||Aslanın kocaman yelesi vardır.|
zebra|zebra|hayvan||Zebranın çizgileri vardır.|saman
deve|deve|hayvan||Deve çölde yaşar.|saman
yunus|yunus|hayvan||Yunus sudan yukarı zıplar.|
balina|balina|hayvan|mavi|Balina denizin en büyük hayvanıdır.|
kopekbaligi|köpek balığı|hayvan||Köpek balığı hiç durmadan yüzer.|
vatoz|vatoz|hayvan||Vatoz suda uçar gibi yüzer.|
palyaco|palyaço balığı|hayvan|turuncu|Palyaço balığının beyaz çizgileri vardır.|
mavibalik|mavi balık|hayvan|mavi|Balık suyun içinde nefes alır.|
saribalik|sarı balık|hayvan|sari|Balıklar yüzgeçleriyle yön değiştirir.|
kaplumbaga|kaplumbağa|hayvan||Kaplumbağa evini sırtında taşır.|marul
ahtapot|ahtapot|hayvan|pembe|Ahtapotun sekiz kolu vardır.|
yengec|yengeç|hayvan|kirmizi|Yengeç yan yan yürür.|
denizyildizi|deniz yıldızı|hayvan|turuncu|Deniz yıldızının beş kolu vardır.|
penguen|penguen|hayvan||Penguen buzda paytak paytak yürür.|balikyem
fok|fok|hayvan||Fok hem karada hem suda yaşar.|balikyem
kartavsani|kar tavşanı|hayvan||Kar tavşanı karda zor görünür.|havuc
uzunboyun|uzun boyunlu dinozor|hayvan||Uzun boynuyla ağaçların tepesinden yaprak yerdi.|marul
ucboynuz|üç boynuzlu dinozor|hayvan||Başında üç tane boynuz vardı.|marul
plakali|plakalı dinozor|hayvan||Sırtında kocaman plakalar vardı.|marul
trex|tireks|hayvan||Kolları kısacıktı, dişleri kocamandı.|
elma|elma|meyve|kirmizi|Elma ağaçta büyür.
armut|armut|meyve||Armut tatlı ve suludur.
portakal|portakal|meyve|turuncu|Portakalın suyunu sıkarız.
limon|limon|meyve|sari|Limon ekşidir.
muz|muz|meyve|sari|Muzun kabuğunu soyarız.
cilek|çilek|meyve|kirmizi|Çileğin üstünde minik çekirdekler vardır.
uzum|üzüm|meyve|mor|Üzüm salkım salkım olur.
havuc|havuç|sebze|turuncu|Havuç toprağın altında büyür.
domates|domates|sebze|kirmizi|Domates salataya girer.
salatalik|salatalık|sebze|yesil|Salatalık çıtır çıtırdır.
patates|patates|sebze||Patates toprağın altından çıkar.
kabak|bal kabağı|sebze|turuncu|Bal kabağından tatlı yaparız.
yumurta|yumurta|yiyecek||Yumurtanın içinde sarısı vardır.
ekmek|ekmek|yiyecek||Ekmek fırında pişer.
mantar|mantar|doga||Ormandaki mantarlara dokunmayız.
kozalak|kozalak|doga||Kozalak çam ağacından düşer.
kabukk|deniz kabuğu|doga||Deniz kabuğunu kulağımıza tutarız.
araba|araba|tasit|kirmizi|Arabada kemerimizi takarız.
otobus|otobüs|tasit|sari|Otobüse çok insan biner.
tren|tren|tasit||Tren rayların üstünde gider.
ucak|uçak|tasit||Uçak bulutların üstünden geçer.
kardanadam|kardan adam|doga||Kardan adam güneşte erir.`;
export const nesne = HAM.trim().split('\n').map(l => { const [id, ad, tur, renk, bilgi, yem] = l.split('|'); return { id, ad, tur, renk, bilgi, yem }; });
export const N = Object.fromEntries(nesne.map(n => [n.id, n]));
export const sesli = { kedi: 1, kopek: 1, inek: 1, koyun: 1, horoz: 1, tavuk: 1, tren: 1 };
const yansima = { ordek: 'Ördek, vak vak der.', ari: 'Arı, vız vız der.', at: 'At, dıgıdık dıgıdık koşar.', araba: 'Araba, düt düt der.', civciv: 'Civciv, cik cik der.' };
export const yemler = { saman: 'saman', elma: 'elma', havuc: 'havuç', misir: 'mısır', armut: 'armut', muz: 'muz', marul: 'marul', balikyem: 'balık' };
export const yas = [
  { ad: '2 yaş', alt: 'Tanıma, dokunma, tek adım', renk: '#ffd98a', res: 'civciv' },
  { ad: '3-4 yaş', alt: 'Eşleme, sayma, sıralama', renk: '#b9dfa0', res: 'tavsan' },
  { ad: '5-6 yaş', alt: 'Örüntü, sayılar, ilk sesler', renk: '#f9b795', res: 'tilki' }];

export const dunyalar = {
  ciftlik: { ad: 'Çiftlik!', hayvan: ['inek', 'at', 'koyun', 'esek', 'kopek', 'kedi', 'tavuk', 'horoz', 'civciv', 'ordek'], topla: 'yumurta', toplaS: 'Tavuklar yumurtlamış! Yumurtaları toplayalım.' },
  orman: { ad: 'Orman!', hayvan: ['geyik', 'tilki', 'ayi', 'tavsan', 'kirpi', 'baykus', 'kurt', 'salyangoz', 'kelebek', 'ari'], topla: 'kozalak', toplaS: 'Yerde kozalaklar var. Birlikte toplayalım.' },
  deniz: { ad: 'Denizin altı!', hayvan: ['yunus', 'balina', 'palyaco', 'mavibalik', 'saribalik', 'kaplumbaga', 'ahtapot', 'yengec', 'denizyildizi', 'vatoz', 'kopekbaligi'], topla: 'kabukk', toplaS: 'Kumda deniz kabukları var. Birlikte toplayalım.' },
  savan: { ad: 'Sıcak ülke!', hayvan: ['fil', 'zurafa', 'aslan', 'zebra', 'deve'], topla: 'cicek3', toplaS: 'Çiçekler açmış! Bir demet çiçek toplayalım.' },
  kar: { ad: 'Kar ülkesi!', hayvan: ['penguen', 'fok', 'kartavsani', 'geyik', 'baykus', 'kurt'], topla: 'kozalak', toplaS: 'Karın üstünde kozalaklar var. Birlikte toplayalım.' },
  dinozor: { ad: 'Dinozorlar!', hayvan: ['uzunboyun', 'ucboynuz', 'plakali', 'trex'], topla: 'yumurta', toplaS: 'Dinozor yumurtaları! Dikkatlice toplayalım.' }
};
export const dunyaIs = { tanis: 'Hayvanları tanıyalım!', besle: 'Hayvanları besleyelim!', topla: 'Toplayıp sayalım!', sakla: 'Saklambaç!', ses: 'Bu ses kimin?', hikaye: 'Hikâye zamanı!', eve: 'Uyku vakti!' };

/* Hikâyeler: [cümle, [oyuncu, x, z, hareket]...]  hareket: dur|yuru|zipla|uyu */
export const hikayeler = {
  ciftlik: [
    { kim: ['civciv', 'inek', 'koyun', 'tavuk'], s: [['Minik civciv annesini arıyormuş.', 'civciv'], ['İneğe sormuş: Annemi gördün mü? İnek, hayır demiş.', 'inek'], ['Koyuna sormuş. Koyun, şu tarafa bak demiş.', 'koyun'], ['Annesi oradaymış! Sıkıca sarılmışlar.', 'tavuk']], soru: ['Civcivin annesi kimmiş?', 'tavuk'] },
    { kim: ['at', 'esek', 'kopek'], s: [['Eşek yavaş yürüyormuş.', 'esek'], ['At çok hızlı koşuyormuş, hep önden gidiyormuş.', 'at'], ['Köpek demiş ki: Birlikte yürürsek daha güzel olur.', 'kopek'], ['At beklemiş. Üçü yan yana yürümüş.', 'at']], soru: ['En hızlı koşan kimmiş?', 'at'] }],
  orman: [
    { kim: ['kirpi', 'baykus', 'ayi', 'tavsan'], s: [['Minik kirpi ormanda yolunu kaybetmiş.', 'kirpi'], ['Tavşana sormuş. Tavşan, bilmiyorum demiş.', 'tavsan'], ['Ayı demiş ki: Gel, baykuşa soralım.', 'ayi'], ['Baykuş yüksekten bakmış ve evini göstermiş.', 'baykus'], ['Kirpi çok sevinmiş. Teşekkür ederim, demiş.', 'kirpi']], soru: ['Kirpiye evini kim göstermiş?', 'baykus'] },
    { kim: ['salyangoz', 'kelebek', 'geyik'], s: [['Salyangoz çok yavaş gidiyormuş.', 'salyangoz'], ['Kelebek sormuş: Neden acele etmiyorsun?', 'kelebek'], ['Salyangoz demiş ki: Yavaş gidince her çiçeği görüyorum.', 'salyangoz'], ['Geyik de yavaşlamış, çiçekleri koklamış.', 'geyik']], soru: ['Yavaş giden kimmiş?', 'salyangoz'] }],
  deniz: [
    { kim: ['palyaco', 'ahtapot', 'kaplumbaga'], s: [['Küçük balık karanlıktan korkuyormuş.', 'palyaco'], ['Ahtapot demiş ki: Korkunca derin bir nefes alırım.', 'ahtapot'], ['Kaplumbağa demiş ki: Ben de yanında dururum.', 'kaplumbaga'], ['Balık rahatlamış. Birlikte yüzmüşler.', 'palyaco']], soru: ['Karanlıktan korkan kimmiş?', 'palyaco'] }],
  savan: [
    { kim: ['zurafa', 'zebra', 'fil'], s: [['Zebra ağaçtaki elmayı istemiş ama yetişememiş.', 'zebra'], ['Fil hortumunu uzatmış, o da yetişememiş.', 'fil'], ['Zürafa boynunu uzatmış, elmayı almış.', 'zurafa'], ['Elmayı üçe bölüp paylaşmışlar.', 'zebra']], soru: ['Elmaya kim yetişmiş?', 'zurafa'] }],
  kar: [
    { kim: ['penguen', 'fok', 'kartavsani'], s: [['Penguen buzda kaymayı öğreniyormuş.', 'penguen'], ['Bir kere düşmüş. Kalkıp yine denemiş.', 'penguen'], ['Fok demiş ki: Yavaş yavaş dene.', 'fok'], ['Kar tavşanı alkışlamış. Penguen kaymayı öğrenmiş!', 'kartavsani']], soru: ['Kaymayı kim öğrenmiş?', 'penguen'] }],
  dinozor: [
    { kim: ['uzunboyun', 'ucboynuz', 'plakali'], s: [['Uzun boyunlu dinozor çok susamış.', 'uzunboyun'], ['Üç boynuzlu dinozor, ben su biliyorum demiş.', 'ucboynuz'], ['Hep birlikte yürümüşler.', 'plakali'], ['Suyu bulmuşlar. Sırayla içmişler.', 'uzunboyun']], soru: ['Susayan kimmiş?', 'uzunboyun'] }]
};

/* Atölye çalışmaları: [en küçük yaş grubu, en büyük, kısa açıklama (yetişkin için)] */
export const isler = {
  kule: { ad: 'Pembe kule!', y: [0, 2], s: 'Büyükten küçüğe, üst üste koyalım.', a: 'Pembe kule: boyut ayırt etme, sıralama' },
  silindir: { ad: 'Silindirler!', y: [0, 2], s: 'Her silindiri kendi deliğine koyalım.', a: 'Tutmalı silindirler: göz ve el uyumu' },
  renk: { ad: 'Renkleri eşleyelim!', y: [0, 2], s: 'Aynı renkleri yan yana koyalım.', a: 'Renk tabletleri: renk eşleme' },
  sekil: { ad: 'Şekiller!', y: [0, 2], s: 'Şekilleri yerlerine koyalım.', a: 'Geometrik çekmece: şekil tanıma' },
  karalti: { ad: 'Gölgesini bul!', y: [0, 1], s: 'Herkesi kendi gölgesine koyalım.', a: 'Nesne ve gölge eşleme' },
  sinif: { ad: 'Ayıralım!', y: [0, 2], s: 'Haydi, ayıralım.', a: 'Sınıflama: ortak özelliği bulma' },
  yerles: { ad: 'Birer birer!', y: [0, 0], s: 'Her yuvaya bir yumurta koyalım.', a: 'Bire bir eşleme: saymanın temeli' },
  sofra: { ad: 'Sofra kuralım!', y: [0, 1], s: 'Sofrayı birlikte kuralım.', a: 'Günlük yaşam: sofra kurma' },
  bul: { ad: 'Bulalım!', y: [0, 1], s: '', a: 'Üç aşamalı ders: adı duyunca bulma' },
  renkbul: { ad: 'Renkler!', y: [0, 1], s: '', a: 'Renk adları' },
  boy: { ad: 'Büyük ve küçük!', y: [0, 1], s: '', a: 'Büyük ve küçük kavramı' },
  merdiven: { ad: 'Kahverengi merdiven!', y: [1, 2], s: 'Kalından inceye dizelim.', a: 'Kahverengi merdiven: kalın ve ince' },
  cubuk: { ad: 'Kırmızı çubuklar!', y: [1, 2], s: 'Uzundan kısaya dizelim.', a: 'Kırmızı çubuklar: uzunluk' },
  sayi: { ad: 'Sayı kutusu!', y: [1, 2], s: 'Her göze, yazan sayı kadar boncuk koyalım.', a: 'İğ kutusu: sayı ve miktar' },
  boncuk: { ad: 'Boncuk dizelim!', y: [1, 2], s: 'Sırayı bozmadan devam edelim.', a: 'Örüntü: sıradakini bulma' },
  seskutu: { ad: 'Ses kutuları!', y: [1, 2], s: 'Kutulara dokun, dinle. Aynı sesleri yan yana koy.', a: 'Ses kutuları: duyma dikkati' },
  yasam: { ad: 'Nasıl büyür?', y: [1, 2], s: 'Önce ne olur, sonra ne olur? Sıraya koyalım.', a: 'Yaşam döngüsü: olay sırası' },
  hafiza: { ad: 'Eşini bul!', y: [1, 2], s: 'Aynı olan iki resmi bul!', a: 'Hafıza' },
  bilmece: { ad: 'Bil bakalım!', y: [1, 2], s: '', a: 'Dinleme ve düşünme' },
  farkli: { ad: 'Hangisi farklı?', y: [1, 2], s: '', a: 'Ortak özelliği fark etme' },
  tonlama: { ad: 'Açıktan koyuya!', y: [2, 2], s: 'Açık renkten koyu renge dizelim.', a: 'Üçüncü renk kutusu: ton sıralama' },
  onluk: { ad: 'Onlar ve birler!', y: [2, 2], s: 'Sayıya bak. O kadar boncuk koyalım.', a: 'Altın boncuklar: onluk ve birlik' },
  ilkses: { ad: 'Aynı sesle başlayanlar!', y: [2, 2], s: '', a: 'İlk ses: okumaya hazırlık' },
  kum: { ad: 'Kum tepsisi!', y: [0, 2], s: 'Parmağınla kuma çiz.', a: 'Kum tepsisi: yazıya hazırlık' },
  can: { ad: 'Çanlar!', y: [0, 2], s: 'Çanlara dokun, müzik yap.', a: 'Çanlar: ses yüksekliği' },
  boyama: { ad: 'Resim yapalım!', y: [0, 2], s: 'Parmağınla istediğini çiz!', a: 'Serbest resim' }
};
export const siniflar = [ // iki sepet: [grup adı cümlesi, üyeler]
  { y: 0, a: ['Bu sepete meyveler.', ['elma', 'muz', 'cilek', 'portakal', 'armut', 'uzum']], b: ['Bu sepete hayvanlar.', ['inek', 'kedi', 'ordek', 'tavsan', 'civciv', 'kopek']] },
  { y: 0, a: ['Bu sepete kırmızılar.', ['elma', 'domates', 'cilek', 'araba']], b: ['Bu sepete sarılar.', ['muz', 'limon', 'civciv', 'otobus']] },
  { y: 0, a: ['Bu sepete taşıtlar.', ['araba', 'otobus', 'tren', 'ucak']], b: ['Bu sepete hayvanlar.', ['kopek', 'at', 'koyun', 'tavuk']] },
  { y: 1, a: ['Bu sepete meyveler.', ['elma', 'muz', 'cilek', 'portakal', 'armut', 'uzum']], b: ['Bu sepete sebzeler.', ['havuc', 'domates', 'salatalik', 'patates', 'kabak']] },
  { y: 1, a: ['Bu sepete denizde yaşayanlar.', ['yunus', 'balina', 'palyaco', 'ahtapot', 'kopekbaligi']], b: ['Bu sepete karada yaşayanlar.', ['inek', 'aslan', 'zurafa', 'tavsan', 'ayi']] },
  { y: 1, a: ['Bu sepete çiftlikte yaşayanlar.', ['inek', 'koyun', 'tavuk', 'at', 'horoz']], b: ['Bu sepete ormanda yaşayanlar.', ['ayi', 'geyik', 'kurt', 'tilki', 'baykus']] },
  { y: 2, a: ['Bu sepete kanatlılar.', ['tavuk', 'ordek', 'kelebek', 'ari', 'baykus', 'ucak']], b: ['Bu sepete dört ayaklılar.', ['inek', 'at', 'kedi', 'fil', 'kurt', 'zebra']] },
  { y: 2, a: ['Bu sepete toprağın altında büyüyenler.', ['havuc', 'patates']], b: ['Bu sepete ağaçta büyüyenler.', ['elma', 'armut', 'portakal', 'limon']] }];
export const renkler = { kirmizi: 'kırmızı', sari: 'sarı', mavi: 'mavi', yesil: 'yeşil', turuncu: 'turuncu', mor: 'mor', pembe: 'pembe', kahverengi: 'kahverengi' };
export const renkKod = { kirmizi: '#d93a33', sari: '#f5c22b', mavi: '#2f7dc9', yesil: '#4a9d4f', turuncu: '#f08423', mor: '#7c4aa8', pembe: '#ef87ab', kahverengi: '#7d5233' };
export const sekiller = { daire: 'daire', kare: 'kare', ucgen: 'üçgen', dikdortgen: 'dikdörtgen', yildiz: 'yıldız', kalp: 'kalp', oval: 'oval', altigen: 'altıgen' };
export const sayilar = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on', 'on bir', 'on iki', 'on üç', 'on dört', 'on beş', 'on altı', 'on yedi', 'on sekiz', 'on dokuz'];
export const bilmeceler = [
  ['zurafa', 'Boynu upuzun olan kim?'], ['fil', 'Hortumu olan kim?'], ['kaplumbaga', 'Evini sırtında taşıyan kim?'], ['tavuk', 'Yumurtayı kim yapar?'], ['inek', 'Bize süt veren kim?'], ['ari', 'Balı kim yapar?'],
  ['zebra', 'Çizgileri olan kim?'], ['baykus', 'Gece uyanık, gündüz uykucu. Kim bu?'], ['ahtapot', 'Sekiz kolu var, denizde yaşar. Kim bu?'], ['kardanadam', 'Kışın yaparız, güneşte erir. Nedir bu?'], ['limon', 'Sarıdır, tadı çok ekşidir. Nedir bu?'],
  ['havuc', 'Turuncudur, tavşan çok sever. Nedir bu?'], ['kelebek', 'Önce tırtıldı, sonra kanatlandı. Kim bu?'], ['tren', 'Rayların üstünde giden hangisi?'], ['yengec', 'Yan yan yürüyen kim?'], ['kirpi', 'Dikenleri var, ormanda yaşar. Kim bu?'], ['balina', 'Denizin en büyük hayvanı kim?'],
  ['uzum', 'Salkım salkım olan meyve hangisi?'], ['penguen', 'Kuştur ama uçamaz, buzda yürür. Kim bu?'], ['ucak', 'Bulutların üstünden geçen hangisi?'], ['koyun', 'Yününden kazak yapılan kim?'], ['horoz', 'Sabah erkenden öten kim?'], ['deve', 'Sırtında hörgücü olan kim?'], ['salyangoz', 'Çok yavaş giden, evi sırtında. Kim bu?'], ['aslan', 'Kocaman yelesi olan kim?'], ['geyik', 'Boynuzları dal gibi olan kim?']];
export const ilkSes = ['ari', 'kedi', 'tavsan', 'elma', 'muz', 'aslan', 'kaplumbaga', 'portakal', 'balina', 'koyun', 'domates', 'araba', 'kurt', 'deve'];
export const kolay = 'inek at koyun kopek kedi tavuk horoz civciv ordek tavsan ayi kirpi fil aslan zurafa balina yunus penguen kaplumbaga kelebek ari elma muz cilek portakal havuc domates ekmek yumurta araba otobus tren ucak'.split(' ');
export const ovgu = ['Aferin!', 'Harika!', 'Evet, buldun!', 'Çok güzel!', 'İşte bu!', 'Ne güzel dinledin!', 'Dikkatle baktın, buldun!', 'Çok iyi düşündün!'];
export const isOvgu = ['Sen yaptın!', 'Hepsi yerini buldu!', 'Sabırla yaptın!', 'Çok dikkatliydin!', 'Kendi başına yaptın!'];
export const S = {
  merhaba: 'Merhaba! Ben minik kirpi. Haydi, birlikte oynayalım!', sec: 'Nereye gidelim?', atolye: 'Burası atölyemiz. Hangisiyle çalışalım?', dokun: 'Dokun, bakalım!', gez: 'Parmağınla kaydır, etrafı gez.', gel: 'Bir daha deneyelim.', kimbu: 'Bu kim?', nebu: 'Bu ne?',
  soyle: 'Sen söyle!', dinle: 'Dinle! Bu ses kimin?', saklan: 'Biri saklanmış! Kim acaba?', acik: 'Ne yemek ister?', yemez: 'Bunu sevmez. Başka ne var?', doydu: 'Doydu, çok sevindi!', sepet: 'Hepsini topladık!', aksam: 'Akşam oldu. Hayvanların uykusu geldi. Dokun, evine gitsin.',
  uyudu: 'Hepsi uyudu. İyi geceler!', buyuk: 'Büyük olan hangisi?', kucuk: 'Küçük olan hangisi?', farkli: 'Hangisi diğerlerinden farklı?', izle: 'Önce ben göstereyim.', sira: 'Şimdi sen yap.', rakam: 'Parmağınla sayının üstünden geç.', bitti: 'Çok güzel çalıştın!', azKaldi: 'Birazdan kirpi uyuyacak.',
  uyku: 'Kirpinin uykusu geldi. Bugün çok güzel oynadık. Hoşça kal!', yas: 'Kaç yaşındasın?', bukim: 'Ce, işte burada!', yumurtadan: 'Yumurta, çatlayan yumurta, civciv, tavuk!', tohum: 'Tohum, filiz, tomurcuk, çiçek!' };
const turAd = { hayvan: 'Evet! Diğerleri hayvan.', meyve: 'Evet! Diğerleri meyve.', sebze: 'Evet! Diğerleri sebze.', tasit: 'Evet! Diğerleri taşıt.' };
export { turAd, yansima };
export const C = {
  ad: n => cap(n.ad) + '.', nerede: n => cap(n.ad) + ' nerede?', bu: n => 'Bu ' + n.ad + '.', acik: n => cap(n.ad) + ' acıkmış.', gece: n => 'İyi geceler, ' + n.ad + '.', yem: y => cap(yemler[y]) + '.',
  renk: r => cap(renkler[r]) + ' olan hangisi?', buRenk: r => 'Bu ' + renkler[r] + '.', renkAd: r => cap(renkler[r]) + '.', sekil: s => cap(sekiller[s]) + '.', sayi: n => cap(sayilar[n]) + '.', tane: n => cap(sayilar[n]) + ' tane!', ilk: n => 'Hangisi ' + n.ad + ' gibi başlıyor?' };
export function cumleler() {
  const h = nesne.filter(n => n.tur === 'hayvan'), H = Object.values(hikayeler).flat();
  return {
    'Aferinler': [...ovgu, ...isOvgu, ...Object.values(turAd)], 'Kirpinin cümleleri': [...Object.values(S), ...Object.values(dunyalar).flatMap(d => [d.ad, d.toplaS]), ...Object.values(dunyaIs)],
    'Atölye': Object.values(isler).flatMap(i => [i.ad, i.s]).filter(Boolean), 'İsimler': nesne.map(C.ad), 'Nerede soruları': nesne.map(C.nerede), 'Bu nedir': nesne.map(C.bu), 'Bilgiler': [...nesne.map(n => n.bilgi), ...Object.values(yansima)],
    'Yemek': [...h.filter(n => n.yem).map(C.acik), ...Object.keys(yemler).map(C.yem)], 'İyi geceler': h.map(C.gece), 'Renkler ve şekiller': [...Object.keys(renkler).flatMap(r => [C.renk(r), C.buRenk(r), C.renkAd(r)]), ...Object.keys(sekiller).map(C.sekil)],
    'Sayılar': sayilar.flatMap((_, i) => i <= 10 ? [C.sayi(i), C.tane(i)] : [C.sayi(i)]), 'Bilmeceler': bilmeceler.map(b => b[1]), 'Ayırma': siniflar.flatMap(s => [s.a[0], s.b[0]]), 'İlk sesler': ilkSes.map(i => C.ilk(N[i])), 'Hikâyeler': H.flatMap(x => [...x.s.map(p => p[0]), x.soru[0]])
  };
}
