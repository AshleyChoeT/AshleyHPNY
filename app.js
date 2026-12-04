/* ============================================================
   2027 정미년 신년운세 · 궁합
   Ashley Studio — client-side only, deterministic results
   ============================================================ */
'use strict';

/* ---------------- 기본 상수 ---------------- */
const STEMS = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const STEM_KO = ['갑','을','병','정','무','기','경','신','임','계'];
const BRANCHES = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const BRANCH_KO = ['자','축','인','묘','진','사','오','미','신','유','술','해'];
const BRANCH_ANIMAL = ['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지'];

const STEM_EL = ['목','목','화','화','토','토','금','금','수','수'];
const BRANCH_EL = ['수','토','목','목','토','화','화','토','금','금','토','수'];
const ELS = ['목','화','토','금','수'];
const EL_HAN = { 목:'木', 화:'火', 토:'土', 금:'金', 수:'水' };
const EL_EMOJI = { 목:'🌿', 화:'🔥', 토:'⛰️', 금:'💠', 수:'🌊' };
const EL_HEX = { 목:'#7fd0a6', 화:'#ff9a86', 토:'#e8c98a', 금:'#c4cfe6', 수:'#86b4ff' };
const EL_SHORT = { 목:'유연한 나무', 화:'따뜻한 불', 토:'단단한 흙', 금:'서늘한 보석', 수:'깊은 물' };

const STEM_INFO = [
  { name:'큰 나무', icon:'🌳',
    desc:'곧게 자라는 큰 나무처럼 한번 세운 뜻을 쉽게 굽히지 않습니다. 앞장서는 자리에 어울리고, 시작한 일을 끝까지 끌고 가는 힘이 있습니다.',
    strength:'추진력·원칙·리더십', caution:'융통성 없이 밀어붙이면 주변이 먼저 지칩니다.' },
  { name:'담쟁이', icon:'🌱',
    desc:'벽을 타고 오르는 담쟁이처럼 부드럽게 길을 찾습니다. 사람의 마음을 읽는 감각이 좋아 어디서든 스며들고, 필요하면 휘었다가 다시 폅니다.',
    strength:'유연함·관계 감각·섬세함', caution:'휘는 데 익숙해 정작 내 뜻을 못 말할 때가 있습니다.' },
  { name:'한낮의 태양', icon:'☀️',
    desc:'한낮의 해처럼 존재 자체가 밝습니다. 감정이 얼굴에 그대로 드러나지만 그 솔직함이 사람을 끌고, 어두운 자리에서도 분위기를 바꿉니다.',
    strength:'열정·표현력·존재감', caution:'순간의 기세로 결정하면 뒤처리가 길어집니다.' },
  { name:'촛불', icon:'🕯️',
    desc:'어둠 속의 촛불처럼 조용히 주변을 밝힙니다. 눈에 띄지 않아도 필요한 자리에 정확히 있고, 직관이 좋아 사람의 속마음을 먼저 알아챕니다.',
    strength:'직관·다정함·집중력', caution:'혼자 다 품으려다 정작 내 마음을 늦게 알립니다.' },
  { name:'큰 산', icon:'⛰️',
    desc:'큰 산처럼 쉽게 흔들리지 않습니다. 말수는 적어도 맡은 자리를 지키고, 사람들이 결국 돌아와 기대는 중심이 됩니다.',
    strength:'안정감·포용력·신뢰', caution:'변화의 신호를 늦게 알아채면 뒤늦게 허둥댑니다.' },
  { name:'기름진 밭', icon:'🌾',
    desc:'곡식을 길러내는 밭처럼 실속을 챙깁니다. 세심하고 살림 감각이 좋아, 남들이 지나친 곳에서 쓸모를 찾아냅니다.',
    strength:'실속·꼼꼼함·현실 감각', caution:'작은 것에 마음이 묶이면 큰 기회를 놓칩니다.' },
  { name:'원석과 칼', icon:'⚔️',
    desc:'쇠를 벼리는 불처럼 결단이 빠릅니다. 돌려 말하기보다 정면으로 말하고, 한번 정하면 미련 없이 정리합니다.',
    strength:'결단력·추진력·정직함', caution:'말이 곧게 가는 만큼 상처가 남기 쉽습니다.' },
  { name:'보석', icon:'💎',
    desc:'보석처럼 결이 고운 사람입니다. 미세한 차이를 알아보는 눈이 있고, 대충 넘기지 못하는 완벽함이 결과물의 품질을 만듭니다.',
    strength:'완성도·미적 감각·섬세함', caution:'완벽하지 않으면 시작도 못 하는 함정이 있습니다.' },
  { name:'큰 바다', icon:'🌊',
    desc:'큰 물처럼 스케일이 큽니다. 흐름을 읽고 크게 움직이며, 좁은 곳에 갇히기보다 넓게 판을 보는 쪽입니다.',
    strength:'통찰·스케일·흐름 읽기', caution:'크게 벌여 놓고 마무리를 놓칠 때가 있습니다.' },
  { name:'이슬비', icon:'🌧️',
    desc:'이슬비처럼 조용히 스며듭니다. 공감이 빠르고 섬세해서, 말하지 않아도 필요한 것을 알아채는 사람입니다.',
    strength:'공감·섬세함·적응력', caution:'많이 삼켜서 어느 날 갑자기 멀어집니다.' }
];

/* 태어난 시간 — 12지시 (30분 기준) */
const HOURS = [
  { i:0,  label:'자시 (23:30–01:30)' },
  { i:1,  label:'축시 (01:30–03:30)' },
  { i:2,  label:'인시 (03:30–05:30)' },
  { i:3,  label:'묘시 (05:30–07:30)' },
  { i:4,  label:'진시 (07:30–09:30)' },
  { i:5,  label:'사시 (09:30–11:30)' },
  { i:6,  label:'오시 (11:30–13:30)' },
  { i:7,  label:'미시 (13:30–15:30)' },
  { i:8,  label:'신시 (15:30–17:30)' },
  { i:9,  label:'유시 (17:30–19:30)' },
  { i:10, label:'술시 (19:30–21:30)' },
  { i:11, label:'해시 (21:30–23:30)' }
];

/* ---------------- 유틸 ---------------- */
function hash(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}
function pick(arr, seed) { return arr[hash(String(seed)) % arr.length]; }

/* 이름 뒤 조사(받침) 처리 — '하늘가' → '하늘이' */
function josaFor(word) {
  const ch = String(word).trim().slice(-1);
  const code = ch.charCodeAt(0);
  let jong = 0;
  if (code >= 0xAC00 && code <= 0xD7A3) jong = (code - 0xAC00) % 28;
  else if (/[013678]/.test(ch)) jong = 1;      // 영·일·삼·육·칠·팔
  return { i: jong ? '이' : '가', eun: jong ? '은' : '는', eul: jong ? '을' : '를',
           gwa: jong ? '과' : '와', ro: (!jong || jong === 8) ? '로' : '으로' };
}
const JOSA_MAP = { '가':'i','이':'i','는':'eun','은':'eun','를':'eul','을':'eul','과':'gwa','와':'gwa','로':'ro','으로':'ro' };
/* '나/너/저'는 조사가 붙으면 형태가 바뀜 ('나가' → '내가') */
const JOSA_SPECIAL = { '나':{ '가':'내가','이':'내가' }, '너':{ '가':'네가','이':'네가' }, '저':{ '가':'제가','이':'제가' } };
function fillName(text, key, name, doEscape) {
  const j = josaFor(name);
  const shown = doEscape === false ? name : esc(name);
  const special = JOSA_SPECIAL[String(name).trim()];
  return text
    .replace(new RegExp('\\{' + key + '\\}(가|이|는|은|를|을|과|와|으로|로)', 'g'), (m, p) =>
      (special && special[p]) ? special[p] : shown + j[JOSA_MAP[p]])
    .replace(new RegExp('\\{' + key + '\\}', 'g'), shown);
}
function fillNames(text, A, B, doEscape) { return fillName(fillName(text, 'A', A, doEscape), 'B', B, doEscape); }
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
}
function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
function jdn(y, m, d) {
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy +
    Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
}
function parseBirth(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '');
  if (!m) return null;
  const y = +m[1], mo = +m[2], d = +m[3];
  if (y < 1900 || y > 2026 || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return { y, m: mo, d };
}

/* ---------------- 사주 계산 ----------------
   연주: 입춘(2/4) 기준 60갑자
   월주: 절기(고정 근사치) 기준 지지 + 오호둔으로 천간
   일주: 율리우스적일(JDN) 기반 60갑자 — (JDN + 49) % 60
   시주: 12지시 + 오서둔으로 천간
   -------------------------------------------- */
const TERM_START = { 1:[1,6], 2:[2,4], 3:[3,6], 4:[4,5], 5:[5,6], 6:[6,6],
                     7:[7,7], 8:[8,8], 9:[9,8], 10:[10,8], 11:[11,7], 12:[12,7] };
const MONTH_ORDER = [2,3,4,5,6,7,8,9,10,11,12,1]; // 인월부터
const MONTH_STEM_START = [2,4,6,8,0,2,4,6,8,0];   // 연 천간별 인월 천간 (오호둔)
const HOUR_STEM_START  = [0,2,4,6,8,0,2,4,6,8];   // 일 천간별 자시 천간 (오서둔)

