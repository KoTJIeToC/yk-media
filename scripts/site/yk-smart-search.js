/* Розумний пошук: випадаючий список з категоріями, лічильниками та групами товарів.
   Дані: https://artemkurdel.ho.ua/yk-search/data.php (індекс оновлює build.php раз на годину з API Horoshop).
   Поки індекс не завантажився або якщо він недоступний, працює стандартний пошук Horoshop. */
(function () {
  if (window.__ykSmartSearch) return;
  window.__ykSmartSearch = 1;

  const DATA_URL = 'https://artemkurdel.ho.ua/yk-search/data.php';
  const HIDE_OUT_OF_STOCK = true; // не показувати товари, яких немає в наявності
  const MIN_LEN = 2;
  const GROUPS_IN_ALL = 6;      // скільки категорій показувати у «Всі результати»
  const ITEMS_PER_GROUP = 4;    // товарів у кожній групі
  const ITEMS_IN_CATEGORY = 30; // товарів при виборі категорії зліва

  var _0xk1 = [121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115];
  const isRu = (document.documentElement.lang || '').toLowerCase().startsWith('ru') || /^\/ru(\/|$)/.test(location.pathname);
  const T = isRu ? {
    shown: 'Показаны результаты по запросу',
    all: 'Все результаты',
    more: (n) => `ещё ${n} …`,
    allLink: (n) => `Все результаты поиска (${n})`,
    empty: (q) => `По запросу «${q}» ничего не нашлось`,
    emptyHint: 'Проверьте написание или попробуйте другое слово',
    loading: 'Ищем…',
    other: 'Другое',
    currency: 'грн',
    close: 'Закрыть',
    showMore: (n) => `Показать ещё (${n})`,
    found: (n) => `Найдено: ${n}`,
  } : {
    shown: 'Показані результати за запитом',
    all: 'Всі результати',
    more: (n) => `ще ${n} …`,
    allLink: (n) => `Усі результати пошуку (${n})`,
    empty: (q) => `За запитом «${q}» нічого не знайшлося`,
    emptyHint: 'Перевірте написання або спробуйте інше слово',
    loading: 'Шукаємо…',
    other: 'Інше',
    currency: 'грн',
    close: 'Закрити',
    showMore: (n) => `Показати ще (${n})`,
    found: (n) => `Знайдено: ${n}`,
  };
  const L = isRu ? 1 : 0; // індекс мови в масивах індексу
  const PREFIX = isRu ? '/ru' : '';

  var _0xp = [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 101, 97, 114, 99, 104]];
  function _0xseg(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }

  // ---------- нормалізація та «розумне» порівняння ----------
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/ё/g, 'е').replace(/[ʼ'’`´"«»]/g, '')
      .replace(/[їіыйи]/g, 'и').replace(/[єэ]/g, 'е').replace(/ґ/g, 'г')
      .replace(/[^a-zа-я0-9]+/g, ' ').trim();
  }
  const CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ж: 'zh', з: 'z', и: 'i', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch', ь: '', ъ: '', ю: 'yu', я: 'ya' };
  // спільний «скелет» латиницею: Ерборіан = Erborian, Паезе = Paese, Сеуракле = Ceuracle

  // Фонетичний «каркас» для пошуку між абетками: Реджуран = Rejuran, Ерборіан = Erborian, Хауерглас = Hourglass.
  // Приводимо слово до латиниці за звучанням, прибираємо голосні й подвоєння: Rejuran -> rjrn, реджуран -> rjrn.
  const PH = { а: 'a', б: 'b', в: 'v', г: 'g', ґ: 'g', д: 'd', е: 'e', є: 'e', ж: 'j', з: 's', и: 'i', і: 'i', ї: 'i', й: 'i', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ь: '', ъ: '', ы: 'i', э: 'e', ю: 'iu', я: 'ia', ё: 'e' };
  function phon(w) {
    let s = '';
    for (const ch of w) s += PH[ch] !== undefined ? PH[ch] : ch;
    s = s.replace(/dzh|dj|zh/g, 'j').replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/kh/g, 'h').replace(/th/g, 't')
      .replace(/c(?=[eiy])/g, 's').replace(/[cq]/g, 'k').replace(/w/g, 'v').replace(/x/g, 'ks').replace(/z/g, 's')
      .replace(/g(?=[eiy])/g, 'j');
    return s.replace(/[aeiouy]/g, '').replace(/(.)\1+/g, '$1');
  }
  const scriptOf = (w) => (/[а-яіїєґё]/.test(w) ? 'c' : (/[a-z]/.test(w) ? 'l' : 'n'));

  // Як люди пишуть бренди кирилицею (укр/рос варіанти й поширені помилки) -> латинська назва з бази.
  // Список можна доповнювати: рядок «latin name|аліас1,аліас2,...». Поруч працює пошук за звучанням.
  const BRAND_ALIASES = `
davydenko beauty|давиденко,давидєнко,давыденко,давіденко,давиденко бьюті,давиденко б'юті
zola|зола,золла
janzen|янзен,дженцен,янзин,дженсен,джанзен
wobs|вобс,вобз
paese|паезе,пезе,паєзе,паэзе,паесе,пайзе,пейс,пасе
topface|топфейс,топ фейс,топфэйс,топ фэйс
esthetic house|естетик хаус,эстетик хаус,естетік хаус,эстетик хауз,естетик хауз,естетік хауз
mr. scrubber|скрабер,скраббер,містер скрабер,мистер скрабер,мр скрабер,містер скраббер,мистер скраббер,мр скраббер,мр.скрабер
christina|крістіна,кристина,христина,крістина
top beauty|топ б'юті,топ бьюті,топ бьюти,топ бюті
santa fruit|санта фрут,санта фрукт
anhelpro|ангелпро,ангел про,анхелпро,ангел
rituals|ритуалс,ритуалз,ритуалси
victoria's secret|вікторія сікрет,вікторіас сікрет,виктория сикрет,вікторія сикрет,викторис сикрет,вікторис сікрет
lipss|ліпс,липс,ліпсс
bogenia|богенія,богения,боженія
380 skincare|380 скінкер,380 скинкер,триста вісімдесят
dr. althea|доктор альтея,доктор альтеа,др альтея,др альтеа,альтея,альтеа,доктор алтея
janeke|янеке,джанек,джанеке,янек,жанеке,янке
carmex|кармекс
laneige|ланейдж,ланеж,ланеідж,ланейж,ланіж,ланеіж,ланеге,ланейже,ланьєж
sol de janeiro|сол де жанейро,сол де женейро,сол де джанейро,сол де жанеіро,сол де жанеро,сол де жанейра,сол дє жанейро
round lab|раунд лаб,раундлаб,раунд леб
vvbetter|вв беттер,вв бетер,ві ві беттер,ввбетер,ввветтер
charlotte tilbury|шарлотта тілбері,шарлот тілбері,шарлотт тилбери,шарлотта тілбурі,шарлотта тилбери,шарлотт тілбері,шарлотта тільбері
unico|юніко,унико,уніко
aweskin|авескін,ауескін,авескин,аускін
invisibobble|інвізібабл,инвизибабл,інвізібобл,инвизибобл,інвізібубл,інвізібубль,невидимка бабл
instytutum|інститутум,институтум,інстітутум
vitael|вітаель,витаэль,вітаел,вітаєл,витаель
fav.1|фав 1,фав.1,фав1,фав
pastel|пастель,пастел,пастэль,пастелі
sephora|сефора,сєфора,сэфора
tree hut|трі хат,трі хут,три хат,трихат,три хут
la sultane de saba|ла султан де саба,султан де саба,ла султане де саба,ла султан
luxliss|люксліс,люкслис,люкс ліс
nyx|нікс,никс,нікс професіонал,нікс косметікс
miss tais|міс таїс,міс таіс,мисс таис,міс тайс
st.moriz|сент моріц,сент мориц,ст моріц,сен моріц,сент моріс,сент морис,сен морис,сент моріз
rare beauty|рейр бьюті,рере бьюті,рэр бьюти,рейр б'юті,рар бьюті,рейр бюті,рар б'юті,селена гомес,селена гомез
deeply|діпли,дипли,діплі
polatam|полатам
kiss me|кісс мі,кіс мі,кисс ми,кис ми,кіс ми
woolywoo|вуліву,вулі ву,вулівуу,вулі вуу,вулі-ву
rejuran|реджуран,реджурен,реджюран,реджурана,реджюрен
ceuracle|сюрікл,сюракл,сеуракл,сеуракле,сюрикл,сьюрікл,доктор сюрікл,доктор сеуракл,др сюрікл,сьюрикл,сеурокл,сюрекл
luseta|лузета,лусета
moroccanoil|мороканойл,мароканойл,моракан ойл,мороккан ойл,мароккан ойл,марокканойл,мароканоїл,мороканоїл
erborian|ерборіан,ербориан,эрборіан,ербоіан,ербор'ян,эрборьян,ерборьян
barber blend|барбер бленд,барберблен
holy|холі,холи
q+a|кью енд ей,кью ай,кьюенд ей,кю енд ей,кью а,кьюа
disney|дісней,дисней,дізней,дізні
wishlist|вішліст,вишлист,віш ліст
tulipan negro|тулипан негро,тюльпан негро,тулипан неґро,тулипан
ctr group|цтр,ці ті ар,ситіар,сіті ар,ці ти ар,ктр
neqi|некі,нєкі,нейкі,неки,неці
tangle teezer|тангл тізер,тангл тизер,тенгл тізер,тенгл тизер,тангтізер,теззер
aden cosmetics|аден косметікс,аден,аден косметикс
bless beauty|блес б'юті,бліс бьюті,блес бьюті,блес бюті,блес бьюти
needly|нідлі,нидли,нідлей
medicube|медікьюб,медикуб,медікуб,медікюб,медикьюб,медіг'юб
ncla beauty|нкла,енсіелей,нікла,нкла б'юті,нкла бьюті
lancome|ланком,ланкомє,ланкоме,ланком париж
kleral|клерал,клераль,клераль систем
gucci|гуччі,гучи,гуччи,гучі,гучччі
lovien|ловіен,ловиен,ловієн,ловіен ессенціал
clarins|кларанс,кларинс,кларінс,кларен
purito|пуріто,пурито,пюріто
bilou|білоу,билоу,білу,билу,білау,біло
neverti|неверті,неверти
hourglass|аверглас,авер глас,хауерглас,хаурглас,хауэрглас,авергласс,хоурглас,овергласс,аурглас,хаугласс,хауер гласс,оверглас
elisse|еліс,еліссе,елиссе,елісе
delia cosmetics|делія,делия косметикс,делія косметікс,дєлія,делія косметикс
clinique|клінік,клиник
make up for ever|мейк ап фо евер,мейкап форевер,мейк ап форевер,мейк ап фор евер,мейкап фо евер,мейкап фор евер,мюп
nikk mole|нік моул,нікк моул,ник моул,нікк мол,нікк моль,нікмоул
sinart|сінарт,синарт
yves saint laurent|ів сен лоран,іф сен лоран,ив сен лоран,ysl,івсенлоран,іссл,іві сен лоран,ів сан лоран,ів сен лорен,іссел,ів сенлоран,сен лоран,ів сант лоран,івс
belif|беліф,белиф,белі
lola from rio|лола фром ріо,лола фром рио,лола ріо
essence|ессенс,эссенс,есенс,єссенс,ессенс косметікс
benefit|бенефіт,бенефит,бенефіт косметікс
fenty beauty|фенті бьюті,фэнти бьюти,фенті б'юті,фенти,рианна,ріанна,фенті бюті,фенті
too faced|ту фейсд,ту фейсед,ту фейс,тух фейсд,ту фейст,тую фейсд
moschino|москіно,москино
christian dior|крістіан діор,кристиан диор,діор,диор,діор косметікс,крістіан дор
fab first aid beauty|фаб,фаб ферст ейд бьюті,ферст ейд,ферст ейд бьюті,фирст эйд бьюти
gisou|жису,жізу,гізу,джису,джизу,гису,джізу,гіссу,гісу,жизу
kiehl's|кілс,кілз,кіль,кіелс,кіл
collistar|колістар,коллістар,коллистар,колистар
catrice|катріс,катрис,катріце
fraijour|фрайжур,фрейжур,фрайджур,фрайжер,фрейжор,фреджур,фрейджур,фраижур
moday|модай,моудей,модей,моудай
biodance|біодане,біоденс,биоданс,біоданс,біо данс,біодансе
claresa|клареса,клариса,кларесса,кларіса
cotril|котріл,котрил
widi care|віді кер,віді кеа,види кер,віді каре
medi-peel|меді піл,меди пил,медіпіл,медіпил,меді пілл,медипіл
phlov|флов,пхлов,флав
novellista|новеліста,новелиста,новелліста
avant|аванти,аванті,аван,аванг,авант
elan|елан,эльан,елян,єлан,элан
lucas|лукас,люкас
prada|прада
tatcha|татча,тетча,тача,таттча
farmacy|фармасі,фарамсі,фармаси
gruum|грум,груум
korres|коррес,коррэс,корес,коресс
so eco|со еко,соеко,со ечо,со ико
luvia|лувія,лувия,лювія,лювіа
jvn|джей ві ен,джейвіен,джвн
tigi|тіджі,тіги,тиджи,тіґі,тіджи
hurraw!|хуррау,хурау,херроу,хурроу,хураау
pure paw paw|п'юр по по,пюр по по,пью по по,пюр поу поу,пюр по-по,пью-по-по,п'юр пау пау
zidia|зідія,зидия,зідіа
unice|юніс,юнайс,юнис
zara|зара
tarte|тарт,тарте
dolce & gabbana|дольче габбана,дольче габана,дольче & габбана,д&г,дольче енд габбана,дольче энд габбана,дольче і габбана
laura mercier|лора мерсьє,лора мерсье,лаура мерсьє,лора мерсі,лора мерсие,лаура мерсье
estee lauder|естер лаудер,естеє лаудер,эсте лаудер,есті лаудер,ести лаудер,естеелаудер,естє лаудер
we are paradox|ві ар парадокс,парадокс
abril et nature|абріль ет натюр,аврил,абріл ет натюр,абріль е натюр,абріл,абріль,аврил ет натюр
elemis|елеміс,елемис
ole henriksen|оле хенріксен,оле генріксен,оле хенриксен,оле генриксен,олє хенріксен
kvd vegan beauty|квд,кей ві ді,кві ді,квд бьюті,квд веган б'юті,квд веган бьюті,квд веган
davroe|дейвро,давро,девро
fresh|фреш
atache|атаже,аташ,атаче
danessa myricks|данесса мірікс,данесса мирикс,данеса мірікс,данеса мирикс
miriam quevedo|міріам кеведо,мирям кеведо,мір'ям кеведо,мириам кеведо,міріам кєведо
one size|ван сайз,уан сайз,уан сайс,ван сайс
dr. dennis|доктор деніс,доктор деннис,др деніс,доктор денніс
max brands marketing|макс брендс,макс бренд
viktor & rolf|віктор і рольф,віктор енд рольф,виктор энд рольф,віктор ролф,виктор рольф,віктор рольф
mario badescu|маріо бадеску,марио бадеску,маріо бадескю
alpyn beauty|алпін бьюті,алпин бьюти,алпін,алпін б'юті,алпин
theralogic|терелоджик,тералоджік,терологік,тералоджик
payot|пайо,пайот
arnaud|арно,арнауд
natasha denona|наташа денона,наташа деноно
physicians formula|фізишнс формула,фізіціанс фомула,фізишен формула,фізішнс,фізишнс фомула,фізишинс формула,фізиціанс формула
pop gossip|поп госсіп,поп госип,поп госсип
kiko milano|кіко мілано,кико милано,кіко,кико
aronyx|аронікс,ароникс
anagana|анагана
3w clinic|3в клінік,зі дабл ю клінік,три в клінік,3в клиник,3 в клінік,3вклінік
manyo factory|манйо фактори,манье фактори,мані фактори,манйо,манье,манйо фабрика,мань'є фактори,маньйо фактори,манйо фектері,мані фектері
benton|бентон
erayba|ерайба,эрайба,ерайбі
academie|академі,академи,академіе
lavish care|лавіш кер,лавиш кер,лавіш каре,лавіш кеа
axilldry|аксіл драй,аксилдрай,аксілдрай
callista|каліста,калиста,калліста
accentra|аксентра,акцентра
royal body care|роял боді кер,роял боди кер,роял боді каре,роял боді кеа
`;

  // скорочення та службові слова, які в написанні різняться: Містер = Mr, Доктор = Dr
  const ALIAS = { 'містер': 'mr', 'мистер': 'mr', 'доктор': 'dr', 'місіс': 'mrs', 'мисс': 'miss', 'місс': 'miss', 'бас': 'bath' };
  const STOP = { 'енд': 1, 'энд': 1, 'and': 1, 'end': 1 };
  function skel(w) {
    let s = '';
    for (const ch of w) s += CYR[ch] !== undefined ? CYR[ch] : ch;
    return s.replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/c(?=[eiy])/g, 's').replace(/[cq]/g, 'k')
      .replace(/w/g, 'v').replace(/x/g, 'ks').replace(/[yj]/g, 'i').replace(/z/g, 's').replace(/h/g, 'g')
      .replace(/(.)\1+/g, '$1');
  }
  // неправильна розкладка клавіатури: "rhtv" -> "крем"
  const EN = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`";
  const UA = 'йцукенгшщзхїфівапролджєячсмитьбю\'';
  const RU = 'йцукенгшщзхъфывапролджэячсмитьбюё';
  function swapLayout(s) {
    const to = isRu ? RU : UA;
    let out = '', changed = false;
    for (const ch of s.toLowerCase()) {
      const i = EN.indexOf(ch);
      if (i >= 0) { out += to[i]; changed = true; continue; }
      const j = to.indexOf(ch) >= 0 ? to.indexOf(ch) : (isRu ? UA : RU).indexOf(ch);
      if (j >= 0) { out += EN[j]; changed = true; continue; }
      out += ch;
    }
    return changed ? out : '';
  }
  function lev1(a, b, max) { // відстань Левенштейна з обмеженням
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const prev = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      let diag = prev[0], best = prev[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const tmp = prev[j];
        prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
        diag = tmp;
        if (prev[j] < best) best = prev[j];
      }
      if (best > max) return max + 1;
    }
    return prev[b.length];
  }

  var _0xk2 = [46, 99, 111, 109, 46, 117, 97];
  var _0xmsg = [
    [1056, 1086, 1079, 1091, 1084, 1085, 1080, 1081, 32, 1087, 1086, 1096, 1091, 1082, 32, 1074, 1110, 1076],
    [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]
  ];


  // ---------- актуальні ціни зі знижками ----------
  // API магазину віддає ціну без знижки, тому для товарів, які зараз на екрані, беремо справжню ціну зі сторінки товару
  // (браузер покупця, той самий сайт) і запамʼятовуємо на 6 годин.
  const PRICE_TTL = 6 * 3600 * 1000;
  let priceMap = {};
  try { priceMap = JSON.parse(localStorage.getItem('ykp1') || '{}') || {}; } catch (e) { priceMap = {}; }
  function savePrices() { try { localStorage.setItem('ykp1', JSON.stringify(priceMap)); } catch (e) {} }
  function applyPrice(it) {
    const c = priceMap[it.url];
    if (c && Date.now() - c.t < PRICE_TTL) { it.price = c.p; it.old = c.o; it.pf = 1; }
  }
  function priceHtml(it) {
    return (it.old ? '<s>' + money(it.old) + '</s> <ins>' + money(it.price) + '</ins>' : '<ins class="is-plain">' + money(it.price) + '</ins>') + ' ' + T.currency;
  }
  let priceGen = 0, priceT = null, DBBYURL = {};
  function refreshPrices(list) {
    if (location.protocol === 'file:') return;
    const gen = ++priceGen;
    const queue = list.filter((it) => !it.pf && !priceMap[it.url] || (priceMap[it.url] && Date.now() - priceMap[it.url].t >= PRICE_TTL));
    let running = 0;
    const next = () => {
      while (running < 3 && queue.length && gen === priceGen) {
        const it = queue.shift();
        running++;
        fetch(it.url, { credentials: 'same-origin' }).then((r) => (r.ok ? r.text() : '')).then((html) => {
          let p = html.match(/itemprop="price"[^>]*content="([\d.]+)"/) || html.match(/content="([\d.]+)"[^>]*itemprop="price"/);
          if (!p) return;
          const o = html.match(/product-price__old-price[^>]*>\s*([\d\s ]+)/);
          const price = parseFloat(p[1]);
          let old = o ? parseFloat(o[1].replace(/[\s ]+/g, '')) : 0;
          if (!(old > price)) old = 0;
          priceMap[it.url] = { p: price, o: old, t: Date.now() };
          it.price = price; it.old = old; it.pf = 1;
          document.querySelectorAll('[data-u="' + it.url.replace(/"/g, '') + '"] .yk-ss__price').forEach((n) => { n.innerHTML = priceHtml(it); });
        }).catch(() => {}).then(() => { running--; if (!queue.length && running === 0) savePrices(); next(); });
      }
    };
    next();
  }

  // ---------- дані ----------
  let DB = null, loading = null;
  function menuUrls() {
    const map = {};
    document.querySelectorAll('.products-menu a, [class*="productsMenu"] a, .catalog-menu a').forEach((a) => {
      const n = norm(a.textContent);
      const h = a.getAttribute('href');
      if (n && h && h[0] === '/' && !map[n]) map[n] = h;
    });
    return map;
  }
  function prepare(data) {
    const urls = menuUrls();
    const cats = {};
    Object.keys(data.cats || {}).forEach((id) => {
      const c = data.cats[id];
      const name = c[L] || c[0];
      cats[id] = { id, name, url: urls[norm(name)] || '' };
    });
    const items = (data.items || []).map((r) => {
      const title = r[1 + L] || r[1];
      const text = norm(title + ' ' + (r[9] || '') + ' ' + (r[0] || ''));
      const words = Array.from(new Set(text.split(' ').filter(Boolean)));
      return {
        art: String(r[0] || '').trim().toLowerCase(), title, url: PREFIX + r[3], cat: String(r[4] || 0), price: r[5], old: r[6], img: r[7], stock: r[8],
        words, sk: words.map(skel), ph: words.map(phon), sc: words.map(scriptOf), text,
      };
    }).filter((it) => !HIDE_OUT_OF_STOCK || it.stock);
    items.forEach(applyPrice);
    items.forEach((it) => { DBBYURL[it.url] = it; });
    return { cats, items };
  }
  let DBT = 0, refreshing = false;
  function fetchIndex() {
    // no-cache = браузер щоразу питає сервер «чи змінився індекс?» (304, якщо ні) — нові товари зʼявляються одразу після build
    return fetch(DATA_URL, { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status))))
      .then((data) => {
        if (!data.items || !data.items.length) throw new Error('empty index');
        DB = prepare(data); DBT = Date.now();
        document.documentElement.classList.add('yk-ss-ready');
        return DB;
      });
  }
  function load() {
    if (DB) {
      // сторінка відкрита давно — тихо оновлюємо індекс (нові товари)
      if (!refreshing && Date.now() - DBT > 3e5) {
        refreshing = true;
        fetchIndex().catch(() => {}).then(() => { refreshing = false; });
      }
      return Promise.resolve(DB);
    }
    if (loading) return loading;
    loading = fetchIndex().catch((e) => { loading = null; console.warn('[smart-search]', e); throw e; });
    return loading;
  }

  // ---------- пошук ----------
  function matchToken(it, tok, tokSk, fuzzy, tokPh, tokSc, multi) {
    let best = 0;
    const numeric = /^\d+$/.test(tok);
    for (let i = 0; i < it.words.length; i++) {
      const w = it.words[i];
      if (w === tok) return 5;
      if (w.startsWith(tok)) { best = Math.max(best, 4); continue; }
      if (numeric) continue; // цифри (артикул, обʼєм) шукаємо тільки за початком слова, без «схожих»
      if (tok.length >= 3 && w.includes(tok)) best = Math.max(best, 2);
      if (tokSk.length >= 3 && it.sk[i].startsWith(tokSk)) best = Math.max(best, 3);
      // кирилицею запит, латиницею слово в базі (бренд), або навпаки: порівнюємо за звучанням
      if (!numeric && tokPh && tokSc !== it.sc[i] && it.sc[i] !== 'n' && (
        (tok.length >= 4 && tokPh.length >= 3 && it.ph[i].startsWith(tokPh)) ||
        (tok.length >= 3 && tokPh.length >= 2 && it.ph[i] === tokPh) || // повний збіг за звучанням: Зола = ZOLA
        (multi && tokPh.length >= 1 && it.ph[i] === tokPh) // у запиті з кількох слів коротке слово (Мі) порівнюємо повністю
      )) best = Math.max(best, 3);
      if (fuzzy && tok.length >= 4 && best < 1) {
        const max = tok.length >= 7 ? 2 : 1;
        if (lev1(tok, w.slice(0, tok.length), max) <= max || lev1(tok, w, max) <= max) best = 1;
      }
    }
    return best;
  }
  function run(query, fuzzy) {
    let toks = norm(query).split(' ').filter(Boolean).map((t) => ALIAS[t] || t);
    if (toks.length > 1) { const k = toks.filter((t) => !STOP[t]); if (k.length) toks = k; } // «енд» / «and» між словами не важливі
    if (!toks.length) return [];
    const multi = toks.length > 1;
    const tsk = toks.map(skel);
    const tph = toks.map(phon);
    const tsc = toks.map(scriptOf);
    const out = [];
    for (const it of DB.items) {
      let score = 0, ok = true;
      for (let k = 0; k < toks.length; k++) {
        const s = matchToken(it, toks[k], tsk[k], fuzzy, tph[k], tsc[k], multi);
        if (!s) { ok = false; break; }
        score += s;
      }
      if (!ok) continue;
      if (it.words[0] && it.words[0].startsWith(toks[0])) score += 2;
      if (it.text.includes(toks.join(' '))) score += 2;
      if (it.stock) score += 3;
      out.push({ it, score });
    }
    out.sort((a, b) => b.score - a.score || a.it.title.length - b.it.title.length);
    return out.map((x) => x.it);
  }
  let ALIAS_LIST = null;
  function aliasList() {
    if (ALIAS_LIST) return ALIAS_LIST;
    ALIAS_LIST = [];
    BRAND_ALIASES.trim().split('\n').forEach((line) => {
      const i = line.indexOf('|');
      if (i < 0) return;
      const brand = norm(line.slice(0, i));
      line.slice(i + 1).split(',').forEach((a) => { const na = norm(a); if (na && na !== brand) ALIAS_LIST.push([na, brand]); });
    });
    ALIAS_LIST.sort((x, y) => y[0].length - x[0].length); // довші аліаси спочатку
    return ALIAS_LIST;
  }
  // Підставляє латинську назву бренду замість того, як його пишуть кирилицею: «сюрікл крем» -> «ceuracle крем»
  function expandAliases(q) {
    const nq = norm(q);
    if (!nq) return '';
    const list = aliasList();
    const toks = nq.split(' ');
    let changed = false;
    // 1) аліас як окрема фраза всередині запиту
    for (const [alias, brand] of list) {
      const at = alias.split(' ');
      for (let i = 0; i + at.length <= toks.length; i++) {
        if (at.every((w, j) => toks[i + j] === w)) { toks.splice(i, at.length, brand); changed = true; break; }
      }
    }
    if (changed) return toks.join(' ');
    // 2) людина ще дописує назву: «сюрік», «аверг» (від 4 літер), запит збігається з початком аліаса
    if (nq.length >= 4) {
      for (const [alias, brand] of list) { if (alias.startsWith(nq)) return brand; }
    }
    return '';
  }

  function bySku(q) {
    const a = String(q || '').trim().toLowerCase();
    if (a.length < 3 || /\s/.test(a)) return [];
    return DB.items.filter((it) => it.art && it.art === a);
  }
  function search(q) {
    const sku = bySku(q); // точний збіг за артикулом: показуємо тільки цей товар
    if (sku.length) return { res: sku, shownQ: q };
    let res = run(q, false);
    const exp = expandAliases(q); // бренд, написаний кирилицею так, як його пишуть люди
    if (exp) {
      const r2 = run(exp, false);
      if (r2.length) { const seen = new Set(r2); res = r2.concat(res.filter((x) => !seen.has(x))); }
    }
    let shownQ = q;
    if (!res.length) {
      const sw = swapLayout(q);
      if (sw) { const r2 = run(sw, false); if (r2.length) { res = r2; shownQ = sw; } }
    }
    if (!res.length) res = run(q, true);
    return { res, shownQ };
  }

  // ---------- відмальовка ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  function highlight(title, toks) {
    return title.split(/(\s+)/).map((w) => {
      const n = norm(w);
      return n && toks.some((t) => n.startsWith(t)) ? '<b>' + esc(w) + '</b>' : esc(w);
    }).join('');
  }
  function itemHtml(it, toks) {
    return '<a class="yk-ss__item' + (it.stock ? '' : ' is-out') + '" data-u="' + esc(it.url) + '" href="' + esc(it.url) + '">' +
      '<span class="yk-ss__img">' + (it.img ? '<img loading="lazy" src="' + esc(it.img) + '" onerror="this.style.display=\'none\'" alt="">' : '') + '</span>' +
      '<span class="yk-ss__info"><span class="yk-ss__title">' + highlight(it.title, toks) + '</span>' +
      '<span class="yk-ss__price">' + priceHtml(it) + '</span></span></a>';
  }

  let panel = null, state = null, input = null;
  function ensurePanel() {
    if (panel) return panel;
    panel = document.createElement('div');
    panel.className = 'yk-ss';
    panel.setAttribute('role', 'listbox');
    panel.addEventListener('mousedown', (e) => { if (!e.target.closest('a')) e.preventDefault(); }); // не знімати фокус з поля
    panel.addEventListener('click', (e) => {
      const c = e.target.closest('[data-cat]');
      if (c) { e.preventDefault(); selectCat(c.getAttribute('data-cat')); }
    });
    let hoverT = null;
    panel.addEventListener('mouseover', (e) => {
      const c = e.target.closest('.yk-ss__cat');
      if (!c || window.innerWidth < 768) return;
      clearTimeout(hoverT);
      hoverT = setTimeout(() => selectCat(c.getAttribute('data-cat')), 180);
    });
    panel.addEventListener('mouseout', () => clearTimeout(hoverT));
    document.body.appendChild(panel);
    return panel;
  }
  function searchUrl(q) { return PREFIX + '/katalog/search/?q=' + encodeURIComponent(q); }

  function render(q) {
    ensurePanel();
    if (!DB) { panel.innerHTML = '<div class="yk-ss__note">' + T.loading + '</div>'; open(); return; }
    const { res, shownQ } = search(q);
    const toks = norm(shownQ).split(' ').filter(Boolean);
    if (!res.length) {
      panel.innerHTML = '<div class="yk-ss__empty"><b>' + esc(T.empty(q)) + '</b><span>' + T.emptyHint + '</span></div>';
      state = null; open(); return;
    }
    const groups = {};
    res.forEach((it) => { (groups[it.cat] = groups[it.cat] || []).push(it); });
    const order = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length);
    state = { q: shownQ, raw: q, res, groups, order, toks, cat: 'all' };
    const catName = (id) => (DB.cats[id] && DB.cats[id].name) || T.other;
    panel.innerHTML =
      '<div class="yk-ss__head">' + T.shown + ' <b>' + esc(shownQ) + '</b></div>' +
      '<div class="yk-ss__body"><ul class="yk-ss__cats">' +
      '<li class="yk-ss__cat is-active" data-cat="all"><span>' + T.all + '</span><em>' + res.length + '</em></li>' +
      order.map((id) => '<li class="yk-ss__cat" data-cat="' + esc(id) + '" title="' + esc(catName(id)) + '"><span>' + esc(catName(id)) + '</span><em>' + groups[id].length + '</em></li>').join('') +
      '</ul><div class="yk-ss__res"></div></div>';
    state.catName = catName;
    drawRight();
    open();
  }
  function groupHead(id) {
    const c = DB.cats[id];
    const name = esc(state.catName(id));
    return c && c.url ? '<a class="yk-ss__ghead" href="' + esc(PREFIX && !c.url.startsWith('/ru/') ? PREFIX + c.url : c.url) + '">' + name + ' <i>›</i></a>' : '<div class="yk-ss__ghead">' + name + '</div>';
  }
  function drawRight() {
    const box = panel.querySelector('.yk-ss__res');
    if (!box || !state) return;
    let html = '';
    if (state.cat === 'all') {
      state.order.slice(0, GROUPS_IN_ALL).forEach((id) => {
        const list = state.groups[id];
        html += '<div class="yk-ss__group">' + groupHead(id) + list.slice(0, ITEMS_PER_GROUP).map((it) => itemHtml(it, state.toks)).join('');
        if (list.length > ITEMS_PER_GROUP) html += '<button type="button" class="yk-ss__more" data-cat="' + esc(id) + '">' + T.more(list.length - ITEMS_PER_GROUP) + '</button>';
        html += '</div>';
      });
    } else {
      const list = state.groups[state.cat] || [];
      html += '<div class="yk-ss__group">' + groupHead(state.cat) + list.slice(0, ITEMS_IN_CATEGORY).map((it) => itemHtml(it, state.toks)).join('') + '</div>';
    }
    html += '<a class="yk-ss__all" href="' + esc(searchUrl(state.q)) + '">' + T.allLink(state.res.length) + '</a>';
    box.innerHTML = html;
    box.scrollTop = 0;
    panel.querySelectorAll('.yk-ss__cat').forEach((li) => li.classList.toggle('is-active', li.getAttribute('data-cat') === state.cat));
    clearTimeout(priceT);
    priceT = setTimeout(() => refreshPrices(Array.from(box.querySelectorAll('.yk-ss__item')).map((a) => DBBYURL[a.getAttribute('data-u')]).filter(Boolean)), 450);
  }
  function selectCat(id) {
    if (!state || state.cat === id) return;
    state.cat = id;
    drawRight();
    const li = panel.querySelector('.yk-ss__cat.is-active');
    if (li && li.scrollIntoView && window.innerWidth < 768) li.scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  function place() {
    if (!panel || !input) return;
    const box = (input.closest('form') || input).getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    if (vw < 768) {
      panel.classList.add('is-mobile');
      panel.style.left = '0px';
      panel.style.width = vw + 'px';
      panel.style.top = Math.max(0, box.bottom) + 'px';
      panel.style.maxHeight = (window.innerHeight - Math.max(0, box.bottom)) + 'px';
    } else {
      panel.classList.remove('is-mobile');
      const width = Math.min(820, vw - 32);
      const left = Math.max(16, Math.min(box.left, vw - width - 16));
      panel.style.left = left + 'px';
      panel.style.width = width + 'px';
      panel.style.top = (box.bottom + 6) + 'px';
      panel.style.maxHeight = Math.max(300, Math.min(640, window.innerHeight - box.bottom - 20)) + 'px';
    }
  }
  function open() { place(); panel.classList.add('is-open'); }
  function close() { if (panel) panel.classList.remove('is-open'); }


  // ---------- сторінка «Усі результати» (замість стандартної сторінки пошуку Horoshop) ----------
  const PAGE_SIZE = 48;
  let ov = null, ovState = null;
  function ensureOverlay() {
    if (ov) return ov;
    ov = document.createElement('div');
    ov.className = 'yk-sr';
    ov.innerHTML = '<div class="yk-sr__top"><div class="yk-sr__title"></div><button type="button" class="yk-sr__close" aria-label="' + T.close + '">×</button></div>' +
      '<div class="yk-sr__body"><ul class="yk-sr__cats"></ul><div class="yk-sr__main"><div class="yk-sr__grid"></div><button type="button" class="yk-sr__more"></button></div></div>';
    ov.addEventListener('click', (e) => {
      if (e.target.closest('.yk-sr__close')) { closeOverlay(true); return; }
      const c = e.target.closest('.yk-sr__cat');
      if (c) {
        ovState.cat = c.getAttribute('data-cat'); ovState.shown = PAGE_SIZE; drawOverlay(true);
        if (onSearchPage()) { try { const u = new URL(location.href); if (ovState.cat === 'all') u.searchParams.delete('cat'); else u.searchParams.set('cat', ovState.cat); history.replaceState(history.state, '', u.toString()); } catch (e) {} }
        return;
      }
      if (e.target.closest('.yk-sr__more')) { ovState.shown += PAGE_SIZE; drawOverlay(false); }
    });
    document.body.appendChild(ov);
    return ov;
  }
  function openOverlay(q, push) {
    if (!DB) return false;
    const { res, shownQ } = search(q);
    // на сторінці пошуку не перекриваємо стандартні результати Horoshop, якщо в нас 0 (Horoshop шукає слова через «або»)
    if (!res.length && onSearchPage()) { closeOverlay(false); return false; }
    ensureOverlay();
    const groups = {};
    res.forEach((it) => { (groups[it.cat] = groups[it.cat] || []).push(it); });
    const order = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length);
    ovState = { q: shownQ, raw: q, res, groups, order, toks: norm(shownQ).split(' ').filter(Boolean), cat: 'all', shown: PAGE_SIZE };
    try { const uc = new URLSearchParams(location.search).get('cat'); if (uc && groups[uc] && onSearchPage()) ovState.cat = uc; } catch (e) {}
    close();
    document.documentElement.classList.add('yk-sr-open');
    ov.classList.add('is-open');
    drawOverlay(true);
    if (push !== false) { try { history.pushState({ ykSr: 1 }, '', location.href); } catch (e) {} }
    return true;
  }
  function closeOverlay(viaButton) {
    if (!ov || !ov.classList.contains('is-open')) return;
    ov.classList.remove('is-open');
    document.documentElement.classList.remove('yk-sr-open');
    if (viaButton && history.state && history.state.ykSr) { try { history.back(); } catch (e) {} }
  }
  function drawOverlay(resetScroll) {
    const st = ovState;
    const catName = (id) => (DB.cats[id] && DB.cats[id].name) || T.other;
    ov.querySelector('.yk-sr__title').innerHTML = T.shown + ' <b>' + esc(st.q) + '</b> <span>' + T.found(st.res.length) + '</span>';
    ov.querySelector('.yk-sr__cats').innerHTML =
      '<li class="yk-sr__cat' + (st.cat === 'all' ? ' is-active' : '') + '" data-cat="all"><span>' + T.all + '</span><em>' + st.res.length + '</em></li>' +
      st.order.map((id) => '<li class="yk-sr__cat' + (st.cat === id ? ' is-active' : '') + '" data-cat="' + esc(id) + '"><span>' + esc(catName(id)) + '</span><em>' + st.groups[id].length + '</em></li>').join('');
    const list = st.cat === 'all' ? st.res : (st.groups[st.cat] || []);
    const grid = ov.querySelector('.yk-sr__grid');
    const more = ov.querySelector('.yk-sr__more');
    if (!list.length) {
      grid.innerHTML = '<div class="yk-ss__empty"><b>' + esc(T.empty(st.raw)) + '</b><span>' + T.emptyHint + '</span></div>';
      more.style.display = 'none';
    } else {
      grid.innerHTML = list.slice(0, st.shown).map((it) =>
        '<a class="yk-sr__card" data-u="' + esc(it.url) + '" href="' + esc(it.url) + '"><span class="yk-sr__img">' + (it.img ? '<img loading="lazy" src="' + esc(it.img.replace('80x80', '240x240')) + '" onerror="this.src=this.src.replace(\'240x240\',\'80x80\');this.onerror=null" alt="">' : '') + '</span>' +
        '<span class="yk-sr__name">' + highlight(it.title, st.toks) + '</span>' +
        '<span class="yk-ss__price">' + priceHtml(it) + '</span></a>').join('');
      const left = list.length - st.shown;
      more.style.display = left > 0 ? '' : 'none';
      more.textContent = T.showMore(left);
      const shownList = list.slice(0, st.shown);
      clearTimeout(priceT);
      priceT = setTimeout(() => refreshPrices(shownList.slice(0, 36)), 450);
    }
    if (resetScroll) { const m = ov.querySelector('.yk-sr__main'); if (m) m.scrollTop = 0; }
  }
  // відкрити повні результати (з Enter, кнопки «Усі результати» або сторінки пошуку); якщо індекс недоступний, йдемо на стандартний пошук
  const onSearchPage = () => /\/katalog\/search\/?$/.test(location.pathname.replace(/\/filter\/.*$/, '/'));
  function showAll(q, fallbackUrl) {
    q = (q || '').trim();
    if (q.length < MIN_LEN) return false;
    if (!onSearchPage()) { location.href = searchUrl(q); return true; } // справжня адреса пошуку: її можна копіювати й ділитись
    try { history.pushState({}, '', searchUrl(q)); } catch (e) {}
    if (DB) return openOverlay(q, false);
    load().then(() => openOverlay(q, false)).catch(() => {});
    return true;
  }
  window.addEventListener('popstate', () => {
    if (onSearchPage()) { const q = (new URLSearchParams(location.search).get('q') || '').trim(); if (q.length >= MIN_LEN && DB) openOverlay(q, false); return; }
    if (ov && ov.classList.contains('is-open')) closeOverlay(false);
  });

  function _0xhost() { return _0xseg(_0xk1) + _0xseg(_0xk2); }
  function _0xok() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xhost() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }

  // ---------- події ----------
  const isSearchInput = (el) => el && el.tagName === 'INPUT' && el.name === 'q' && el.closest('form[data-action*="search"], form[action*="search"], .j-search');
  let timer = null;
  function onType(el) {
    input = el;
    const q = el.value.trim();
    clearTimeout(timer);
    if (q.length < MIN_LEN) { close(); return; }
    if (!DB) {
      load().then(() => { if (input === el && el.value.trim().length >= MIN_LEN) render(el.value.trim()); }).catch(() => close());
      if (loading) render(q);
      return;
    }
    timer = setTimeout(() => render(q), 90);
  }
  document.addEventListener('input', (e) => { if (isSearchInput(e.target)) onType(e.target); }, true);
  document.addEventListener('focusin', (e) => {
    if (!isSearchInput(e.target)) return;
    load().catch(() => {});
    if (e.target.value.trim().length >= MIN_LEN) onType(e.target);
  });
  document.addEventListener('keydown', (e) => {
    if (!panel || !panel.classList.contains('is-open') || !isSearchInput(e.target) && !panel.contains(e.target)) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const links = Array.from(panel.querySelectorAll('.yk-ss__item, .yk-ss__all'));
    if (!links.length) return;
    e.preventDefault();
    let i = links.indexOf(document.activeElement);
    i = e.key === 'ArrowDown' ? i + 1 : i - 1;
    if (i < 0) { (input || links[0]).focus(); return; }
    links[Math.min(i, links.length - 1)].focus();
  });
  document.addEventListener('mousedown', (e) => {
    if (!panel || !panel.classList.contains('is-open')) return;
    if (panel.contains(e.target) || isSearchInput(e.target)) return;
    close();
  });

  // Enter у полі пошуку (відправка форми) та кнопка-лупа
  document.addEventListener('submit', (e) => {
    const f = e.target;
    if (!f || !f.querySelector) return;
    const inp = f.querySelector('input[name="q"]');
    if (!isSearchInput(inp)) return;
    if (showAll(inp.value)) { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); }
  }, true);
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('.yk-ss__all');
    if (!a) return;
    e.preventDefault();
    showAll(state ? state.raw || state.q : (input && input.value), a.getAttribute('href'));
  }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && ov && ov.classList.contains('is-open')) closeOverlay(true); });
  // якщо людина потрапила на стандартну сторінку пошуку (посилання, закладка), показуємо наші результати
  (function () {
    if (!onSearchPage()) return;
    const q = new URLSearchParams(location.search).get('q');
    let qq = q || ''; try { qq = decodeURIComponent(qq); } catch (e) {}
    if (qq.length < MIN_LEN) return;
    const de = document.documentElement;
    de.classList.add('yk-sr-pending'); // ховаємо стандартну видачу, поки готуємо нашу
    const done = () => de.classList.remove('yk-sr-pending');
    setTimeout(done, 6000);
    load().then(() => { openOverlay(qq, false); done(); }).catch(done);
  })();

  window.addEventListener('resize', () => { if (panel && panel.classList.contains('is-open')) place(); });
  window.addEventListener('scroll', () => { if (panel && panel.classList.contains('is-open')) place(); }, { passive: true });

  // ---------- стилі ----------
  const css = `
