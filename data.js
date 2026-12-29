/* Minik Kirpi — içerik. Bütün konuşma cümleleri buradan üretilir (bkz. D.phrases). */
(function (root) {
'use strict';
// id | ad | resim | tür | renk | mekân | bilgi (3 yaş üstü)
const RAW = `
kedi|kedi|1f431|hayvan||ciftlik|Kediler yumuşak patileriyle sessizce yürür.
kopek|köpek|1f436|hayvan||ciftlik|Köpekler sevinince kuyruk sallar.
inek|inek|1f404|hayvan||ciftlik|İnek ot yer, bize süt verir.
koyun|koyun|1f411|hayvan||ciftlik|Koyunun yününden kazak yapılır.
horoz|horoz|1f413|hayvan||ciftlik|Horoz sabah erkenden öter.
tavuk|tavuk|1f414|hayvan||ciftlik|Tavuk yumurta yapar.
ordek|ördek|1f986|hayvan||ciftlik|Ördek suda yüzer.
at|at|1f434|hayvan||ciftlik|Atlar çok hızlı koşar.
tavsan|tavşan|1f407|hayvan||ciftlik|Tavşan uzun kulaklarıyla iyi duyar.
civciv|civciv|1f425|hayvan|sari|ciftlik|Civciv yumurtadan çıkar.
fare|fare|1f42d|hayvan||ciftlik|Fare küçücüktür.
ayi|ayı|1f43b|hayvan|kahverengi|orman|Ayı kışın uzun uzun uyur.
kirpi|kirpi|1f994|hayvan|kahverengi|orman|Kirpi korkunca top gibi yuvarlanır.
tilki|tilki|1f98a|hayvan|turuncu|orman|Tilkinin kuyruğu kabarıktır.
baykus|baykuş|1f989|hayvan||orman|Baykuş geceleri uyanıktır.
geyik|geyik|1f98c|hayvan||orman|Geyiğin boynuzları dala benzer.
kaplumbaga|kaplumbağa|1f422|hayvan|yesil|orman|Kaplumbağa evini sırtında taşır.
salyangoz|salyangoz|1f40c|hayvan|kahverengi|orman|Salyangoz çok yavaş gider.
ugurbocegi|uğur böceği|1f41e|hayvan|kirmizi|orman|Uğur böceğinin benekleri vardır.
kelebek|kelebek|1f98b|hayvan||orman|Kelebek önce bir tırtıldı.
ari|arı|1f41d|hayvan||orman|Arı çiçeklerden bal yapar.
karinca|karınca|1f41c|hayvan||orman|Karıncalar birlikte çalışır.
kus|kuş|1f426|hayvan||orman|Kuş kanat çırparak uçar.
kurbaga|kurbağa|1f438|hayvan||orman|Kurbağa uzağa zıplar.
fil|fil|1f418|hayvan||savan|Fil hortumuyla su içer.
aslan|aslan|1f981|hayvan||savan|Aslanın kocaman yelesi vardır.
maymun|maymun|1f412|hayvan||savan|Maymun ağaçlara tırmanır.
zurafa|zürafa|1f992|hayvan||savan|Zürafanın boynu upuzundur.
zebra|zebra|1f993|hayvan||savan|Zebranın çizgileri vardır.
deve|deve|1f42a|hayvan||savan|Deve çölde yaşar.
timsah|timsah|1f40a|hayvan|yesil|savan|Timsahın dişleri çoktur.
papagan|papağan|1f99c|hayvan||savan|Papağan sesleri taklit eder.
flamingo|flamingo|1f9a9|hayvan|pembe|savan|Flamingo tek ayak üstünde durur.
penguen|penguen|1f427|hayvan||kar|Penguen buzda paytak paytak yürür.
panda|panda|1f43c|hayvan||kar|Panda bambu yer.
balik|balık|1f41f|hayvan|mavi|deniz|Balık suyun içinde nefes alır.
yunus|yunus|1f42c|hayvan|mavi|deniz|Yunus sudan yukarı zıplar.
balina|balina|1f433|hayvan|mavi|deniz|Balina denizin en büyük hayvanıdır.
ahtapot|ahtapot|1f419|hayvan||deniz|Ahtapotun sekiz kolu vardır.
yengec|yengeç|1f980|hayvan||deniz|Yengeç yan yan yürür.
elma|elma|1f34e|yiyecek|kirmizi|mutfak|Elma ağaçta büyür.
muz|muz|1f34c|yiyecek|sari|mutfak|Muzun kabuğunu soyarız.
cilek|çilek|1f353|yiyecek|kirmizi|mutfak|Çileğin üstünde minik çekirdekler vardır.
uzum|üzüm|1f347|yiyecek|mor|mutfak|Üzüm salkım salkım olur.
portakal|portakal|1f34a|yiyecek|turuncu|mutfak|Portakalın suyunu sıkarız.
karpuz|karpuz|1f349|yiyecek||mutfak|Karpuz yazın serinletir.
armut|armut|1f350|yiyecek||mutfak|Armut tatlı ve suludur.
domates|domates|1f345|yiyecek|kirmizi|mutfak|Domates salataya girer.
havuc|havuç|1f955|yiyecek|turuncu|mutfak|Havuç toprağın altında büyür.
misir|mısır|1f33d|yiyecek||mutfak|Mısır patlayınca patlamış mısır olur.
patates|patates|1f954|yiyecek||mutfak|Patates toprağın altından çıkar.
salatalik|salatalık|1f952|yiyecek|yesil|mutfak|Salatalık çıtır çıtırdır.
ekmek|ekmek|1f35e|yiyecek||mutfak|Ekmek fırında pişer.
peynir|peynir|1f9c0|yiyecek|sari|mutfak|Peynir sütten yapılır.
yumurta|yumurta|1f95a|yiyecek||mutfak|Yumurtanın içinde sarısı vardır.
sut|süt|1f95b|yiyecek||mutfak|Süt içince kemiklerimiz güçlenir.
kurabiye|kurabiye|1f36a|yiyecek||mutfak|Kurabiye fırından mis gibi çıkar.
makarna|makarna|1f35d|yiyecek||mutfak|Makarna suda haşlanır.
limon|limon|1f34b|yiyecek|sari|mutfak|Limon ekşidir.
kiraz|kiraz|1f352|yiyecek|kirmizi|mutfak|Kirazlar çift çift durur.
araba|araba|1f697|tasit|kirmizi|sehir|Arabada kemerimizi takarız.
otobus|otobüs|1f68c|tasit||sehir|Otobüse çok insan biner.
tren|tren|1f682|tasit||sehir|Tren rayların üstünde gider.
bisiklet|bisiklet|1f6b2|tasit||sehir|Bisiklete binerken kask takarız.
traktor|traktör|1f69c|tasit|yesil|ciftlik|Traktör tarlada çalışır.
itfaiye|itfaiye arabası|1f692|tasit|kirmizi|sehir|İtfaiye yangını söndürür.
ambulans|ambulans|1f691|tasit||sehir|Ambulans hastaları hastaneye götürür.
yelkenli|yelkenli|26f5|tasit||deniz|Yelkenli rüzgârla gider.
ucak|uçak|2708-fe0f|tasit||gok|Uçak bulutların üstünden geçer.
helikopter|helikopter|1f681|tasit||gok|Helikopterin pervanesi döner.
roket|roket|1f680|tasit||gece|Roket uzaya gider.
yatak|yatak|1f6cf-fe0f|esya||oda|Yatakta uyuruz.
sandalye|sandalye|1fa91|esya|kahverengi|oda|Sandalyeye otururuz.
kapi|kapı|1f6aa|esya|kahverengi|oda|Kapıyı yavaşça kapatırız.
kitap|kitap|1f4d6|esya||oda|Kitapların içinde masallar vardır.
saat|saat|23f0|esya||oda|Saat tik tak eder.
anahtar|anahtar|1f511|esya|sari|oda|Anahtar kapıyı açar.
semsiye|şemsiye|2602-fe0f|esya|mor|sehir|Şemsiye bizi yağmurdan korur.
ayicik|oyuncak ayı|1f9f8|oyuncak||oda|Oyuncak ayıya sarılmak çok güzeldir.
top|top|26bd|oyuncak||ciftlik|Top yuvarlanır.
balon|balon|1f388|oyuncak|kirmizi|gok|Balonun içi hava doludur.
ucurtma|uçurtma|1fa81|oyuncak||gok|Uçurtma rüzgârda uçar.
davul|davul|1f941|oyuncak||oda|Davul güm güm çalar.
gitar|gitar|1f3b8|oyuncak||oda|Gitarın telleri vardır.
piyano|piyano|1f3b9|oyuncak||oda|Piyanonun siyah ve beyaz tuşları vardır.
tisort|tişört|1f455|giysi||oda|Yazın tişört giyeriz.
elbise|elbise|1f457|giysi|mavi|oda|Elbise dönünce açılır.
pantolon|pantolon|1f456|giysi|mavi|oda|Pantolonun iki paçası vardır.
corap|çorap|1f9e6|giysi||oda|Çoraplar ayağımızı sıcak tutar.
ayakkabi|ayakkabı|1f45f|giysi||sehir|Ayakkabımızı dışarıda giyeriz.
sapka|şapka|1f9e2|giysi|mavi|sehir|Şapka bizi güneşten korur.
eldiven|eldiven|1f9e4|giysi|mor|kar|Eldiven ellerimizi ısıtır.
atki|atkı|1f9e3|giysi||kar|Atkıyı boynumuza sararız.
gozluk|gözlük|1f453|esya||oda|Gözlük daha iyi görmeye yardım eder.
fircadis|diş fırçası|1faa5|esya||oda|Dişlerimizi sabah ve akşam fırçalarız.
sabun|sabun|1f9fc|esya|pembe|oda|Sabun köpük köpük olur.
kuvet|küvet|1f6c1|esya||oda|Küvette yıkanırız.
kasik|kaşık|1f944|esya||mutfak|Çorbayı kaşıkla içeriz.
telefon|telefon|1f4de|esya||oda|Telefonla uzaktakilerle konuşuruz.
supurge|süpürge|1f9f9|esya||oda|Süpürge yerleri temizler.
kova|kova|1faa3|esya|mavi|deniz|Kovaya kum doldururuz.
hediye|hediye|1f381|esya||oda|Hediye vermek insanı mutlu eder.
fener|el feneri|1f526|esya||gece|Fener karanlığı aydınlatır.
boya|boya kalemi|1f58d-fe0f|esya|yesil|oda|Boya kalemiyle resim yaparız.
gunes|güneş|1f31e|doga||gok|Güneş bizi ısıtır.
ay|ay|1f319|doga||gece|Ay geceleri parlar.
yildiz|yıldız|2b50|doga|sari|gece|Yıldızlar çok uzaktadır.
bulut|bulut|2601-fe0f|doga||gok|Yağmur bulutlardan yağar.
yagmur|yağmur|1f327-fe0f|doga||gok|Yağmur çiçekleri sular.
gokkusagi|gökkuşağı|1f308|doga||gok|Gökkuşağında bir sürü renk vardır.
kartanesi|kar tanesi|2744-fe0f|doga|mavi|kar|Kar soğuktur.
kardanadam|kardan adam|26c4|doga||kar|Kardan adam güneşte erir.
agac|ağaç|1f333|doga|yesil|orman|Ağaçlar bize temiz hava verir.
cam|çam ağacı|1f332|doga|yesil|kar|Çam ağacı kışın da yeşildir.
lale|lale|1f337|doga|pembe|ciftlik|Laleler ilkbaharda açar.
aycicegi|ayçiçeği|1f33b|doga||ciftlik|Ayçiçeği güneşe doğru döner.
gul|gül|1f339|doga|kirmizi|ciftlik|Gül mis gibi kokar.
mantar|mantar|1f344|doga||orman|Ormandaki mantarlara dokunmayız.
yaprak|yaprak|1f342|doga||orman|Yapraklar sonbaharda dökülür.
goz|göz|1f440|beden|||Gözlerimizle görürüz.
kulak|kulak|1f442|beden|||Kulaklarımızla duyarız.
burun|burun|1f443|beden|||Burnumuzla koklarız.
agiz|ağız|1f444|beden|||Ağzımızla yemek yeriz.
el|el|270b|beden|||Bir elde beş parmak vardır.
ayak|ayak|1f9b6|beden|||Ayaklarımızla yürürüz.`;
const items = RAW.trim().split('\n').map(l => {
  const [id, ad, img, tur, renk, yer, bilgi] = l.split('|');
  return { id, ad, img, tur, renk, yer, bilgi };
});
const byId = Object.fromEntries(items.map(i => [i.id, i]));
const TR = 'tr-TR';
const cap = s => s.charAt(0).toLocaleUpperCase(TR) + s.slice(1);

// 2 yaş için tanıdık olanlar
const kolay = 'kedi kopek inek koyun horoz tavuk ordek at tavsan civciv ayi kirpi kaplumbaga kelebek ari kus kurbaga fil aslan maymun zurafa balik elma muz cilek uzum portakal karpuz domates havuc ekmek peynir yumurta sut kurabiye araba otobus tren ucak bisiklet traktor yatak sandalye kapi kitap saat semsiye ayicik top balon davul corap ayakkabi sapka kasik telefon hediye gunes ay yildiz bulut yagmur agac lale goz kulak burun agiz el ayak'.split(' ');

const renkler = { kirmizi: 'kırmızı', sari: 'sarı', mavi: 'mavi', yesil: 'yeşil', turuncu: 'turuncu', mor: 'mor', pembe: 'pembe', kahverengi: 'kahverengi' };
const renkKod = { kirmizi: '#e5484d', sari: '#f7c531', mavi: '#3f8fe0', yesil: '#48a860', turuncu: '#f58a35', mor: '#8a5bc7', pembe: '#ef7fae', kahverengi: '#93623f' };
// yan yana karışabilecek renkler aynı soruda çıkmaz
const renkYakin = { kirmizi: 'pembe turuncu kahverengi', sari: 'turuncu', mavi: 'mor', yesil: '', turuncu: 'kirmizi sari kahverengi', mor: 'mavi pembe', pembe: 'kirmizi mor', kahverengi: 'turuncu kirmizi' };
const sekiller = { daire: 'daire', kare: 'kare', ucgen: 'üçgen', yildiz: 'yıldız', kalp: 'kalp', dikdortgen: 'dikdörtgen' };
const sekilRenk = ['kirmizi', 'sari', 'mavi', 'yesil', 'mor'];
const sayilar = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on'];
const duygular = [
  ['mutlu', '1f600', 'Mutlu olunca gülümseriz.'], ['üzgün', '1f622', 'Üzülünce sarılmak iyi gelir.'],
  ['kızgın', '1f620', 'Kızınca derin bir nefes alırız.'], ['şaşkın', '1f632', 'Şaşırınca gözlerimiz kocaman açılır.'],
  ['uykulu', '1f634', 'Uykumuz gelince dinleniriz.'], ['korkmuş', '1f628', 'Korkunca annemize babamıza söyleriz.']];
// gerçek ses kaydı olanlar
const sesli = { kedi: 'cat', kopek: 'dog', inek: 'cow', koyun: 'sheep', horoz: 'rooster', tavuk: 'hen', kus: 'chirping_birds', kurbaga: 'frog', tren: 'train', yagmur: 'rain', saat: 'clock_tick', helikopter: 'helicopter' };
const yansima = { ordek: 'Ördek, vak vak der.', ari: 'Arı, vız vız der.', at: 'At, dıgıdık dıgıdık koşar.', fare: 'Fare, cik cik der.', davul: 'Güm, güm, güm!', araba: 'Araba, düt düt der.', civciv: 'Civciv, cik cik der.' };

const hareket = [ // [en küçük yaş grubu, resim, cümle]
  [0, 'kurbaga', 'Haydi, kurbağa gibi zıpla!'], [0, 'fil', 'Fil gibi yavaş yavaş yürü!'], [0, 'kus', 'Kollarını aç, kuş gibi uç!'],
  [0, 'kedi', 'Kedi gibi güzelce gerin!'], [0, 'tavsan', 'Tavşan gibi hop hop zıpla!'], [0, 'penguen', 'Penguen gibi paytak paytak yürü!'],
  [0, 'el', 'Ellerini üç kere çırp!'], [0, 'burun', 'Burnuna dokun!'], [0, 'kulak', 'Kulaklarını göster!'], [0, 'ayak', 'Ayaklarını yere pat pat vur!'],
  [0, 'top', 'Evdeki topu bul, getir!'], [0, 'kitap', 'Bana bir kitap getir!'], [0, 'corap', 'Çorabını göster!'], [0, 'ayicik', 'Oyuncağına sıkıca sarıl!'],
  [0, 'agac', 'Ağaç gibi kollarını yukarı kaldır!'], [0, 'hediye', 'Yanındakine kocaman sarıl!'], [0, 'elma', 'Evde kırmızı bir şey bul!'], [0, 'sut', 'Bir yudum su iç!'],
  [0, 'gunes', 'Pencereden dışarı bak! Ne görüyorsun?'], [0, 'davul', 'Dizlerine davul gibi vur!'],
  [1, 'flamingo', 'Flamingo gibi tek ayak üstünde dur!'], [1, 'yengec', 'Yengeç gibi yan yan yürü!'], [1, 'kaplumbaga', 'Kaplumbağa gibi çok yavaş yürü!'],
  [1, 'balina', 'Evde mavi bir şey bul!'], [1, 'muz', 'Evde sarı bir şey bul!'], [1, 'kasik', 'Mutfaktan bir kaşık getir!'], [1, 'yildiz', 'Kendi etrafında yavaşça bir kere dön!'],
  [1, 'zurafa', 'Parmak uçlarında yüksel, zürafa kadar uzun ol!'], [1, 'kirpi', 'Kirpi gibi top ol, sonra aç!'], [1, 'ayi', 'Ayı gibi ellerinle ve ayaklarınla yürü!'],
  [1, 'supurge', 'Yerdeki üç oyuncağı topla!'], [1, 'lale', 'Odada güzel kokan bir şey bul!'],
  [2, 'saat', 'Gözlerini kapat, etrafı dinle. Ne duyuyorsun?'], [2, 'top', 'Odada yuvarlak üç şey bul!'], [2, 'cam', 'Kapıya kadar geri geri yürü!'],
  [2, 'yaprak', 'Yaprak gibi süzülerek yere otur!'], [2, 'boya', 'Bir kâğıda bugün gördüğün hayvanı çiz!'], [2, 'maymun', 'Aynada en komik yüzünü yap!'],
  [2, 'robot', 'Önce zıpla, sonra dön, sonra otur!'], [2, 'telefon', 'Bugün ne yaptığını birine anlat!']
].map(h => h[1] === 'robot' ? [h[0], 'roket', h[2]] : h);

const ipucu = [ // işe yarama ve bilmece: [en küçük grup, cevap, soru]
  [1, 'semsiye', 'Yağmur yağınca hangisini açarız?'], [1, 'yatak', 'Uykumuz gelince nereye yatarız?'], [1, 'fircadis', 'Dişlerimizi neyle temizleriz?'],
  [1, 'eldiven', 'Ellerimiz üşüyünce ne takarız?'], [1, 'kasik', 'Çorbayı neyle içeriz?'], [1, 'sabun', 'Ellerimizi neyle yıkarız?'], [1, 'anahtar', 'Kilitli kapıyı neyle açarız?'],
  [1, 'ayakkabi', 'Dışarı çıkarken ayağımıza ne giyeriz?'], [1, 'sandalye', 'Neyin üstüne otururuz?'], [1, 'kitap', 'Masal okumak için hangisini açarız?'],
  [1, 'supurge', 'Yerleri neyle süpürürüz?'], [1, 'fener', 'Karanlıkta hangisi ışık verir?'], [1, 'boya', 'Resim yaparken hangisini kullanırız?'], [1, 'kova', 'Kumsalda kumu neye doldururuz?'],
  [1, 'zurafa', 'Boynu upuzun olan kim?'], [1, 'fil', 'Hortumu olan kim?'], [1, 'kaplumbaga', 'Evini sırtında taşıyan kim?'], [1, 'tavuk', 'Yumurtayı kim yapar?'],
  [1, 'inek', 'Bize süt veren kim?'], [1, 'ari', 'Balı kim yapar?'], [1, 'itfaiye', 'Yangını kim söndürür?'], [1, 'ambulans', 'Hastaları hastaneye kim götürür?'],
  [1, 'gunes', 'Gündüz gökyüzünde parlayan nedir?'], [1, 'telefon', 'Uzaktaki dedemizle neyle konuşuruz?'],
  [2, 'zebra', 'Çizgileri olan kim?'], [2, 'baykus', 'Gece uyanık, gündüz uykucu. Kim bu?'], [2, 'ahtapot', 'Sekiz kolu var, denizde yaşar. Kim bu?'], [2, 'kardanadam', 'Kışın yaparız, güneşte erir. Nedir bu?'],
  [2, 'gokkusagi', 'Yağmurdan sonra çıkar, rengârenktir. Nedir bu?'], [2, 'limon', 'Sarıdır, tadı çok ekşidir. Nedir bu?'], [2, 'havuc', 'Turuncudur, tavşan çok sever. Nedir bu?'],
  [2, 'kelebek', 'Önce tırtıldı, sonra kanatlandı. Kim bu?'], [2, 'roket', 'Uzaya neyle gideriz?'], [2, 'tren', 'Rayların üstünde giden hangisi?'], [2, 'saat', 'Zamanı bize ne gösterir?'],
  [2, 'yengec', 'Yan yan yürüyen kim?'], [2, 'kirpi', 'Dikenleri var, ormanda yaşar. Kim bu?'], [2, 'balina', 'Denizin en büyük hayvanı kim?'], [2, 'karpuz', 'Dışı yeşil, içi kırmızı. Nedir bu?'],
  [2, 'uzum', 'Salkım salkım olan meyve hangisi?'], [2, 'papagan', 'Bizi taklit eden renkli kuş hangisi?'], [2, 'penguen', 'Kuştur ama uçamaz, buzda yürür. Kim bu?']];

const rutinler = [ // {ad, yer, kim, adımlar:[eşya, yönerge], son}
  { yer: 'ciftlik', kim: '1f331', bas: 'Haydi, bir çiçek büyütelim!', adim: [['kova', 'Önce su verelim.'], ['gunes', 'Şimdi güneş lazım.']], buyu: ['1f331', '1f33f', '1f33b'], son: 'Çiçeğimiz kocaman oldu!' },
  { yer: 'oda', kim: '1f467', bas: 'Yemekten sonra dişlerimizi fırçalayalım!', adim: [['fircadis', 'Önce diş fırçasını alalım.'], ['sut', 'Şimdi ağzımızı suyla çalkalayalım.']], son: 'Dişlerimiz pırıl pırıl!' },
  { yer: 'oda', kim: '270b', bas: 'Ellerimiz kirlenmiş. Yıkayalım mı?', adim: [['kuvet', 'Önce ellerimizi suyla ıslatalım.'], ['sabun', 'Şimdi sabunu köpürtelim.']], son: 'Ellerimiz tertemiz oldu!' },
  { yer: 'mutfak', kim: '1f37d-fe0f', bas: 'Kahvaltı hazırlayalım!', adim: [['ekmek', 'Önce ekmeği koyalım.'], ['peynir', 'Şimdi peyniri koyalım.'], ['yumurta', 'Bir de yumurta olsun.']], son: 'Kahvaltı hazır. Afiyet olsun!' },
  { yer: 'kar', kim: '1f466', bas: 'Dışarısı karlı! Giyinelim mi?', adim: [['eldiven', 'Önce eldivenlerimizi takalım.'], ['atki', 'Şimdi atkımızı saralım.'], ['ayakkabi', 'Ayakkabımızı da giyelim.']], son: 'Artık üşümeyiz!' },
  { yer: 'gece', kim: '1f43b', bas: 'Ayıcık uyumak istiyor.', adim: [['kitap', 'Önce ona bir masal okuyalım.'], ['yatak', 'Şimdi yatağına yatıralım.']], son: 'İyi geceler ayıcık!' },
  { yer: 'sehir', kim: '1f467', bas: 'Yağmur yağıyor! Dışarı nasıl çıkarız?', adim: [['ayakkabi', 'Önce ayakkabımızı giyelim.'], ['semsiye', 'Şimdi şemsiyemizi açalım.']], son: 'Hiç ıslanmadık!' },
  { yer: 'oda', kim: '1f382', bas: 'Bugün oyuncak ayının doğum günü!', adim: [['balon', 'Önce balonu asalım.'], ['hediye', 'Şimdi hediyeyi verelim.'], ['davul', 'Biraz da müzik çalalım.']], son: 'İyi ki doğdun ayıcık!' },
  { yer: 'mutfak', kim: '1f957', bas: 'Birlikte salata yapalım!', adim: [['domates', 'Önce domatesi koyalım.'], ['salatalik', 'Şimdi salatalığı koyalım.'], ['limon', 'Biraz da limon sıkalım.']], son: 'Salatamız hazır!' },
  { yer: 'deniz', kim: '1f3d6-fe0f', bas: 'Denize gidiyoruz! Çantamızı hazırlayalım.', adim: [['sapka', 'Önce şapkamızı alalım.'], ['kova', 'Şimdi kovamızı alalım.'], ['top', 'Topumuzu da unutmayalım.']], son: 'Haydi, denize!' }];

const hikayeler = [ // yaş: en küçük grup; sayfa: [yer, cümle, [resim,x%,y%,boy%]...]
  { yas: 0, kapak: 'civciv', s: [
    ['ciftlik', 'Bir yumurta varmış.', ['1f95a', 50, 62, 42]], ['ciftlik', 'Tık, tık, tık! İçinden bir ses gelmiş.', ['1f95a', 50, 62, 46]],
    ['ciftlik', 'Yumurta çatlamış!', ['1f423', 50, 62, 50]], ['ciftlik', 'Minik civciv, merhaba demiş.', ['1f425', 36, 64, 40], ['1f414', 74, 60, 46]]] },
  { yas: 0, kapak: 'ayicik', s: [
    ['oda', 'Oyuncak ayı kaybolmuş.', ['1f467', 50, 62, 46]], ['oda', 'Yatağın altında mı? Hayır!', ['1f6cf-fe0f', 50, 64, 56]],
    ['oda', 'Kapının arkasında mı? Evet!', ['1f6aa', 40, 58, 52], ['1f9f8', 70, 68, 34]], ['oda', 'Ayıcığına sıkıca sarılmış.', ['1f467', 38, 60, 44], ['1f9f8', 68, 66, 38]]] },
  { yas: 0, kapak: 'ordek', s: [
    ['ciftlik', 'Minik ördek yürüyüşe çıkmış.', ['1f986', 50, 66, 42]], ['ciftlik', 'İneğe merhaba demiş.', ['1f986', 26, 68, 34], ['1f404', 70, 60, 52]],
    ['ciftlik', 'Koyuna merhaba demiş.', ['1f986', 26, 68, 34], ['1f411', 70, 62, 48]], ['deniz', 'Sonra suya girmiş. Şıp, şıp, şıp!', ['1f986', 50, 62, 44]]] },
  { yas: 0, kapak: 'ay', s: [
    ['gece', 'Gece olmuş. Ay çıkmış.', ['1f31c', 66, 26, 40]], ['gece', 'Kuş yuvasında uyumuş.', ['1faba', 50, 62, 54]],
    ['gece', 'Tavşan otların arasında uyumuş.', ['1f407', 50, 68, 42]], ['gece', 'Sen de iyi uykular!', ['1f31c', 66, 26, 40], ['1f994', 40, 70, 40]]] },
  { yas: 1, kapak: 'kirpi', s: [
    ['orman', 'Minik kirpi ormanda yürürken bir ses duymuş.', ['1f994', 40, 68, 42]], ['orman', 'Küçük bir kuş ağlıyormuş. Yuvasını bulamıyormuş.', ['1f994', 28, 70, 34], ['1f426', 70, 64, 36]],
    ['orman', 'Kirpi, üzülme, birlikte arayalım demiş.', ['1f994', 32, 68, 38], ['1f426', 68, 66, 36]], ['orman', 'Büyük ağacın yanına bakmışlar. Yuva oradaymış!', ['1f333', 62, 48, 70], ['1faba', 62, 40, 30], ['1f994', 22, 72, 30]],
    ['orman', 'Kuş çok sevinmiş. Artık iki arkadaş olmuşlar.', ['1f426', 66, 60, 38], ['1f994', 34, 68, 40]]], soru: ['Kuş neyini kaybetmiş?', '1faba', ['1f9e2', '1f511']] },
  { yas: 1, kapak: 'salyangoz', s: [
    ['orman', 'Salyangoz ile tavşan parka gidiyormuş.', ['1f40c', 30, 70, 34], ['1f407', 70, 66, 40]], ['orman', 'Tavşan koşmuş, koşmuş, hemen varmış.', ['1f407', 60, 66, 44]],
    ['orman', 'Salyangoz yavaş yavaş gitmiş. Yolda çiçekleri koklamış.', ['1f40c', 34, 70, 36], ['1f337', 68, 64, 34]], ['ciftlik', 'Yolda bir de gökkuşağı görmüş.', ['1f308', 60, 28, 56], ['1f40c', 34, 70, 36]],
    ['ciftlik', 'Tavşan sormuş: Bana gördüklerini anlatır mısın?', ['1f40c', 30, 70, 36], ['1f407', 70, 66, 42]]], soru: ['Salyangoz yolda ne görmüş?', '1f308', ['1f69c', '1f3b8']] },
  { yas: 1, kapak: 'kurabiye', s: [
    ['mutfak', 'Elif ile ninesi kurabiye yapmış.', ['1f467', 32, 62, 40], ['1f475', 70, 60, 44]], ['mutfak', 'Tepside üç kurabiye varmış.', ['1f36a', 24, 62, 28], ['1f36a', 50, 62, 28], ['1f36a', 76, 62, 28]],
    ['mutfak', 'Kapı çalmış. Komşuları gelmiş.', ['1f6aa', 34, 56, 50], ['1f466', 70, 62, 38]], ['mutfak', 'Elif kurabiyeleri paylaştırmış. Herkese bir tane!', ['1f467', 22, 60, 32], ['1f466', 50, 60, 32], ['1f475', 78, 60, 32]],
    ['mutfak', 'Paylaşınca kurabiyeler daha da tatlı olmuş.', ['1f467', 34, 60, 42], ['1f36a', 70, 64, 34]]], soru: ['Elif ne yapmış?', '1f36a', ['1f344', '1f697']] },
  { yas: 1, kapak: 'balik', s: [
    ['deniz', 'Küçük balık karanlıktan korkuyormuş.', ['1f41f', 50, 60, 42]], ['deniz', 'Ahtapota sormuş: Sen korkunca ne yaparsın?', ['1f41f', 26, 62, 34], ['1f419', 70, 60, 46]],
    ['deniz', 'Ahtapot demiş ki: Derin bir nefes alırım. Bir, iki, üç!', ['1f419', 50, 58, 52]], ['deniz', 'Birlikte nefes almışlar. Balık rahatlamış.', ['1f41f', 30, 60, 38], ['1f419', 70, 60, 42]],
    ['gece', 'O gece yıldızlara bakıp güzelce uyumuş.', ['2b50', 26, 22, 20], ['2b50', 70, 18, 16], ['1f41f', 50, 64, 40]]], soru: ['Balık kiminle konuşmuş?', '1f419', ['1f981', '1f414']] },
  { yas: 2, kapak: 'ucurtma', s: [
    ['gok', 'Deniz bir uçurtma yapmış. Ama uçurtma bir türlü uçmuyormuş.', ['1f466', 34, 68, 38], ['1fa81', 70, 62, 36]], ['gok', 'Önce hızlı koşmuş. Olmamış.', ['1f466', 60, 68, 38]],
    ['gok', 'Sonra dedesi demiş ki: Rüzgâr ne taraftan esiyor?', ['1f474', 66, 62, 42], ['1f466', 28, 68, 36]], ['gok', 'Deniz bir yaprağı havaya bırakmış, nereye gittiğine bakmış.', ['1f466', 28, 70, 36], ['1f342', 66, 40, 28]],
    ['gok', 'Rüzgâra karşı durmuş. Uçurtma havalanmış!', ['1fa81', 62, 26, 46], ['1f466', 34, 72, 36]], ['gok', 'Deniz gülmüş: Olmayınca başka bir yol denerim!', ['1f466', 40, 66, 46], ['1fa81', 74, 28, 34]]], soru: ['Deniz rüzgârı neyle anlamış?', '1f342', ['1f9e6', '1f34c']] },
  { yas: 2, kapak: 'yildiz', s: [
    ['gece', 'Bir gece küçük bir yıldız yolunu şaşırmış, bahçeye inmiş.', ['2b50', 60, 62, 34]], ['gece', 'Baykuş onu görmüş ve yanına konmuş.', ['1f989', 34, 60, 42], ['2b50', 70, 64, 32]],
    ['gece', 'Baykuş demiş ki: En yüksek ağaca çıkalım, oradan yolunu görürsün.', ['1f332', 66, 50, 64], ['1f989', 26, 66, 34]], ['gece', 'Yavaş yavaş, dal dal tırmanmışlar.', ['1f332', 56, 54, 72], ['2b50', 56, 30, 22], ['1f989', 24, 44, 28]],
    ['gece', 'Yıldız gökyüzüne dönmüş. Oradan baykuşa göz kırpmış.', ['2b50', 66, 20, 26], ['1f989', 36, 64, 42]], ['gece', 'Şimdi gökyüzüne bakınca, belki o yıldızı sen de görürsün.', ['1f467', 40, 68, 40], ['2b50', 70, 20, 22]]], soru: ['Yıldıza kim yardım etmiş?', '1f989', ['1f404', '1f42c']] },
  { yas: 2, kapak: 'karinca', s: [
    ['orman', 'Karınca kocaman bir elma bulmuş.', ['1f34e', 62, 62, 44], ['1f41c', 24, 72, 22]], ['orman', 'İtmiş, çekmiş. Elma yerinden kımıldamamış.', ['1f34e', 58, 62, 44], ['1f41c', 26, 70, 24]],
    ['orman', 'Arkadaşlarını çağırmış. Bir, iki, üç, dört karınca olmuşlar.', ['1f41c', 20, 68, 22], ['1f41c', 42, 72, 22], ['1f41c', 62, 68, 22], ['1f41c', 84, 72, 22]], ['orman', 'Hep birlikte itmişler. Elma yuvarlanmış!', ['1f34e', 70, 60, 42], ['1f41c', 18, 70, 20], ['1f41c', 36, 72, 20]],
    ['orman', 'Elmayı uğur böceğiyle de paylaşmışlar.', ['1f41e', 26, 68, 30], ['1f34e', 54, 62, 34], ['1f41c', 80, 70, 24]]], soru: ['Karıncalar ne taşımış?', '1f34e', ['1f392', '1f6b2']] },
  { yas: 2, kapak: 'kardanadam', s: [
    ['kar', 'Kar yağmış. Zeynep bir kardan adam yapmış.', ['1f467', 28, 68, 36], ['26c4', 68, 60, 50]], ['kar', 'Kardan adamın adı Pamuk olmuş.', ['26c4', 50, 58, 58]],
    ['kar', 'Zeynep her sabah Pamuk\'a günaydın demiş.', ['1f467', 28, 68, 36], ['26c4', 68, 60, 50]], ['gok', 'Bir gün güneş çıkmış. Pamuk yavaş yavaş erimiş.', ['1f31e', 70, 22, 40], ['26c4', 44, 70, 32]],
    ['ciftlik', 'Zeynep üzülmüş. Annesi demiş ki: Pamuk şimdi su oldu, çiçekleri suluyor.', ['1f467', 28, 66, 38], ['1f469', 70, 62, 44]], ['ciftlik', 'İlkbaharda tam orada bir lale açmış.', ['1f337', 60, 62, 46], ['1f467', 26, 68, 36]]], soru: ['Pamuk\'u eriten neymiş?', '1f31e', ['1f319', '1f41f']] }];

const benzer = 'ari kedi balik tavsan elma muz aslan saat peynir davul kaplumbaga yatak sabun portakal cilek otobus kus top yildiz limon bulut ayi kitap tren'.split(' '); // ilk ses oyunu

const oyunAd = { gezi: 'Haydi, geziye çıkalım!', dokun: 'Dokun ve dinle!', bul: 'Bulalım!', renk: 'Renkler!', boy: 'Büyük ve küçük!', sakla: 'Saklambaç!', say: 'Sayalım!', duygu: 'Duygular!', ses: 'Bu ses kimin?', rutin: 'Birlikte yapalım!', yapboz: 'Yapboz!', hikaye: 'Hikâye zamanı!', ciz: 'Resim yapalım!', muzik: 'Müzik zamanı!', hareket: 'Haydi, hareket!', nefes: 'Balon nefesi!', sekil: 'Şekiller!', golge: 'Gölge oyunu!', hafiza: 'Eşini bul!', ipucu: 'Bil bakalım!', farkli: 'Hangisi farklı?', azcok: 'Az mı, çok mu?', sira: 'Sırada ne var?', ilkses: 'Aynı sesle başlayanlar!', ikiadim: 'Dinle ve yap!' };
const ovgu = ['Aferin!', 'Harika!', 'Evet, buldun!', 'Çok güzel!', 'İşte bu!', 'Ne güzel dinledin!', 'Dikkatle baktın, buldun!', 'Çok iyi düşündün!'];
const S = { // sabit cümleler
  merhaba: 'Merhaba! Ben minik kirpi. Haydi, birlikte oynayalım!', sec: 'Hangisini oynayalım?', gel: 'Bir daha deneyelim.', buyuk: 'Büyük olan hangisi?', kucuk: 'Küçük olan hangisi?',
  nerede: 'Kim saklanmış? Dokun, bakalım!', ceee: 'Ceee, buldun!', say: 'Dokun, birlikte sayalım!', kac: 'Kaç tane var?', dinle: 'Dinle! Bu ses kimin?', golge: 'Bu gölge kime ait?', yapboz: 'Parçaları yerine koyalım!',
  yaptin: 'Oldu işte! Çok güzel oldu!', ciz: 'Parmağınla istediğini çiz!', muzik: 'Renklere dokun, müzik yap!', hafiza: 'Aynı olan iki resmi bul!', farkli: 'Hangisi diğerlerinden farklı?', cok: 'Hangisinde daha çok var?', az: 'Hangisinde daha az var?',
  sira: 'Sırada hangisi var?', once: 'Önce,', sonra: 'Sonra,', al: 'Burnundan derin bir nefes al.', ver: 'Şimdi yavaşça üfle.', bittiHareket: 'Yapınca kirpiye dokun!', bravo: 'Ne güzel yaptın!', bittiOyun: 'Bu oyun bitti. Şimdi hangisini seçelim?',
  bittiGezi: 'Gezimiz bitti. Çok güzeldi!', azKaldi: 'Birazdan kirpi uyuyacak.', uyku: 'Kirpinin uykusu geldi. Bugün çok güzel oynadık. Hoşça kal!', dokun: 'Dokun, bakalım!' };
const turAd = { hayvan: 'Evet! Diğerleri hayvan.', yiyecek: 'Evet! Diğerleri yiyecek.', tasit: 'Evet! Diğerleri taşıt.', giysi: 'Evet! Diğerleri giysi.' };

const C = { // cümle kalıpları
  ad: i => cap(i.ad) + '.', nerede: i => cap(i.ad) + ' nerede?', bu: i => 'Bu ' + i.ad + '.', renk: r => cap(renkler[r]) + ' olan hangisi?', buRenk: r => 'Bu ' + renkler[r] + '.',
  sekil: s => cap(sekiller[s]) + ' hangisi?', buSekil: s => 'Bu ' + sekiller[s] + '.', renkSekil: (r, s) => cap(renkler[r]) + ' ' + sekiller[s] + ' hangisi?',
  sayi: n => cap(sayilar[n]) + '.', tane: n => cap(sayilar[n]) + ' tane!', duygu: d => cap(d[0]) + ' olan hangisi?', buDuygu: d => 'Bu ' + d[0] + '.', ilk: i => 'Hangisi ' + i.ad + ' gibi başlıyor?' };
function phrases() {
  const g = { 'Kirpinin cümleleri': [...Object.values(S), ...Object.values(oyunAd)], 'Aferinler': [...ovgu, ...Object.values(turAd)], 'İsimler': items.map(C.ad), 'Nerede soruları': items.map(C.nerede), 'Bu nedir': items.map(C.bu),
    'Bilgiler': [...items.map(i => i.bilgi), ...Object.values(yansima)],
    'Renkler ve şekiller': [...Object.keys(renkler).flatMap(r => [C.renk(r), C.buRenk(r)]), ...Object.keys(sekiller).flatMap(s => [C.sekil(s), C.buSekil(s), ...sekilRenk.map(r => C.renkSekil(r, s))])],
    'Sayılar': sayilar.slice(1).flatMap((_, n) => [C.sayi(n + 1), C.tane(n + 1)]), 'Duygular': duygular.flatMap(d => [C.duygu(d), C.buDuygu(d), d[2]]), 'Hareketler': hareket.map(h => h[2]), 'Bilmeceler': ipucu.map(h => h[2]),
    'Günlük işler': rutinler.flatMap(r => [r.bas, r.son, ...r.adim.map(a => a[1])]), 'Hikâyeler': hikayeler.flatMap(h => [...h.s.map(p => p[1]), ...(h.soru ? [h.soru[0]] : [])]), 'İlk sesler': benzer.map(b => C.ilk(byId[b])) };
  return g;
}
function images() {
  const s = new Set(items.map(i => i.img));
  duygular.forEach(d => s.add(d[1])); rutinler.forEach(r => { s.add(r.kim); (r.buyu || []).forEach(x => s.add(x)); });
  hikayeler.forEach(h => { h.s.forEach(p => p.slice(2).forEach(a => s.add(a[0]))); if (h.soru) { s.add(h.soru[1]); h.soru[2].forEach(x => s.add(x)); } });
  ['1f9ed', '1f50d', '1f9e9', '1f3a8', '1f3b5', '1f3d6-fe0f', '1f331', '1f33f', '1f449', '1f6c1', '1f4a1', '1f9ee', '1f463', '1f442', '1f5fa-fe0f'].forEach(x => s.add(x));
  return [...s];
}
root.D = { items, byId, kolay, renkler, renkKod, renkYakin, sekiller, sekilRenk, sayilar, duygular, sesli, yansima, hareket, ipucu, rutinler, hikayeler, benzer, oyunAd, ovgu, S, turAd, C, phrases, images, cap };
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined') module.exports = globalThis.D;