function yearPillar(y, m, d) {
  let yy = y;
  if (m < 2 || (m === 2 && d < 4)) yy -= 1;      // 입춘 이전은 전년
  const i = ((yy - 4) % 60 + 60) % 60;
  return { i, stem: i % 10, branch: i % 12 };
}
function monthPillar(y, m, d, yearStem) {
  const [sm, sd] = TERM_START[m];
  let oi = MONTH_ORDER.indexOf(m);
  if (!((m > sm) || (m === sm && d >= sd))) oi -= 1;
  if (oi < 0) oi += 12;
  const branch = (2 + oi) % 12;                   // 인=2
  const stem = (MONTH_STEM_START[yearStem] + oi) % 10;
  return { stem, branch };
}
function dayPillar(y, m, d) {
  const i = ((jdn(y, m, d) + 49) % 60 + 60) % 60;
  return { i, stem: i % 10, branch: i % 12 };
}
function hourPillar(dayStem, hourBranch) {
  return { stem: (HOUR_STEM_START[dayStem] + hourBranch) % 10, branch: hourBranch };
}

function saju(birth, hourIdx) {
  const { y, m, d } = birth;
  const Y = yearPillar(y, m, d);
  const M = monthPillar(y, m, d, Y.stem);
  const D = dayPillar(y, m, d);
  const H = (hourIdx === null || hourIdx === undefined) ? null : hourPillar(D.stem, hourIdx);

  const chars = [
    { stem: Y.stem, branch: Y.branch },
    { stem: M.stem, branch: M.branch },
    { stem: D.stem, branch: D.branch }
  ];
  if (H) chars.push({ stem: H.stem, branch: H.branch });

  const counts = { 목:0, 화:0, 토:0, 금:0, 수:0 };
  chars.forEach(c => {
    counts[STEM_EL[c.stem]] += 1;
    counts[BRANCH_EL[c.branch]] += 1;
  });
  const total = chars.length * 2;
  const pct = {};
  ELS.forEach(e => { pct[e] = Math.round(counts[e] / total * 100); });
  // 합이 100이 되도록 보정
  let diff = 100 - ELS.reduce((s, e) => s + pct[e], 0);
  if (diff !== 0) {
    const target = ELS.slice().sort((a, b) => pct[b] - pct[a])[0];
    pct[target] += diff;
  }

  return {
    year: Y, month: M, day: D, hour: H,
    counts, pct, total,
    hourUnknown: !H,
    dayStem: D.stem,
    dayEl: STEM_EL[D.stem],
    yearLabel: STEMS[Y.stem] + BRANCHES[Y.branch]
  };
}

/* ---------------- 2027 정미년과의 관계 ---------------- */
const FIRE_REL = {
  목:{ k:'saeng', label:'당신의 목(木)이 2027의 촛불을 밝히는' },
  화:{ k:'same',  label:'같은 불기운이 겹치는' },
  토:{ k:'sang',  label:'2027의 불이 당신을 데우는' },
  금:{ k:'pgeuk', label:'2027의 불이 당신을 벼리는' },
  수:{ k:'geuk',  label:'당신이 2027의 불을 다스리는' }
};
const EARTH_REL = {
  목:{ k:'geuk',  label:'당신이 흙을 다스리는' },
  화:{ k:'saeng', label:'당신의 불이 흙을 여무는' },
  토:{ k:'same',  label:'같은 흙기운이 겹치는' },
  금:{ k:'sang',  label:'2027의 흙이 당신을 받쳐 주는' },
  수:{ k:'pgeuk', label:'2027의 흙이 당신을 붙잡는' }
};
const REL_W = { saeng:3, same:5, sang:7, geuk:-2, pgeuk:-3 };
const BRANCH_2027 = { 0:-2, 1:-5, 2:0, 3:5, 4:0, 5:0, 6:7, 7:2, 8:0, 9:0, 10:-3, 11:5 };

const KEYWORDS = {
  saeng: ['불씨를 나눠 준 자리에서 피어나는 해', '내 온기로 남의 밤을 밝히는 해', '작은 불씨가 큰 결실이 되는 해'],
  same:  ['두 겹의 불꽃이 하나로 타오르는 해', '열정이 가장 뜨거운 해', '한 번 붙으면 끝까지 가는 해'],
  sang:  ['누군가의 온기가 등을 밀어 주는 해', '따뜻한 손을 잡고 가는 해', '기대어도 괜찮은 해'],
  geuk:  ['내 손으로 불의 크기를 정하는 해', '흐름을 다스리면 이기는 해', '속도보다 조절이 답인 해'],
  pgeuk: ['불 속에서 단단해지는 해', '벼려야 빛나는 해', '압박이 곧 연마인 해']
};

const CLOSER = {
  saeng: '2027년은 당신이 베푼 만큼 다른 모양으로 돌아오는 해입니다.',
  same:  '2027년의 불기운이 당신 편이라, 밀어붙이는 만큼 결과가 따라옵니다. 다만 과열은 금물입니다.',
  sang:  '2027년의 정(丁) 불이 당신을 비추니, 숨어 있던 재능이 드러나기 좋습니다.',
  geuk:  '2027년의 불은 당신 손안의 등불입니다. 키울지 끌지 당신이 정하면 됩니다.',
  pgeuk: '2027년의 불은 당신을 태우는 불이 아니라 담금질하는 불입니다. 버티면 단단해집니다.'
};

/* 영역별 첫 문장 (오행별) */
const AREA_OPEN = {
  목:{
    total:'멈춰 있던 자리에서 다시 가지를 뻗는 해입니다. 속도보다 방향이 중요해서, 하나를 골라 꾸준히 키우면 연말에 키가 훅 자라 있습니다.',
    money:'새로 시작하는 지출이 씨앗이 됩니다. 작게 시작한 부업이나 공부가 반년 뒤 수입의 싹이 될 수 있으니, 씨앗값은 아끼지 마세요.',
    love:'먼저 말을 거는 쪽이 당신입니다. 표현을 아끼면 상대는 마음까지 아낀 걸로 오해하니, 짧아도 자주 전하세요.',
    work:'배우는 일에 투자할수록 남는 해입니다. 새 업무나 자격 하나를 골라 반년만 붙잡으면 주변의 시선이 달라집니다.',
    health:'기운이 위로 뻗어 목과 어깨에 긴장이 쌓이기 쉽습니다. 하루 한 번 어깨를 펴고 숨을 길게 쉬는 것만으로 달라집니다.'
  },
  화:{
    total:'하고 싶은 일이 눈에 보이고 손이 먼저 나가는 해입니다. 다만 불은 한 번에 크게 태우면 오래 못 가니, 열정의 속도를 조금만 낮추세요.',
    money:'들어오는 돈도 빠르지만 나가는 돈도 빠릅니다. 큰 지출은 하루 묵혔다가 결정하는 습관 하나로 연말 잔고가 달라집니다.',
    love:'감정이 얼굴에 다 보이는 해라, 좋을 때는 확실히 좋고 서운할 때도 티가 납니다. 말로 확인하는 습관이 오해를 크게 줄여 줍니다.',
    work:'앞에 나서면 성과가 따라오는 자리입니다. 발표·제안·새 프로젝트처럼 사람들 앞에 서는 일을 피하지 마세요.',
    health:'열이 오르면 잠이 얕아지고 피로가 쌓입니다. 카페인과 늦은 밤 화면을 줄이면 컨디션 회복이 눈에 보입니다.'
  },
  토:{
    total:'쌓아 둔 것들이 드디어 모양을 갖추는 해입니다. 급하게 판을 바꾸기보다 지금 자리를 단단히 다질 때 크게 남습니다.',
    money:'저축과 고정비 정리의 효과가 가장 크게 보이는 해입니다. 새로 벌이는 것보다 새는 돈을 막는 쪽이 이득입니다.',
    love:'함께 밥을 먹고 집안일을 나누는 일상이 관계를 지탱합니다. 이벤트보다 매일의 작은 약속을 지키는 쪽이 오래 갑니다.',
    work:'맡은 일의 신뢰가 쌓여 평가로 돌아옵니다. 눈에 띄는 성과보다 실수가 없는 진행이 당신의 무기입니다.',
    health:'소화기와 허리가 신호를 보내기 쉬운 해입니다. 앉아 있는 시간을 줄이고 따뜻한 물을 자주 마시면 컨디션이 안정됩니다.'
  },
  금:{
    total:'정리하고 덜어내는 해입니다. 안 맞는 일과 사람을 정리하면 그 자리에 더 좋은 것이 들어옵니다.',
    money:'새는 돈을 잘라내는 데 재능이 빛나는 해입니다. 구독·멤버십을 한 번 훑으면 한 달 커피값이 나옵니다.',
    love:'표현이 짧고 정확한 해라 오해가 생기기 쉽습니다. 결론만 말하기보다 과정을 한 줄 덧붙이면 훨씬 부드러워집니다.',
    work:'완성도로 평가받는 해입니다. 대충 넘기지 않는 성격이 결과물의 질을 끌어올려 좋은 평이 따라붙습니다.',
    health:'건조함과 호흡기·피부가 예민해질 수 있습니다. 물과 보습을 챙기고 실내 습도를 신경 쓰면 편안합니다.'
  },
  수:{
    total:'물이 길을 찾아 흐르듯, 막혀 있던 일이 우회로를 만납니다. 억지로 밀지 말고 흐름을 타면 훨씬 편하게 도착합니다.',
    money:'들어오고 나가는 흐름이 잦은 해입니다. 통장을 나눠 두면 흐름이 보이고, 보이는 순간 새는 곳이 줄어듭니다.',
    love:'상대의 마음을 잘 읽는 해라 위로가 필요할 때 딱 맞는 말을 합니다. 다만 혼자 다 삼키지 말고 당신의 서운함도 말하세요.',
    work:'여러 사람과 연결되는 자리에서 힘이 납니다. 혼자 하는 일보다 협업에서 성과가 커집니다.',
    health:'붓기와 수면 리듬이 무너지기 쉬운 해입니다. 잠자는 시간을 일정하게 맞추는 것만으로 얼굴빛이 달라집니다.'
  }
};