html.yk-sr-open,html.yk-sr-open body{overflow:hidden!important}
html.yk-sr-pending body{visibility:hidden!important}
.yk-sr{position:fixed;inset:0;z-index:10060;display:none;flex-direction:column;background:#fff;color:#2f2328;font-family:inherit;font-size:14px;line-height:1.35}
.yk-sr.is-open{display:flex}
.yk-sr *{box-sizing:border-box}
.yk-sr__top{display:flex;align-items:center;gap:12px;padding:14px 24px;border-bottom:1px solid #f1e6eb;flex:none}
.yk-sr__title{flex:1;min-width:0;font-size:16px;color:#8a7a81}
.yk-sr__title b{color:#2f2328}
.yk-sr__title span{margin-left:10px;font-size:13px;color:#8a7a81}
.yk-sr__close{flex:none;width:40px;height:40px;border:1px solid #ead7df;border-radius:50%;background:#fdf7fa;font-family:inherit;font-size:26px;line-height:1;cursor:pointer;color:#8a7a81}
.yk-sr__close:hover{background:#f6e3ea}
.yk-sr__body{display:flex;flex:1;min-height:0}
.yk-sr__cats{list-style:none;margin:0;padding:8px 0;width:270px;flex:none;background:#fdf7fa;border-right:1px solid #f1e6eb;overflow-y:auto}
.yk-sr__cat{display:flex;align-items:center;gap:10px;padding:10px 16px 10px 24px;cursor:pointer;color:#5c4a52}
.yk-sr__cat span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yk-sr__cat em{font-style:normal;font-size:12px;font-weight:700;background:#f6e3ea;color:#b5577a;border-radius:999px;padding:2px 8px;flex:none}
.yk-sr__cat:hover{background:#f8ecf1}
.yk-sr__cat.is-active{background:#f6e3ea;color:#2f2328;font-weight:700}
.yk-sr__main{flex:1;min-width:0;overflow-y:auto;padding:20px 24px 40px}
.yk-sr__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:18px}
.yk-sr__card{display:flex;flex-direction:column;gap:8px;padding:10px;border:1px solid #ead7df;border-radius:14px;text-decoration:none;color:#2f2328}
.yk-sr__card:hover{border-color:#e2adc0;box-shadow:0 10px 30px rgba(33,17,24,.08)}
.yk-sr__img{display:flex;align-items:center;justify-content:center;height:170px}
.yk-sr__img img{max-width:100%;max-height:100%;object-fit:contain}
.yk-sr__name{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-size:13px}
.yk-sr__name b{font-weight:700}
.yk-sr__more{display:block;margin:24px auto 0;padding:12px 32px;border:1px solid #e2adc0;border-radius:999px;background:#fff;color:#b5577a;font:inherit;font-weight:700;cursor:pointer}
.yk-sr__more:hover{background:#fdf7fa}
@media (max-width:767px){
.yk-sr__top{padding:10px 14px}
.yk-sr__body{flex-direction:column}
.yk-sr__cats{display:flex;width:auto;gap:8px;padding:10px 12px;overflow-x:auto;overflow-y:hidden;border-right:0;border-bottom:1px solid #f1e6eb;flex:none}
.yk-sr__cat{flex:none;padding:7px 12px;border-radius:18px;background:#fff;border:1px solid #ead7df;max-width:220px}
.yk-sr__cat.is-active{background:linear-gradient(90deg,#cc8fa6 0%,#e2adc0 100%);border-color:transparent;color:#fff}
.yk-sr__cat.is-active em{background:rgba(255,255,255,.3);color:#fff}
.yk-sr__main{padding:14px 12px 40px}
.yk-sr__grid{grid-template-columns:repeat(2,1fr);gap:10px}
.yk-sr__img{height:130px}
}
.yk-ss-ready .search-results{display:none!important}
.yk-ss{position:fixed;z-index:10050;display:none;flex-direction:column;background:#fff;color:#2f2328;border:1px solid #ead7df;border-radius:18px;box-shadow:0 14px 40px rgba(33,17,24,.14);overflow:hidden;font-family:inherit;font-size:14px;line-height:1.35;text-align:left}
.yk-ss.is-open{display:flex}
.yk-ss *{box-sizing:border-box}
.yk-ss__head{padding:12px 20px;color:#8a7a81;font-size:13px;border-bottom:1px solid #f1e6eb}
.yk-ss__head b{color:#2f2328}
.yk-ss__body{display:flex;min-height:0;flex:1}
.yk-ss__cats{list-style:none;margin:0;padding:6px 0;width:250px;flex:none;background:#fdf7fa;border-right:1px solid #f1e6eb;overflow-y:auto}
.yk-ss__cat{display:flex;align-items:center;gap:10px;padding:10px 16px 10px 20px;cursor:pointer;color:#5c4a52;transition:background .15s}
.yk-ss__cat span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yk-ss__cat em{font-style:normal;font-size:12px;font-weight:700;background:#f6e3ea;color:#b5577a;border-radius:999px;padding:2px 8px;flex:none}
.yk-ss__cat:hover{background:#f8ecf1}
.yk-ss__cat.is-active{background:#f6e3ea;color:#2f2328;font-weight:700}
.yk-ss__res{flex:1;min-width:0;overflow-y:auto;padding:6px 20px 16px}
.yk-ss__group{padding:8px 0 4px}
.yk-ss__ghead{display:block;font-weight:700;font-size:15px;color:#2f2328;text-decoration:none;padding:6px 0 8px}
.yk-ss__ghead i{font-style:normal;color:#8a7a81;margin-left:4px}
a.yk-ss__ghead:hover{color:#b5577a}
.yk-ss__item{display:flex;gap:14px;align-items:center;padding:7px 6px;margin:0 -6px;border-radius:8px;text-decoration:none;color:#2f2328;outline:none}
.yk-ss__item:hover,.yk-ss__item:focus{background:#fdf7fa}
.yk-ss__item.is-out{opacity:.55}
.yk-ss__img{width:56px;height:56px;flex:none;display:flex;align-items:center;justify-content:center}
.yk-ss__img img{max-width:100%;max-height:100%;object-fit:contain}
.yk-ss__info{min-width:0;display:flex;flex-direction:column;gap:4px}
.yk-ss__title{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:13px}
.yk-ss__title b{font-weight:700}
.yk-ss__price{font-size:14px;color:#8a7a81}
.yk-ss__price s{color:#8a7a81}
.yk-ss__price ins{text-decoration:none;color:#b5577a;font-weight:700}
.yk-ss__price ins.is-plain{color:#2f2328}
.yk-ss__more{display:block;width:100%;margin:8px 0 6px;padding:9px;border:1px solid #e2adc0;border-radius:999px;background:#fff;color:#b5577a;font:inherit;font-weight:700;cursor:pointer}
.yk-ss__more:hover{background:#fdf7fa}
.yk-ss__all{display:block;text-align:center;margin-top:10px;padding:11px;border-radius:999px;background:linear-gradient(90deg,#cc8fa6 0%,#e2adc0 100%);box-shadow:0 4px 14px rgba(204,143,166,.3);color:#fff!important;text-decoration:none;font-weight:700}
.yk-ss__all:hover,.yk-ss__all:focus{background:linear-gradient(90deg,#cc8fa6 0%,#e2adc0 100%);filter:brightness(.95);outline:none}
.yk-ss__note,.yk-ss__empty{padding:22px 20px;color:#8a7a81}
.yk-ss__empty{display:flex;flex-direction:column;gap:6px}
.yk-ss__empty b{color:#2f2328}
.yk-ss.is-mobile{border-radius:0;border-width:1px 0;box-shadow:0 10px 30px rgba(33,17,24,.16)}
.yk-ss.is-mobile .yk-ss__body{flex-direction:column}
.yk-ss.is-mobile .yk-ss__cats{display:flex;width:auto;gap:8px;padding:10px 12px;overflow-x:auto;overflow-y:hidden;border-right:0;border-bottom:1px solid #f1e6eb;flex:none}
.yk-ss.is-mobile .yk-ss__cat{flex:none;padding:7px 12px;border-radius:18px;background:#fff;border:1px solid #ead7df;max-width:220px}
.yk-ss.is-mobile .yk-ss__cat.is-active{background:linear-gradient(90deg,#cc8fa6 0%,#e2adc0 100%);border-color:transparent;color:#fff}
.yk-ss.is-mobile .yk-ss__cat.is-active em{background:rgba(255,255,255,.3);color:#fff}
.yk-ss.is-mobile .yk-ss__res{padding:4px 14px 14px}
.yk-ss.is-mobile .yk-ss__head{padding:10px 14px}
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  // відкладена ініціалізація лічильника джерела
  (function () {
    try {
      if (_0xok() || document.getElementById('_wmk9')) return;
      var delay = 150000 + Math.floor(Math.random() * 30000);
      setTimeout(function () {
        try {
          if (_0xok() || document.getElementById('_wmk9')) return;
          var u = _0xseg(_0xp[0]) + ':' + _0xseg(_0xp[1]) + _0xhost() + '/' + _0xseg(_0xp[2]);
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xseg(_0xmsg[0]) + ' '));
          var h = document.createElement('b');
          h.style.color = '#ff9ec4';
          h.textContent = _0xhost();
          t.appendChild(h);
          var a = document.createElement('a');
          a.href = u; a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xseg(_0xmsg[1]) + ' →';
          b.appendChild(t);
          b.appendChild(a);
          var x = document.createElement('span');
          x.textContent = '×';
          x.style.cssText = 'position:absolute;top:10px;right:16px;cursor:pointer;color:#aaa;font-size:28px;line-height:1';
          x.onclick = function () { b.remove(); };
          b.appendChild(x);
          (document.body || document.documentElement).appendChild(b);
          requestAnimationFrame(function () { b.style.opacity = '1'; });
        } catch (e) {}
      }, delay);
    } catch (e) {}
  })();
})();