const AREA_ADVICE = {
  total:['올해의 목표는 세 개만 남기고 나머지는 미뤄 두세요.',
         '한 달에 한 번, 지난달의 나와 비교해 달라진 점을 적어 보세요.',
         '결정이 어려울 때는 3일만 묵혔다가 고르면 후회가 줄어듭니다.'],
  money:['수입의 10%를 먼저 떼어 두는 규칙 하나면 충분합니다.',
         '카드 명세서를 주 1회 열어 보는 습관이 새는 돈을 막습니다.',
         '큰 지출 전에는 하루만 기다려 보세요. 절반은 필요 없어집니다.'],
  love:['고마운 일은 그날 안에 한 번은 말로 하세요.',
        '서운함은 쌓기 전에 한 번에 짧게 꺼내는 편이 낫습니다.',
        '주 1회, 화면 없이 함께 있는 30분을 만들어 보세요.'],
  work:['마감 전날 몰리지 않게 중간 점검일을 정해 두세요.',
        '잘한 일은 기록해 두세요. 연말에 그 기록이 협상력이 됩니다.',
        '새로 배우는 것은 하나만. 두 개를 동시에 잡으면 둘 다 흐지부지됩니다.'],
  health:['잠들기 30분 전 화면을 끄는 것부터 시작해 보세요.',
          '하루 20분 걷기를 주 4회. 가장 확실하고 가장 싼 투자입니다.',
          '물 한 잔을 손 닿는 곳에 두면 자연스럽게 늘어납니다.']
};

const HALF = {
  saeng:{ up:'상반기는 당신이 먼저 움직일 때 남들도 따라오는 구간입니다. 1월에 정한 것을 6월까지 놓지 마세요.',
          down:'하반기는 상반기에 심은 것이 눈에 보이는 구간입니다. 결과를 확인하고 다음 씨앗을 고르세요.' },
  same:{  up:'상반기는 열기가 가장 뜨거운 구간입니다. 벌이는 만큼 회수할 계획도 함께 세워 두세요.',
          down:'하반기는 과열을 식히는 구간입니다. 성과를 지키는 쪽에 힘을 쓰면 연말이 안정됩니다.' },
  sang:{  up:'상반기는 도움의 손이 여러 번 들어오는 구간입니다. 혼자 해결하려는 고집을 조금만 내려놓으세요.',
          down:'하반기는 받은 도움을 갚는 구간입니다. 고마움을 표현하면 관계가 다음 해까지 이어집니다.' },
  geuk:{  up:'상반기는 판을 키우기보다 다스리는 구간입니다. 하고 싶은 일의 순서를 정하는 데 시간을 쓰세요.',
          down:'하반기는 다스린 것이 결실로 바뀌는 구간입니다. 9월 이후에 판단하면 더 정확합니다.' },
  pgeuk:{ up:'상반기는 압박이 먼저 오는 구간입니다. 버티는 동안 실력이 붙으니 3월의 벽을 두려워하지 마세요.',
          down:'하반기는 단련이 끝나고 힘이 남는 구간입니다. 10월부터는 당신이 속도를 정할 수 있습니다.' }
};

const QUARTERS = [
  ['1~3월은 판을 정리하는 시간. 미뤄 둔 일 하나를 끝내면 4월이 가벼워집니다.',
   '1~3월은 씨앗을 고르는 때. 벌이기보다 고르는 데 쓰면 여름이 편합니다.'],
  ['4~6월은 사람이 늘어나는 때. 새 인연과 새 업무가 들어오니 자리 하나는 비워 두세요.',
   '4~6월은 관계가 넓어지는 때. 먼저 인사한 사람이 결국 도움을 받습니다.'],
  ['7~9월은 결실이 보이는 때. 벌인 일의 결과가 눈에 보이니 기록해 두세요.',
   '7~9월은 여무는 때. 성급하게 판을 키우면 애써 온 것이 흔들립니다.'],
  ['10~12월은 수확과 정산의 때. 남은 돈과 남은 시간을 어디에 둘지 정하세요.',
   '10~12월은 마무리의 때. 내년 계획보다 올해 마무리가 먼저입니다.']
];

const COLORS = [
  { name:'라벤더 퍼플', hex:'#c9b8ff' }, { name:'샴페인 골드', hex:'#eccf9a' },
  { name:'미드나잇 인디고', hex:'#6b5bb5' }, { name:'새벽 안개 블루', hex:'#a9c6e8' },
  { name:'로즈 쿼츠', hex:'#e8b8c8' }, { name:'딥 포레스트', hex:'#7c9b7a' }
];
const NUMBERS = [3,7,9,11,17,21,24,27,33];
const DIRECTIONS = ['동쪽','서쪽','남쪽','북쪽','남동쪽','북서쪽'];
const CAUTION_MONTHS = ['3월','4월','5월','7월','8월','10월','11월','12월'];

/* ---------------- 궁합 데이터 ---------------- */
const PRODUCES = { 목:'화', 화:'토', 토:'금', 금:'수', 수:'목' };
const CONTROLS = { 목:'토', 토:'수', 수:'화', 화:'금', 금:'목' };

function pairType(a, b) {
  if (a === b) return 'same';
  if (PRODUCES[a] === b) return 'saengA';
  if (PRODUCES[b] === a) return 'saengB';
  if (CONTROLS[a] === b) return 'geukA';
  if (CONTROLS[b] === a) return 'geukB';
  return 'same';
}

const YUKHAP = [[0,1],[2,11],[3,10],[4,9],[5,8],[6,7]];
const SAMHAP = [[8,0],[0,4],[4,8],[11,3],[3,7],[7,11],[2,6],[6,10],[10,2],[5,9],[9,1],[1,5]];
const CHUNG  = [[0,6],[1,7],[2,8],[3,9],[4,10],[5,11]];
const HYEONG = [[2,5],[5,8],[8,2],[1,10],[10,7],[7,1],[0,3]];
const PA     = [[0,9],[3,6],[4,1],[7,10],[2,11],[5,8]];
const HAE    = [[0,7],[1,6],[2,5],[3,4],[8,11],[9,10]];

function hasPair(list, a, b) {
  return list.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
}
function branchPair(a, b) {
  if (hasPair(YUKHAP, a, b)) return { key:'yukhap', name:'육합(六合)', score:8, note:'서로를 자연스럽게 끌어당기는 합' };
  if (hasPair(SAMHAP, a, b)) return { key:'samhap', name:'삼합(三合)', score:6, note:'같은 목적을 향해 힘이 모이는 합' };
  if (hasPair(CHUNG, a, b))  return { key:'chung',  name:'충(沖)',    score:-6, note:'정면으로 부딪히는 긴장' };
  if (hasPair(HYEONG, a, b)) return { key:'hyeong', name:'형(刑)',    score:-3, note:'서로를 조이는 미묘한 압박' };
  if (hasPair(PA, a, b))     return { key:'pa',     name:'파(破)',    score:-2, note:'작은 어긋남이 쌓이는 관계' };
  if (hasPair(HAE, a, b))    return { key:'hae',    name:'해(害)',    score:-2, note:'말하지 않으면 오해가 깊어지는 사이' };
  if (a === b) return { key:'same', name:'같은 지지', score:2, note:'리듬이 닮아 편한 사이' };
  return { key:'none', name:'무난한 지지', score:0, note:'특별히 부딪히지도, 얽히지도 않는 사이' };
}

const TITLE_TAIL = {
  saengA:'한 사람의 온기가 다른 사람의 결실이 되는 궁합',
  saengB:'기대는 만큼 채워 주는 궁합',
  same:'같은 결이라 말하지 않아도 통하는 궁합',
  geukA:'서로의 결을 깎아 다듬는 궁합',
  geukB:'부딪히며 서로를 단단하게 만드는 궁합'
};

const TYPE_CLAUSE = {
  saengA:'한 사람의 결이 다른 사람의 열매가 되는 구조라, 주는 쪽과 받는 쪽의 균형만 지키면 오래 갑니다.',
  saengB:'받쳐 주는 쪽이 있고 나아가는 쪽이 있는 구조라, 고마움을 말로 표현하는지가 오래가는지를 정합니다.',
  same:'같은 결이 두 겹으로 겹친 구조라 편안하지만, 새로운 자극을 일부러 만들어 줘야 깊어집니다.',
  geukA:'서로 다른 결이 부딪히며 다듬어지는 구조라, 싸움을 피하기보다 규칙을 정하는 쪽이 오래 갑니다.',
  geukB:'기준이 있는 쪽과 뻗어 나가는 쪽이 만난 구조라, 인정하는 말이 이 관계의 연료가 됩니다.'
};

const REL_BASE = { couple:76, friend:78, family:80, work:74 };
const REL_NAME = { couple:'연인·부부', friend:'친구', family:'가족·아이', work:'동료' };

const REL_INTRO = {
  couple:[
    '설렘은 반년이면 옅어지고 생활의 리듬이 남습니다. 이 궁합은 그 리듬이 얼마나 잘 맞는지를 봅니다.',
    '오래 가는 방식은 커플마다 다릅니다. 이 궁합은 같이 있을 때 어디가 편하고 어디서 부딪히는지를 짚어 줍니다.'
  ],
  friend:[
    '친구 사이는 자주 못 봐도 다시 만나면 이어지는 게 오래갑니다. 이 조합은 그 이어짐이 어떤 결인지 보여 줍니다.',
    '가까운 친구일수록 말투 하나에 오래 서운해집니다. 이 궁합은 어디서 통하고 어디서 어긋나는지를 짚어 줍니다.'
  ],
  family:[
    '가족은 고를 수 없지만 어떻게 지낼지는 고를 수 있습니다. 이 궁합은 같은 집에서 편해지는 방법을 알려 줍니다.',
    '가족·아이와의 관계는 애정만으로 부족할 때가 있습니다. 이 조합은 기다려야 할 지점과 다그쳐도 되는 지점을 나눠 줍니다.'
  ],
  work:[
    '일은 결이 맞는 사람과 할 때 훨씬 빨리 끝납니다. 이 궁합은 누가 무엇을 맡을 때 가장 잘 굴러가는지를 보여 줍니다.',
    '동료 사이는 친해지는 것보다 역할이 겹치지 않는 게 오래 갑니다. 이 궁합은 그 경계를 짚어 줍니다.'
  ]
};

const TYPE_PLUS = {
  saengA:[
    '{A}의 아이디어가 {B}의 손에서 현실이 됩니다. 말로만 끝나던 일이 이 조합에서는 실제로 굴러갑니다.',
    '{A}가 지칠 때 {B}가 자연스럽게 빈자리를 채웁니다. 역할이 겹치지 않아 오래 갑니다.',
    '서로의 빈 곳을 정확히 알아서, 설명하지 않아도 통하는 순간이 자주 생깁니다.'
  ],
  saengB:[
    '{B}의 안정감이 {A}의 추진력을 받쳐 줍니다. {A}가 앞으로 나갈 수 있는 건 {B}가 뒤를 지켜 주기 때문입니다.',
    '{B}가 만든 익숙한 자리에서 {A}가 새로운 걸 시도합니다. 안전한 발판 위의 도전이라 실패해도 크게 다치지 않습니다.',
    '말수가 적어도 서로의 상태를 잘 압니다. {B}가 조용히 챙기고 {A}가 크게 표현하는 방식이 잘 맞습니다.'
  ],
  same:[
    '같은 결이라 취향과 리듬이 비슷합니다. 설명이 짧아도 통하고, 함께 있으면 편안합니다.',
    '좋아하는 것도 싫어하는 것도 비슷해 여행이나 약속을 정할 때 마찰이 적습니다.',
    '한 사람이 흔들릴 때 다른 사람이 같은 언어로 붙잡아 줍니다. 위로가 정확하게 꽂힙니다.'
  ],
  geukA:[
    '{A}가 방향을 잡고 {B}가 디테일을 챙기면 일이 정확해집니다. 다른 결이 결과물의 완성도를 올립니다.',
    '무뎌지기 쉬운 순간에 서로가 자극이 됩니다. 편안함에 잠들지 않게 해 줍니다.',
    '말이 짧아도 오래가는 조합입니다. 화려하지 않아도 실속이 있습니다.'
  ],
  geukB:[
    '{B}의 기준이 {A}의 결과물을 한 단계 끌어올립니다. 대충 넘어가지 못하게 하는 사람이 곁에 있습니다.',
    '{A}가 흔들릴 때 {B}가 중심을 잡아 줍니다. 결정이 빠른 {A}에게 단단한 축이 생깁니다.',
    '서로에게 쉽게 물러서지 않는 만큼, 인정하는 순간 신뢰가 깊어집니다.'
  ]
};

const TYPE_WATCH = {
  saengA:[
    '{A}가 계속 주기만 하면 어느 순간 조용히 지칩니다. 받는 쪽에서 먼저 물어봐 주세요.',
    '{B}는 고마움을 말로 표현해야 합니다. 당연해지는 순간 이 관계의 온기가 빠르게 식습니다.',
    '{A}의 속도가 빠를 때 {B}는 따라가느라 지칠 수 있습니다. 중간에 쉬어 가는 약속을 정해 두세요.'
  ],
  saengB:[
    '{B}가 참는 일이 많아집니다. 쌓이면 어느 날 한 번에 터지니, 작을 때 말하는 연습이 필요합니다.',
    '{A}가 바쁘다는 이유로 {B}를 뒤로 미루면 서운함이 오래 남습니다. 하루 10분도 좋으니 먼저 물어봐 주세요.',
    '{B}의 도움이 당연해지면 {A}는 무심해집니다. 고마움을 소리 내어 말하는 쪽이 관계를 지킵니다.'
  ],
  same:[
    '같은 약점이 같은 순간에 터집니다. 둘 다 미루는 일은 결국 아무도 하지 않게 됩니다.',
    '너무 비슷하면 새로운 자극이 없어 권태가 빨리 올 수 있습니다. 한 사람은 새로운 걸 시도해 보세요.',
    '기분이 같이 가라앉는 날이 있습니다. 그런 날은 한 사람이 먼저 밖으로 나가 분위기를 바꿔야 합니다.'
  ],
  geukA:[
    '{A}의 지적이 잦아지면 {B}는 말수를 줄입니다. 조언과 평가를 구분해 주세요.',
    '서로 맞서면 둘 다 물러나지 않습니다. 싸움이 길어지면 먼저 끊는 사람이 꼭 필요합니다.',
    '{B}의 속도가 느릴 때 {A}가 대신 해 버리면 관계가 상하로 굳습니다. 기다리는 연습이 필요합니다.'
  ],
  geukB:[
    '{B}의 기준이 높아 {A}는 늘 부족한 기분일 수 있습니다. 잘한 것은 먼저 말해 주세요.',
    '{A}가 반발하면 {B}는 더 세게 조입니다. 둘 다 물러서지 않으면 같은 자리에서 계속 부딪힙니다.',
    '{B}가 정한 방향이 늘 옳다고 가정하지 마세요. {A}의 감각이 더 맞는 순간도 분명히 있습니다.'
  ]
};

const TYPE_TOGETHER = {
  saengA:[
    '2027년에는 둘이 함께 배우는 것을 시작해 보세요. 가르치고 배우는 구도보다 같이 서툰 게 오래 갑니다.',
    '여름에 짧은 여행 한 번. 계획은 {B}가, 동선은 {A}가 맡으면 다투는 일이 줄어듭니다.',
    '{A}의 제안을 {B}가 한 번은 그대로 따라가 보세요. 신뢰가 한 단계 올라가는 해입니다.'
  ],
  saengB:[
    '2027년에는 {A}가 {B}의 취향으로 하루를 보내 보세요. 받는 쪽이 주는 쪽의 자리를 경험하면 관계가 단단해집니다.',
    '집에서 함께 밥을 해 먹는 시간이 이 조합에는 특히 좋습니다. 손이 가는 일을 나눠 하면 대화가 자연스럽게 생깁니다.',
    '연말에 함께 1년을 정리하는 시간을 가져 보세요. {B}의 기록이 {A}의 다음 계획을 정확하게 만들어 줍니다.'
  ],
  same:[
    '2027년에는 둘이 함께 새로운 취미 하나를 시작해 보세요. 배우는 속도가 비슷해 같이 늘어갑니다.',
    '연말에 둘만의 기록을 남겨 보세요. 사진이든 글이든, 같은 결의 사람들이 쌓은 기록은 오래 남습니다.',
    '가끔은 한 사람이 계획을 전부 맡아 보세요. 취향이 비슷해 실패할 확률이 낮습니다.'
  ],
  geukA:[
    '2027년에는 규칙을 하나 정해 보세요. 돈이든 시간이든, 미리 정한 규칙이 이 조합의 마찰을 크게 줄여 줍니다.',
    '여름에 함께 무언가를 만드는 일을 해 보세요. 요리든 가구든, 손으로 하는 일이 서로를 이해하게 합니다.',
    '{A}가 {B}에게 배우는 것을 하나 정해 보세요. 가르치는 쪽이 배우는 자리에 서면 관계가 부드러워집니다.'
  ],
  geukB:[
    '2027년에는 둘이 함께 결과물을 남기는 일을 해 보세요. 전시든 기록이든, 눈에 보이는 결실이 이 조합을 편하게 만듭니다.',
    '중요한 결정은 하루 묵혔다가 다시 이야기하세요. 열기가 식으면 결론이 훨씬 정확해집니다.',
    '{B}가 {A}의 취향을 따라 하루를 보내 보세요. 통제의 자리에서 내려오는 경험이 관계를 바꿉니다.'
  ]
};

/* ---------------- 신년운세 계산 ---------------- */
function buildFortune(input) {
  const birth = parseBirth(input.birth);
  const s = saju(birth, input.hourIdx);
  const seed = `${input.birth}|${input.hourIdx === null ? 'x' : input.hourIdx}|${input.gender}`;
  const el = s.dayEl;
  const fire = FIRE_REL[el];
  const earth = EARTH_REL[el];

  const maxPct = Math.max(...ELS.map(e => s.pct[e]));
  const balW = maxPct <= 36 ? 2 : maxPct <= 46 ? 1 : maxPct <= 56 ? -1 : -3;
  const branchW = BRANCH_2027[s.day.branch] || 0;
  const yearBranchW = (BRANCH_2027[s.year.branch] || 0) * 0.35;

  let raw = 73 + REL_W[fire.k] + REL_W[earth.k] * 0.65 + branchW + yearBranchW + balW;
  raw += (hash(seed + 'score') % 5) - 2;
  const score = clamp(Math.round(raw), 64, 97);

  const areas = [
    { key:'total',  label:'총운',        icon:'✦' },
    { key:'money',  label:'재물운',      icon:'🪙' },
    { key:'love',   label:'애정·가정운', icon:'💗' },
    { key:'work',   label:'직장·학업운', icon:'📖' },
    { key:'health', label:'건강운',      icon:'🌱' }
  ].map(a => {
    let v = score;
    if (a.key !== 'total') {
      v = clamp(score + (hash(seed + a.key) % 19) - 9, 56, 99);
    }
    const text = `${AREA_OPEN[el][a.key]} ${pick(AREA_ADVICE[a.key], seed + a.key)}`;
    return { ...a, score: v, text };
  });

  const color = pick(COLORS, seed + 'color');
  const num = pick(NUMBERS, seed + 'num');
  const dir = pick(DIRECTIONS, seed + 'dir');
  const months = CAUTION_MONTHS.slice().sort((a, b) => hash(seed + a) - hash(seed + b)).slice(0, 2).sort((a, b) => parseInt(a) - parseInt(b));

  return {
    kind:'fortune',
    name: input.name || '당신',
    gender: input.gender,
    birth: input.birth,
    hourIdx: input.hourIdx,
    s,
    score,
    fire: fire.k,
    keyword: pick(KEYWORDS[fire.k], seed + 'kw'),
    elementLine: `${fire.label} 해입니다`,
    closer: CLOSER[fire.k],
    stemInfo: STEM_INFO[s.dayStem],
    areas,
    lucky: {
      color,
      number: num,
      direction: `${dir} · ${pick(['산책로','창가 자리','물 가까운 곳'], seed + 'dir2')}`,
      months: months.join(', ')
    },
    halves: HALF[fire.k],
    quarters: QUARTERS.map((q, i) => pick(q, seed + 'q' + i))
  };
}

/* ---------------- 궁합 계산 ---------------- */
function buildMatch(input) {
  const birthA = parseBirth(input.aBirth);
  const birthB = parseBirth(input.bBirth);
  const sa = saju(birthA, input.aHour);
  const sb = saju(birthB, input.bHour);
  const ea = sa.dayEl, eb = sb.dayEl;
  const type = pairType(ea, eb);
  const bp = branchPair(sa.day.branch, sb.day.branch);
  const parity = (sa.day.stem % 2) === (sb.day.stem % 2) ? 'same' : 'diff';
  const seed = `${input.aBirth}|${input.aHour === null ? 'x' : input.aHour}|${input.bBirth}|${input.bHour === null ? 'x' : input.bHour}|${input.rel}`;

  let raw = REL_BASE[input.rel]
    + ({ saengA:10, saengB:10, same:7, geukA:2, geukB:2 }[type])
    + bp.score
    + (parity === 'diff' ? 3 : -1)
    + (hash(seed + 'ms') % 7) - 3;
  const score = clamp(Math.round(raw), 65, 99);

  const synA = REL_W[FIRE_REL[ea].k] + REL_W[EARTH_REL[ea].k] * 0.65;
  const synB = REL_W[FIRE_REL[eb].k] + REL_W[EARTH_REL[eb].k] * 0.65;
  const chemi = [
    { label:'소통',   v: clamp(62 + (parity === 'diff' ? 16 : 9) + (type === 'same' ? 11 : 7) + hash(seed + 'c1') % 10, 58, 99) },
    { label:'감정',   v: clamp(66 + ({ saengA:18, saengB:18, same:14, geukA:5, geukB:5 }[type]) + hash(seed + 'c2') % 11, 58, 99) },
    { label:'현실',   v: clamp(66 + Math.round(bp.score * 1.6) + hash(seed + 'c3') % 11, 58, 99) },
    { label:'2027 시너지', v: clamp(66 + Math.round((synA + synB) * 1.25) + hash(seed + 'c4') % 9, 58, 99) }
  ];

  const names = { A: input.aName || '나', B: input.bName || '상대' };
  const fill = str => fillNames(str, names.A, names.B);

  return {
    kind:'match',
    rel: input.rel,
    names,
    births: { a: input.aBirth, b: input.bBirth },
    hours: { a: input.aHour, b: input.bHour },
    sa, sb,
    elements: { a: ea, b: eb },
    type, branchPair: bp, parity,
    score,
    title: `${EL_SHORT[ea]}(${EL_HAN[ea]})과 ${EL_SHORT[eb]}(${EL_HAN[eb]})이 만나 ${TITLE_TAIL[type]}`,
    chemi,
    plusTpl: pick2(TYPE_PLUS[type], seed + 'plus')[0],
    plus: pick2(TYPE_PLUS[type], seed + 'plus').map(fill),
    watch: pick2(TYPE_WATCH[type], seed + 'watch').map(fill),
    together: pick2(TYPE_TOGETHER[type], seed + 'toge').map(fill),
    interp: `${pick(REL_INTRO[input.rel], seed + 'intro')} ${TYPE_CLAUSE[type]}`
  };
}

function pick2(arr, seed) {
  const h = hash(seed);
  const idx = [];
  let i = h % arr.length;
  idx.push(i);
  i = (i + 1 + ((h >>> 8) % (arr.length - 1))) % arr.length;
  idx.push(i);
  return idx.map(k => arr[k]);
}

/* ---------------- 결과 렌더링 : 신년운세 ---------------- */
let ringSeq = 0;
function scoreRing(score, caption) {
  const C = 2 * Math.PI * 86;
  const off = C * (1 - score / 100);
  const uid = 'sg' + (++ringSeq);
  return `<div class="score-wrap" aria-label="점수 ${score}점">
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#a98bff"/>
          <stop offset=".55" stop-color="#e4d4ff"/>
          <stop offset="1" stop-color="#eccf9a"/>
        </linearGradient>
      </defs>
      <circle class="score-track" cx="100" cy="100" r="86"/>
      <circle class="score-bar" cx="100" cy="100" r="86" stroke="url(#${uid})"
        stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${C.toFixed(2)}"
        data-off="${off.toFixed(2)}" style="transition:stroke-dashoffset 1.3s cubic-bezier(.2,.8,.2,1)"/>
    </svg>
    <div class="score-center">
      <div class="score-num">${score}<i>점</i></div>
      <div class="score-cap">${caption || '2027 TOTAL'}</div>
    </div>
  </div>`;
}

function starsLine(score) {
  const n = clamp(Math.round(score / 20), 1, 5);
  return `<div class="stars-line" aria-hidden="true">${'★'.repeat(n)}<span class="off">${'★'.repeat(5 - n)}</span></div>`;
}

function pillarHTML(p, label) {
  if (!p) return `<div class="pillar"><div class="p-t">${label}</div><div class="p-g" style="opacity:.4">?</div><div class="p-e">모름</div></div>`;
  return `<div class="pillar">
    <div class="p-t">${label}</div>
    <div class="p-g">${STEMS[p.stem]}${BRANCHES[p.branch]}</div>
    <div class="p-e">${STEM_KO[p.stem]}${BRANCH_KO[p.branch]} · ${EL_HAN[STEM_EL[p.stem]]}${EL_HAN[BRANCH_EL[p.branch]]}</div>
  </div>`;
}

function shareHTML(kind) {
  return `<div class="share">
    <button class="share-btn primary" type="button" data-share="${kind === 'fortune' ? 'fortune' : 'match'}"><span>📸</span> 결과 카드 저장</button>
    <button class="share-btn" type="button" data-copy><span>🔗</span> 링크 복사</button>
  </div>
  <a class="shop" href="https://ctee.kr/place/ashley_t/store" target="_blank" rel="noopener noreferrer">
    <span class="sh-t">✨ 2027년 행운을 기록하는<br>굿노트 가계부 · 다이어리 구경하기</span>
    <span class="sh-d">하루의 운을 남기는 손글씨 다이어리와 스티커 — Ashley Studio</span>
    <span class="sh-go">Ashley Studio <i>→</i></span>
  </a>`;
}

function renderFortune(f) {
  const s = f.s;
  const p = f.s.pct;
  const maxEl = ELS.slice().sort((a, b) => p[b] - p[a])[0];
  const minEl = ELS.slice().sort((a, b) => p[a] - p[b])[0];

  const balRows = ELS.map(e => `
    <div class="bal-row">
      <div class="bal-name"><span class="elglyph" style="color:${EL_HEX[e]}">${EL_HAN[e]}</span> <b>${e}</b></div>
      <div class="bal-track"><div class="bal-fill" data-w="${p[e]}" style="background:linear-gradient(90deg,${EL_HEX[e]}88,${EL_HEX[e]})"></div></div>
      <div class="bal-pct">${p[e]}%</div>
    </div>`).join('');

  const areaRows = f.areas.map(a => `
    <div class="area">
      <div class="area-head">
        <div class="area-ico">${a.icon}</div>
        <h4>${a.label}</h4>
        <span class="area-score">${a.score}점</span>
      </div>
      <p>${a.text}</p>
      <div class="area-bar"><i data-w="${a.score}"></i></div>
    </div>`).join('');

  const qRows = f.quarters.map((q, i) => {
    const labels = ['1분기','2분기','3분기','4분기'];
    return `<div class="q-row"><div class="q-badge">${labels[i]}</div><p>${q}</p></div>`;
  }).join('');

  return `
    <div class="result-head">
      <h2>✦ ${esc(f.name)} 님의 2027</h2>
      <button class="reset-btn" type="button" data-reset="fortune">↺ 다시 보기</button>
    </div>

    <div class="glass card hero-card">
      <div class="hero-name"><b>${esc(f.name)}</b> 님 · ${s.yearLabel}년생 · ${BRANCH_ANIMAL[s.year.branch]}띠</div>
      <div class="hero-keyword">“${f.keyword}”</div>
      ${scoreRing(f.score, '2027 TOTAL')}
      ${starsLine(f.score)}
      <p class="hero-sub">${f.elementLine}<br><span class="nowrap">일간 <b>${STEMS[s.dayStem]}${EL_HAN[s.dayEl]}</b>의 기운으로 봤어요</span></p>
    </div>

    <div class="glass card">
      <div class="card-label"><span class="ln"></span>사주 네 기둥</div>
      <div class="pillar-row">
        ${pillarHTML(s.year, '연주')}
        ${pillarHTML(s.month, '월주')}
        ${pillarHTML(s.day, '일주')}
        ${pillarHTML(s.hour, '시주')}
      </div>
      <div class="daystem">
        <div class="daystem-ico">${STEMS[s.dayStem]}</div>
        <div>
          <h4>${STEMS[s.dayStem]}${EL_HAN[s.dayEl]} · ${f.stemInfo.name}</h4>
          <p>${f.stemInfo.desc}</p>
        </div>
      </div>
      <div class="card-label"><span class="ln"></span>오행 밸런스</div>
      <div class="bal">${balRows}</div>
      <p class="bal-note"><b>${maxEl}(${EL_HAN[maxEl]})</b> 기운이 가장 강하고 <b>${minEl}(${EL_HAN[minEl]})</b> 기운이 가장 얇아요. 강한 쪽은 밀어붙이는 힘으로, 얇은 쪽은 일부러 채워 주는 쪽으로 쓰면 2027년이 훨씬 편해집니다${s.hourUnknown ? '. 태어난 시간을 넣으면 시주까지 반영해 더 정확해져요' : ''}.</p>
    </div>

    <div class="glass card">
      <div class="card-label"><span class="ln"></span>영역별 운세</div>
      ${areaRows}
    </div>

    <div class="glass card">
      <div class="card-label"><span class="ln"></span>2027 행운 아이템</div>
      <div class="lucky">
        <div class="lucky-item">
          <div class="lk-t">행운의 컬러</div>
          <div class="lk-v with-dot"><span class="swatch" style="background:${f.lucky.color.hex}"></span>${f.lucky.color.name}</div>
        </div>
        <div class="lucky-item">
          <div class="lk-t">행운의 숫자</div>
          <div class="lk-v">${f.lucky.number}<small>${f.lucky.number}일 · ${f.lucky.number}번째 약속</small></div>
        </div>
        <div class="lucky-item">
          <div class="lk-t">행운의 방위</div>
          <div class="lk-v">${f.lucky.direction.split(' · ')[0]}<small>${f.lucky.direction.split(' · ')[1]}</small></div>
        </div>
        <div class="lucky-item">
          <div class="lk-t">주의할 달</div>
          <div class="lk-v">${f.lucky.months.replace(', ', ' · ')}<small>큰 결정은 미루기</small></div>
        </div>
      </div>
    </div>

    <div class="glass card">
      <div class="card-label"><span class="ln"></span>2027년의 흐름</div>
      <p class="flow-closer">${f.closer}</p>
      <div class="flow-half">
        <div class="half"><h5>상반기</h5><p>${f.halves.up}</p></div>
        <div class="half"><h5>하반기</h5><p>${f.halves.down}</p></div>
      </div>
      <div class="q-list">${qRows}</div>
    </div>

    ${shareHTML('fortune')}
  `;
}

/* ---------------- 결과 렌더링 : 궁합 ---------------- */
function renderMatch(m) {
  const chemiRows = m.chemi.map(c => `
    <div class="chemi-row">
      <div class="c-n">${c.label}</div>
      <div class="chemi-track"><i data-w="${c.v}"></i></div>
      <div class="c-v">${c.v}</div>
    </div>`).join('');

  const list = (arr, cls) => `<ul class="bullets ${cls}">${arr.map(t => `<li>${t}</li>`).join('')}</ul>`;

  return `
    <div class="result-head">
      <h2>✦ ${esc(m.names.A)} · ${esc(m.names.B)}의 궁합</h2>
      <button class="reset-btn" type="button" data-reset="match">↺ 다시 보기</button>
    </div>

    <div class="glass card hero-card">
      <div class="pair-line">
        <div class="pair-person">
          <div class="pp-name">${esc(m.names.A)}</div>
          <div class="pp-el">${EL_EMOJI[m.elements.a]} ${EL_SHORT[m.elements.a]}(${EL_HAN[m.elements.a]})</div>
        </div>
        <div class="pair-plus">✧</div>
        <div class="pair-person">
          <div class="pp-name">${esc(m.names.B)}</div>
          <div class="pp-el">${EL_EMOJI[m.elements.b]} ${EL_SHORT[m.elements.b]}(${EL_HAN[m.elements.b]})</div>
        </div>
      </div>
      ${scoreRing(m.score, '궁합 점수')}
      ${starsLine(m.score)}
      <p class="match-title">${m.title}</p>
    </div>

    <div class="glass card">
      <div class="card-label"><span class="ln"></span>${REL_NAME[m.rel]} · 케미 지수</div>
      <div class="chemi">${chemiRows}</div>
      <p class="bal-note">일주 지지로 보면 <b>${m.branchPair.name}</b> — ${m.branchPair.note}예요. ${m.parity === 'diff' ? '두 사람의 음양이 달라 서로에게 없는 결을 채워 줍니다.' : '두 사람의 음양이 같아 리듬은 편하지만, 한쪽이 먼저 움직여야 굴러갑니다.'}</p>
    </div>

    <div class="glass card">
      <div class="card-label"><span class="ln"></span>잘 맞는 포인트</div>
      ${list(m.plus, '')}
    </div>

    <div class="glass card">
      <div class="card-label"><span class="ln"></span>조심할 포인트</div>
      ${list(m.watch, 'warn')}
    </div>

    <div class="glass card">
      <div class="card-label"><span class="ln"></span>2027년, 함께하면 좋은 것</div>
      ${list(m.together, '')}
    </div>

    <div class="glass card">
      <div class="card-label"><span class="ln"></span>이 관계를 오래 가게 하는 법</div>
      <p class="interp">${m.interp} 2027년 정미년의 불기운은 두 사람 사이에 ${m.chemi[3].v >= 80 ? '따뜻하게' : '은근히'} 들어옵니다. 뜨거워지는 쪽이 속도를 조절하고, 다른 쪽이 신호를 보내면 한 해가 훨씬 편안합니다.</p>
    </div>

    ${shareHTML('match')}
  `;
}

/* ---------------- 카드 이미지 (Canvas) ---------------- */
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const chars = String(text).split('');
  let line = '', lines = [];
  for (const ch of chars) {
    if (ctx.measureText(line + ch).width > maxWidth && line.length) {
      lines.push(line);
      line = ch;
      if (maxLines && lines.length === maxLines) { line = ''; break; }
    } else line += ch;
  }
  if (line && (!maxLines || lines.length < maxLines)) lines.push(line);
  lines.forEach((ln, i) => ctx.fillText(ln, x, y + i * lineHeight));
  return lines.length;
}

async function drawCard(kind, d) {
  if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }

  const W = 1080, H = 1350;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const serif = '"Gowun Batang","Apple SD Gothic Neo","Nanum Myeongjo",serif';
  const sans = '"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';

  // 배경
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0b0619'); g.addColorStop(.5, '#150d2c'); g.addColorStop(1, '#0a0517');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  const glow = (x, y, r, color, alpha) => {
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, color.replace('ALPHA', alpha));
    rg.addColorStop(1, color.replace('ALPHA', '0'));
    ctx.fillStyle = rg; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  glow(230, 130, 560, 'rgba(143,107,255,ALPHA)', '.45');
  glow(900, 900, 600, 'rgba(236,207,154,ALPHA)', '.14');
  glow(540, 1320, 620, 'rgba(107,74,190,ALPHA)', '.35');

  // 별
  const seedNum = hash(JSON.stringify(d).slice(0, 400));
  const rnd = mulberry32(seedNum);
  for (let i = 0; i < 190; i++) {
    const x = rnd() * W, y = rnd() * H, r = rnd() * 1.7 + .3, a = rnd() * .7 + .15;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,252,255,${a.toFixed(2)})`; ctx.fill();
    if (r > 1.6) {
      ctx.strokeStyle = `rgba(233,220,255,${(a * .35).toFixed(2)})`; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x + 6, y);
      ctx.moveTo(x, y - 6); ctx.lineTo(x, y + 6); ctx.stroke();
    }
  }

  // 프레임
  ctx.strokeStyle = 'rgba(236,207,154,.34)'; ctx.lineWidth = 2;
  roundRect(ctx, 46, 46, W - 92, H - 92, 40); ctx.stroke();
  ctx.strokeStyle = 'rgba(201,184,255,.14)'; ctx.lineWidth = 1;
  roundRect(ctx, 62, 62, W - 124, H - 124, 30); ctx.stroke();

  // 브랜드
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(236,207,154,.92)';
  ctx.font = `500 21px ${sans}`;
  ctx.fillText('A S H L E Y   S T U D I O', W / 2, 122);
  ctx.fillStyle = 'rgba(190,178,215,.85)';
  ctx.font = `400 19px ${sans}`;
  ctx.fillText('2027 丁未年 · 붉은 양의 해', W / 2, 156);

  if (kind === 'fortune') {
    const s = d.s;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 54px ${serif}`;
    ctx.fillText('2027 신년운세', W / 2, 226);

    ctx.fillStyle = 'rgba(214,203,240,.92)';
    ctx.font = `400 28px ${sans}`;
    ctx.fillText(`${d.name} 님`, W / 2, 272);

    // 키워드
    ctx.fillStyle = '#efe6ff';
    ctx.font = `700 37px ${serif}`;
    wrapText(ctx, `“${d.keyword}”`, W / 2, 336, 800, 48, 2);

    // 링
    const ringY = 556, r = 116;
    ctx.lineWidth = 20;
    ctx.strokeStyle = 'rgba(255,255,255,.08)';
    ctx.beginPath(); ctx.arc(W / 2, ringY, r, 0, Math.PI * 2); ctx.stroke();

    const grad = ctx.createLinearGradient(W / 2 - r, ringY - r, W / 2 + r, ringY + r);
    grad.addColorStop(0, '#a98bff'); grad.addColorStop(.55, '#e4d4ff'); grad.addColorStop(1, '#eccf9a');
    ctx.strokeStyle = grad; ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(201,184,255,.7)'; ctx.shadowBlur = 26;
    ctx.beginPath();
    ctx.arc(W / 2, ringY, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (d.score / 100));
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.fillStyle = 'rgba(190,178,215,.88)';
    ctx.font = `400 20px ${sans}`;
    ctx.fillText('2 0 2 7   종 합 운 세', W / 2, ringY - 58);

    ctx.fillStyle = '#ffffff';
    ctx.font = `700 96px ${serif}`;
    ctx.fillText(String(d.score), W / 2, ringY + 22);
    ctx.fillStyle = 'rgba(200,188,228,.95)';
    ctx.font = `400 22px ${sans}`;
    ctx.fillText('100점 만점', W / 2, ringY + 62);

    // 오행 밸런스
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(236,207,154,.88)';
    ctx.font = `500 18px ${sans}`;
    ctx.fillText('오 행   밸 런 스', 240, 748);

    const by = 788, bx = 240;
    ELS.forEach((e, i) => {
      const y = by + i * 42;
      ctx.fillStyle = 'rgba(226,217,247,.9)';
      ctx.font = `500 24px ${sans}`;
      ctx.fillText(`${EL_HAN[e]} ${e}`, bx, y + 6);
      const trackX = bx + 132, trackW = 330;
      ctx.fillStyle = 'rgba(255,255,255,.08)';
      roundRect(ctx, trackX, y - 7, trackW, 14, 7); ctx.fill();
      if (s.pct[e] > 0) {
        ctx.fillStyle = EL_HEX[e];
        roundRect(ctx, trackX, y - 7, Math.max(12, trackW * (s.pct[e] / 100)), 14, 7); ctx.fill();
      }
      ctx.fillStyle = 'rgba(232,224,250,.95)';
      ctx.font = `500 22px ${sans}`;
      ctx.textAlign = 'right';
      ctx.fillText(`${s.pct[e]}%`, bx + 600, y + 6);
      ctx.textAlign = 'left';
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(190,178,215,.9)';
    ctx.font = `400 22px ${sans}`;
    ctx.fillText(`일간 ${STEMS[s.dayStem]}${EL_HAN[s.dayEl]} · ${d.stemInfo.name}`, W / 2, 1006);

    // 영역 점수 4개
    const lg0 = ctx.createLinearGradient(240, 0, 840, 0);
    lg0.addColorStop(0, 'rgba(236,207,154,0)');
    lg0.addColorStop(.5, 'rgba(236,207,154,.42)');
    lg0.addColorStop(1, 'rgba(236,207,154,0)');
    ctx.strokeStyle = lg0; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(240, 1030); ctx.lineTo(840, 1030); ctx.stroke();
    const ay = 1064, colW = 330;
    d.areas.slice(1, 5).forEach((a, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = W / 2 - 300 + col * colW, y = ay + row * 40;
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(226,217,247,.92)';
      ctx.font = `500 22px ${sans}`;
      ctx.fillText(a.label, x, y);
      ctx.fillStyle = 'rgba(236,207,154,.96)';
      ctx.font = `700 22px ${sans}`;
      ctx.textAlign = 'right';
      ctx.fillText(`${a.score}`, x + 250, y);
      ctx.textAlign = 'left';
    });

    // 행운 아이템
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(236,207,154,.9)';
    ctx.font = `500 18px ${sans}`;
    ctx.fillText('2 0 2 7   L U C K Y', W / 2, 1152);
    ctx.fillStyle = 'rgba(244,238,255,.96)';
    ctx.font = `500 24px ${sans}`;
    ctx.fillText(`${d.lucky.color.name} · ${d.lucky.number} · ${d.lucky.direction.split(' · ')[0]} · ${d.lucky.months} 주의`, W / 2, 1188);

    ctx.fillStyle = 'rgba(180,168,206,.85)';
    ctx.font = `400 21px ${sans}`;
    ctx.fillText('행운을 기록하는 2027 다이어리 · ctee.kr/place/ashley_t/store', W / 2, 1248);
    ctx.fillStyle = 'rgba(236,207,154,.8)';
    ctx.font = `500 19px ${sans}`;
    ctx.fillText('A S H L E Y   S T U D I O', W / 2, 1280);
    return c.toDataURL('image/png');
  }

  /* ---- 궁합 카드 ---- */
  ctx.fillStyle = '#ffffff';
  ctx.font = `700 52px ${serif}`;
  ctx.fillText('우리 궁합', W / 2, 234);

  ctx.fillStyle = 'rgba(214,203,240,.92)';
  ctx.font = `400 29px ${sans}`;
  ctx.fillText(`${d.names.A}  ✧  ${d.names.B}`, W / 2, 288);
  ctx.fillStyle = 'rgba(180,168,206,.9)';
  ctx.font = `400 23px ${sans}`;
  ctx.fillText(REL_NAME[d.rel], W / 2, 324);

  const ringY = 520;
  const r = 124;
  ctx.lineWidth = 22;
  ctx.strokeStyle = 'rgba(255,255,255,.08)';
  ctx.beginPath(); ctx.arc(W / 2, ringY, r, 0, Math.PI * 2); ctx.stroke();
  const grad2 = ctx.createLinearGradient(W / 2 - r, ringY - r, W / 2 + r, ringY + r);
  grad2.addColorStop(0, '#a98bff'); grad2.addColorStop(.55, '#e4d4ff'); grad2.addColorStop(1, '#eccf9a');
  ctx.strokeStyle = grad2; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(201,184,255,.7)'; ctx.shadowBlur = 26;
  ctx.beginPath();
  ctx.arc(W / 2, ringY, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (d.score / 100));
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffffff';
  ctx.font = `700 104px ${serif}`;
  ctx.fillText(String(d.score), W / 2, ringY + 24);
  ctx.fillStyle = 'rgba(200,188,228,.95)';
  ctx.font = `400 28px ${sans}`;
  ctx.fillText('궁합 점수', W / 2, ringY + 72);

  // 제목
  ctx.fillStyle = '#f2eaff';
  ctx.font = `700 34px ${serif}`;
  wrapText(ctx, d.title, W / 2, ringY + 176, 800, 48, 3);

  // 케미
  let cy = ringY + 286;
  const cx = W / 2 - 300;
  d.chemi.forEach((c2, i) => {
    const y = cy + i * 56;
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(226,217,247,.92)';
    ctx.font = `500 24px ${sans}`;
    ctx.fillText(c2.label, cx, y + 8);
    ctx.fillStyle = 'rgba(255,255,255,.08)';
    roundRect(ctx, cx + 190, y - 8, 330, 16, 8); ctx.fill();
    const gg = ctx.createLinearGradient(cx + 190, 0, cx + 520, 0);
    gg.addColorStop(0, '#8f6bff'); gg.addColorStop(1, '#eccf9a');
    ctx.fillStyle = gg;
    roundRect(ctx, cx + 190, y - 8, Math.max(10, 330 * (c2.v / 100)), 16, 8); ctx.fill();
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(236,207,154,.96)';
    ctx.font = `700 24px ${sans}`;
    ctx.fillText(String(c2.v), cx + 600, y + 8);
    ctx.textAlign = 'left';
  });

  // 한 줄 요약
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(214,203,240,.92)';
  ctx.font = `400 24px ${sans}`;
  wrapText(ctx, fillNames(d.plusTpl, d.names.A, d.names.B, false), W / 2, cy + 268, 800, 38, 3);

  ctx.fillStyle = 'rgba(190,178,215,.8)';
  ctx.font = `400 21px ${sans}`;
  const lg1 = ctx.createLinearGradient(240, 0, 840, 0);
  lg1.addColorStop(0, 'rgba(236,207,154,0)');
  lg1.addColorStop(.5, 'rgba(236,207,154,.4)');
  lg1.addColorStop(1, 'rgba(236,207,154,0)');
  ctx.strokeStyle = lg1; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(240, cy + 330); ctx.lineTo(840, cy + 330); ctx.stroke();
  ctx.fillText(`일주 지지 ${d.branchPair.name} · ${d.branchPair.note}`, W / 2, cy + 376);

  ctx.fillStyle = 'rgba(180,168,206,.85)';
  ctx.font = `400 22px ${sans}`;
  ctx.fillText('2027 정미년 · 우리 사이의 결 · ctee.kr/place/ashley_t/store', W / 2, H - 96);
  ctx.fillStyle = 'rgba(236,207,154,.8)';
  ctx.font = `500 20px ${sans}`;
  ctx.fillText('ASHLEY STUDIO', W / 2, H - 62);
  return c.toDataURL('image/png');
}

/* ---------------- UI ---------------- */
const $ = sel => document.querySelector(sel);
let lastFortune = null;
let lastMatch = null;

function fillHourSelect(sel) {
  sel.innerHTML = `<option value="">모름 (시간 없이 보기)</option>` +
    HOURS.map(h => `<option value="${h.i}">${h.label}</option>`).join('');
}

/* ---------- 생년월일: 년 / 월 / 일 ---------- */
function daysInMonth(y, m) { return new Date(y, m, 0).getDate(); }

function initBirth(container) {
  const ySel = container.querySelector('[data-part="y"]');
  const mSel = container.querySelector('[data-part="m"]');
  const dSel = container.querySelector('[data-part="d"]');

  let years = '';
  for (let y = 2026; y >= 1930; y--) years += `<option value="${y}">${y}년</option>`;
  ySel.innerHTML = '<option value="">년</option>' + years;
  mSel.innerHTML = '<option value="">월</option>' +
    Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1}월</option>`).join('');

  const refreshDays = keepValue => {
    const y = +ySel.value || 2000, m = +mSel.value || 1;
    const prev = keepValue ? dSel.value : '';
    const max = daysInMonth(y, m);
    dSel.innerHTML = '<option value="">일</option>' +
      Array.from({ length: max }, (_, i) => `<option value="${i + 1}">${i + 1}일</option>`).join('');
    if (prev && +prev <= max) dSel.value = prev;
  };
  ySel.addEventListener('change', () => refreshDays(true));
  mSel.addEventListener('change', () => refreshDays(true));
  refreshDays(false);
  container._refresh = refreshDays;
}

function readBirthFrom(container) {
  const y = container.querySelector('[data-part="y"]').value;
  const m = container.querySelector('[data-part="m"]').value;
  const d = container.querySelector('[data-part="d"]').value;
  if (!y || !m || !d) return '';
  const pad = n => String(n).padStart(2, '0');
  return `${y}-${pad(m)}-${pad(d)}`;
}

function setBirthTo(container, ymd) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd || '');
  if (!m) return;
  container.querySelector('[data-part="y"]').value = String(+m[1]);
  container.querySelector('[data-part="m"]').value = String(+m[2]);
  if (container._refresh) container._refresh(true);
  container.querySelector('[data-part="d"]').value = String(+m[3]);
}

function initStars() {
  const wrap = $('#starfield');
  const rnd = mulberry32(20271231);
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 70; i++) {
    const d = document.createElement('div');
    d.className = 'star' + (i % 9 === 0 ? ' big' : '');
    d.style.left = (rnd() * 100).toFixed(2) + '%';
    d.style.top = (rnd() * 100).toFixed(2) + '%';
    d.style.setProperty('--dur', (2.6 + rnd() * 4.5).toFixed(1) + 's');
    d.style.setProperty('--delay', (rnd() * 5).toFixed(1) + 's');
    d.style.opacity = (.2 + rnd() * .6).toFixed(2);
    frag.appendChild(d);
  }
  wrap.appendChild(frag);
}

function switchTab(name) {
  document.querySelectorAll('.tab').forEach(t => {
    const on = t.dataset.panel === name;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + name));
}

function animateBars(root) {
  requestAnimationFrame(() => {
    root.querySelectorAll('[data-w]').forEach(el => {
      const w = el.dataset.w;
      if (el.classList.contains('bal-fill') || el.classList.contains('chemi-track')) el.style.width = w + '%';
      else if (el.tagName === 'I') el.style.width = w + '%';
    });
    const bar = root.querySelector('.score-bar');
    if (bar) setTimeout(() => { bar.style.strokeDashoffset = bar.dataset.off; }, 60);
  });
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2200);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e2) { return false; }
  }
}

function shareURL(kind, data) {
  const p = new URLSearchParams();
  if (kind === 'fortune') {
    p.set('t', 'f');
    if (data.name !== '당신') p.set('n', data.name);
    p.set('b', data.birth);
    if (data.hourIdx !== null) p.set('h', String(data.hourIdx));
    p.set('g', data.gender);
  } else {
    p.set('t', 'm');
    if (data.names.A !== '나') p.set('an', data.names.A);
    if (data.names.B !== '상대') p.set('bn', data.names.B);
    p.set('ab', data.births.a);
    p.set('bb', data.births.b);
    if (data.hours.a !== null) p.set('ah', String(data.hours.a));
    if (data.hours.b !== null) p.set('bh', String(data.hours.b));
    p.set('r', data.rel);
  }
  return location.origin + location.pathname + '?' + p.toString();
}

function showImage(dataUrl, filename) {
  const t = $('#toast');
  if (t) { t.classList.remove('show'); clearTimeout(toast._t); }
  const modal = $('#modal');
  $('#modal-img').src = dataUrl;
  const a = $('#modal-dl');
  a.href = dataUrl;
  a.download = filename;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  $('#modal').hidden = true;
  $('#modal-img').removeAttribute('src');
  document.body.style.overflow = '';
}

async function openCard(kind) {
  const d = kind === 'fortune' ? lastFortune : lastMatch;
  if (!d) return;
  toast('카드를 만드는 중이에요…');
  try {
    const url = await drawCard(kind, d);
    showImage(url, kind === 'fortune' ? 'ashley-2027-fortune.png' : 'ashley-2027-match.png');
  } catch (e) {
    console.error(e);
    toast('카드를 만들지 못했어요. 잠시 뒤 다시 시도해 주세요.');
  }
}

function readFortuneForm() {
  const name = $('#f-name').value.trim();
  const birth = readBirthFrom(document.querySelector('[data-birth="f"]'));
  const hourVal = $('#f-hour').value;
  const gender = document.querySelector('#f-gender .seg-btn.active').dataset.gender;
  const err = $('#f-error');
  if (!parseBirth(birth)) {
    err.textContent = '생년월일의 년·월·일을 모두 선택해 주세요.';
    err.hidden = false;
    return null;
  }
  err.hidden = true;
  return {
    name,
    birth,
    hourIdx: hourVal === '' ? null : Number(hourVal),
    gender
  };
}

function readMatchForm() {
  const aName = $('#a-name').value.trim();
  const bName = $('#b-name').value.trim();
  const aBirth = readBirthFrom(document.querySelector('[data-birth="a"]'));
  const bBirth = readBirthFrom(document.querySelector('[data-birth="b"]'));
  const aHour = $('#a-hour').value;
  const bHour = $('#b-hour').value;
  const rel = document.querySelector('#m-rel .seg-btn.active').dataset.rel;
  const err = $('#m-error');
  if (!parseBirth(aBirth) || !parseBirth(bBirth)) {
    err.textContent = '두 사람 모두 년·월·일을 선택해 주세요.';
    err.hidden = false;
    return null;
  }
  err.hidden = true;
  return {
    aName, bName, aBirth, bBirth,
    aHour: aHour === '' ? null : Number(aHour),
    bHour: bHour === '' ? null : Number(bHour),
    rel
  };
}

function submitFortune(keepUrl) {
  const input = readFortuneForm();
  if (!input) return;
  const f = buildFortune(input);
  lastFortune = f;
  const out = $('#out-fortune');
  out.innerHTML = renderFortune(f);
  out.hidden = false;
  $('#form-fortune').classList.add('is-hidden');
  animateBars(out);
  if (!keepUrl) {
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
  }
  out.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function submitMatch(keepUrl) {
  const input = readMatchForm();
  if (!input) return;
  const m = buildMatch(input);
  lastMatch = m;
  const out = $('#out-match');
  out.innerHTML = renderMatch(m);
  out.hidden = false;
  $('#form-match').classList.add('is-hidden');
  animateBars(out);
  if (!keepUrl) {
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
  }
  out.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------------- 이벤트 ---------------- */
function init() {
  initStars();
  fillHourSelect($('#f-hour'));
  fillHourSelect($('#a-hour'));
  fillHourSelect($('#b-hour'));
  document.querySelectorAll('[data-birth]').forEach(initBirth);

  // 탭
  document.querySelectorAll('.tab').forEach(t => {
    t.addEventListener('click', () => switchTab(t.dataset.panel));
  });

  // 성별 / 관계 칩
  document.querySelectorAll('.seg').forEach(seg => {
    seg.addEventListener('click', e => {
      const btn = e.target.closest('.seg-btn');
      if (!btn || !seg.contains(btn)) return;
      seg.querySelectorAll('.seg-btn').forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
    });
  });

  $('#form-fortune').addEventListener('submit', e => { e.preventDefault(); submitFortune(false); });
  $('#form-match').addEventListener('submit', e => { e.preventDefault(); submitMatch(false); });

  // 결과 내 동작 (위임)
  document.addEventListener('click', e => {
    const shareBtn = e.target.closest('[data-share]');
    if (shareBtn) { openCard(shareBtn.dataset.share); return; }

    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      const active = document.querySelector('.panel.active').id;
      const kind = active === 'panel-match' ? 'match' : 'fortune';
      const d = kind === 'fortune' ? lastFortune : lastMatch;
      if (!d) return;
      copyText(shareURL(kind, d)).then(ok => {
        toast(ok ? '링크를 복사했어요 ✨ 친구에게 보내 보세요' : '링크 복사가 막혔어요. 주소창의 주소를 복사해 주세요');
      });
      return;
    }

    const reset = e.target.closest('[data-reset]');
    if (reset) {
      if (reset.dataset.reset === 'fortune') {
        $('#out-fortune').hidden = true; $('#out-fortune').innerHTML = '';
        $('#form-fortune').classList.remove('is-hidden');
      } else {
        $('#out-match').hidden = true; $('#out-match').innerHTML = '';
        $('#form-match').classList.remove('is-hidden');
      }
      document.querySelector('.panel.active').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (e.target.closest('[data-close]')) { closeModal(); return; }
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });

  // 공유 링크로 들어온 경우
  const q = new URLSearchParams(location.search);
  const t = q.get('t');
  if (t === 'f' && parseBirth(q.get('b'))) {
    $('#f-name').value = q.get('n') || '';
    setBirthTo(document.querySelector('[data-birth="f"]'), q.get('b'));
    $('#f-hour').value = q.get('h') || '';
    const g = q.get('g') === 'm' ? 'm' : 'f';
    document.querySelectorAll('#f-gender .seg-btn').forEach(b => {
      const on = b.dataset.gender === g;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    switchTab('fortune');
    submitFortune(true);
  } else if (t === 'm' && parseBirth(q.get('ab')) && parseBirth(q.get('bb'))) {
    $('#a-name').value = q.get('an') || '';
    $('#b-name').value = q.get('bn') || '';
    setBirthTo(document.querySelector('[data-birth="a"]'), q.get('ab'));
    setBirthTo(document.querySelector('[data-birth="b"]'), q.get('bb'));
    $('#a-hour').value = q.get('ah') || '';
    $('#b-hour').value = q.get('bh') || '';
    const rel = q.get('r');
    if (rel) {
      document.querySelectorAll('#m-rel .seg-btn').forEach(b => {
        const on = b.dataset.rel === rel;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    switchTab('match');
    submitMatch(true);
  }
}

document.addEventListener('DOMContentLoaded', init);
