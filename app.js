'use strict';

const DEFAULT_FONT = '"Songti SC", "STSong", "SimSun", "Noto Serif SC", serif';
const DB_NAME = 'yuyin-private';
const DB_STORE = 'state';
const DB_KEY = 'app';
const LS_KEY = 'yuyin-private-state';
const APP_VERSION = 3;

const BUILTIN_SOUNDS = [
  { id: 'soft', name: '轻响', kind: 'tone', freq: 520, type: 'sine', duration: 0.075, gain: 0.045 },
  { id: 'drop', name: '水滴', kind: 'tone', freq: 880, type: 'sine', duration: 0.14, gain: 0.035, drop: true },
  { id: 'wood', name: '木', kind: 'tone', freq: 230, type: 'triangle', duration: 0.09, gain: 0.05 },
];

const ICONS = {
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  more: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 14-7-4 14-3.5-5.5L5 12Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M8 7l.7 12h6.6L16 7M10 10.5v5M14 10.5v5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 19 3.5-.8L19 7.7 16.3 5 5.8 15.5 5 19ZM14.8 6.5l2.7 2.7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  folder: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5h6l2 2h9v9.5a1.5 1.5 0 0 1-1.5 1.5h-14A1.5 1.5 0 0 1 3.5 19V7.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M3.5 7.5V5.8A1.3 1.3 0 0 1 4.8 4.5h4.4l2 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  block: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m6.8 17.2 10.4-10.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5.5 12.5 4.2 4.2 8.8-9.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m15 15 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M8 11l4 4 4-4M5 19h14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  upload: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V5M8 9l4-4 4 4M5 19h14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  reset: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8V4m0 0h4M5 4l3 3a7.5 7.5 0 1 1-1.2 9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  image: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="9" cy="10" r="1.5" fill="currentColor"/><path d="m5.5 17 4.5-4.5 3 3 2-2 3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 6.5 18 12l-9.5 5.5v-11Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 5 2 6 2 6h-15s2-1 2-6ZM10 19h4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5 20c.8-4 3.2-6 7-6s6.2 2 7 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  card: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="6" width="14" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 10h8M8 14h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="9" cy="7" r="2" fill="var(--surface)" stroke="currentColor" stroke-width="1.7"/><circle cx="15" cy="12" r="2" fill="var(--surface)" stroke="currentColor" stroke-width="1.7"/><circle cx="11" cy="17" r="2" fill="var(--surface)" stroke="currentColor" stroke-width="1.7"/></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5 7.5 7.5 0 1 0 19 14.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  auto: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 4.5v15" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 4.5a7.5 7.5 0 0 1 0 15Z" fill="currentColor" opacity=".3"/></svg>',
  camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 8.5h3l1.3-2h6.4l1.3 2h3v10h-15v-10Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
  quote: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11c0-3 1.5-5 4-6M7 11h4v6H5v-6h2ZM17 11c0-3 1.5-5 4-6M17 11h4v6h-6v-6h2Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17V7l9-2v10" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="7" cy="17" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="16" cy="15" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
  move: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h6l1.5 2H20v9H4V7Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m10 13 4 0m-2-2 2 2-2 2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

const els = {
  phone: document.getElementById('phone'),
  splash: document.getElementById('splash'),
  home: document.getElementById('homeScreen'),
  homeDate: document.getElementById('homeDate'),
  homeTime: document.getElementById('homeTime'),
  quickTheme: document.getElementById('quickTheme'),
  quickThemeIcon: document.getElementById('quickThemeIcon'),
  chatIdentity: document.getElementById('chatIdentity'),
  chatWall: document.getElementById('chatWall'),
  chatMessages: document.getElementById('chatMessages'),
  chatMenuBtn: document.getElementById('chatMenuBtn'),
  composer: document.getElementById('composer'),
  chatInput: document.getElementById('chatInput'),
  talkBtn: document.getElementById('talkBtn'),
  stickerBtn: document.getElementById('stickerBtn'),
  doodleBtn: document.getElementById('doodleBtn'),
  cardSearch: document.getElementById('cardSearch'),
  cardChips: document.getElementById('cardChips'),
  cardSort: document.getElementById('cardSort'),
  cardCount: document.getElementById('cardCount'),
  cardList: document.getElementById('cardList'),
  cardAddBtn: document.getElementById('cardAddBtn'),
  cardMoreBtn: document.getElementById('cardMoreBtn'),
  manageBtn: document.getElementById('manageBtn'),
  bulkBar: document.getElementById('bulkBar'),
  bulkCount: document.getElementById('bulkCount'),
  surveyBody: document.getElementById('surveyBody'),
  surveyAddBtn: document.getElementById('surveyAddBtn'),
  surveyMoreBtn: document.getElementById('surveyMoreBtn'),
  recordBody: document.getElementById('recordBody'),
  recordMoreBtn: document.getElementById('recordMoreBtn'),
  letterBody: document.getElementById('letterBody'),
  letterComposeBtn: document.getElementById('letterComposeBtn'),
  letterMoreBtn: document.getElementById('letterMoreBtn'),
  imageAddBtn: document.getElementById('imageAddBtn'),
  imageMoreBtn: document.getElementById('imageMoreBtn'),
  imageBody: document.getElementById('imageBody'),
  profileBody: document.getElementById('profileBody'),
  settingsBody: document.getElementById('settingsBody'),
  modalRoot: document.getElementById('modalRoot'),
  toast: document.getElementById('toast'),
};

const ui = {
  screen: 'home',
  cardSearch: '',
  cardCategory: 'all',
  cardSort: 'new',
  manageMode: false,
  selectedCards: new Set(),
  revealedMeta: new Set(),
  typing: false,
  longPressUntil: 0,
  surveyTab: 'library',
  surveySearch: '',
  recordDate: '',
  letterFilter: 'all',
  letterSearch: '',
  imageSection: 'mine',
};

let state = createDefaultState();
let dbPromise = null;
let saveTimer = null;
let clockTimer = null;
let schedulerTimer = null;
let toastTimer = null;
let modalCloseTimer = null;
let replyPending = false;
let replyTimer = null;
let sequenceTimers = [];
let audioContext = null;
let customFontLink = null;

function uid(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function clampNumber(value, min, max, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

function randomInt(min, max) {
  const low = Math.ceil(Math.min(min, max));
  const high = Math.floor(Math.max(min, max));
  return Math.floor(Math.random() * (high - low + 1)) + low;
}

function randomChance(percent) {
  return Math.random() * 100 < clampNumber(percent, 0, 100, 0);
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[char]));
}

function normalizeForCompare(value) {
  return String(value ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
}

function pickBoolean(value, fallback) {
  return typeof value === 'boolean' ? value : fallback;
}

function defaultQuestionnaires() {
  const now = Date.now();
  return [{
    id: uid('survey'),
    title: '今天的心情',
    desc: '随便聊聊此刻的感受。',
    createdAt: now,
    updatedAt: now,
    questions: [
      { id: uid('q'), type: 'single', title: '今天过得怎么样？', options: ['很好', '还不错', '有点累', '想安静一会'] },
      { id: uid('q'), type: 'multi', title: '今天做了什么？', options: ['散步', '看书', '听歌', '发呆'] },
      { id: uid('q'), type: 'text', title: '有什么想对我说的？', options: [] },
    ],
  }];
}

function defaultLetterTemplates() {
  const now = Date.now();
  const categoryId = uid('lcat');
  return {
    categories: [{ id: categoryId, name: '来信', blocked: false, createdAt: now }],
    items: [
      { id: uid('lt'), text: '今天路过我们常去的那家店，忽然想起你。', categoryId, blocked: false, createdAt: now + 1 },
      { id: uid('lt'), text: '最近还好吗？不必急着回信，我只是想告诉你，我这边一切都好。', categoryId, blocked: false, createdAt: now + 2 },
      { id: uid('lt'), text: '夜里下了很久的雨，我听着雨声，把想说的话写进了这封信里。', categoryId, blocked: false, createdAt: now + 3 },
      { id: uid('lt'), text: '见字如面。愿你今天也有一件小小的、值得高兴的事。', categoryId, blocked: false, createdAt: now + 4 },
    ],
  };
}

function defaultPatCopies() {
  const now = Date.now();
  return [
    { id: uid('pat'), text: '{me} 拍了拍 {them}', createdAt: now },
    { id: uid('pat'), text: '{me} 轻轻拍了拍 {them} 的头', createdAt: now + 1 },
    { id: uid('pat'), text: '{me} 戳了戳 {them}', createdAt: now + 2 },
    { id: uid('pat'), text: '{me} 拍了拍 {them} 的肩膀说“在呢”', createdAt: now + 3 },
    { id: uid('pat'), text: '{me} 悄悄拍了拍 {them}', createdAt: now + 4 },
  ];
}

function defaultMoodOptions() {
  return ['平静', '开心', '有点累', '想你', '放空', '晚安'];
}

function createDefaultState() {
  const now = Date.now();
  const dailyId = uid('cat');
  const patCopies = defaultPatCopies();
  return {
    version: APP_VERSION,
    settings: {
      theme: 'auto',
      fontSize: 16,
      fontFamily: DEFAULT_FONT,
      fontUrl: '',
      bubbleCss: '',
      chatBackground: null,
      replyMin: 2,
      replyMax: 6,
      proactiveEnabled: false,
      proactiveMin: 10,
      proactiveMax: 30,
      readNoReply: false,
      readNoReplyChance: 30,
      quoteEnabled: true,
      consecutiveEnabled: false,
      notifications: false,
      showTime: false,
      showRead: true,
      readLabel: '已读',
      readStyle: 'muted',
      typingText: '正在输入',
      soundEnabled: true,
      randomSound: false,
      selectedSoundId: 'soft',
      showName: true,
      showAvatar: true,
      stickerChance: 18,
      stickerRandomEnabled: true,
      surveyDelayMin: 4,
      surveyDelayMax: 12,
      surveyAnswerChance: 85,
      surveyStrategy: 'random',
      recordAutoEnabled: false,
      recordAutoSource: 'random',
      letterReplyEnabled: true,
      letterReplyMin: 10,
      letterReplyMax: 45,
      letterReplyUnit: 'minutes',
      letterProactiveEnabled: false,
      letterProactiveMode: 'interval',
      letterProactiveMin: 2,
      letterProactiveMax: 6,
      letterProactiveUnit: 'hours',
      letterDailyChance: 35,
      letterContentSource: 'mix',
      letterNotify: true,
      patProactiveEnabled: false,
      patProactiveChance: 30,
      patCopyMode: 'random',
      patFixedCopyId: patCopies[0].id,
      doodleEnabled: true,
      doodleChance: 22,
      imageAutoEnabled: false,
      imageAutoChance: 35,
    },
    profile: {
      contactName: '林',
      myName: '我',
      contactAvatar: null,
      myAvatar: null,
    },
    cards: {
      categories: [{ id: dailyId, name: '日常', blocked: false, createdAt: now }],
      items: [
        { id: uid('card'), text: '嗯，我在。', categoryId: dailyId, blocked: false, createdAt: now + 1 },
        { id: uid('card'), text: '你继续说，我听着。', categoryId: dailyId, blocked: false, createdAt: now + 2 },
        { id: uid('card'), text: '今天怎么样？', categoryId: dailyId, blocked: false, createdAt: now + 3 },
        { id: uid('card'), text: '刚刚想到你了。', categoryId: dailyId, blocked: false, createdAt: now + 4 },
        { id: uid('card'), text: '好，听你的。', categoryId: dailyId, blocked: false, createdAt: now + 5 },
        { id: uid('card'), text: '晚安。', categoryId: dailyId, blocked: false, createdAt: now + 6 },
      ],
    },
    messages: [],
    sounds: [],
    stickers: { mine: [], theirs: [] },
    images: { mine: [], theirs: [] },
    nicknames: { mine: [], theirs: [] },
    moodOptions: defaultMoodOptions(),
    patCopies,
    questionnaires: defaultQuestionnaires(),
    questionnaireResults: [],
    records: [],
    letters: [],
    letterTemplates: defaultLetterTemplates(),
    letterTasks: [],
    runtime: {
      nextProactiveAt: null,
      nextLetterProactiveAt: null,
      lastLetterDailyKey: '',
      lastRecordAutoKey: '',
    },
  };
}

function normalizeDateValue(value) {
  const match = String(value || '').match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (!match) return '';
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return '';
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function isImageData(value, allowAnyImage = false) {
  if (typeof value !== 'string' || !value.startsWith('data:image/')) return false;
  return allowAnyImage ? /^data:image\/[a-z0-9.+-]+(;[a-z0-9=._-]+)*,/i.test(value) : true;
}

function normalizeStickerList(raw) {
  const seen = new Set();
  return Array.isArray(raw)
    ? raw
        .filter((sticker) => sticker && typeof sticker === 'object' && isImageData(sticker.data))
        .map((sticker, index) => {
          let id = typeof sticker.id === 'string' && sticker.id ? sticker.id : uid('sticker');
          if (seen.has(id)) id = uid('sticker');
          seen.add(id);
          return {
            id,
            name: typeof sticker.name === 'string' && sticker.name.trim() ? sticker.name.trim() : `表情 ${index + 1}`,
            data: sticker.data,
            createdAt: clampNumber(sticker.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
          };
        })
    : [];
}

function normalizeStickers(raw) {
  if (Array.isArray(raw)) {
    // Legacy single library: keep it usable on both sides.
    return { mine: normalizeStickerList(raw), theirs: normalizeStickerList(raw) };
  }
  const source = raw && typeof raw === 'object' ? raw : {};
  return { mine: normalizeStickerList(source.mine), theirs: normalizeStickerList(source.theirs) };
}

function normalizeImageLibrary(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const normalizeSide = (list) => {
    const seen = new Set();
    return Array.isArray(list)
      ? list
          .filter((image) => image && typeof image === 'object' && isImageData(image.data))
          .map((image, index) => {
            let id = typeof image.id === 'string' && image.id ? image.id : uid('img');
            if (seen.has(id)) id = uid('img');
            seen.add(id);
            return {
              id,
              data: image.data,
              createdAt: clampNumber(image.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
            };
          })
      : [];
  };
  return { mine: normalizeSide(source.mine), theirs: normalizeSide(source.theirs) };
}

function normalizeNicknames(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const normalizeSide = (list) => {
    const seen = new Set();
    const result = [];
    if (!Array.isArray(list)) return result;
    for (const item of list) {
      const text = String(item ?? '').trim().slice(0, 30);
      if (!text || seen.has(text)) continue;
      seen.add(text);
      result.push(text);
      if (result.length >= 60) break;
    }
    return result;
  };
  return { mine: normalizeSide(source.mine), theirs: normalizeSide(source.theirs) };
}

function normalizeMoodOptions(raw) {
  const seen = new Set();
  const result = [];
  if (Array.isArray(raw)) {
    for (const item of raw) {
      const text = String(item ?? '').trim().slice(0, 12);
      if (!text || seen.has(text)) continue;
      seen.add(text);
      result.push(text);
      if (result.length >= 24) break;
    }
  }
  return result.length ? result : defaultMoodOptions();
}

function normalizePatCopies(raw) {
  const seen = new Set();
  const result = [];
  if (Array.isArray(raw)) {
    for (const [index, item] of raw.entries()) {
      const source = item && typeof item === 'object' ? item : { text: item };
      const text = typeof source.text === 'string' ? source.text.trim().slice(0, 80) : '';
      if (!text) continue;
      let id = typeof source.id === 'string' && source.id ? source.id : uid('pat');
      if (seen.has(id)) id = uid('pat');
      seen.add(id);
      result.push({
        id,
        text,
        createdAt: clampNumber(source.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
      });
      if (result.length >= 80) break;
    }
  }
  return result.length ? result : defaultPatCopies();
}

function normalizeQuestionList(raw) {
  const seen = new Set();
  return Array.isArray(raw)
    ? raw
        .filter((question) => question && typeof question === 'object')
        .map((question, index) => {
          let id = typeof question.id === 'string' && question.id ? question.id : uid('q');
          if (seen.has(id)) id = uid('q');
          seen.add(id);
          const type = ['single', 'multi', 'text'].includes(question.type) ? question.type : 'single';
          const options = Array.isArray(question.options)
            ? question.options.filter((option) => typeof option === 'string' && option.trim()).map((option) => option.trim())
            : [];
          return {
            id,
            type,
            title: typeof question.title === 'string' && question.title.trim() ? question.title.trim() : `问题 ${index + 1}`,
            options,
          };
        })
    : [];
}

function normalizeAnswerValue(question, value) {
  if (!question) return null;
  if (question.type === 'multi') {
    if (!Array.isArray(value)) return [];
    const allowed = new Set(question.options);
    return value.filter((item) => typeof item === 'string' && item && (!allowed.size || allowed.has(item)));
  }
  if (question.type === 'single') return typeof value === 'string' ? value : '';
  return typeof value === 'string' ? value : '';
}

function normalizeAnswerMap(raw, questions) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const answers = {};
  for (const question of questions) {
    const value = normalizeAnswerValue(question, source[question.id]);
    if (question.type === 'multi') {
      if (value.length) answers[question.id] = value;
    } else if (typeof value === 'string' && value.trim()) {
      answers[question.id] = value;
    }
  }
  return answers;
}

function isAnswerMapComplete(answers, questions) {
  if (!questions.length) return false;
  return questions.every((question) => {
    const value = answers && answers[question.id];
    if (question.type === 'multi') return Array.isArray(value) && value.length > 0;
    return typeof value === 'string' && value.trim().length > 0;
  });
}

function normalizeSurveyMessage(raw, fallbackTs) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const questions = normalizeQuestionList(source.questions);
  if (!questions.length) return null;
  const myAnswers = normalizeAnswerMap(source.myAnswers, questions);
  const theirAnswers = normalizeAnswerMap(source.theirAnswers, questions);
  return {
    surveyId: typeof source.surveyId === 'string' ? source.surveyId : '',
    title: typeof source.title === 'string' && source.title.trim() ? source.title.trim() : '问卷',
    desc: typeof source.desc === 'string' ? source.desc : '',
    questions,
    myAnswers,
    theirAnswers,
    theirDone: pickBoolean(source.theirDone, isAnswerMapComplete(theirAnswers, questions)),
    dueAt: clampNumber(source.dueAt, 0, Number.MAX_SAFE_INTEGER, Number(fallbackTs) + 5000),
    resultId: typeof source.resultId === 'string' ? source.resultId : '',
  };
}

function normalizeQuestionnaires(raw) {
  const seen = new Set();
  return Array.isArray(raw)
    ? raw
        .filter((survey) => survey && typeof survey === 'object')
        .map((survey, index) => {
          let id = typeof survey.id === 'string' && survey.id ? survey.id : uid('survey');
          if (seen.has(id)) id = uid('survey');
          seen.add(id);
          return {
            id,
            title: typeof survey.title === 'string' && survey.title.trim() ? survey.title.trim() : '未命名问卷',
            desc: typeof survey.desc === 'string' ? survey.desc : '',
            questions: normalizeQuestionList(survey.questions),
            createdAt: clampNumber(survey.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
            updatedAt: clampNumber(survey.updatedAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
          };
        })
        .filter((survey) => survey.questions.length)
    : [];
}

function normalizeSurveyResults(raw) {
  const seen = new Set();
  return Array.isArray(raw)
    ? raw
        .filter((result) => result && typeof result === 'object')
        .map((result, index) => {
          let id = typeof result.id === 'string' && result.id ? result.id : uid('result');
          if (seen.has(id)) id = uid('result');
          seen.add(id);
          const questions = normalizeQuestionList(result.questions);
          return {
            id,
            surveyId: typeof result.surveyId === 'string' ? result.surveyId : '',
            title: typeof result.title === 'string' && result.title.trim() ? result.title.trim() : '问卷结果',
            questions,
            myAnswers: normalizeAnswerMap(result.myAnswers, questions),
            theirAnswers: normalizeAnswerMap(result.theirAnswers, questions),
            createdAt: clampNumber(result.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
          };
        })
        .filter((result) => result.questions.length)
    : [];
}

function normalizeRecords(raw) {
  const byDate = new Map();
  if (Array.isArray(raw)) {
    for (const [index, record] of raw.entries()) {
      if (!record || typeof record !== 'object') continue;
      const date = normalizeDateValue(record.date);
      if (!date) continue;
      const mine = typeof record.mine === 'string' ? record.mine : '';
      const theirs = typeof record.theirs === 'string' ? record.theirs : '';
      if (!mine.trim() && !theirs.trim()) continue;
      const item = {
        id: typeof record.id === 'string' && record.id ? record.id : uid('record'),
        date,
        mine,
        theirs,
        myMood: typeof record.myMood === 'string' ? record.myMood.trim().slice(0, 12) : '',
        theirMood: typeof record.theirMood === 'string' ? record.theirMood.trim().slice(0, 12) : '',
        createdAt: clampNumber(record.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
        updatedAt: clampNumber(record.updatedAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
      };
      const existing = byDate.get(date);
      if (!existing || item.updatedAt > existing.updatedAt) byDate.set(date, item);
    }
  }
  return [...byDate.values()].sort((a, b) => b.date.localeCompare(a.date));
}

function normalizeLetters(raw) {
  const seen = new Set();
  return Array.isArray(raw)
    ? raw
        .filter((letter) => letter && typeof letter === 'object')
        .map((letter, index) => {
          let id = typeof letter.id === 'string' && letter.id ? letter.id : uid('letter');
          if (seen.has(id)) id = uid('letter');
          seen.add(id);
          const direction = letter.direction === 'them' ? 'them' : 'me';
          const title = typeof letter.title === 'string' && letter.title.trim() ? letter.title.trim() : '无题';
          const body = typeof letter.body === 'string' ? letter.body : '';
          return {
            id,
            direction,
            title,
            body,
            ts: clampNumber(letter.ts, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
            read: pickBoolean(letter.read, direction === 'me'),
            draft: direction === 'me' && pickBoolean(letter.draft, false),
          };
        })
        .filter((letter) => letter.title || letter.body)
    : [];
}

function normalizeLetterTemplates(raw, fallback) {
  const source = raw && typeof raw === 'object' ? raw : fallback;
  const seenCategoryIds = new Set();
  let categories = Array.isArray(source.categories)
    ? source.categories
        .filter((category) => category && typeof category === 'object')
        .map((category, index) => {
          let id = typeof category.id === 'string' && category.id ? category.id : uid('lcat');
          if (seenCategoryIds.has(id)) id = uid('lcat');
          seenCategoryIds.add(id);
          return {
            id,
            name: typeof category.name === 'string' && category.name.trim() ? category.name.trim() : `分组 ${index + 1}`,
            blocked: pickBoolean(category.blocked, false),
            createdAt: clampNumber(category.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
          };
        })
    : [];
  if (!categories.length) {
    categories = [{ id: uid('lcat'), name: '未分组', blocked: false, createdAt: Date.now() }];
  }
  const categoryIds = new Set(categories.map((category) => category.id));
  const seenItemIds = new Set();
  const items = Array.isArray(source.items)
    ? source.items
        .filter((item) => item && typeof item === 'object' && typeof item.text === 'string' && item.text.trim())
        .map((item, index) => {
          let id = typeof item.id === 'string' && item.id ? item.id : uid('lt');
          if (seenItemIds.has(id)) id = uid('lt');
          seenItemIds.add(id);
          return {
            id,
            text: item.text.trim(),
            categoryId: categoryIds.has(item.categoryId) ? item.categoryId : categories[0].id,
            blocked: pickBoolean(item.blocked, false),
            createdAt: clampNumber(item.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
          };
        })
    : [];
  return { categories, items };
}

function normalizeLetterTasks(raw) {
  const seen = new Set();
  return Array.isArray(raw)
    ? raw
        .filter((task) => task && typeof task === 'object')
        .map((task, index) => {
          let id = typeof task.id === 'string' && task.id ? task.id : uid('ltask');
          if (seen.has(id)) id = uid('ltask');
          seen.add(id);
          return {
            id,
            type: task.type === 'proactive' ? 'proactive' : 'reply',
            dueAt: clampNumber(task.dueAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
            sourceLetterId: typeof task.sourceLetterId === 'string' ? task.sourceLetterId : null,
            createdAt: clampNumber(task.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
          };
        })
    : [];
}

function normalizeState(raw) {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object') return base;

  const settings = { ...base.settings, ...(raw.settings && typeof raw.settings === 'object' ? raw.settings : {}) };
  settings.theme = ['auto', 'light', 'dark'].includes(settings.theme) ? settings.theme : 'auto';
  settings.fontSize = clampNumber(settings.fontSize, 12, 22, 16);
  settings.fontFamily = typeof settings.fontFamily === 'string' && settings.fontFamily.trim() ? settings.fontFamily : DEFAULT_FONT;
  settings.fontUrl = typeof settings.fontUrl === 'string' ? settings.fontUrl.trim() : '';
  settings.bubbleCss = typeof settings.bubbleCss === 'string' ? settings.bubbleCss : '';
  settings.chatBackground = typeof settings.chatBackground === 'string' && settings.chatBackground ? settings.chatBackground : null;
  settings.replyMin = clampNumber(settings.replyMin, 0, 600, 2);
  settings.replyMax = clampNumber(settings.replyMax, 0, 600, 6);
  if (settings.replyMax < settings.replyMin) settings.replyMax = settings.replyMin;
  settings.proactiveEnabled = pickBoolean(settings.proactiveEnabled, false);
  settings.proactiveMin = clampNumber(settings.proactiveMin, 1, 1440, 10);
  settings.proactiveMax = clampNumber(settings.proactiveMax, 1, 1440, 30);
  if (settings.proactiveMax < settings.proactiveMin) settings.proactiveMax = settings.proactiveMin;
  settings.readNoReply = pickBoolean(settings.readNoReply, false);
  settings.readNoReplyChance = clampNumber(settings.readNoReplyChance, 0, 100, 30);
  settings.quoteEnabled = pickBoolean(settings.quoteEnabled, true);
  settings.consecutiveEnabled = pickBoolean(settings.consecutiveEnabled, false);
  settings.notifications = pickBoolean(settings.notifications, false);
  settings.showTime = pickBoolean(settings.showTime, false);
  settings.showRead = pickBoolean(settings.showRead, true);
  settings.readLabel = typeof settings.readLabel === 'string' && settings.readLabel.trim() ? settings.readLabel : '已读';
  settings.readStyle = ['muted', 'italic', 'pill'].includes(settings.readStyle) ? settings.readStyle : 'muted';
  settings.typingText = typeof settings.typingText === 'string' && settings.typingText.trim() ? settings.typingText : '正在输入';
  settings.soundEnabled = pickBoolean(settings.soundEnabled, true);
  settings.randomSound = pickBoolean(settings.randomSound, false);
  settings.selectedSoundId = typeof settings.selectedSoundId === 'string' ? settings.selectedSoundId : 'soft';
  settings.showName = pickBoolean(settings.showName, true);
  settings.showAvatar = pickBoolean(settings.showAvatar, true);
  settings.stickerChance = clampNumber(settings.stickerChance, 0, 100, 18);
  settings.stickerRandomEnabled = pickBoolean(settings.stickerRandomEnabled, true);
  settings.surveyDelayMin = clampNumber(settings.surveyDelayMin, 0, 600, 4);
  settings.surveyDelayMax = clampNumber(settings.surveyDelayMax, 0, 600, 12);
  if (settings.surveyDelayMax < settings.surveyDelayMin) settings.surveyDelayMax = settings.surveyDelayMin;
  settings.surveyAnswerChance = clampNumber(settings.surveyAnswerChance, 0, 100, 85);
  settings.surveyStrategy = ['random', 'preset'].includes(settings.surveyStrategy) ? settings.surveyStrategy : 'random';
  settings.recordAutoEnabled = pickBoolean(settings.recordAutoEnabled, false);
  settings.recordAutoSource = ['random', 'cards'].includes(settings.recordAutoSource) ? settings.recordAutoSource : 'random';
  settings.letterReplyEnabled = pickBoolean(settings.letterReplyEnabled, true);
  settings.letterReplyMin = clampNumber(settings.letterReplyMin, 1, 1440, 10);
  settings.letterReplyMax = clampNumber(settings.letterReplyMax, 1, 1440, 45);
  if (settings.letterReplyMax < settings.letterReplyMin) settings.letterReplyMax = settings.letterReplyMin;
  settings.letterReplyUnit = ['minutes', 'hours'].includes(settings.letterReplyUnit) ? settings.letterReplyUnit : 'minutes';
  settings.letterProactiveEnabled = pickBoolean(settings.letterProactiveEnabled, false);
  settings.letterProactiveMode = ['interval', 'daily'].includes(settings.letterProactiveMode) ? settings.letterProactiveMode : 'interval';
  settings.letterProactiveMin = clampNumber(settings.letterProactiveMin, 1, 1440, 2);
  settings.letterProactiveMax = clampNumber(settings.letterProactiveMax, 1, 1440, 6);
  if (settings.letterProactiveMax < settings.letterProactiveMin) settings.letterProactiveMax = settings.letterProactiveMin;
  settings.letterProactiveUnit = ['minutes', 'hours'].includes(settings.letterProactiveUnit) ? settings.letterProactiveUnit : 'hours';
  settings.letterDailyChance = clampNumber(settings.letterDailyChance, 0, 100, 35);
  settings.letterContentSource = ['templates', 'cards', 'mix'].includes(settings.letterContentSource) ? settings.letterContentSource : 'mix';
  settings.letterNotify = pickBoolean(settings.letterNotify, true);
  settings.patProactiveEnabled = pickBoolean(settings.patProactiveEnabled, false);
  settings.patProactiveChance = clampNumber(settings.patProactiveChance, 0, 100, 30);
  settings.patCopyMode = settings.patCopyMode === 'fixed' ? 'fixed' : 'random';
  settings.patFixedCopyId = typeof settings.patFixedCopyId === 'string' ? settings.patFixedCopyId : '';
  settings.doodleEnabled = pickBoolean(settings.doodleEnabled, true);
  settings.doodleChance = clampNumber(settings.doodleChance, 0, 100, 22);
  settings.imageAutoEnabled = pickBoolean(settings.imageAutoEnabled, false);
  settings.imageAutoChance = clampNumber(settings.imageAutoChance, 0, 100, 35);

  const profile = { ...base.profile, ...(raw.profile && typeof raw.profile === 'object' ? raw.profile : {}) };
  profile.contactName = typeof profile.contactName === 'string' ? profile.contactName.slice(0, 30) : '林';
  profile.myName = typeof profile.myName === 'string' ? profile.myName.slice(0, 30) : '我';
  profile.contactAvatar = isImageData(profile.contactAvatar) ? profile.contactAvatar : null;
  profile.myAvatar = isImageData(profile.myAvatar) ? profile.myAvatar : null;

  const rawCards = raw.cards && typeof raw.cards === 'object' ? raw.cards : {};
  const seenCategoryIds = new Set();
  let categories = Array.isArray(rawCards.categories)
    ? rawCards.categories
        .filter((category) => category && typeof category === 'object')
        .map((category, index) => {
          let id = typeof category.id === 'string' && category.id ? category.id : uid('cat');
          if (seenCategoryIds.has(id)) id = uid('cat');
          seenCategoryIds.add(id);
          return {
            id,
            name: typeof category.name === 'string' && category.name.trim() ? category.name.trim() : `分组 ${index + 1}`,
            blocked: pickBoolean(category.blocked, false),
            createdAt: clampNumber(category.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
          };
        })
    : [];
  if (!categories.length) {
    categories = [{ id: uid('cat'), name: '未分组', blocked: false, createdAt: Date.now() }];
  }
  const categoryIds = new Set(categories.map((category) => category.id));
  const seenCardIds = new Set();
  const items = Array.isArray(rawCards.items)
    ? rawCards.items
        .filter((item) => item && typeof item === 'object' && typeof item.text === 'string' && item.text.trim())
        .map((item, index) => {
          let id = typeof item.id === 'string' && item.id ? item.id : uid('card');
          if (seenCardIds.has(id)) id = uid('card');
          seenCardIds.add(id);
          const categoryId = categoryIds.has(item.categoryId) ? item.categoryId : categories[0].id;
          return {
            id,
            text: item.text.trim(),
            categoryId,
            blocked: pickBoolean(item.blocked, false),
            createdAt: clampNumber(item.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
          };
        })
    : [];

  const stickers = normalizeStickers(raw.stickers);
  const images = normalizeImageLibrary(raw.images);
  const nicknames = normalizeNicknames(raw.nicknames);
  const moodOptions = normalizeMoodOptions(raw.moodOptions);
  const patCopies = normalizePatCopies(raw.patCopies);
  if (!patCopies.some((copy) => copy.id === settings.patFixedCopyId)) {
    settings.patFixedCopyId = patCopies[0].id;
  }
  const seenMessageIds = new Set();
  const messages = Array.isArray(raw.messages)
    ? raw.messages
        .filter((message) => message && typeof message === 'object' && (message.side === 'me' || message.side === 'them'))
        .map((message, index) => {
          let id = typeof message.id === 'string' && message.id ? message.id : uid('msg');
          if (seenMessageIds.has(id)) id = uid('msg');
          seenMessageIds.add(id);
          const type = ['text', 'sticker', 'doodle', 'survey', 'record', 'pat'].includes(message.type) ? message.type : 'text';
          const text = typeof message.text === 'string' ? message.text : '';
          let quote = null;
          if (message.quote && typeof message.quote === 'object' && typeof message.quote.text === 'string') {
            quote = {
              text: message.quote.text,
              side: message.quote.side === 'me' ? 'me' : 'them',
            };
          }
          const base = {
            id,
            side: message.side,
            type,
            text,
            ts: clampNumber(message.ts, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
            read: pickBoolean(message.read, message.side === 'them'),
            quote,
          };
          if (type === 'sticker') {
            const stickerId = typeof message.stickerId === 'string' ? message.stickerId : '';
            let data = isImageData(message.data) ? message.data : '';
            if (!data && stickerId) {
              const sticker = [...stickers.mine, ...stickers.theirs].find((item) => item.id === stickerId);
              if (sticker) data = sticker.data;
            }
            if (!data) return null;
            return { ...base, stickerId, data };
          }
          if (type === 'doodle') {
            if (!isImageData(message.data)) return null;
            return { ...base, data: message.data };
          }
          if (type === 'pat') {
            if (!text.trim()) return null;
            return { ...base, text: text.trim().slice(0, 160) };
          }
          if (type === 'survey') {
            const survey = normalizeSurveyMessage(message.survey, base.ts);
            if (!survey) return null;
            return { ...base, survey };
          }
          if (type === 'record') {
            const rawRecord = message.record && typeof message.record === 'object' ? message.record : {};
            const date = normalizeDateValue(rawRecord.date) || dateKey(base.ts);
            return {
              ...base,
              record: {
                date,
                mine: typeof rawRecord.mine === 'string' ? rawRecord.mine : '',
                theirs: typeof rawRecord.theirs === 'string' ? rawRecord.theirs : '',
                myMood: typeof rawRecord.myMood === 'string' ? rawRecord.myMood.trim().slice(0, 12) : '',
                theirMood: typeof rawRecord.theirMood === 'string' ? rawRecord.theirMood.trim().slice(0, 12) : '',
              },
            };
          }
          if (!text.trim()) return null;
          return base;
        })
        .filter(Boolean)
    : [];

  const sounds = Array.isArray(raw.sounds)
    ? raw.sounds
        .filter((sound) => sound && typeof sound === 'object' && typeof sound.data === 'string' && sound.data.startsWith('data:audio'))
        .map((sound) => ({
          id: typeof sound.id === 'string' && sound.id ? sound.id : uid('sound'),
          name: typeof sound.name === 'string' && sound.name.trim() ? sound.name.trim() : '自定义音效',
          data: sound.data,
          createdAt: clampNumber(sound.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now()),
        }))
    : [];

  const builtinIds = new Set(BUILTIN_SOUNDS.map((sound) => sound.id));
  if (!builtinIds.has(settings.selectedSoundId) && !sounds.some((sound) => sound.id === settings.selectedSoundId)) {
    settings.selectedSoundId = 'soft';
  }

  const runtime = { ...base.runtime, ...(raw.runtime && typeof raw.runtime === 'object' ? raw.runtime : {}) };
  runtime.nextProactiveAt = Number.isFinite(Number(runtime.nextProactiveAt)) ? Number(runtime.nextProactiveAt) : null;
  runtime.nextLetterProactiveAt = Number.isFinite(Number(runtime.nextLetterProactiveAt)) ? Number(runtime.nextLetterProactiveAt) : null;
  runtime.lastLetterDailyKey = typeof runtime.lastLetterDailyKey === 'string' ? runtime.lastLetterDailyKey : '';
  runtime.lastRecordAutoKey = typeof runtime.lastRecordAutoKey === 'string' ? runtime.lastRecordAutoKey : '';

  const questionnaires = Array.isArray(raw.questionnaires) ? normalizeQuestionnaires(raw.questionnaires) : base.questionnaires;
  const questionnaireResults = normalizeSurveyResults(raw.questionnaireResults);
  const records = normalizeRecords(raw.records);
  const letters = normalizeLetters(raw.letters);
  const letterTemplates = normalizeLetterTemplates(raw.letterTemplates, base.letterTemplates);
  const letterTasks = normalizeLetterTasks(raw.letterTasks);

  return {
    version: APP_VERSION,
    settings,
    profile,
    cards: { categories, items },
    messages,
    sounds,
    stickers,
    images,
    nicknames,
    moodOptions,
    patCopies,
    questionnaires,
    questionnaireResults,
    records,
    letters,
    letterTemplates,
    letterTasks,
    runtime,
  };
}

function openDatabase() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('no-indexeddb'));
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(DB_STORE)) {
        database.createObjectStore(DB_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('indexeddb-error'));
  });
  return dbPromise;
}

async function idbGet(key) {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(DB_STORE, 'readonly');
    const request = transaction.objectStore(DB_STORE).get(key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function idbPut(key, value) {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(DB_STORE, 'readwrite');
    transaction.objectStore(DB_STORE).put(value, key);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

async function loadPersistedState() {
  const candidates = [];
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        candidates.push({ source: 'local', savedAt: Number(parsed.savedAt) || -1, value: parsed });
      }
    }
  } catch (error) {
    // Ignore unreadable localStorage and try IndexedDB.
  }
  try {
    const value = await idbGet(DB_KEY);
    if (value && typeof value === 'object') {
      // Legacy IndexedDB data has no savedAt and loses against newer localStorage saves.
      candidates.push({ source: 'idb', savedAt: Number(value.savedAt) || 0, value });
    }
  } catch (error) {
    // Ignore IndexedDB failures.
  }
  if (!candidates.length) return createDefaultState();
  candidates.sort((a, b) => b.savedAt - a.savedAt);
  const best = candidates[0];
  const normalized = normalizeState(best.value);
  if (best.source === 'idb') {
    // Migrate legacy IndexedDB data into localStorage.
    try {
      await idbPut(DB_KEY, { ...best.value, savedAt: best.savedAt || 1 });
    } catch (error) {
      // Ignore write-back failures.
    }
  }
  return normalized;
}

async function saveNow() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  state.savedAt = Date.now();
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
    return;
  } catch (error) {
    // localStorage is unavailable or full; fall back to IndexedDB.
  }
  try {
    await idbPut(DB_KEY, state);
  } catch (error) {
    toast('存储空间不足');
  }
}

function persist(immediate = false) {
  if (immediate) {
    saveNow();
    return;
  }
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    saveNow();
  }, 90);
}

function toast(message) {
  if (!els.toast) return;
  els.toast.textContent = message;
  els.toast.classList.add('is-show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove('is-show');
  }, 2200);
}

function effectiveTheme() {
  if (state.settings.theme === 'auto') {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return state.settings.theme;
}

function applyTheme() {
  document.documentElement.dataset.theme = state.settings.theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', effectiveTheme() === 'dark' ? '#0e0e0d' : '#f3f1ec');
  els.quickThemeIcon.innerHTML = ICONS[effectiveTheme() === 'dark' ? 'moon' : 'sun'];
}

function applyFont() {
  const root = document.documentElement;
  root.style.setProperty('--font-size', `${clampNumber(state.settings.fontSize, 12, 22, 16)}px`);
  root.style.setProperty('--font-app', state.settings.fontFamily || DEFAULT_FONT);
  const url = state.settings.fontUrl.trim();
  if (url && /^https?:\/\//i.test(url)) {
    if (!customFontLink) {
      customFontLink = document.createElement('link');
      customFontLink.rel = 'stylesheet';
      customFontLink.id = 'custom-font-link';
      document.head.appendChild(customFontLink);
    }
    if (customFontLink.href !== url) customFontLink.href = url;
  } else if (customFontLink) {
    customFontLink.remove();
    customFontLink = null;
  }
}

function applyBubbleCss() {
  let style = document.getElementById('custom-bubble-style');
  if (!style) {
    style = document.createElement('style');
    style.id = 'custom-bubble-style';
    document.head.appendChild(style);
  }
  const css = String(state.settings.bubbleCss || '').replace(/<\/style/gi, '<\\/style');
  style.textContent = css ? `.msg-row .bubble { ${css} }` : '';
}

function applyChatBackground() {
  const background = state.settings.chatBackground;
  els.chatWall.style.backgroundImage = background
    ? `linear-gradient(var(--wall-veil), var(--wall-veil)), radial-gradient(circle at 80% 8%, rgba(217, 91, 67, 0.075), transparent 34%), url("${background}")`
    : '';
}

function formatClock(date) {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}<span class="colon">:</span>${minutes}`;
}

function formatHomeDate(date) {
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  return `${date.getMonth() + 1}月${date.getDate()}日 · 周${weekdays[date.getDay()]}`;
}

function formatTime(timestamp) {
  const date = new Date(timestamp);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function dateKey(timestamp) {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function formatDateSeparator(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);
  if (dateKey(timestamp) === dateKey(now.getTime())) return '今天';
  if (dateKey(timestamp) === dateKey(yesterday.getTime())) return '昨天';
  if (date.getFullYear() === now.getFullYear()) return `${date.getMonth() + 1}月${date.getDate()}日`;
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

function tickHomeClock() {
  const now = new Date();
  els.homeTime.innerHTML = formatClock(now);
  els.homeDate.textContent = formatHomeDate(now);
}

function startClock() {
  tickHomeClock();
  if (clockTimer) clearInterval(clockTimer);
  clockTimer = setInterval(tickHomeClock, 15000);
}

function avatarHTML(avatar, name, extraClass = '', attrs = '') {
  const safeClass = extraClass ? ` ${extraClass}` : '';
  const attrText = attrs ? ` ${attrs}` : '';
  if (avatar && isImageData(avatar)) {
    return `<span class="avatar${safeClass}"${attrText}><img src="${escapeHTML(avatar)}" alt=""></span>`;
  }
  const initial = String(name || '').trim().slice(0, 1);
  return `<span class="avatar${safeClass}${initial ? '' : ' avatar-empty'}"${attrText}>${initial ? escapeHTML(initial) : ''}</span>`;
}

function openScreen(name) {
  if (!['chat', 'cards', 'surveys', 'records', 'letters', 'images', 'profile', 'settings'].includes(name)) return;
  closeModal(true);
  if (name === 'chat') {
    markAllUserMessagesRead();
    renderChat({ forceScroll: true });
  }
  if (name === 'cards') renderCards();
  if (name === 'surveys') renderSurveys();
  if (name === 'records') renderRecords();
  if (name === 'letters') renderLetters();
  if (name === 'images') renderImages();
  if (name === 'profile') renderProfile();
  if (name === 'settings') renderSettings();
  document.querySelectorAll('.app-screen').forEach((screen) => {
    screen.classList.toggle('is-active', screen.id === `screen-${name}`);
  });
  els.phone.classList.add('app-open');
  ui.screen = name;
  if (name === 'chat') {
    requestAnimationFrame(() => scrollChatToBottom());
  }
}

function closeScreen() {
  document.querySelectorAll('.app-screen').forEach((screen) => screen.classList.remove('is-active'));
  els.phone.classList.remove('app-open');
  ui.screen = 'home';
}

function scrollChatToBottom() {
  els.chatWall.scrollTop = els.chatWall.scrollHeight;
}

function isChatNearBottom() {
  return els.chatWall.scrollHeight - els.chatWall.scrollTop - els.chatWall.clientHeight < 120;
}

function closeModal(immediate = false) {
  if (!els.modalRoot) return;
  els.modalRoot.classList.remove('is-open');
  if (modalCloseTimer) clearTimeout(modalCloseTimer);
  const delay = immediate ? 0 : 360;
  modalCloseTimer = setTimeout(() => {
    if (!els.modalRoot.classList.contains('is-open')) els.modalRoot.innerHTML = '';
  }, delay);
}

function openSheet({ title = '', subtitle = '', body = '', onMount = null, small = false }) {
  if (modalCloseTimer) clearTimeout(modalCloseTimer);
  els.modalRoot.innerHTML = `
    <div class="modal-backdrop" data-close-modal></div>
    <section class="sheet${small ? ' sheet-small' : ''}" role="dialog" aria-modal="true" aria-label="${escapeHTML(title)}">
      <div class="sheet-handle"></div>
      ${title ? `<div class="sheet-head"><div><h2 class="sheet-title">${escapeHTML(title)}</h2>${subtitle ? `<p class="sheet-subtitle">${escapeHTML(subtitle)}</p>` : ''}</div><button class="sheet-close" type="button" data-close-modal aria-label="关闭">${ICONS.close}</button></div>` : ''}
      <div class="sheet-body">${body}</div>
    </section>`;
  els.modalRoot.classList.add('is-open');
  const sheet = els.modalRoot.querySelector('.sheet');
  if (onMount) onMount(sheet);
  requestAnimationFrame(() => {
    const focusTarget = sheet.querySelector('textarea, input, select, button');
    if (focusTarget && !focusTarget.matches('[data-close-modal]')) focusTarget.focus({ preventScroll: true });
  });
  return sheet;
}

function openActionSheet(title, actions) {
  const body = `<div class="sheet-actions">${actions.map((action, index) => `
    <button class="action-item${action.danger ? ' danger' : ''}" type="button" data-sheet-action="${index}">
      ${ICONS[action.icon] || ICONS.more}<span>${escapeHTML(action.label)}</span>
    </button>`).join('')}</div>`;
  openSheet({
    title,
    body,
    onMount(sheet) {
      sheet.addEventListener('click', (event) => {
        const button = event.target.closest('[data-sheet-action]');
        if (!button) return;
        const action = actions[Number(button.dataset.sheetAction)];
        closeModal();
        if (action && action.run) setTimeout(action.run, 180);
      });
    },
  });
}

function openConfirm({ title, text, confirmText = '确认', danger = false }) {
  return new Promise((resolve) => {
    openSheet({
      title,
      body: `
        <p class="confirm-copy">${escapeHTML(text)}</p>
        <div class="sheet-buttons">
          <button class="button ghost" type="button" data-confirm-cancel>取消</button>
          <button class="button ${danger ? 'danger' : 'primary'}" type="button" data-confirm-ok>${escapeHTML(confirmText)}</button>
        </div>`,
      onMount(sheet) {
        let settled = false;
        const finish = (value) => {
          if (settled) return;
          settled = true;
          closeModal();
          resolve(value);
        };
        sheet.querySelector('[data-confirm-cancel]').addEventListener('click', () => finish(false));
        sheet.querySelector('[data-confirm-ok]').addEventListener('click', () => finish(true));
        sheet.addEventListener('click', (event) => {
          if (event.target.closest('[data-close-modal]')) finish(false);
        });
        const backdrop = sheet.parentElement.querySelector('.modal-backdrop');
        if (backdrop) backdrop.addEventListener('click', () => finish(false));
      },
    });
  });
}

function openPrompt({ title, label = '', value = '', placeholder = '', confirmText = '保存' }) {
  return new Promise((resolve) => {
    openSheet({
      title,
      body: `
        <div class="form-field">
          ${label ? `<label class="form-label">${escapeHTML(label)}</label>` : ''}
          <input class="form-input" type="text" value="${escapeHTML(value)}" placeholder="${escapeHTML(placeholder)}" data-prompt-input>
        </div>
        <div class="sheet-buttons">
          <button class="button ghost" type="button" data-prompt-cancel>取消</button>
          <button class="button primary" type="button" data-prompt-ok>${escapeHTML(confirmText)}</button>
        </div>`,
      onMount(sheet) {
        const input = sheet.querySelector('[data-prompt-input]');
        let settled = false;
        const finish = (result) => {
          if (settled) return;
          settled = true;
          closeModal();
          resolve(result);
        };
        const submit = () => finish(input.value.trim());
        sheet.querySelector('[data-prompt-cancel]').addEventListener('click', () => finish(null));
        sheet.querySelector('[data-prompt-ok]').addEventListener('click', submit);
        input.addEventListener('keydown', (event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            submit();
          }
        });
        sheet.addEventListener('click', (event) => {
          if (event.target.closest('[data-close-modal]')) finish(null);
        });
        const backdrop = sheet.parentElement.querySelector('.modal-backdrop');
        if (backdrop) backdrop.addEventListener('click', () => finish(null));
      },
    });
  });
}

function pickFile({ accept = '', multiple = false, onFiles }) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = accept;
  input.multiple = multiple;
  input.style.display = 'none';
  document.body.appendChild(input);
  input.addEventListener('change', async () => {
    const files = Array.from(input.files || []);
    input.remove();
    if (files.length) await onFiles(files);
  });
  input.click();
}

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = source;
  });
}

async function compressImage(file, { maxSize = 1400, quality = 0.84, type = 'image/jpeg' } = {}) {
  const source = await readFileAsDataURL(file);
  const image = await loadImage(source);
  const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (type === 'image/jpeg') {
    context.fillStyle = '#f3f1ec';
    context.fillRect(0, 0, width, height);
  }
  context.drawImage(image, 0, 0, width, height);
  return canvas.toDataURL(type, quality);
}

function allSounds() {
  return [...BUILTIN_SOUNDS, ...state.sounds.map((sound) => ({ ...sound, kind: 'custom' }))];
}

function getAudioContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext = new AudioContextClass();
  }
  if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
  return audioContext;
}

function playTone(sound) {
  const context = getAudioContext();
  if (!context) return;
  const now = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = sound.type || 'sine';
  oscillator.frequency.setValueAtTime(sound.freq || 520, now);
  if (sound.drop) oscillator.frequency.exponentialRampToValueAtTime(Math.max(80, (sound.freq || 880) * 0.55), now + sound.duration);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(sound.gain || 0.04, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + sound.duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + sound.duration + 0.02);
}

function playSoundById(id) {
  const sound = allSounds().find((item) => item.id === id);
  if (!sound) return;
  if (sound.kind === 'tone') {
    playTone(sound);
  } else {
    const audio = new Audio(sound.data);
    audio.volume = 0.7;
    audio.play().catch(() => {});
  }
}

function playMessageSound() {
  if (!state.settings.soundEnabled) return;
  if (state.settings.randomSound) {
    const sounds = allSounds();
    if (!sounds.length) return;
    playSoundById(sounds[randomInt(0, sounds.length - 1)].id);
    return;
  }
  playSoundById(state.settings.selectedSoundId);
}

function canNotify() {
  return 'Notification' in window && Notification.permission === 'granted';
}

function notifyIncoming(text) {
  if (!state.settings.notifications) return;
  const visibleElsewhere = !document.hidden && ui.screen !== 'chat';
  if (document.hidden || visibleElsewhere) {
    if (canNotify()) {
      try {
        const options = {
          body: text,
          tag: 'yuyin-message',
          silent: true,
        };
        if (state.profile.contactAvatar) options.icon = state.profile.contactAvatar;
        new Notification(state.profile.contactName || '余音', options);
      } catch (error) {
        // Notifications can be blocked by the browser.
      }
    }
    if (visibleElsewhere) {
      const preview = text.length > 30 ? `${text.slice(0, 30)}…` : text;
      toast(`${state.profile.contactName || '对方'}：${preview}`);
    }
  }
}

/* Chat */

function renderChatHeader() {
  const showName = state.settings.showName;
  const showAvatar = state.settings.showAvatar;
  if (!showName && !showAvatar) {
    els.chatIdentity.innerHTML = '<span class="chat-name">对话</span>';
    return;
  }
  const avatar = showAvatar ? avatarHTML(state.profile.contactAvatar, state.profile.contactName) : '';
  const name = showName ? `<span class="chat-name">${escapeHTML(state.profile.contactName || '对话')}</span>` : '';
  els.chatIdentity.innerHTML = `${avatar}${name}`;
}

function quoteMarkup(quote) {
  if (!quote) return '';
  const who = quote.side === 'me' ? state.profile.myName || '我' : state.profile.contactName || '对方';
  return `<div class="quote">${escapeHTML(who)}：${escapeHTML(quote.text)}</div>`;
}

function messageQuoteText(message) {
  if (message.type === 'sticker') return '[表情]';
  if (message.type === 'doodle') return '[涂鸦]';
  if (message.type === 'pat') return '[拍一拍]';
  if (message.type === 'survey') return `问卷：${message.survey ? message.survey.title : ''}`;
  if (message.type === 'record') return `记录：${message.record ? message.record.date : ''}`;
  return message.text || '';
}

function surveyMessageStatus(message) {
  const survey = message.survey;
  if (!survey) return '';
  const myDone = isAnswerMapComplete(survey.myAnswers, survey.questions);
  if (survey.resultId || (myDone && survey.theirDone)) return '查看结果';
  if (myDone) return '已填写 · 等待对方';
  if (survey.theirDone) return '对方已填写 · 点击填写';
  return '点击填写';
}

function messageBubbleContent(message) {
  const quote = quoteMarkup(message.quote);
  if (message.type === 'sticker') {
    return `${quote}<img src="${escapeHTML(message.data)}" alt="表情">`;
  }
  if (message.type === 'doodle') {
    return `${quote}<img src="${escapeHTML(message.data)}" alt="涂鸦">`;
  }
  if (message.type === 'survey') {
    const survey = message.survey || {};
    return `${quote}<div class="survey-kicker">问卷</div><strong class="survey-card-title">${escapeHTML(survey.title || '问卷')}</strong>${survey.desc ? `<p class="survey-card-desc">${escapeHTML(survey.desc)}</p>` : ''}<span class="survey-card-status">${escapeHTML(surveyMessageStatus(message))}</span>`;
  }
  if (message.type === 'record') {
    const record = message.record || {};
    const preview = [record.mine, record.theirs].map((item) => String(item || '').trim()).filter(Boolean).join(' / ');
    const moodLine = [record.myMood, record.theirMood].filter(Boolean).join(' · ');
    return `${quote}<span class="record-card-date">${escapeHTML(record.date || '')}${moodLine ? ` · ${escapeHTML(moodLine)}` : ''}</span><strong class="record-card-title">今日记录</strong>${preview ? `<p class="record-card-copy">${escapeHTML(preview)}</p>` : ''}`;
  }
  return `${quote}${escapeHTML(message.text)}`;
}

function messageMarkup(message, { showName = state.settings.showName } = {}) {
  if (message.type === 'pat') {
    return `<div class="pat-row" data-message-id="${message.id}"><span class="pat-text">${escapeHTML(message.text)}</span></div>`;
  }
  const isMe = message.side === 'me';
  const showAvatar = state.settings.showAvatar;
  const revealed = ui.revealedMeta.has(message.id);
  const always = state.settings.showTime;
  const name = isMe ? state.profile.myName : state.profile.contactName;
  const avatar = showAvatar ? avatarHTML(isMe ? state.profile.myAvatar : state.profile.contactAvatar, name, isMe ? 'msg-avatar avatar-me' : 'msg-avatar', `data-pat-avatar="${isMe ? 'me' : 'them'}" role="button" tabindex="0" aria-label="拍一拍"`) : '';
  const readClass = state.settings.readStyle === 'italic' ? ' read-italic' : state.settings.readStyle === 'pill' ? ' read-pill' : '';
  const readLabel = state.settings.showRead && isMe && message.read
    ? `<span class="meta-read${readClass}">${escapeHTML(state.settings.readLabel || '已读')}</span>`
    : '';
  const bubbleClass = message.type === 'sticker' ? ' sticker-bubble' : message.type === 'doodle' ? ' sticker-bubble doodle-bubble' : message.type === 'survey' ? ' survey-bubble' : message.type === 'record' ? ' record-bubble' : '';
  const saveButton = isMe && message.type === 'text'
    ? `<button class="meta-action" type="button" data-meta-action="save" data-id="${message.id}" aria-label="存入字卡">${ICONS.card}</button>`
    : '';
  return `
    <div class="msg-row ${isMe ? 'me' : 'them'}${revealed ? ' reveal' : ''}${always ? ' meta-always' : ''}" data-message-id="${message.id}">
      ${avatar}
      <div class="msg-stack">
        ${showName ? `<span class="msg-name">${escapeHTML(name || (isMe ? '我' : '对方'))}</span>` : ''}
        <div class="bubble${bubbleClass}" role="button" tabindex="0" data-bubble-id="${message.id}">${messageBubbleContent(message)}</div>
        <div class="msg-meta">
          <span class="meta-time">${formatTime(message.ts)}</span>
          ${readLabel}
          ${saveButton}
          <button class="meta-action" type="button" data-meta-action="delete" data-id="${message.id}" aria-label="删除消息">${ICONS.trash}</button>
        </div>
      </div>
    </div>`;
}

function renderTypingMarkup() {
  if (!ui.typing) return '';
  const showAvatar = state.settings.showAvatar;
  const avatar = showAvatar ? avatarHTML(state.profile.contactAvatar, state.profile.contactName, 'msg-avatar') : '';
  return `
    <div class="typing-row">
      ${avatar}
      <div class="typing-bubble">
        <span>${escapeHTML(state.settings.typingText || '正在输入')}</span>
        <span class="typing-dots"><i></i><i></i><i></i></span>
      </div>
    </div>`;
}

function renderChat({ forceScroll = false } = {}) {
  const nearBottom = isChatNearBottom();
  renderChatHeader();
  const hasContent = state.messages.length > 0 || ui.typing;
  if (!hasContent) {
    els.chatMessages.innerHTML = `
      <div class="empty-chat">
        ${ICONS.quote}
        <span>说说话</span>
      </div>`;
  } else {
    let lastDate = '';
    let previous = null;
    const parts = [];
    for (const message of state.messages) {
      const currentDate = dateKey(message.ts);
      if (currentDate !== lastDate) {
        parts.push(`<div class="date-separator"><span>${formatDateSeparator(message.ts)}</span></div>`);
        lastDate = currentDate;
        previous = null;
      }
      const sameRun = previous && previous.side === message.side && message.ts - previous.ts < 5 * 60 * 1000;
      parts.push(messageMarkup(message, { showName: state.settings.showName && !sameRun }));
      previous = message;
    }
    parts.push(renderTypingMarkup());
    els.chatMessages.innerHTML = parts.join('');
  }
  if (forceScroll || nearBottom) {
    requestAnimationFrame(scrollChatToBottom);
  }
  updateTalkButton();
}

function updateTalkButton() {
  els.talkBtn.classList.toggle('is-busy', replyPending);
}

function autoResizeInput() {
  els.chatInput.style.height = 'auto';
  const height = Math.min(els.chatInput.scrollHeight, 108);
  els.chatInput.style.height = `${height}px`;
  els.composer.classList.toggle('has-text', els.chatInput.value.trim().length > 0);
}

function sendUserMessage() {
  const text = els.chatInput.value.trim();
  if (!text) return;
  const message = {
    id: uid('msg'),
    side: 'me',
    type: 'text',
    text,
    ts: Date.now(),
    read: false,
    quote: null,
  };
  state.messages.push(message);
  els.chatInput.value = '';
  autoResizeInput();
  playMessageSound();
  persist();
  renderChat({ forceScroll: true });
  scheduleReadReceipt(message.id);
  startReply();
}

function scheduleReadReceipt(messageId) {
  const delay = randomInt(1400, 3200);
  setTimeout(() => {
    const message = state.messages.find((item) => item.id === messageId);
    if (!message || message.side !== 'me' || message.read) return;
    message.read = true;
    persist();
    if (ui.screen === 'chat') renderChat();
  }, delay);
}

function markAllUserMessagesRead() {
  let changed = false;
  for (const message of state.messages) {
    if (message.side === 'me' && !message.read) {
      message.read = true;
      changed = true;
    }
  }
  if (changed) persist();
}

function pickQuote() {
  if (!state.settings.quoteEnabled) return null;
  if (Math.random() > 0.56) return null;
  const userMessages = state.messages.filter((message) => message.side === 'me').slice(-10);
  if (!userMessages.length) return null;
  const message = userMessages[randomInt(0, userMessages.length - 1)];
  return { text: messageQuoteText(message), side: 'me' };
}

function pickReplyCards() {
  const pool = activeCards();
  if (!pool.length) return [];
  const count = Math.min(randomInt(1, 3), pool.length);
  return shuffle(pool).slice(0, count);
}

function pickIncomingSticker() {
  const pool = state.stickers.theirs;
  if (!state.settings.stickerRandomEnabled || !pool.length) return null;
  if (!randomChance(state.settings.stickerChance)) return null;
  return pool[randomInt(0, pool.length - 1)];
}

function pickIncomingDoodle() {
  if (!state.settings.doodleEnabled) return null;
  if (!randomChance(state.settings.doodleChance)) return null;
  return generateRandomDoodleDataUrl();
}

function startReply() {
  if (replyPending) return;
  const hasCards = activeCards().length > 0;
  const hasSticker = state.settings.stickerRandomEnabled && state.stickers.theirs.length > 0;
  const hasDoodle = state.settings.doodleEnabled;
  if (!hasCards && !hasSticker && !hasDoodle) {
    toast('字卡库中没有可用内容');
    return;
  }
  if (state.settings.readNoReply && randomChance(state.settings.readNoReplyChance)) {
    return;
  }
  replyPending = true;
  ui.typing = true;
  updateTalkButton();
  if (ui.screen === 'chat') renderChat({ forceScroll: true });
  const min = Math.max(0, Number(state.settings.replyMin) || 0);
  const max = Math.max(min, Number(state.settings.replyMax) || min);
  const delay = randomInt(min * 1000, max * 1000);
  replyTimer = setTimeout(() => {
    replyTimer = null;
    deliverReply();
  }, delay);
}

function emitReplySequence(cards, sticker, doodle, quote, onDone) {
  const extras = [];
  if (sticker) extras.push({ kind: 'sticker', sticker });
  if (doodle) extras.push({ kind: 'doodle', data: doodle });
  const sendExtra = (extra, extraQuote = null) => {
    if (extra.kind === 'sticker') addIncomingSticker(extra.sticker, extraQuote);
    else addIncomingDoodle(extra.data, extraQuote);
  };
  const runExtras = (startIndex, firstQuote = null) => {
    let index = startIndex;
    const step = () => {
      if (index >= extras.length) {
        onDone();
        return;
      }
      const extra = extras[index];
      index += 1;
      const timer = setTimeout(() => {
        sendExtra(extra, index - 1 === startIndex ? firstQuote : null);
        step();
      }, randomInt(420, 950));
      sequenceTimers.push(timer);
    };
    step();
  };
  if (!cards.length) {
    if (!extras.length) {
      onDone();
      return;
    }
    playMessageSound();
    sendExtra(extras[0], quote);
    if (extras.length > 1) runExtras(1);
    else onDone();
    return;
  }
  playMessageSound();
  if (state.settings.consecutiveEnabled) {
    const separator = ['，', '；', '、', '。', ' / ', ' · '][randomInt(0, 5)];
    addIncomingMessage(cards.map((card) => card.text).join(separator), quote);
    if (extras.length) runExtras(0);
    else onDone();
    return;
  }
  let index = 0;
  const next = () => {
    if (index >= cards.length) {
      if (extras.length) runExtras(0);
      else onDone();
      return;
    }
    addIncomingMessage(cards[index].text, index === 0 ? quote : null);
    index += 1;
    if (index < cards.length) {
      sequenceTimers.push(setTimeout(next, randomInt(480, 1100)));
    } else if (extras.length) {
      runExtras(0);
    } else {
      onDone();
    }
  };
  next();
}

function deliverReply() {
  const cards = pickReplyCards();
  const sticker = pickIncomingSticker();
  const doodle = pickIncomingDoodle();
  if (!cards.length && !sticker && !doodle) {
    finishReply();
    return;
  }
  emitReplySequence(cards, sticker, doodle, pickQuote(), finishReply);
}

function addIncomingMessage(text, quote = null) {
  const message = {
    id: uid('msg'),
    side: 'them',
    type: 'text',
    text,
    ts: Date.now(),
    read: true,
    quote,
  };
  state.messages.push(message);
  markAllUserMessagesRead();
  maybeAutoOpponentPersona();
  persist();
  if (ui.screen === 'chat') renderChat({ forceScroll: true });
  notifyIncoming(text);
}

function addIncomingSticker(sticker, quote = null) {
  const message = {
    id: uid('msg'),
    side: 'them',
    type: 'sticker',
    text: '',
    stickerId: sticker.id,
    data: sticker.data,
    ts: Date.now(),
    read: true,
    quote,
  };
  state.messages.push(message);
  markAllUserMessagesRead();
  maybeAutoOpponentPersona();
  persist();
  if (ui.screen === 'chat') renderChat({ forceScroll: true });
  notifyIncoming('发来一张表情');
}

function addIncomingDoodle(data, quote = null) {
  const message = {
    id: uid('msg'),
    side: 'them',
    type: 'doodle',
    text: '',
    data,
    ts: Date.now(),
    read: true,
    quote,
  };
  state.messages.push(message);
  markAllUserMessagesRead();
  maybeAutoOpponentPersona();
  persist();
  if (ui.screen === 'chat') renderChat({ forceScroll: true });
  notifyIncoming('发来一张涂鸦');
}

function sendStickerMessage(sticker) {
  const message = {
    id: uid('msg'),
    side: 'me',
    type: 'sticker',
    text: '',
    stickerId: sticker.id,
    data: sticker.data,
    ts: Date.now(),
    read: false,
    quote: null,
  };
  state.messages.push(message);
  playMessageSound();
  persist();
  if (ui.screen !== 'chat') openScreen('chat');
  renderChat({ forceScroll: true });
  scheduleReadReceipt(message.id);
  startReply();
}

function sendDoodleMessage(data) {
  if (!isImageData(data)) return;
  const message = {
    id: uid('msg'),
    side: 'me',
    type: 'doodle',
    text: '',
    data,
    ts: Date.now(),
    read: false,
    quote: null,
  };
  state.messages.push(message);
  playMessageSound();
  persist();
  if (ui.screen !== 'chat') openScreen('chat');
  renderChat({ forceScroll: true });
  scheduleReadReceipt(message.id);
  startReply();
}

function sendSurveyToChat(survey) {
  const questions = normalizeQuestionList(survey.questions);
  if (!questions.length) {
    toast('问卷还没有问题');
    return;
  }
  const now = Date.now();
  const min = Math.max(0, Number(state.settings.surveyDelayMin) || 0);
  const max = Math.max(min, Number(state.settings.surveyDelayMax) || min);
  const message = {
    id: uid('msg'),
    side: 'me',
    type: 'survey',
    text: '',
    ts: now,
    read: false,
    quote: null,
    survey: {
      surveyId: survey.id,
      title: survey.title,
      desc: survey.desc,
      questions,
      myAnswers: {},
      theirAnswers: {},
      theirDone: false,
      dueAt: now + randomInt(min * 1000, max * 1000),
      resultId: '',
    },
  };
  state.messages.push(message);
  persist();
  toast('问卷已发送到对话');
  openScreen('chat');
  renderChat({ forceScroll: true });
}

function sendRecordToChat(record) {
  const message = {
    id: uid('msg'),
    side: 'me',
    type: 'record',
    text: '',
    ts: Date.now(),
    read: false,
    quote: null,
    record: {
      date: record.date,
      mine: record.mine,
      theirs: record.theirs,
      myMood: record.myMood || '',
      theirMood: record.theirMood || '',
    },
  };
  state.messages.push(message);
  persist();
  toast('记录已发送到对话');
  openScreen('chat');
  renderChat({ forceScroll: true });
}

/* Persona and pat-poke */

function resolvePatText(template, pattor, target) {
  return String(template || '')
    .replace(/\{me\}/g, pattor)
    .replace(/\{them\}/g, target)
    .trim();
}

function addPatMessage({ by = 'me', target = 'them' } = {}) {
  const copies = state.patCopies.length ? state.patCopies : defaultPatCopies();
  let copy;
  if (state.settings.patCopyMode === 'fixed') {
    copy = copies.find((item) => item.id === state.settings.patFixedCopyId) || copies[0];
  } else {
    copy = copies[randomInt(0, copies.length - 1)];
  }
  const pattor = by === 'me' ? (state.profile.myName || '我') : (state.profile.contactName || '对方');
  let targetName;
  if (target === 'self') targetName = '自己';
  else if (target === 'me') targetName = state.profile.myName || '我';
  else targetName = state.profile.contactName || '对方';
  const text = resolvePatText(copy.text, pattor, targetName) || `${pattor} 拍了拍 ${targetName}`;
  const message = {
    id: uid('msg'),
    side: by,
    type: 'pat',
    text,
    ts: Date.now(),
    read: true,
    quote: null,
  };
  state.messages.push(message);
  if (by === 'me') playMessageSound();
  markAllUserMessagesRead();
  persist();
  if (ui.screen === 'chat') renderChat({ forceScroll: true });
  else if (by === 'them') notifyIncoming(text);
  return message;
}

function patAvatarBySide(side) {
  if (side === 'them') addPatMessage({ by: 'me', target: 'them' });
  else addPatMessage({ by: 'me', target: 'self' });
}

function maybeProactivePat() {
  if (!state.settings.patProactiveEnabled) return false;
  if (!randomChance(state.settings.patProactiveChance)) return false;
  addPatMessage({ by: 'them', target: 'me' });
  return true;
}

function pickDifferentFrom(list, current) {
  const options = list.filter((item) => item !== current);
  const pool = options.length ? options : list;
  return pool[randomInt(0, pool.length - 1)];
}

function maybeAutoOpponentPersona() {
  if (!state.settings.imageAutoEnabled) return;
  const chance = clampNumber(state.settings.imageAutoChance, 0, 100, 35);
  let changed = false;
  if (state.images.theirs.length && randomChance(chance)) {
    const dataList = state.images.theirs.map((item) => item.data);
    const nextAvatar = dataList.length > 1 ? pickDifferentFrom(dataList, state.profile.contactAvatar) : dataList[0];
    if (nextAvatar && nextAvatar !== state.profile.contactAvatar) {
      state.profile.contactAvatar = nextAvatar;
      changed = true;
    }
  }
  if (state.nicknames.theirs.length > 1 && randomChance(chance)) {
    const next = pickDifferentFrom(state.nicknames.theirs, state.profile.contactName);
    if (next && next !== state.profile.contactName) {
      state.profile.contactName = next;
      changed = true;
    }
  }
  if (state.nicknames.mine.length > 1 && randomChance(chance)) {
    const next = pickDifferentFrom(state.nicknames.mine, state.profile.myName);
    if (next && next !== state.profile.myName) {
      state.profile.myName = next;
      changed = true;
    }
  }
  if (!changed) return;
  persist();
  if (ui.screen === 'chat') {
    renderChat();
    renderChatHeader();
  }
  if (ui.screen === 'profile') renderProfile();
  if (ui.screen === 'images') renderImages();
  if (ui.screen === 'cards') renderCards();
  if (ui.screen === 'letters') renderLetters();
}

function finishReply() {
  replyPending = false;
  ui.typing = false;
  sequenceTimers = [];
  markAllUserMessagesRead();
  persist();
  if (ui.screen === 'chat') renderChat({ forceScroll: true });
  updateTalkButton();
}

function cancelPendingReply() {
  if (replyTimer) {
    clearTimeout(replyTimer);
    replyTimer = null;
  }
  sequenceTimers.forEach((timer) => clearTimeout(timer));
  sequenceTimers = [];
  replyPending = false;
  ui.typing = false;
  updateTalkButton();
}

function deleteMessage(messageId) {
  const index = state.messages.findIndex((message) => message.id === messageId);
  if (index < 0) return;
  state.messages.splice(index, 1);
  ui.revealedMeta.delete(messageId);
  persist();
  renderChat({ forceScroll: true });
  toast('已删除');
}

function openMessageActions(messageId) {
  const message = state.messages.find((item) => item.id === messageId);
  if (!message) return;
  const actions = [];
  if (message.type === 'survey') {
    actions.push({ label: '查看问卷', icon: 'card', run: () => openSurveyMessage(message) });
  }
  if (message.type === 'record') {
    actions.push({ label: '查看记录', icon: 'card', run: () => openRecordMessage(message) });
  }
  if (message.side === 'me' && message.type === 'text') {
    actions.push({ label: '存入字卡', icon: 'card', run: () => openCardFromMessage(message) });
  }
  actions.push({ label: '删除这条', icon: 'trash', danger: true, run: () => deleteMessage(message.id) });
  openActionSheet('消息', actions);
}

async function clearChat() {
  const confirmed = await openConfirm({
    title: '清空对话',
    text: '所有消息将被删除。',
    confirmText: '清空',
    danger: true,
  });
  if (!confirmed) return;
  cancelPendingReply();
  state.messages = [];
  ui.revealedMeta.clear();
  persist();
  renderChat({ forceScroll: true });
  toast('已清空');
}

function openChatMenu() {
  openActionSheet('对话', [
    { label: '聊天资料', icon: 'user', run: () => openScreen('profile') },
    { label: '设置', icon: 'settings', run: () => openScreen('settings') },
    { label: '清空对话', icon: 'trash', danger: true, run: clearChat },
  ]);
}

function toggleMessageMeta(messageId) {
  if (ui.revealedMeta.has(messageId)) {
    ui.revealedMeta.delete(messageId);
  } else {
    ui.revealedMeta.add(messageId);
  }
  const row = els.chatMessages.querySelector(`[data-message-id="${messageId}"]`);
  if (row) row.classList.toggle('reveal', ui.revealedMeta.has(messageId));
}

function handleChatClick(event) {
  if (Date.now() < ui.longPressUntil) return;
  const patAvatar = event.target.closest('[data-pat-avatar]');
  if (patAvatar) {
    patAvatarBySide(patAvatar.dataset.patAvatar);
    return;
  }
  const metaAction = event.target.closest('[data-meta-action]');
  if (metaAction) {
    const message = state.messages.find((item) => item.id === metaAction.dataset.id);
    if (!message) return;
    if (metaAction.dataset.metaAction === 'delete') {
      deleteMessage(message.id);
    } else if (metaAction.dataset.metaAction === 'save') {
      openCardFromMessage(message);
    }
    return;
  }
  const bubble = event.target.closest('.bubble');
  if (!bubble) return;
  const message = state.messages.find((item) => item.id === bubble.dataset.bubbleId);
  if (!message) return;
  ui.revealedMeta.add(message.id);
  const row = bubble.closest('.msg-row');
  if (row) row.classList.add('reveal');
  if (message.type === 'survey') {
    openSurveyMessage(message);
    return;
  }
  if (message.type === 'record') {
    openRecordMessage(message);
    return;
  }
  if (message.type === 'sticker' || message.type === 'doodle' || message.type === 'pat') return;
  if (message.side === 'me') {
    openCardFromMessage(message);
  }
}

let pressTimer = null;
let pressOrigin = null;
let pressMessageId = null;

function clearPressTimer() {
  if (pressTimer) clearTimeout(pressTimer);
  pressTimer = null;
  pressOrigin = null;
  pressMessageId = null;
}

function bindChatInteractions() {
  els.chatMessages.addEventListener('click', handleChatClick);
  els.chatMessages.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const avatar = event.target.closest('[data-pat-avatar]');
    if (avatar) {
      event.preventDefault();
      avatar.click();
      return;
    }
    const bubble = event.target.closest('.bubble');
    if (!bubble) return;
    event.preventDefault();
    bubble.click();
  });
  els.chatMessages.addEventListener('contextmenu', (event) => {
    const bubble = event.target.closest('.bubble');
    if (!bubble) return;
    event.preventDefault();
    if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
      openMessageActions(bubble.dataset.bubbleId);
    }
  });
  els.chatMessages.addEventListener('pointerdown', (event) => {
    const bubble = event.target.closest('.bubble');
    if (!bubble) return;
    pressOrigin = { x: event.clientX, y: event.clientY };
    pressMessageId = bubble.dataset.bubbleId;
    pressTimer = setTimeout(() => {
      ui.longPressUntil = Date.now() + 500;
      openMessageActions(pressMessageId);
      clearPressTimer();
    }, 560);
  });
  els.chatMessages.addEventListener('pointermove', (event) => {
    if (!pressOrigin) return;
    const dx = event.clientX - pressOrigin.x;
    const dy = event.clientY - pressOrigin.y;
    if (Math.hypot(dx, dy) > 12) clearPressTimer();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((name) => {
    els.chatMessages.addEventListener(name, clearPressTimer);
  });
  els.chatMenuBtn.addEventListener('click', openChatMenu);
  els.stickerBtn.addEventListener('click', openStickerPanel);
  if (els.doodleBtn) els.doodleBtn.addEventListener('click', openDoodleSheet);
  els.talkBtn.addEventListener('click', startReply);
  els.composer.addEventListener('submit', (event) => {
    event.preventDefault();
    sendUserMessage();
  });
  els.chatInput.addEventListener('input', autoResizeInput);
  els.chatInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendUserMessage();
    }
  });
}

/* Cards */

function getCategory(categoryId) {
  return state.cards.categories.find((category) => category.id === categoryId) || null;
}

function categoryOptions(selectedId) {
  return state.cards.categories
    .map((category) => `<option value="${category.id}"${category.id === selectedId ? ' selected' : ''}>${escapeHTML(category.name)}${category.blocked ? '（屏蔽）' : ''}</option>`)
    .join('');
}

function activeCards() {
  const blockedCategories = new Set(state.cards.categories.filter((category) => category.blocked).map((category) => category.id));
  return state.cards.items.filter((card) => !card.blocked && !blockedCategories.has(card.categoryId) && card.text.trim());
}

function getOrCreateCategory(name) {
  const cleanName = String(name || '').trim() || '未分组';
  const existing = state.cards.categories.find((category) => category.name === cleanName);
  if (existing) return existing;
  const category = {
    id: uid('cat'),
    name: cleanName,
    blocked: false,
    createdAt: Date.now(),
  };
  state.cards.categories.push(category);
  return category;
}

function addCardToLibrary(text, categoryId, blocked = false, silent = false) {
  const cleanText = String(text || '').trim();
  if (!cleanText) return false;
  const category = getCategory(categoryId) || state.cards.categories[0];
  if (!category) return false;
  const duplicate = state.cards.items.some((card) => normalizeForCompare(card.text) === normalizeForCompare(cleanText));
  if (duplicate) {
    if (!silent) toast('已存在相同字卡');
    return false;
  }
  state.cards.items.push({
    id: uid('card'),
    text: cleanText,
    categoryId: category.id,
    blocked,
    createdAt: Date.now(),
  });
  persist();
  return true;
}

function parseCardText(text, fallbackCategoryId) {
  const lines = String(text || '').split(/\r?\n/);
  let currentCategory = getCategory(fallbackCategoryId) || state.cards.categories[0];
  const entries = [];
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    const heading = line.match(/^【(.+)】$/);
    if (heading) {
      currentCategory = getOrCreateCategory(heading[1]);
      continue;
    }
    if (!currentCategory) currentCategory = getOrCreateCategory('未分组');
    entries.push({ text: line, categoryId: currentCategory.id });
  }
  return entries;
}

function addCardsFromText(text, fallbackCategoryId) {
  const entries = parseCardText(text, fallbackCategoryId);
  let added = 0;
  let skipped = 0;
  for (const entry of entries) {
    if (addCardToLibrary(entry.text, entry.categoryId, false, true)) {
      added += 1;
    } else {
      skipped += 1;
    }
  }
  persist();
  return { added, skipped };
}

function filteredCards() {
  let list = [...state.cards.items];
  if (ui.cardCategory !== 'all') {
    list = list.filter((card) => card.categoryId === ui.cardCategory);
  }
  const query = normalizeForCompare(ui.cardSearch);
  if (query) {
    list = list.filter((card) => normalizeForCompare(card.text).includes(query));
  }
  if (ui.cardSort === 'old') {
    list.sort((a, b) => a.createdAt - b.createdAt);
  } else if (ui.cardSort === 'length') {
    list.sort((a, b) => b.text.length - a.text.length || b.createdAt - a.createdAt);
  } else {
    list.sort((a, b) => b.createdAt - a.createdAt);
  }
  return list;
}

function renderChips() {
  const categories = [...state.cards.categories].sort((a, b) => a.createdAt - b.createdAt);
  const allCount = state.cards.items.length;
  const chips = [
    `<button class="chip${ui.cardCategory === 'all' ? ' is-active' : ''}" type="button" data-category="all">全部<span class="chip-count">${allCount}</span></button>`,
    ...categories.map((category) => {
      const count = state.cards.items.filter((card) => card.categoryId === category.id).length;
      return `<button class="chip${ui.cardCategory === category.id ? ' is-active' : ''}${category.blocked ? ' is-blocked' : ''}" type="button" data-category="${category.id}">${escapeHTML(category.name)}<span class="chip-count">${count}</span></button>`;
    }),
    `<button class="chip chip-add" type="button" data-add-category aria-label="新建分组">+</button>`,
  ];
  els.cardChips.innerHTML = chips.join('');
}

function cardItemMarkup(card) {
  const category = getCategory(card.categoryId);
  const selected = ui.selectedCards.has(card.id);
  const manage = ui.manageMode;
  return `
    <div class="card-item${card.blocked ? ' is-blocked' : ''}${selected ? ' is-selected' : ''}" data-card-id="${card.id}">
      ${manage ? `<button class="select-dot" type="button" data-select-card="${card.id}" aria-label="选择">${ICONS.check}</button>` : ''}
      <button class="card-main" type="button" data-card-main="${card.id}">
        <p class="card-text">${escapeHTML(card.text)}</p>
        <span class="card-group">${escapeHTML(category ? category.name : '未分组')}${category && category.blocked ? ' · 屏蔽' : ''}</span>
      </button>
      ${manage ? '' : `<button class="card-more" type="button" data-card-more="${card.id}" aria-label="字卡操作">${ICONS.more}</button>`}
    </div>`;
}

function renderCardList() {
  const list = filteredCards();
  els.cardCount.textContent = `${list.length} 张`;
  if (!list.length) {
    els.cardList.innerHTML = `
      <div class="empty-list">
        ${ICONS.card}
        <p>${state.cards.items.length ? '没有结果' : '还没有字卡'}</p>
      </div>`;
    return;
  }
  els.cardList.innerHTML = list.map(cardItemMarkup).join('');
}

function updateBulkBar() {
  els.bulkBar.hidden = !ui.manageMode;
  els.manageBtn.textContent = ui.manageMode ? '完成' : '管理';
  if (!ui.manageMode) return;
  const count = ui.selectedCards.size;
  els.bulkCount.textContent = `已选 ${count}`;
}

function renderCards() {
  if (ui.cardCategory !== 'all' && !getCategory(ui.cardCategory)) ui.cardCategory = 'all';
  els.cardSearch.value = ui.cardSearch;
  els.cardSort.value = ui.cardSort;
  renderChips();
  renderCardList();
  updateBulkBar();
}

function setManageMode(value) {
  ui.manageMode = value;
  ui.selectedCards.clear();
  renderCards();
}

function toggleCardSelection(cardId) {
  if (ui.selectedCards.has(cardId)) ui.selectedCards.delete(cardId);
  else ui.selectedCards.add(cardId);
  const card = els.cardList.querySelector(`[data-card-id="${cardId}"]`);
  if (card) card.classList.toggle('is-selected', ui.selectedCards.has(cardId));
  updateBulkBar();
}

function openCategoryPicker({ title = '移动字卡', selectedId = '', onPick }) {
  const options = state.cards.categories
    .map((category) => `<button class="category-option${category.id === selectedId ? ' is-active' : ''}" type="button" data-pick-category="${category.id}">${escapeHTML(category.name)}${category.blocked ? '（屏蔽）' : ''}</button>`)
    .join('');
  openSheet({
    title,
    body: `<div class="category-picker">${options}</div>`,
    onMount(sheet) {
      sheet.addEventListener('click', (event) => {
        const button = event.target.closest('[data-pick-category]');
        if (!button) return;
        closeModal();
        onPick(button.dataset.pickCategory);
      });
    },
  });
}

function openCardActions(cardId) {
  const card = state.cards.items.find((item) => item.id === cardId);
  if (!card) return;
  openActionSheet('字卡', [
    { label: '编辑', icon: 'edit', run: () => openCardEditor({ card }) },
    { label: '移动', icon: 'move', run: () => openCategoryPicker({ selectedId: card.categoryId, onPick: (categoryId) => {
      card.categoryId = categoryId;
      persist();
      renderCards();
      toast('已移动');
    } }) },
    { label: card.blocked ? '取消屏蔽' : '屏蔽', icon: 'block', run: () => {
      card.blocked = !card.blocked;
      persist();
      renderCards();
      toast(card.blocked ? '已屏蔽' : '已取消屏蔽');
    } },
    { label: '删除', icon: 'trash', danger: true, run: async () => {
      const confirmed = await openConfirm({ title: '删除字卡', text: '这张字卡将被删除。', confirmText: '删除', danger: true });
      if (!confirmed) return;
      state.cards.items = state.cards.items.filter((item) => item.id !== card.id);
      ui.selectedCards.delete(card.id);
      persist();
      renderCards();
      toast('已删除');
    } },
  ]);
}

function openCardEditor({ card = null, initialText = '', initialCategoryId = null, showTabs = false, fromMessage = false } = {}) {
  const isEdit = Boolean(card);
  const categories = state.cards.categories;
  const selectedCategoryId = initialCategoryId || (ui.cardCategory !== 'all' && getCategory(ui.cardCategory) ? ui.cardCategory : (categories[0] && categories[0].id));
  const title = isEdit ? '编辑字卡' : fromMessage ? '存入字卡' : '添加字卡';
  const singleValue = card ? card.text : initialText;
  let blocked = card ? card.blocked : false;
  const singlePanel = `
    <div data-panel="single">
      <div class="form-field">
        <label class="form-label">内容</label>
        <textarea class="form-textarea" data-card-text placeholder="写下一句话">${escapeHTML(singleValue)}</textarea>
      </div>
      <div class="form-field">
        <label class="form-label">分组</label>
        <select class="form-select" data-card-category>${categoryOptions(selectedCategoryId)}</select>
      </div>
      ${isEdit ? `<div class="setting-row" style="padding-left:0;padding-right:0"><span class="setting-label">屏蔽</span><button class="switch" type="button" data-card-blocked aria-pressed="${blocked ? 'true' : 'false'}"></button></div>` : ''}
    </div>`;
  const batchPanel = `
    <div data-panel="batch" hidden>
      <div class="form-field">
        <label class="form-label">批量内容</label>
        <textarea class="form-textarea" data-batch-text placeholder="【分组】&#10;第一张字卡&#10;第二张字卡&#10;【另一个分组】&#10;第三张字卡"></textarea>
      </div>
      <div class="form-field">
        <label class="form-label">默认分组</label>
        <select class="form-select" data-batch-category>${categoryOptions(selectedCategoryId)}</select>
      </div>
    </div>`;
  const body = `
    ${showTabs ? `<div class="tab-row"><button class="is-active" type="button" data-tab="single">单条</button><button type="button" data-tab="batch">批量</button></div>` : ''}
    ${showTabs ? singlePanel + batchPanel : singlePanel}
    <div class="sheet-buttons">
      <button class="button ghost" type="button" data-cancel>取消</button>
      <button class="button primary" type="button" data-save>${isEdit ? '保存' : '添加'}</button>
    </div>`;
  openSheet({
    title,
    body,
    onMount(sheet) {
      let activeTab = 'single';
      const textArea = sheet.querySelector('[data-card-text]');
      const batchArea = sheet.querySelector('[data-batch-text]');
      const blockSwitch = sheet.querySelector('[data-card-blocked]');
      const saveButton = sheet.querySelector('[data-save]');
      if (blockSwitch) {
        blockSwitch.addEventListener('click', () => {
          blocked = !blocked;
          blockSwitch.setAttribute('aria-pressed', blocked ? 'true' : 'false');
        });
      }
      if (showTabs) {
        sheet.querySelectorAll('[data-tab]').forEach((button) => {
          button.addEventListener('click', () => {
            activeTab = button.dataset.tab;
            sheet.querySelectorAll('[data-tab]').forEach((item) => item.classList.toggle('is-active', item === button));
            sheet.querySelector('[data-panel="single"]').hidden = activeTab !== 'single';
            sheet.querySelector('[data-panel="batch"]').hidden = activeTab !== 'batch';
            saveButton.textContent = activeTab === 'batch' ? '批量添加' : '添加';
            if (activeTab === 'batch') batchArea.focus();
            else textArea.focus();
          });
        });
      }
      sheet.querySelector('[data-cancel]').addEventListener('click', () => closeModal());
      saveButton.addEventListener('click', () => {
        if (activeTab === 'batch' && showTabs) {
          const fallbackId = sheet.querySelector('[data-batch-category]').value;
          const result = addCardsFromText(batchArea.value, fallbackId);
          if (!result.added) {
            toast(result.skipped ? '没有新的字卡' : '请输入内容');
            return;
          }
          closeModal();
          renderCards();
          toast(`已添加 ${result.added} 张${result.skipped ? `，跳过 ${result.skipped} 张` : ''}`);
          return;
        }
        const text = textArea.value.trim();
        if (!text) {
          toast('请输入内容');
          return;
        }
        const categoryId = sheet.querySelector('[data-card-category]').value;
        if (isEdit) {
          const duplicate = state.cards.items.some((item) => item.id !== card.id && normalizeForCompare(item.text) === normalizeForCompare(text));
          if (duplicate) {
            toast('已存在相同字卡');
            return;
          }
          card.text = text;
          card.categoryId = categoryId;
          card.blocked = blocked;
          persist();
          closeModal();
          renderCards();
          toast('已保存');
          return;
        }
        if (addCardToLibrary(text, categoryId, false)) {
          closeModal();
          renderCards();
          toast('已加入字卡');
        }
      });
    },
  });
}

function openCardFromMessage(message) {
  openCardEditor({
    initialText: message.text,
    fromMessage: true,
    initialCategoryId: ui.cardCategory !== 'all' && getCategory(ui.cardCategory) ? ui.cardCategory : null,
  });
}

function openAddCategoryPrompt(onDone = null) {
  openPrompt({ title: '新建分组', label: '名称', placeholder: '分组名称', confirmText: '新建' }).then((name) => {
    if (!name) return;
    const duplicate = state.cards.categories.some((category) => category.name === name);
    if (duplicate) {
      toast('分组已存在');
      return;
    }
    const category = getOrCreateCategory(name);
    persist();
    renderCards();
    toast(`已新建「${category.name}」`);
    if (onDone) setTimeout(onDone, 220);
  });
}

function openGroupManager() {
  const categories = [...state.cards.categories].sort((a, b) => a.createdAt - b.createdAt);
  const rows = categories.map((category) => {
    const count = state.cards.items.filter((card) => card.categoryId === category.id).length;
    return `
      <div class="group-row" data-group-id="${category.id}">
        <span class="group-row-name${category.blocked ? ' is-blocked' : ''}">${escapeHTML(category.name)}</span>
        <span class="group-row-count">${count}</span>
        <div class="group-row-actions">
          <button class="group-action" type="button" data-group-action="block" data-group-id="${category.id}" aria-label="屏蔽分组">${ICONS.block}</button>
          <button class="group-action" type="button" data-group-action="rename" data-group-id="${category.id}" aria-label="重命名">${ICONS.edit}</button>
          <button class="group-action" type="button" data-group-action="delete" data-group-id="${category.id}" aria-label="删除分组">${ICONS.trash}</button>
        </div>
      </div>`;
  }).join('');
  openSheet({
    title: '分组',
    body: `<div>${rows}</div><div class="sheet-buttons"><button class="button ghost" type="button" data-new-group>新建分组</button></div>`,
    onMount(sheet) {
      sheet.addEventListener('click', async (event) => {
        if (event.target.closest('[data-new-group]')) {
          openAddCategoryPrompt(openGroupManager);
          return;
        }
        const button = event.target.closest('[data-group-action]');
        if (!button) return;
        const category = getCategory(button.dataset.groupId);
        if (!category) return;
        if (button.dataset.groupAction === 'block') {
          category.blocked = !category.blocked;
          persist();
          renderCards();
          closeModal();
          setTimeout(openGroupManager, 220);
        }
        if (button.dataset.groupAction === 'rename') {
          const name = await openPrompt({ title: '重命名分组', label: '名称', value: category.name, confirmText: '保存' });
          if (!name) return;
          if (state.cards.categories.some((item) => item.id !== category.id && item.name === name)) {
            toast('分组已存在');
            return;
          }
          category.name = name;
          persist();
          renderCards();
          closeModal();
          setTimeout(openGroupManager, 220);
        }
        if (button.dataset.groupAction === 'delete') {
          const confirmed = await openConfirm({
            title: '删除分组',
            text: '分组内的字卡会移动到「未分组」。',
            confirmText: '删除',
            danger: true,
          });
          if (!confirmed) return;
          let fallback = state.cards.categories.find((item) => item.name === '未分组' && item.id !== category.id);
          if (!fallback) {
            fallback = { id: uid('cat'), name: '未分组', blocked: false, createdAt: Date.now() };
            state.cards.categories.push(fallback);
          } else {
            fallback.blocked = false;
          }
          state.cards.items.forEach((card) => {
            if (card.categoryId === category.id) card.categoryId = fallback.id;
          });
          state.cards.categories = state.cards.categories.filter((item) => item.id !== category.id);
          if (ui.cardCategory === category.id) ui.cardCategory = 'all';
          persist();
          renderCards();
          closeModal();
          toast('已删除分组');
        }
      });
    },
  });
}

async function runBulkAction(action) {
  const selected = [...ui.selectedCards];
  if (!selected.length) {
    toast('请先选择字卡');
    return;
  }
  if (action === 'cancel') {
    setManageMode(false);
    return;
  }
  if (action === 'move') {
    openCategoryPicker({
      title: '移动所选字卡',
      onPick(categoryId) {
        state.cards.items.forEach((card) => {
          if (ui.selectedCards.has(card.id)) card.categoryId = categoryId;
        });
        persist();
        renderCards();
        toast('已移动');
      },
    });
    return;
  }
  if (action === 'block') {
    const selectedCards = state.cards.items.filter((card) => ui.selectedCards.has(card.id));
    const allBlocked = selectedCards.every((card) => card.blocked);
    selectedCards.forEach((card) => { card.blocked = !allBlocked; });
    persist();
    renderCards();
    toast(allBlocked ? '已取消屏蔽' : '已屏蔽');
    return;
  }
  if (action === 'delete') {
    const confirmed = await openConfirm({
      title: '删除所选字卡',
      text: `将删除 ${selected.length} 张字卡。`,
      confirmText: '删除',
      danger: true,
    });
    if (!confirmed) return;
    state.cards.items = state.cards.items.filter((card) => !ui.selectedCards.has(card.id));
    ui.selectedCards.clear();
    persist();
    renderCards();
    toast('已删除');
  }
}

function exportCardsTxt() {
  const categories = [...state.cards.categories].sort((a, b) => a.createdAt - b.createdAt);
  const chunks = categories.map((category) => {
    const cards = state.cards.items
      .filter((card) => card.categoryId === category.id)
      .sort((a, b) => a.createdAt - b.createdAt)
      .map((card) => card.text);
    return `【${category.name}】\n${cards.join('\n')}`;
  });
  downloadText(chunks.join('\n\n'), `yuyin-cards-${dateStamp()}.txt`, 'text/plain;charset=utf-8');
  toast('字卡已导出');
}

async function importCardsTxt() {
  pickFile({ accept: '.txt,text/plain', onFiles: async (files) => {
    const text = await readFileAsText(files[0]);
    const fallback = getOrCreateCategory('未分组');
    const result = addCardsFromText(text, fallback.id);
    renderCards();
    toast(`已导入 ${result.added} 张${result.skipped ? `，跳过 ${result.skipped} 张` : ''}`);
  } });
}

function bindCardInteractions() {
  els.cardSearch.addEventListener('input', () => {
    ui.cardSearch = els.cardSearch.value;
    renderCardList();
  });
  els.cardSort.addEventListener('change', () => {
    ui.cardSort = els.cardSort.value;
    renderCardList();
  });
  els.manageBtn.addEventListener('click', () => setManageMode(!ui.manageMode));
  els.cardAddBtn.addEventListener('click', () => openCardEditor({ showTabs: true }));
  els.cardMoreBtn.addEventListener('click', () => {
    openActionSheet('字卡库', [
      { label: '导入 TXT', icon: 'upload', run: importCardsTxt },
      { label: '导出 TXT', icon: 'download', run: exportCardsTxt },
      { label: '分组管理', icon: 'folder', run: openGroupManager },
    ]);
  });
  els.cardChips.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add-category]');
    if (addButton) {
      openAddCategoryPrompt();
      return;
    }
    const chip = event.target.closest('[data-category]');
    if (!chip) return;
    ui.cardCategory = chip.dataset.category;
    renderChips();
    renderCardList();
  });
  els.cardList.addEventListener('click', (event) => {
    const more = event.target.closest('[data-card-more]');
    if (more) {
      openCardActions(more.dataset.cardMore);
      return;
    }
    const select = event.target.closest('[data-select-card]');
    if (select) {
      toggleCardSelection(select.dataset.selectCard);
      return;
    }
    const main = event.target.closest('[data-card-main]');
    if (!main) return;
    if (ui.manageMode) {
      toggleCardSelection(main.dataset.cardMain);
      return;
    }
    const card = state.cards.items.find((item) => item.id === main.dataset.cardMain);
    if (card) openCardEditor({ card });
  });
  els.bulkBar.addEventListener('click', (event) => {
    const button = event.target.closest('[data-bulk]');
    if (button) runBulkAction(button.dataset.bulk);
  });
}

/* Profile */

function profileAvatarMarkup(side) {
  const isContact = side === 'contact';
  const avatar = isContact ? state.profile.contactAvatar : state.profile.myAvatar;
  const name = isContact ? state.profile.contactName : state.profile.myName;
  const initial = String(name || '').trim().slice(0, 1);
  if (isContact) {
    return `
      <button class="profile-avatar" type="button" data-avatar="contact" aria-label="更换头像">
        ${avatar ? `<img src="${escapeHTML(avatar)}" alt="">` : `<span>${escapeHTML(initial)}</span>`}
        <span class="avatar-camera">${ICONS.camera}</span>
      </button>`;
  }
  return `
    <button class="avatar${avatar ? '' : ' avatar-empty'}" type="button" data-avatar="my" aria-label="更换头像">
      ${avatar ? `<img src="${escapeHTML(avatar)}" alt="">` : escapeHTML(initial)}
    </button>`;
}

function renderProfile() {
  const showName = state.settings.showName;
  const showAvatar = state.settings.showAvatar;
  els.profileBody.innerHTML = `
    <section class="profile-hero">
      ${profileAvatarMarkup('contact')}
      <input class="profile-name-input" type="text" value="${escapeHTML(state.profile.contactName)}" data-profile-name="contactName" aria-label="对方名称">
    </section>

    <section class="profile-section">
      <h2 class="section-label">显示</h2>
      <div class="toggle-grid">
        <div class="toggle-cell"><span>名称</span><button class="switch" type="button" data-toggle="showName" aria-pressed="${showName ? 'true' : 'false'}" aria-label="显示名称"></button></div>
        <div class="toggle-cell"><span>头像</span><button class="switch" type="button" data-toggle="showAvatar" aria-pressed="${showAvatar ? 'true' : 'false'}" aria-label="显示头像"></button></div>
      </div>
    </section>

    <section class="profile-section">
      <h2 class="section-label">我</h2>
      <div class="profile-card">
        <div class="profile-row">
          ${profileAvatarMarkup('my')}
          <div class="profile-row-main">
            <input class="profile-name-input" type="text" value="${escapeHTML(state.profile.myName)}" data-profile-name="myName" aria-label="我的名称" style="margin:0;padding:4px 0;text-align:left;font-size:16px;">
          </div>
        </div>
      </div>
    </section>`;
}

function openAvatarMenu(side) {
  const isContact = side === 'contact';
  const avatar = isContact ? state.profile.contactAvatar : state.profile.myAvatar;
  const actions = [
    { label: '上传头像', icon: 'image', run: () => pickAvatar(side) },
  ];
  if (avatar) {
    actions.push({
      label: '移除头像',
      icon: 'trash',
      danger: true,
      run: () => {
        if (isContact) state.profile.contactAvatar = null;
        else state.profile.myAvatar = null;
        persist();
        renderProfile();
        if (ui.screen === 'chat') renderChat();
        toast('已移除');
      },
    });
  }
  openActionSheet('头像', actions);
}

function pickAvatar(side) {
  pickFile({ accept: 'image/*', onFiles: async (files) => {
    try {
      const file = files[0];
      const type = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      const data = await compressImage(file, { maxSize: 720, quality: 0.9, type });
      if (side === 'contact') state.profile.contactAvatar = data;
      else state.profile.myAvatar = data;
      persist();
      renderProfile();
      if (ui.screen === 'chat') renderChat();
      toast('头像已更新');
    } catch (error) {
      toast('头像处理失败');
    }
  } });
}

function syncToggle(key) {
  document.querySelectorAll(`[data-toggle="${key}"]`).forEach((button) => {
    button.setAttribute('aria-pressed', state.settings[key] ? 'true' : 'false');
  });
}

function syncThemeButtons() {
  document.querySelectorAll('[data-theme-option]').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.themeOption === state.settings.theme);
  });
}

function syncReadStyleButtons() {
  document.querySelectorAll('[data-read-style]').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.readStyle === state.settings.readStyle);
  });
}

async function setSettingToggle(key) {
  if (key === 'notifications') {
    if (state.settings.notifications) {
      state.settings.notifications = false;
      syncToggle('notifications');
      persist();
      return;
    }
    if (!('Notification' in window)) {
      toast('当前环境不支持通知');
      return;
    }
    if (Notification.permission === 'denied') {
      toast('通知权限已被拒绝');
      return;
    }
    let permission = Notification.permission;
    if (permission !== 'granted') {
      permission = await Notification.requestPermission();
    }
    if (permission !== 'granted') {
      toast('通知权限未开启');
      return;
    }
    state.settings.notifications = true;
    syncToggle('notifications');
    persist();
    toast('通知已开启');
    return;
  }
  state.settings[key] = !state.settings[key];
  syncToggle(key);
  persist();
  if (key === 'proactiveEnabled') scheduleProactive(true);
  if (key === 'letterProactiveEnabled') {
    scheduleLetterProactive(true);
    if (!state.settings.letterProactiveEnabled) {
      state.runtime.nextLetterProactiveAt = null;
      persist();
    }
  }
  if (key === 'recordAutoEnabled' && state.settings.recordAutoEnabled) {
    autoGenerateRecordToday();
  }
  if (key === 'showName' || key === 'showAvatar') {
    if (ui.screen === 'chat') renderChat();
  }
  if (key === 'showTime' || key === 'showRead') {
    if (ui.screen === 'chat') renderChat();
  }
}

function setTheme(theme) {
  if (!['auto', 'light', 'dark'].includes(theme)) return;
  state.settings.theme = theme;
  applyTheme();
  syncThemeButtons();
  persist();
}

function setReadStyle(style) {
  if (!['muted', 'italic', 'pill'].includes(style)) return;
  state.settings.readStyle = style;
  syncReadStyleButtons();
  persist();
}

function quickToggleTheme() {
  state.settings.theme = effectiveTheme() === 'dark' ? 'light' : 'dark';
  applyTheme();
  syncThemeButtons();
  persist();
}

function bindProfileInteractions() {
  els.profileBody.addEventListener('input', (event) => {
    const input = event.target.closest('[data-profile-name]');
    if (!input) return;
    state.profile[input.dataset.profileName] = input.value;
    persist();
  });
  els.profileBody.addEventListener('click', (event) => {
    const toggle = event.target.closest('[data-toggle]');
    if (toggle) {
      setSettingToggle(toggle.dataset.toggle);
      return;
    }
    const avatar = event.target.closest('[data-avatar]');
    if (avatar) openAvatarMenu(avatar.dataset.avatar);
  });
}

/* Settings */

function switchMarkup(key, label = '') {
  return `<button class="switch" type="button" data-toggle="${key}" aria-pressed="${state.settings[key] ? 'true' : 'false'}" aria-label="${escapeHTML(label || key)}"></button>`;
}

function rangeProgress(value, min, max) {
  const number = Number(value);
  const low = Number(min);
  const high = Number(max);
  if (!Number.isFinite(number) || high <= low) return '50%';
  return `${Math.min(100, Math.max(0, ((number - low) / (high - low)) * 100))}%`;
}

function soundListMarkup() {
  return allSounds().map((sound) => {
    const selected = sound.id === state.settings.selectedSoundId;
    return `
      <div class="sound-item${selected ? ' is-selected' : ''}" data-sound-id="${sound.id}">
        <button class="sound-radio" type="button" data-action="select-sound" data-id="${sound.id}" aria-label="选择音效"></button>
        <span class="sound-name">${escapeHTML(sound.name)}</span>
        <button class="sound-action" type="button" data-action="preview-sound" data-id="${sound.id}" aria-label="试听">${ICONS.play}</button>
        ${sound.kind === 'custom' ? `<button class="sound-action" type="button" data-action="delete-sound" data-id="${sound.id}" aria-label="删除音效">${ICONS.trash}</button>` : ''}
      </div>`;
  }).join('');
}

function renderSoundList() {
  const list = els.settingsBody.querySelector('[data-sound-list]');
  if (list) list.innerHTML = soundListMarkup();
}

function renderSettings() {
  const settings = state.settings;
  const background = settings.chatBackground;
  const letterProactiveFields = settings.letterProactiveMode === 'daily'
    ? `<div class="setting-stack">
        <div class="setting-stack-head"><label>每日概率</label><output data-output="letterDailyChance">${Math.round(settings.letterDailyChance)}%</output></div>
        <input class="range" type="range" min="0" max="100" value="${settings.letterDailyChance}" data-field="letterDailyChance" style="--range-progress:${rangeProgress(settings.letterDailyChance, 0, 100)}">
      </div>`
    : `<div class="setting-stack">
        <div class="setting-stack-head"><label>间隔</label></div>
        <div class="inline-range">
          <input class="number-input" type="number" min="1" max="1440" value="${settings.letterProactiveMin}" data-field="letterProactiveMin">
          <span>—</span>
          <input class="number-input" type="number" min="1" max="1440" value="${settings.letterProactiveMax}" data-field="letterProactiveMax">
          <select class="quiet-select" data-field="letterProactiveUnit">
            <option value="minutes"${settings.letterProactiveUnit === 'minutes' ? ' selected' : ''}>分钟</option>
            <option value="hours"${settings.letterProactiveUnit === 'hours' ? ' selected' : ''}>小时</option>
          </select>
        </div>
      </div>`;
  els.settingsBody.innerHTML = `
    <section class="settings-section">
      <h2 class="settings-title">对话</h2>
      <div class="settings-card">
        <div class="setting-row">
          <span class="setting-label">回复延迟</span>
          <div class="inline-range">
            <input class="number-input" type="number" min="0" max="600" value="${settings.replyMin}" data-field="replyMin">
            <span>—</span>
            <input class="number-input" type="number" min="0" max="600" value="${settings.replyMax}" data-field="replyMax">
            <span>秒</span>
          </div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>主动消息</label>${switchMarkup('proactiveEnabled', '主动消息')}</div>
          <div class="inline-range">
            <span>每</span>
            <input class="number-input" type="number" min="1" max="1440" value="${settings.proactiveMin}" data-field="proactiveMin">
            <span>—</span>
            <input class="number-input" type="number" min="1" max="1440" value="${settings.proactiveMax}" data-field="proactiveMax">
            <span>分钟</span>
          </div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>已读不回</label>${switchMarkup('readNoReply', '已读不回')}</div>
          <div class="dual-range">
            <input class="range" type="range" min="0" max="100" value="${settings.readNoReplyChance}" data-field="readNoReplyChance" style="--range-progress:${rangeProgress(settings.readNoReplyChance, 0, 100)}">
            <output data-output="readNoReplyChance">${Math.round(settings.readNoReplyChance)}%</output>
          </div>
        </div>
        <div class="toggle-grid settings-toggle-grid">
          <div class="toggle-cell"><span>引用回复</span>${switchMarkup('quoteEnabled', '引用回复')}</div>
          <div class="toggle-cell"><span>连句模式</span>${switchMarkup('consecutiveEnabled', '连句模式')}</div>
        </div>
        <div class="setting-row">
          <span class="setting-label">正在输入</span>
          <input class="wide-input" type="text" value="${escapeHTML(settings.typingText)}" data-field="typingText">
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">提醒</h2>
      <div class="settings-card">
        <div class="setting-row"><span class="setting-label">系统通知</span>${switchMarkup('notifications', '系统通知')}</div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">外观</h2>
      <div class="settings-card">
        <div class="setting-row">
          <span class="setting-label">主题</span>
          <div class="segmented">
            <button type="button" data-theme-option="auto" class="${settings.theme === 'auto' ? 'is-active' : ''}">自动</button>
            <button type="button" data-theme-option="light" class="${settings.theme === 'light' ? 'is-active' : ''}">日间</button>
            <button type="button" data-theme-option="dark" class="${settings.theme === 'dark' ? 'is-active' : ''}">夜间</button>
          </div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>字号</label><output data-output="fontSize">${Math.round(settings.fontSize)}</output></div>
          <input class="range" type="range" min="12" max="22" step="1" value="${settings.fontSize}" data-field="fontSize" style="--range-progress:${rangeProgress(settings.fontSize, 12, 22)}">
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>系统字体</label></div>
          <input class="wide-input" type="text" value="${escapeHTML(settings.fontFamily)}" data-field="fontFamily">
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>字体链接</label></div>
          <input class="wide-input" type="text" value="${escapeHTML(settings.fontUrl)}" data-field="fontUrl" placeholder="https://">
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>气泡 CSS</label></div>
          <textarea class="wide-textarea" data-field="bubbleCss" placeholder="border-radius: 20px;">${escapeHTML(settings.bubbleCss)}</textarea>
        </div>
        <div class="setting-row">
          <span class="setting-label">聊天背景</span>
          <div class="background-actions">
            <div class="background-preview${background ? '' : ' is-empty'}" data-bg-preview${background ? ` style="background-image:url('${background}')"` : ''}></div>
            <button class="mini-button" type="button" data-action="upload-background">上传</button>
            ${background ? '<button class="mini-button" type="button" data-action="remove-background">移除</button>' : ''}
          </div>
        </div>
        <div class="toggle-grid settings-toggle-grid">
          <div class="toggle-cell"><span>时间戳</span>${switchMarkup('showTime', '时间戳')}</div>
          <div class="toggle-cell"><span>已读</span>${switchMarkup('showRead', '已读')}</div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>已读样式</label></div>
          <input class="wide-input" type="text" value="${escapeHTML(settings.readLabel)}" data-field="readLabel">
          <div class="segmented" style="margin-top:10px">
            <button type="button" data-read-style="muted" class="${settings.readStyle === 'muted' ? 'is-active' : ''}">淡色</button>
            <button type="button" data-read-style="italic" class="${settings.readStyle === 'italic' ? 'is-active' : ''}">斜体</button>
            <button type="button" data-read-style="pill" class="${settings.readStyle === 'pill' ? 'is-active' : ''}">描边</button>
          </div>
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">声音</h2>
      <div class="settings-card">
        <div class="toggle-grid settings-toggle-grid">
          <div class="toggle-cell"><span>消息音效</span>${switchMarkup('soundEnabled', '消息音效')}</div>
          <div class="toggle-cell"><span>随机播放</span>${switchMarkup('randomSound', '随机播放')}</div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>音效列表</label><button class="text-button" type="button" data-action="upload-sound">添加</button></div>
          <div class="sound-list" data-sound-list>${soundListMarkup()}</div>
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">表情</h2>
      <div class="settings-card">
        <div class="toggle-grid settings-toggle-grid">
          <div class="toggle-cell"><span>对方随机发表情</span>${switchMarkup('stickerRandomEnabled', '对方随机发表情')}</div>
          <div class="toggle-cell"><span>表情管理</span><button class="mini-button" type="button" data-action="manage-stickers">打开</button></div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>发送概率</label><output data-output="stickerChance">${Math.round(settings.stickerChance)}%</output></div>
          <input class="range" type="range" min="0" max="100" value="${settings.stickerChance}" data-field="stickerChance" style="--range-progress:${rangeProgress(settings.stickerChance, 0, 100)}">
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">拍一拍</h2>
      <div class="settings-card">
        <div class="setting-stack">
          <div class="setting-stack-head"><label>对方主动拍一拍</label>${switchMarkup('patProactiveEnabled', '对方主动拍一拍')}</div>
          <div class="dual-range">
            <input class="range" type="range" min="0" max="100" value="${settings.patProactiveChance}" data-field="patProactiveChance" style="--range-progress:${rangeProgress(settings.patProactiveChance, 0, 100)}">
            <output data-output="patProactiveChance">${Math.round(settings.patProactiveChance)}%</output>
          </div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>文案方式</label><button class="text-button" type="button" data-action="manage-pat-copies">管理文案</button></div>
          <div class="segmented">
            <button type="button" data-pat-mode="random" class="${settings.patCopyMode === 'random' ? 'is-active' : ''}">随机文案</button>
            <button type="button" data-pat-mode="fixed" class="${settings.patCopyMode === 'fixed' ? 'is-active' : ''}">固定文案</button>
          </div>
          <div class="pat-fixed-select"${settings.patCopyMode === 'fixed' ? '' : ' hidden'}>
            <select class="quiet-select" data-field="patFixedCopyId" aria-label="固定文案">
              ${state.patCopies.map((copy) => `<option value="${copy.id}"${copy.id === settings.patFixedCopyId ? ' selected' : ''}>${escapeHTML(copy.text)}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">涂鸦</h2>
      <div class="settings-card">
        <div class="setting-stack">
          <div class="setting-stack-head"><label>对方随机涂鸦</label>${switchMarkup('doodleEnabled', '对方随机涂鸦')}</div>
          <div class="dual-range">
            <input class="range" type="range" min="0" max="100" value="${settings.doodleChance}" data-field="doodleChance" style="--range-progress:${rangeProgress(settings.doodleChance, 0, 100)}">
            <output data-output="doodleChance">${Math.round(settings.doodleChance)}%</output>
          </div>
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">形象库</h2>
      <div class="settings-card">
        <div class="setting-stack">
          <div class="setting-stack-head"><label>对方自动更换形象</label>${switchMarkup('imageAutoEnabled', '对方自动更换形象')}</div>
          <div class="dual-range">
            <input class="range" type="range" min="0" max="100" value="${settings.imageAutoChance}" data-field="imageAutoChance" style="--range-progress:${rangeProgress(settings.imageAutoChance, 0, 100)}">
            <output data-output="imageAutoChance">${Math.round(settings.imageAutoChance)}%</output>
          </div>
        </div>
        <div class="setting-row">
          <span class="setting-label">形象与称呼</span>
          <button class="mini-button" type="button" data-action="open-images">打开</button>
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">问卷</h2>
      <div class="settings-card">
        <div class="setting-row">
          <span class="setting-label">回答延迟</span>
          <div class="inline-range">
            <input class="number-input" type="number" min="0" max="600" value="${settings.surveyDelayMin}" data-field="surveyDelayMin">
            <span>—</span>
            <input class="number-input" type="number" min="0" max="600" value="${settings.surveyDelayMax}" data-field="surveyDelayMax">
            <span>秒</span>
          </div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>回答概率</label><output data-output="surveyAnswerChance">${Math.round(settings.surveyAnswerChance)}%</output></div>
          <input class="range" type="range" min="0" max="100" value="${settings.surveyAnswerChance}" data-field="surveyAnswerChance" style="--range-progress:${rangeProgress(settings.surveyAnswerChance, 0, 100)}">
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>回答方式</label></div>
          <div class="segmented">
            <button type="button" data-survey-strategy="random" class="${settings.surveyStrategy === 'random' ? 'is-active' : ''}">随机</button>
            <button type="button" data-survey-strategy="preset" class="${settings.surveyStrategy === 'preset' ? 'is-active' : ''}">预设</button>
          </div>
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">记录</h2>
      <div class="settings-card">
        <div class="setting-stack">
          <div class="setting-stack-head"><label>对方记录</label>${switchMarkup('recordAutoEnabled', '对方记录')}</div>
          <div class="segmented">
            <button type="button" data-record-source="random" class="${settings.recordAutoSource === 'random' ? 'is-active' : ''}">随机文字</button>
            <button type="button" data-record-source="cards" class="${settings.recordAutoSource === 'cards' ? 'is-active' : ''}">字卡提取</button>
          </div>
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">信箱</h2>
      <div class="settings-card">
        <div class="setting-stack">
          <div class="setting-stack-head"><label>对方回信</label>${switchMarkup('letterReplyEnabled', '对方回信')}</div>
          <div class="inline-range">
            <span>延迟</span>
            <input class="number-input" type="number" min="1" max="1440" value="${settings.letterReplyMin}" data-field="letterReplyMin">
            <span>—</span>
            <input class="number-input" type="number" min="1" max="1440" value="${settings.letterReplyMax}" data-field="letterReplyMax">
            <select class="quiet-select" data-field="letterReplyUnit">
              <option value="minutes"${settings.letterReplyUnit === 'minutes' ? ' selected' : ''}>分钟</option>
              <option value="hours"${settings.letterReplyUnit === 'hours' ? ' selected' : ''}>小时</option>
            </select>
          </div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>主动来信</label>${switchMarkup('letterProactiveEnabled', '主动来信')}</div>
          <div class="segmented">
            <button type="button" data-letter-mode="interval" class="${settings.letterProactiveMode === 'interval' ? 'is-active' : ''}">按间隔</button>
            <button type="button" data-letter-mode="daily" class="${settings.letterProactiveMode === 'daily' ? 'is-active' : ''}">按概率</button>
          </div>
          ${letterProactiveFields}
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>内容来源</label></div>
          <div class="segmented">
            <button type="button" data-letter-source="templates" class="${settings.letterContentSource === 'templates' ? 'is-active' : ''}">模板</button>
            <button type="button" data-letter-source="cards" class="${settings.letterContentSource === 'cards' ? 'is-active' : ''}">字卡</button>
            <button type="button" data-letter-source="mix" class="${settings.letterContentSource === 'mix' ? 'is-active' : ''}">混合</button>
          </div>
        </div>
        <div class="toggle-grid settings-toggle-grid">
          <div class="toggle-cell"><span>未读通知</span>${switchMarkup('letterNotify', '未读通知')}</div>
          <div class="toggle-cell"><span>信件模板</span><button class="mini-button" type="button" data-action="manage-letter-templates">打开</button></div>
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">数据</h2>
      <div class="settings-card">
        <div class="data-grid">
          <button class="data-button" type="button" data-action="export-all">${ICONS.download}<span>导出全部</span></button>
          <button class="data-button" type="button" data-action="import-all">${ICONS.upload}<span>导入全部</span></button>
          <button class="data-button" type="button" data-action="export-cards">${ICONS.download}<span>导出字卡</span></button>
          <button class="data-button" type="button" data-action="import-cards">${ICONS.upload}<span>导入字卡</span></button>
          <button class="data-button danger full" type="button" data-action="reset-all">${ICONS.reset}<span>重置所有数据</span></button>
        </div>
      </div>
    </section>`;

  els.settingsBody.querySelectorAll('.range').forEach(paintRange);
}

function paintRange(input) {
  if (!input || input.type !== 'range') return;
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  input.style.setProperty('--range-progress', rangeProgress(input.value, min, max));
}

function updateOutput(name, value) {
  const output = els.settingsBody.querySelector(`[data-output="${name}"]`);
  if (output) output.textContent = value;
}

function handleSettingInput(input, commit = false) {
  const key = input.dataset.field;
  if (!key) return;
  if (key === 'replyMin' || key === 'replyMax') {
    if (!commit) return;
    let value = clampNumber(input.value, 0, 600, state.settings[key]);
    if (key === 'replyMin' && value > state.settings.replyMax) state.settings.replyMax = value;
    if (key === 'replyMax' && value < state.settings.replyMin) state.settings.replyMin = value;
    state.settings[key] = value;
    const minInput = els.settingsBody.querySelector('[data-field="replyMin"]');
    const maxInput = els.settingsBody.querySelector('[data-field="replyMax"]');
    if (minInput) minInput.value = Math.round(state.settings.replyMin);
    if (maxInput) maxInput.value = Math.round(state.settings.replyMax);
    persist();
    return;
  }
  if (key === 'proactiveMin' || key === 'proactiveMax') {
    if (!commit) return;
    let value = clampNumber(input.value, 1, 1440, state.settings[key]);
    if (key === 'proactiveMin' && value > state.settings.proactiveMax) state.settings.proactiveMax = value;
    if (key === 'proactiveMax' && value < state.settings.proactiveMin) state.settings.proactiveMin = value;
    state.settings[key] = value;
    const minInput = els.settingsBody.querySelector('[data-field="proactiveMin"]');
    const maxInput = els.settingsBody.querySelector('[data-field="proactiveMax"]');
    if (minInput) minInput.value = Math.round(state.settings.proactiveMin);
    if (maxInput) maxInput.value = Math.round(state.settings.proactiveMax);
    persist();
    scheduleProactive(true);
    return;
  }
  if (key === 'readNoReplyChance') {
    state.settings.readNoReplyChance = clampNumber(input.value, 0, 100, 30);
    paintRange(input);
    updateOutput('readNoReplyChance', `${Math.round(state.settings.readNoReplyChance)}%`);
    persist();
    return;
  }
  if (key === 'fontSize') {
    state.settings.fontSize = clampNumber(input.value, 12, 22, 16);
    paintRange(input);
    updateOutput('fontSize', `${Math.round(state.settings.fontSize)}`);
    applyFont();
    persist();
    return;
  }
  if (key === 'fontFamily') {
    state.settings.fontFamily = input.value;
    applyFont();
    persist();
    return;
  }
  if (key === 'fontUrl') {
    if (!commit) return;
    state.settings.fontUrl = input.value.trim();
    applyFont();
    persist();
    return;
  }
  if (key === 'bubbleCss') {
    state.settings.bubbleCss = input.value;
    applyBubbleCss();
    persist();
    return;
  }
  if (key === 'typingText') {
    state.settings.typingText = input.value || '正在输入';
    persist();
    return;
  }
  if (key === 'readLabel') {
    state.settings.readLabel = input.value || '已读';
    persist();
    return;
  }
  if (key === 'stickerChance') {
    state.settings.stickerChance = clampNumber(input.value, 0, 100, 18);
    paintRange(input);
    updateOutput('stickerChance', `${Math.round(state.settings.stickerChance)}%`);
    persist();
    return;
  }
  if (key === 'doodleChance') {
    state.settings.doodleChance = clampNumber(input.value, 0, 100, 22);
    paintRange(input);
    updateOutput('doodleChance', `${Math.round(state.settings.doodleChance)}%`);
    persist();
    return;
  }
  if (key === 'patProactiveChance') {
    state.settings.patProactiveChance = clampNumber(input.value, 0, 100, 30);
    paintRange(input);
    updateOutput('patProactiveChance', `${Math.round(state.settings.patProactiveChance)}%`);
    persist();
    return;
  }
  if (key === 'imageAutoChance') {
    state.settings.imageAutoChance = clampNumber(input.value, 0, 100, 35);
    paintRange(input);
    updateOutput('imageAutoChance', `${Math.round(state.settings.imageAutoChance)}%`);
    persist();
    return;
  }
  if (key === 'patFixedCopyId') {
    state.settings.patFixedCopyId = input.value;
    persist();
    return;
  }
  if (key === 'surveyDelayMin' || key === 'surveyDelayMax') {
    if (!commit) return;
    let value = clampNumber(input.value, 0, 600, state.settings[key]);
    if (key === 'surveyDelayMin' && value > state.settings.surveyDelayMax) state.settings.surveyDelayMax = value;
    if (key === 'surveyDelayMax' && value < state.settings.surveyDelayMin) state.settings.surveyDelayMin = value;
    state.settings[key] = value;
    const minInput = els.settingsBody.querySelector('[data-field="surveyDelayMin"]');
    const maxInput = els.settingsBody.querySelector('[data-field="surveyDelayMax"]');
    if (minInput) minInput.value = Math.round(state.settings.surveyDelayMin);
    if (maxInput) maxInput.value = Math.round(state.settings.surveyDelayMax);
    persist();
    return;
  }
  if (key === 'surveyAnswerChance') {
    state.settings.surveyAnswerChance = clampNumber(input.value, 0, 100, 85);
    paintRange(input);
    updateOutput('surveyAnswerChance', `${Math.round(state.settings.surveyAnswerChance)}%`);
    persist();
    return;
  }
  if (key === 'letterReplyMin' || key === 'letterReplyMax') {
    if (!commit) return;
    let value = clampNumber(input.value, 1, 1440, state.settings[key]);
    if (key === 'letterReplyMin' && value > state.settings.letterReplyMax) state.settings.letterReplyMax = value;
    if (key === 'letterReplyMax' && value < state.settings.letterReplyMin) state.settings.letterReplyMin = value;
    state.settings[key] = value;
    const minInput = els.settingsBody.querySelector('[data-field="letterReplyMin"]');
    const maxInput = els.settingsBody.querySelector('[data-field="letterReplyMax"]');
    if (minInput) minInput.value = Math.round(state.settings.letterReplyMin);
    if (maxInput) maxInput.value = Math.round(state.settings.letterReplyMax);
    persist();
    return;
  }
  if (key === 'letterReplyUnit') {
    state.settings.letterReplyUnit = input.value === 'hours' ? 'hours' : 'minutes';
    persist();
    return;
  }
  if (key === 'letterProactiveMin' || key === 'letterProactiveMax') {
    if (!commit) return;
    let value = clampNumber(input.value, 1, 1440, state.settings[key]);
    if (key === 'letterProactiveMin' && value > state.settings.letterProactiveMax) state.settings.letterProactiveMax = value;
    if (key === 'letterProactiveMax' && value < state.settings.letterProactiveMin) state.settings.letterProactiveMin = value;
    state.settings[key] = value;
    const minInput = els.settingsBody.querySelector('[data-field="letterProactiveMin"]');
    const maxInput = els.settingsBody.querySelector('[data-field="letterProactiveMax"]');
    if (minInput) minInput.value = Math.round(state.settings.letterProactiveMin);
    if (maxInput) maxInput.value = Math.round(state.settings.letterProactiveMax);
    persist();
    scheduleLetterProactive(true);
    return;
  }
  if (key === 'letterProactiveUnit') {
    state.settings.letterProactiveUnit = input.value === 'minutes' ? 'minutes' : 'hours';
    persist();
    scheduleLetterProactive(true);
    return;
  }
  if (key === 'letterDailyChance') {
    state.settings.letterDailyChance = clampNumber(input.value, 0, 100, 35);
    paintRange(input);
    updateOutput('letterDailyChance', `${Math.round(state.settings.letterDailyChance)}%`);
    persist();
    return;
  }
}

function uploadBackground() {
  pickFile({ accept: 'image/*', onFiles: async (files) => {
    try {
      const data = await compressImage(files[0], { maxSize: 1800, quality: 0.82, type: 'image/jpeg' });
      state.settings.chatBackground = data;
      applyChatBackground();
      persist();
      renderSettings();
      toast('背景已更新');
    } catch (error) {
      toast('背景处理失败');
    }
  } });
}

function removeBackground() {
  state.settings.chatBackground = null;
  applyChatBackground();
  persist();
  renderSettings();
  toast('背景已移除');
}

function uploadSounds() {
  pickFile({ accept: 'audio/*', multiple: true, onFiles: async (files) => {
    let added = 0;
    for (const file of files) {
      if (file.size > 5 * 1024 * 1024) {
        toast(`「${file.name}」过大`);
        continue;
      }
      try {
        const data = await readFileAsDataURL(file);
        state.sounds.push({
          id: uid('sound'),
          name: file.name.replace(/\.[^.]+$/, '') || '自定义音效',
          data,
          createdAt: Date.now(),
        });
        added += 1;
      } catch (error) {
        // Skip unreadable files.
      }
    }
    if (added) {
      persist();
      renderSoundList();
      toast(`已添加 ${added} 个音效`);
    }
  } });
}

async function deleteSound(soundId) {
  const sound = state.sounds.find((item) => item.id === soundId);
  if (!sound) return;
  const confirmed = await openConfirm({ title: '删除音效', text: `「${sound.name}」将被删除。`, confirmText: '删除', danger: true });
  if (!confirmed) return;
  state.sounds = state.sounds.filter((item) => item.id !== soundId);
  if (state.settings.selectedSoundId === soundId) state.settings.selectedSoundId = 'soft';
  persist();
  renderSoundList();
  toast('已删除');
}

function selectSound(soundId) {
  state.settings.selectedSoundId = soundId;
  persist();
  renderSoundList();
}

function bindSettingsInteractions() {
  els.settingsBody.addEventListener('click', (event) => {
    const toggle = event.target.closest('[data-toggle]');
    if (toggle) {
      setSettingToggle(toggle.dataset.toggle);
      return;
    }
    const themeButton = event.target.closest('[data-theme-option]');
    if (themeButton) {
      setTheme(themeButton.dataset.themeOption);
      return;
    }
    const readStyleButton = event.target.closest('[data-read-style]');
    if (readStyleButton) {
      setReadStyle(readStyleButton.dataset.readStyle);
      return;
    }
    const surveyStrategy = event.target.closest('[data-survey-strategy]');
    if (surveyStrategy) {
      state.settings.surveyStrategy = surveyStrategy.dataset.surveyStrategy === 'preset' ? 'preset' : 'random';
      persist();
      renderSettings();
      return;
    }
    const recordSource = event.target.closest('[data-record-source]');
    if (recordSource) {
      state.settings.recordAutoSource = recordSource.dataset.recordSource === 'cards' ? 'cards' : 'random';
      persist();
      renderSettings();
      return;
    }
    const letterMode = event.target.closest('[data-letter-mode]');
    if (letterMode) {
      state.settings.letterProactiveMode = letterMode.dataset.letterMode === 'daily' ? 'daily' : 'interval';
      persist();
      scheduleLetterProactive(true);
      renderSettings();
      return;
    }
    const letterSource = event.target.closest('[data-letter-source]');
    if (letterSource) {
      state.settings.letterContentSource = ['templates', 'cards', 'mix'].includes(letterSource.dataset.letterSource) ? letterSource.dataset.letterSource : 'mix';
      persist();
      renderSettings();
      return;
    }
    const patMode = event.target.closest('[data-pat-mode]');
    if (patMode) {
      state.settings.patCopyMode = patMode.dataset.patMode === 'fixed' ? 'fixed' : 'random';
      persist();
      renderSettings();
      return;
    }
    const action = event.target.closest('[data-action]');
    if (action) {
      const name = action.dataset.action;
      if (name === 'upload-background') uploadBackground();
      if (name === 'remove-background') removeBackground();
      if (name === 'upload-sound') uploadSounds();
      if (name === 'preview-sound') playSoundById(action.dataset.id);
      if (name === 'select-sound') selectSound(action.dataset.id);
      if (name === 'delete-sound') deleteSound(action.dataset.id);
      if (name === 'export-all') exportAllData();
      if (name === 'import-all') importAllData();
      if (name === 'export-cards') exportCardsTxt();
      if (name === 'import-cards') importCardsTxt();
      if (name === 'manage-stickers') openStickerPanel();
      if (name === 'manage-pat-copies') openPatCopyManager();
      if (name === 'open-images') openScreen('images');
      if (name === 'manage-letter-templates') openLetterTemplateLibrary();
      if (name === 'reset-all') resetAllData();
      return;
    }
    const soundItem = event.target.closest('.sound-item');
    if (soundItem) selectSound(soundItem.dataset.soundId);
  });
  els.settingsBody.addEventListener('input', (event) => {
    const field = event.target.closest('[data-field]');
    if (!field) return;
    handleSettingInput(field, false);
  });
  els.settingsBody.addEventListener('change', (event) => {
    const field = event.target.closest('[data-field]');
    if (!field) return;
    handleSettingInput(field, true);
  });
}

/* Stickers */

function stickerSectionLabel(section) {
  return section === 'theirs' ? '对方的表情包' : '我的表情包';
}

function stickerGridMarkup(section) {
  const list = state.stickers[section] || [];
  if (!list.length) {
    return `<div class="sticker-empty">${section === 'theirs' ? '对方的表情包还是空的' : '还没有表情，上传一张吧'}</div>`;
  }
  return list.map((sticker) => `
    <div class="sticker-tile">
      <button class="sticker-send" type="button" data-sticker-send="${sticker.id}" data-sticker-section="${section}" aria-label="发送表情">
        <img src="${escapeHTML(sticker.data)}" alt="">
      </button>
      <button class="sticker-delete" type="button" data-sticker-delete="${sticker.id}" data-sticker-section="${section}" aria-label="删除表情">${ICONS.close}</button>
    </div>`).join('');
}

function stickerLibraryMarkup(section) {
  return `
    <div class="sticker-panel-actions">
      <button class="mini-button" type="button" data-sticker-upload="${section}">上传</button>
      <button class="mini-button" type="button" data-sticker-random="${section}">随机发送</button>
      <button class="mini-button" type="button" data-sticker-export="${section}">导出</button>
      <button class="mini-button" type="button" data-sticker-import="${section}">导入</button>
    </div>
    <div class="sticker-grid" data-sticker-grid="${section}">${stickerGridMarkup(section)}</div>`;
}

function refreshStickerPanel(sheet, section) {
  const grid = sheet.querySelector(`[data-sticker-grid="${section}"]`);
  if (grid) grid.innerHTML = stickerGridMarkup(section);
}

function checkStickerStorage() {
  const total = [...state.stickers.mine, ...state.stickers.theirs].reduce((sum, sticker) => sum + sticker.data.length, 0);
  if (total > 3.5 * 1024 * 1024) toast('表情占用较大，请留意存储空间');
}

function uploadStickerFiles(section, sheet) {
  pickFile({ accept: 'image/*', multiple: true, onFiles: async (files) => {
    let added = 0;
    let tooLarge = 0;
    for (const file of files) {
      const isGif = file.type === 'image/gif' || /\.gif$/i.test(file.name || '');
      const limit = isGif ? 2 * 1024 * 1024 : 6 * 1024 * 1024;
      if (file.size > limit) {
        tooLarge += 1;
        toast(`「${file.name}」过大`);
        continue;
      }
      try {
        let data;
        if (isGif) {
          data = await readFileAsDataURL(file);
          if (!isImageData(data)) continue;
        } else {
          const type = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
          data = await compressImage(file, { maxSize: 256, quality: 0.7, type });
        }
        state.stickers[section].push({
          id: uid('sticker'),
          name: file.name.replace(/\.[^.]+$/, '') || '表情',
          data,
          createdAt: Date.now(),
        });
        added += 1;
      } catch (error) {
        // Skip unreadable images.
      }
    }
    if (added) {
      persist();
      refreshStickerPanel(sheet, section);
      checkStickerStorage();
      toast(`已添加 ${added} 个表情`);
    } else if (!tooLarge) {
      toast('图片无法读取');
    }
  } });
}

async function deleteSticker(section, stickerId) {
  const list = state.stickers[section] || [];
  const sticker = list.find((item) => item.id === stickerId);
  if (!sticker) return;
  const confirmed = await openConfirm({ title: '删除表情', text: `这个表情将从「${stickerSectionLabel(section)}」中移除。`, confirmText: '删除', danger: true });
  if (!confirmed) return;
  state.stickers[section] = list.filter((item) => item.id !== stickerId);
  persist();
  openStickerPanel(section);
  toast('已删除');
}

function exportStickersJson(section) {
  const list = state.stickers[section] || [];
  if (!list.length) {
    toast('这个表情包还是空的');
    return;
  }
  const payload = {
    app: 'yuyin-stickers',
    version: 2,
    section,
    exportedAt: new Date().toISOString(),
    stickers: list,
  };
  downloadText(JSON.stringify(payload, null, 2), `yuyin-stickers-${section}-${dateStamp()}.json`, 'application/json');
  toast(`${stickerSectionLabel(section)}已导出`);
}

function mergeStickerList(section, list) {
  const target = state.stickers[section];
  const existing = new Set(target.map((sticker) => sticker.data));
  let added = 0;
  for (const sticker of list) {
    if (existing.has(sticker.data)) continue;
    existing.add(sticker.data);
    target.push({ ...sticker, id: uid('sticker') });
    added += 1;
  }
  return added;
}

function importStickersJson(clickedSection) {
  pickFile({ accept: '.json,application/json', onFiles: async (files) => {
    let payload;
    try {
      payload = JSON.parse(await readFileAsText(files[0]));
    } catch (error) {
      toast('文件无法读取');
      return;
    }
    const incoming = payload && payload.data ? payload.data : payload;
    const fromBoth = incoming && typeof incoming === 'object' && incoming.libraries && typeof incoming.libraries === 'object';
    const targetSection = fromBoth
      ? null
      : (incoming && (incoming.section === 'mine' || incoming.section === 'theirs') ? incoming.section : clickedSection);
    const source = fromBoth
      ? normalizeStickers(incoming.libraries)
      : normalizeStickerList(Array.isArray(incoming) ? incoming : incoming && incoming.stickers);
    const total = fromBoth ? source.mine.length + source.theirs.length : source.length;
    if (!total) {
      toast('没有可导入的表情');
      return;
    }
    const confirmed = await openConfirm({
      title: '导入表情',
      text: fromBoth ? '表情会合并到两个表情包。' : `表情会加入「${stickerSectionLabel(targetSection)}」。`,
      confirmText: '导入',
    });
    if (!confirmed) return;
    const added = fromBoth
      ? mergeStickerList('mine', source.mine) + mergeStickerList('theirs', source.theirs)
      : mergeStickerList(targetSection, source);
    persist();
    checkStickerStorage();
    openStickerPanel(clickedSection);
    toast(added ? `已导入 ${added} 个表情` : '没有新的表情');
  } });
}

function openStickerPanel(section = ui.stickerSection) {
  const active = section === 'theirs' ? 'theirs' : 'mine';
  ui.stickerSection = active;
  openSheet({
    title: '表情包',
    body: `
      <div class="segmented sheet-tabs" data-sticker-tabs>
        <button type="button" data-sticker-tab="mine" class="${active === 'mine' ? 'is-active' : ''}">我的表情包</button>
        <button type="button" data-sticker-tab="theirs" class="${active === 'theirs' ? 'is-active' : ''}">对方的表情包</button>
      </div>
      <div data-sticker-panel>${stickerLibraryMarkup(active)}</div>`,
    onMount(sheet) {
      sheet.addEventListener('click', (event) => {
        const tab = event.target.closest('[data-sticker-tab]');
        if (tab) {
          const next = tab.dataset.stickerTab === 'theirs' ? 'theirs' : 'mine';
          ui.stickerSection = next;
          sheet.querySelectorAll('[data-sticker-tab]').forEach((button) => {
            button.classList.toggle('is-active', button.dataset.stickerTab === next);
          });
          const panel = sheet.querySelector('[data-sticker-panel]');
          if (panel) panel.innerHTML = stickerLibraryMarkup(next);
          return;
        }
        const upload = event.target.closest('[data-sticker-upload]');
        if (upload) {
          uploadStickerFiles(upload.dataset.stickerUpload, sheet);
          return;
        }
        const exportButton = event.target.closest('[data-sticker-export]');
        if (exportButton) {
          exportStickersJson(exportButton.dataset.stickerExport);
          return;
        }
        const importButton = event.target.closest('[data-sticker-import]');
        if (importButton) {
          importStickersJson(importButton.dataset.stickerImport);
          return;
        }
        const randomButton = event.target.closest('[data-sticker-random]');
        if (randomButton) {
          const target = randomButton.dataset.stickerRandom;
          const pool = state.stickers[target] || [];
          if (!pool.length) {
            toast('还没有表情');
            return;
          }
          const sticker = pool[randomInt(0, pool.length - 1)];
          closeModal();
          sendStickerMessage(sticker);
          return;
        }
        const deleteButton = event.target.closest('[data-sticker-delete]');
        if (deleteButton) {
          deleteSticker(deleteButton.dataset.stickerSection, deleteButton.dataset.stickerDelete);
          return;
        }
        const sendButton = event.target.closest('[data-sticker-send]');
        if (sendButton) {
          const target = sendButton.dataset.stickerSection;
          const sticker = (state.stickers[target] || []).find((item) => item.id === sendButton.dataset.stickerSend);
          if (!sticker) return;
          closeModal();
          sendStickerMessage(sticker);
        }
      });
    },
  });
}

/* Doodles */

const DOODLE_SIZE = 640;
const DOODLE_COLORS = [
  { value: '#1b1b1a', label: '墨黑' },
  { value: '#fbf9f5', label: '纸白' },
  { value: '#9a958c', label: '灰' },
  { value: '#d95b43', label: '朱砂' },
  { value: '#7d9aa7', label: '雾蓝' },
  { value: '#8b9a80', label: '苔绿' },
];
const DOODLE_WIDTHS = [10, 18, 30];

function drawDoodleStrokes(context, strokes, scale = 1) {
  context.lineCap = 'round';
  context.lineJoin = 'round';
  for (const stroke of strokes) {
    if (!stroke.points.length) continue;
    context.strokeStyle = stroke.color;
    context.fillStyle = stroke.color;
    context.lineWidth = Math.max(1, stroke.width * scale);
    if (stroke.points.length === 1) {
      const point = stroke.points[0];
      context.beginPath();
      context.arc(point.x * scale, point.y * scale, Math.max(1, stroke.width * scale * 0.55), 0, Math.PI * 2);
      context.fill();
      continue;
    }
    context.beginPath();
    context.moveTo(stroke.points[0].x * scale, stroke.points[0].y * scale);
    for (let i = 1; i < stroke.points.length; i += 1) {
      context.lineTo(stroke.points[i].x * scale, stroke.points[i].y * scale);
    }
    context.stroke();
  }
}

function exportDoodleDataUrl(strokes) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  context.fillStyle = '#fbf9f5';
  context.fillRect(0, 0, size, size);
  drawDoodleStrokes(context, strokes, size / DOODLE_SIZE);
  return canvas.toDataURL('image/jpeg', 0.7);
}

function generateRandomDoodleDataUrl() {
  const strokes = [];
  const colors = ['#1b1b1a', '#1b1b1a', '#1b1b1a', '#9a958c', '#d95b43', '#7d9aa7', '#8b9a80'];
  const color = colors[randomInt(0, colors.length - 1)];
  const accent = colors[randomInt(0, colors.length - 1)];
  const kind = randomInt(0, 3);
  const cx = randomInt(300, 340);
  const cy = randomInt(300, 340);
  const radius = randomInt(150, 195);
  const width = randomInt(16, 22);
  if (kind === 0) {
    const circlePoints = [];
    for (let i = 0; i <= 40; i += 1) {
      const angle = (Math.PI * 2 * i) / 40;
      const wobble = 1 + Math.sin(angle * 3) * 0.04;
      circlePoints.push({ x: cx + Math.cos(angle) * radius * wobble, y: cy + Math.sin(angle) * radius * wobble });
    }
    strokes.push({ color, width, points: circlePoints });
    strokes.push({ color, width: width * 1.25, points: [{ x: cx - 58, y: cy - 40 }] });
    strokes.push({ color, width: width * 1.25, points: [{ x: cx + 58, y: cy - 40 }] });
    const smile = [];
    for (let i = 0; i <= 14; i += 1) {
      const t = i / 14;
      const angle = Math.PI * (0.12 + t * 0.76);
      smile.push({ x: cx + Math.cos(angle) * radius * 0.55, y: cy + 28 + Math.sin(angle) * radius * 0.38 });
    }
    strokes.push({ color: accent, width, points: smile });
  } else if (kind === 1) {
    const points = [];
    for (let i = 0; i <= 48; i += 1) {
      const t = (Math.PI * 2 * i) / 48;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      points.push({ x: cx + x * (radius / 16), y: cy + y * (radius / 16) });
    }
    strokes.push({ color, width, points });
  } else if (kind === 2) {
    const points = [];
    for (let i = 0; i <= 70; i += 1) {
      const t = i / 70;
      const angle = t * Math.PI * 5.2;
      const r = radius * (0.08 + t * 0.95);
      points.push({ x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r });
    }
    strokes.push({ color, width, points });
    strokes.push({ color: accent, width: width * 0.8, points: [{ x: cx + radius + 46, y: cy - radius + 22 }, { x: cx + radius + 58, y: cy - radius + 52 }] });
  } else {
    const points = [];
    for (let i = 0; i <= 40; i += 1) {
      const t = i / 40;
      points.push({ x: 120 + t * 400, y: cy + Math.sin(t * Math.PI * 4) * 42 });
    }
    strokes.push({ color, width, points });
    strokes.push({ color: accent, width: width * 0.9, points: [{ x: 200, y: cy - 110 }, { x: 440, y: cy - 110 }] });
    strokes.push({ color: accent, width: width * 0.9, points: [{ x: 220, y: cy + 120 }, { x: 420, y: cy + 120 }] });
  }
  return exportDoodleDataUrl(strokes);
}

function openDoodleSheet() {
  const palette = DOODLE_COLORS.map((item, index) => `<button class="doodle-color${index === 0 ? ' is-active' : ''}" type="button" data-doodle-color="${item.value}" style="--swatch:${item.value}" aria-label="${item.label}"></button>`).join('');
  const sizes = DOODLE_WIDTHS.map((width, index) => `<button class="doodle-size${index === 1 ? ' is-active' : ''}" type="button" data-doodle-width="${width}" aria-label="笔触 ${index + 1}"><i style="width:${index * 4 + 5}px;height:${index * 4 + 5}px"></i></button>`).join('');
  openSheet({
    title: '涂鸦',
    small: true,
    body: `
      <div class="doodle-board"><canvas class="doodle-canvas" width="${DOODLE_SIZE}" height="${DOODLE_SIZE}" data-doodle-canvas></canvas></div>
      <div class="doodle-toolbar">
        <div class="doodle-colors">${palette}</div>
        <div class="doodle-sizes">${sizes}</div>
      </div>
      <div class="doodle-actions">
        <button class="mini-button" type="button" data-doodle-undo>撤销</button>
        <button class="mini-button" type="button" data-doodle-clear>清空</button>
        <button class="button primary" type="button" data-doodle-send>发送</button>
      </div>`,
    onMount(sheet) {
      const canvas = sheet.querySelector('[data-doodle-canvas]');
      const context = canvas.getContext('2d');
      const strokes = [];
      let color = DOODLE_COLORS[0].value;
      let width = DOODLE_WIDTHS[1];
      let activePointer = null;
      let currentStroke = null;
      const redraw = () => {
        context.fillStyle = '#fbf9f5';
        context.fillRect(0, 0, DOODLE_SIZE, DOODLE_SIZE);
        drawDoodleStrokes(context, strokes, 1);
      };
      redraw();
      const pointFromEvent = (event) => {
        const rect = canvas.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * DOODLE_SIZE;
        const y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * DOODLE_SIZE;
        return { x: Math.max(0, Math.min(DOODLE_SIZE, x)), y: Math.max(0, Math.min(DOODLE_SIZE, y)) };
      };
      canvas.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        if (activePointer !== null) return;
        activePointer = event.pointerId;
        if (canvas.setPointerCapture) {
          try { canvas.setPointerCapture(event.pointerId); } catch (error) { /* Ignore capture failures. */ }
        }
        currentStroke = { color, width, points: [pointFromEvent(event)] };
        strokes.push(currentStroke);
        redraw();
      });
      canvas.addEventListener('pointermove', (event) => {
        if (event.pointerId !== activePointer || !currentStroke) return;
        event.preventDefault();
        currentStroke.points.push(pointFromEvent(event));
        redraw();
      });
      const endStroke = (event) => {
        if (event.pointerId !== activePointer) return;
        activePointer = null;
        currentStroke = null;
      };
      canvas.addEventListener('pointerup', endStroke);
      canvas.addEventListener('pointercancel', endStroke);
      sheet.addEventListener('click', (event) => {
        const colorButton = event.target.closest('[data-doodle-color]');
        if (colorButton) {
          color = colorButton.dataset.doodleColor;
          sheet.querySelectorAll('[data-doodle-color]').forEach((button) => button.classList.toggle('is-active', button === colorButton));
          return;
        }
        const sizeButton = event.target.closest('[data-doodle-width]');
        if (sizeButton) {
          width = clampNumber(sizeButton.dataset.doodleWidth, 4, 48, 18);
          sheet.querySelectorAll('[data-doodle-width]').forEach((button) => button.classList.toggle('is-active', button === sizeButton));
          return;
        }
        if (event.target.closest('[data-doodle-undo]')) {
          strokes.pop();
          redraw();
          return;
        }
        if (event.target.closest('[data-doodle-clear]')) {
          strokes.length = 0;
          redraw();
          return;
        }
        if (event.target.closest('[data-doodle-send]')) {
          if (!strokes.length) {
            toast('先画点什么吧');
            return;
          }
          const data = exportDoodleDataUrl(strokes);
          closeModal();
          sendDoodleMessage(data);
        }
      });
    },
  });
}

/* Image and nickname library */

function imageSectionName(section) {
  return section === 'theirs' ? '对方分区' : '我的分区';
}

function nicknamePoolLabel(section) {
  return section === 'theirs' ? '对方的称呼池' : '我的称呼池';
}

function nicknameDisplayName(section) {
  return section === 'theirs' ? state.profile.contactName : state.profile.myName;
}

function checkImageStorage() {
  const total = [...state.images.mine, ...state.images.theirs].reduce((sum, image) => sum + image.data.length, 0);
  if (total > 3.5 * 1024 * 1024) toast('图片占用较大，请留意存储空间');
}

function renderImages() {
  if (!els.imageBody) return;
  const section = ui.imageSection === 'theirs' ? 'theirs' : 'mine';
  const isMine = section === 'mine';
  const list = state.images[section];
  const pool = state.nicknames[section];
  const avatar = isMine ? state.profile.myAvatar : state.profile.contactAvatar;
  const currentName = nicknameDisplayName(section);
  const who = isMine ? '我' : '对方';
  const tiles = list.length
    ? list.map((image) => `
        <div class="image-tile${avatar && image.data === avatar ? ' is-current' : ''}">
          <button class="image-apply" type="button" data-image-apply="${image.id}" aria-label="使用这张图片">
            <img src="${escapeHTML(image.data)}" alt="">
          </button>
          <button class="sticker-delete" type="button" data-image-delete="${image.id}" aria-label="删除图片">${ICONS.close}</button>
        </div>`).join('')
    : '<div class="sticker-empty">还没有图片，上传一张吧</div>';
  const nicknameItems = pool.length
    ? pool.map((name, index) => `
        <div class="nickname-item${name === currentName ? ' is-current' : ''}">
          <button class="nickname-main" type="button" data-nickname-apply="${index}">
            <span class="nickname-text">${escapeHTML(name)}</span>
            ${name === currentName ? '<span class="nickname-badge">当前</span>' : ''}
          </button>
          <button class="nickname-action" type="button" data-nickname-edit="${index}" aria-label="修改称呼">${ICONS.edit}</button>
          <button class="nickname-action" type="button" data-nickname-delete="${index}" aria-label="删除称呼">${ICONS.close}</button>
        </div>`).join('')
    : '<div class="sticker-empty">还没有称呼</div>';
  els.imageBody.innerHTML = `
    <div class="segmented sheet-tabs image-tabs">
      <button type="button" data-image-tab="mine" class="${isMine ? 'is-active' : ''}">我的分区</button>
      <button type="button" data-image-tab="theirs" class="${!isMine ? 'is-active' : ''}">对方分区</button>
    </div>
    <section class="persona-card">
      <div class="persona-head">
        ${avatarHTML(avatar, currentName, isMine ? 'persona-avatar avatar-me' : 'persona-avatar')}
        <div class="persona-info">
          <span class="persona-kicker">${who}的头像</span>
          <strong class="persona-name">${escapeHTML(currentName || who)}</strong>
        </div>
        <div class="persona-actions">
          <button class="mini-button" type="button" data-image-upload>${ICONS.upload}<span>上传</span></button>
          <button class="mini-button" type="button" data-image-random>随机更换</button>
        </div>
      </div>
      <div class="image-grid">${tiles}</div>
    </section>

    <div class="section-head">
      <span class="section-label">${nicknamePoolLabel(section)}</span>
      <button class="text-button" type="button" data-nickname-batch>批量添加</button>
    </div>
    <div class="nickname-add-row">
      <input class="wide-input" type="text" maxlength="30" placeholder="添加一个称呼" data-nickname-input>
      <button class="mini-button" type="button" data-nickname-add>添加</button>
    </div>
    <div class="nickname-list">${nicknameItems}</div>`;
}

function uploadImageFiles(section) {
  pickFile({ accept: 'image/*', multiple: true, onFiles: async (files) => {
    let added = 0;
    let tooLarge = 0;
    for (const file of files) {
      if (file.size > 8 * 1024 * 1024) {
        tooLarge += 1;
        toast(`「${file.name}」过大`);
        continue;
      }
      try {
        const type = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        const data = await compressImage(file, { maxSize: 256, quality: 0.7, type });
        state.images[section].push({ id: uid('img'), data, createdAt: Date.now() });
        added += 1;
      } catch (error) {
        // Skip unreadable images.
      }
    }
    if (added) {
      persist();
      checkImageStorage();
      renderImages();
      toast(`已上传 ${added} 张图片`);
    } else if (!tooLarge) {
      toast('图片无法读取');
    }
  } });
}

function setProfileAvatar(section, data) {
  if (section === 'mine') state.profile.myAvatar = isImageData(data) ? data : null;
  else state.profile.contactAvatar = isImageData(data) ? data : null;
}

function setProfileName(section, name) {
  const clean = String(name || '').trim().slice(0, 30);
  if (!clean) return;
  if (section === 'mine') state.profile.myName = clean;
  else state.profile.contactName = clean;
}

function randomizePersona(section) {
  const list = state.images[section];
  const pool = state.nicknames[section];
  const currentName = nicknameDisplayName(section);
  let changed = false;
  if (list.length) {
    const dataList = list.map((item) => item.data);
    const currentAvatar = section === 'mine' ? state.profile.myAvatar : state.profile.contactAvatar;
    const nextAvatar = dataList.length > 1 ? pickDifferentFrom(dataList, currentAvatar) : dataList[0];
    if (nextAvatar && nextAvatar !== currentAvatar) {
      setProfileAvatar(section, nextAvatar);
      changed = true;
    }
  }
  if (pool.length > 1) {
    const next = pickDifferentFrom(pool, currentName);
    if (next && next !== currentName) {
      setProfileName(section, next);
      changed = true;
    }
  }
  if (!changed) {
    toast('先添加图片或更多称呼');
    return;
  }
  persist();
  renderImages();
  toast('已随机更换');
}

function addNicknames(section, rawText) {
  const pool = state.nicknames[section];
  const pieces = String(rawText || '').split(/[\n,，、;；]+/).map((item) => item.trim().slice(0, 30)).filter(Boolean);
  let added = 0;
  for (const text of pieces) {
    if (pool.includes(text)) continue;
    if (pool.length >= 60) break;
    pool.push(text);
    added += 1;
  }
  return added;
}

function addNicknameFromInput() {
  const input = els.imageBody.querySelector('[data-nickname-input]');
  if (!input) return;
  const section = ui.imageSection === 'theirs' ? 'theirs' : 'mine';
  const value = input.value.trim();
  if (!value) {
    toast('请输入称呼');
    return;
  }
  const added = addNicknames(section, value);
  if (!added) {
    toast('这个称呼已经在池里了');
    return;
  }
  persist();
  renderImages();
  toast('已添加');
}

function openNicknameBatchEditor(section) {
  openSheet({
    title: '批量添加称呼',
    subtitle: nicknamePoolLabel(section),
    body: `
      <div class="form-field">
        <label class="form-label">每行一个称呼</label>
        <textarea class="form-textarea" data-nickname-batch-input placeholder="换行或逗号分隔"></textarea>
      </div>
      <div class="sheet-buttons">
        <button class="button ghost" type="button" data-close-modal>取消</button>
        <button class="button primary" type="button" data-nickname-batch-save>添加</button>
      </div>`,
    onMount(sheet) {
      sheet.querySelector('[data-nickname-batch-save]').addEventListener('click', () => {
        const value = sheet.querySelector('[data-nickname-batch-input]').value;
        const added = addNicknames(section, value);
        if (!added) {
          toast('没有新的称呼');
          return;
        }
        persist();
        closeModal();
        renderImages();
        toast(`已添加 ${added} 个称呼`);
      });
    },
  });
}

function exportImagesJson() {
  const hasContent = state.images.mine.length || state.images.theirs.length || state.nicknames.mine.length || state.nicknames.theirs.length;
  if (!hasContent) {
    toast('形象库还是空的');
    return;
  }
  const payload = {
    app: 'yuyin-images',
    version: 1,
    exportedAt: new Date().toISOString(),
    images: state.images,
    nicknames: state.nicknames,
    avatars: { myAvatar: state.profile.myAvatar, contactAvatar: state.profile.contactAvatar },
    names: { myName: state.profile.myName, contactName: state.profile.contactName },
  };
  downloadText(JSON.stringify(payload, null, 2), `yuyin-images-${dateStamp()}.json`, 'application/json');
  toast('形象库已导出');
}

function importImagesJson() {
  pickFile({ accept: '.json,application/json', onFiles: async (files) => {
    let payload;
    try {
      payload = JSON.parse(await readFileAsText(files[0]));
    } catch (error) {
      toast('文件无法读取');
      return;
    }
    const incoming = payload && payload.data ? payload.data : payload;
    const imageSource = incoming && typeof incoming === 'object' && !Array.isArray(incoming) && incoming.images
      ? incoming.images
      : (incoming && typeof incoming === 'object' && !Array.isArray(incoming) && (Array.isArray(incoming.mine) || Array.isArray(incoming.theirs)) ? incoming : {});
    const images = normalizeImageLibrary(imageSource);
    const nicknames = normalizeNicknames(incoming && incoming.nicknames ? incoming.nicknames : null);
    const totalIncoming = images.mine.length + images.theirs.length + nicknames.mine.length + nicknames.theirs.length;
    if (!totalIncoming) {
      toast('没有可导入的形象');
      return;
    }
    const confirmed = await openConfirm({ title: '导入形象库', text: '图片与称呼会合并到现有分区。', confirmText: '导入' });
    if (!confirmed) return;
    let addedImages = 0;
    let addedNames = 0;
    for (const section of ['mine', 'theirs']) {
      const existingImages = new Set(state.images[section].map((item) => item.data));
      for (const image of images[section]) {
        if (existingImages.has(image.data)) continue;
        existingImages.add(image.data);
        state.images[section].push({ ...image, id: uid('img') });
        addedImages += 1;
      }
      addedNames += addNicknames(section, nicknames[section].join('\n'));
    }
    const avatarSource = incoming && incoming.avatars && typeof incoming.avatars === 'object' ? incoming.avatars : {};
    if (isImageData(avatarSource.myAvatar)) setProfileAvatar('mine', avatarSource.myAvatar);
    if (isImageData(avatarSource.contactAvatar)) setProfileAvatar('theirs', avatarSource.contactAvatar);
    if (incoming && incoming.names && typeof incoming.names === 'object') {
      if (typeof incoming.names.myName === 'string') setProfileName('mine', incoming.names.myName);
      if (typeof incoming.names.contactName === 'string') setProfileName('theirs', incoming.names.contactName);
    }
    persist();
    checkImageStorage();
    renderImages();
    toast(`已导入 ${addedImages} 张图片、${addedNames} 个称呼`);
  } });
}

async function clearImageSection(section) {
  const confirmed = await openConfirm({ title: `清空${imageSectionName(section)}`, text: '图片、称呼与当前头像都会被清除。', confirmText: '清空', danger: true });
  if (!confirmed) return;
  state.images[section] = [];
  state.nicknames[section] = [];
  setProfileAvatar(section, null);
  persist();
  renderImages();
  toast('已清空');
}

function openImageMoreMenu() {
  openActionSheet('形象库', [
    { label: '导出 JSON', icon: 'download', run: exportImagesJson },
    { label: '导入 JSON', icon: 'upload', run: importImagesJson },
    { label: '清空我的分区', icon: 'trash', danger: true, run: () => clearImageSection('mine') },
    { label: '清空对方分区', icon: 'trash', danger: true, run: () => clearImageSection('theirs') },
  ]);
}

function bindImageInteractions() {
  if (!els.imageBody) return;
  els.imageAddBtn.addEventListener('click', () => uploadImageFiles(ui.imageSection === 'theirs' ? 'theirs' : 'mine'));
  els.imageMoreBtn.addEventListener('click', openImageMoreMenu);
  els.imageBody.addEventListener('click', async (event) => {
    const tab = event.target.closest('[data-image-tab]');
    if (tab) {
      ui.imageSection = tab.dataset.imageTab === 'theirs' ? 'theirs' : 'mine';
      renderImages();
      return;
    }
    const section = ui.imageSection === 'theirs' ? 'theirs' : 'mine';
    if (event.target.closest('[data-image-upload]')) {
      uploadImageFiles(section);
      return;
    }
    if (event.target.closest('[data-image-random]')) {
      randomizePersona(section);
      return;
    }
    const applyButton = event.target.closest('[data-image-apply]');
    if (applyButton) {
      const image = state.images[section].find((item) => item.id === applyButton.dataset.imageApply);
      if (!image) return;
      setProfileAvatar(section, image.data);
      persist();
      renderImages();
      toast(section === 'mine' ? '已更换我的头像' : '已更换对方头像');
      return;
    }
    const deleteImage = event.target.closest('[data-image-delete]');
    if (deleteImage) {
      const image = state.images[section].find((item) => item.id === deleteImage.dataset.imageDelete);
      if (!image) return;
      const confirmed = await openConfirm({ title: '删除图片', text: '这张图片将从形象库中移除。', confirmText: '删除', danger: true });
      if (!confirmed) return;
      state.images[section] = state.images[section].filter((item) => item.id !== image.id);
      const avatar = section === 'mine' ? state.profile.myAvatar : state.profile.contactAvatar;
      if (avatar === image.data) setProfileAvatar(section, null);
      persist();
      renderImages();
      toast('已删除');
      return;
    }
    if (event.target.closest('[data-nickname-add]')) {
      addNicknameFromInput();
      return;
    }
    if (event.target.closest('[data-nickname-batch]')) {
      openNicknameBatchEditor(section);
      return;
    }
    const applyName = event.target.closest('[data-nickname-apply]');
    if (applyName) {
      const name = state.nicknames[section][Number(applyName.dataset.nicknameApply)];
      if (!name) return;
      setProfileName(section, name);
      persist();
      renderImages();
      toast('已更换称呼');
      return;
    }
    const editName = event.target.closest('[data-nickname-edit]');
    if (editName) {
      const index = Number(editName.dataset.nicknameEdit);
      const pool = state.nicknames[section];
      const oldName = pool[index];
      if (oldName === undefined) return;
      const value = await openPrompt({ title: '修改称呼', label: nicknamePoolLabel(section), value: oldName, placeholder: '输入称呼', confirmText: '保存' });
      if (value === null) return;
      const text = String(value).slice(0, 30);
      if (!text) {
        toast('称呼不能为空');
        return;
      }
      if (pool.some((name, i) => i !== index && name === text)) {
        toast('这个称呼已经在池里了');
        return;
      }
      pool[index] = text;
      if (nicknameDisplayName(section) === oldName) setProfileName(section, text);
      persist();
      renderImages();
      toast('已修改');
      return;
    }
    const deleteName = event.target.closest('[data-nickname-delete]');
    if (deleteName) {
      const index = Number(deleteName.dataset.nicknameDelete);
      const pool = state.nicknames[section];
      const name = pool[index];
      if (name === undefined) return;
      const confirmed = await openConfirm({ title: '删除称呼', text: `「${name}」将从称呼池中移除。`, confirmText: '删除', danger: true });
      if (!confirmed) return;
      pool.splice(index, 1);
      persist();
      renderImages();
      toast('已删除');
    }
  });
  els.imageBody.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    if (!event.target.closest('[data-nickname-input]')) return;
    event.preventDefault();
    addNicknameFromInput();
  });
}

/* Pat copy pool */

function patCopyListMarkup() {
  return state.patCopies.map((copy) => `
    <div class="pat-copy-item">
      <span class="pat-copy-text">${escapeHTML(copy.text)}</span>
      <button class="nickname-action" type="button" data-pat-copy-edit="${copy.id}" aria-label="修改文案">${ICONS.edit}</button>
      <button class="nickname-action" type="button" data-pat-copy-delete="${copy.id}" aria-label="删除文案">${ICONS.close}</button>
    </div>`).join('');
}

function openPatCopyManager() {
  openSheet({
    title: '拍一拍文案',
    body: `
      <div class="pat-copy-list" data-pat-copy-list>${patCopyListMarkup()}</div>
      <div class="nickname-add-row">
        <input class="wide-input" type="text" maxlength="80" placeholder="{me} 拍了拍 {them}" data-pat-copy-input>
        <button class="mini-button" type="button" data-pat-copy-add>添加</button>
      </div>
      <p class="pat-copy-tip">{me} 是拍的人，{them} 是被拍的人</p>`,
    onMount(sheet) {
      const refresh = () => {
        const list = sheet.querySelector('[data-pat-copy-list]');
        if (list) list.innerHTML = patCopyListMarkup();
        if (ui.screen === 'settings') renderSettings();
      };
      const addCopy = () => {
        const input = sheet.querySelector('[data-pat-copy-input]');
        const text = input ? input.value.trim().slice(0, 80) : '';
        if (!text) {
          toast('请输入文案');
          return;
        }
        if (state.patCopies.some((copy) => copy.text === text)) {
          toast('这条文案已经存在');
          return;
        }
        state.patCopies.push({ id: uid('pat'), text, createdAt: Date.now() });
        persist();
        if (input) input.value = '';
        refresh();
        toast('已添加');
      };
      sheet.addEventListener('click', async (event) => {
        if (event.target.closest('[data-pat-copy-add]')) {
          addCopy();
          return;
        }
        const editButton = event.target.closest('[data-pat-copy-edit]');
        if (editButton) {
          const copy = state.patCopies.find((item) => item.id === editButton.dataset.patCopyEdit);
          if (!copy) return;
          const value = await openPrompt({ title: '修改拍一拍文案', label: '文案', value: copy.text, placeholder: '{me} 拍了拍 {them}', confirmText: '保存' });
          if (value === null) return;
          const text = String(value).slice(0, 80);
          if (!text) {
            toast('文案不能为空');
            openPatCopyManager();
            return;
          }
          if (state.patCopies.some((item) => item.id !== copy.id && item.text === text)) {
            toast('这条文案已经存在');
            openPatCopyManager();
            return;
          }
          copy.text = text;
          persist();
          if (ui.screen === 'settings') renderSettings();
          openPatCopyManager();
          toast('已修改');
          return;
        }
        const deleteButton = event.target.closest('[data-pat-copy-delete]');
        if (deleteButton) {
          if (state.patCopies.length <= 1) {
            toast('至少保留一条文案');
            return;
          }
          const copy = state.patCopies.find((item) => item.id === deleteButton.dataset.patCopyDelete);
          if (!copy) return;
          const confirmed = await openConfirm({ title: '删除文案', text: `「${copy.text}」将被删除。`, confirmText: '删除', danger: true });
          if (!confirmed) {
            openPatCopyManager();
            return;
          }
          state.patCopies = state.patCopies.filter((item) => item.id !== copy.id);
          if (state.settings.patFixedCopyId === copy.id) state.settings.patFixedCopyId = state.patCopies[0].id;
          persist();
          if (ui.screen === 'settings') renderSettings();
          openPatCopyManager();
          toast('已删除');
        }
      });
      sheet.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && event.target.closest('[data-pat-copy-input]')) {
          event.preventDefault();
          addCopy();
        }
      });
    },
  });
}

/* Surveys */

function surveyItemMarkup(survey) {
  const date = new Date(survey.updatedAt || survey.createdAt);
  return `
    <div class="survey-item">
      <button class="survey-item-main" type="button" data-survey-open="${survey.id}">
        <span class="survey-item-title">${escapeHTML(survey.title)}</span>
        <p class="survey-item-desc">${escapeHTML(survey.desc || `${survey.questions.length} 个问题`)}</p>
        <div class="survey-item-meta"><span>${survey.questions.length} 题</span><span>${date.getMonth() + 1}月${date.getDate()}日</span></div>
      </button>
      <button class="survey-item-more" type="button" data-survey-more="${survey.id}" aria-label="问卷操作">${ICONS.more}</button>
    </div>`;
}

function surveyResultItemMarkup(result) {
  const date = new Date(result.createdAt);
  return `
    <div class="result-item">
      <button class="result-item-main" type="button" data-result-open="${result.id}">
        <span class="result-item-title">${escapeHTML(result.title)}</span>
        <p class="result-item-desc">${result.questions.length} 个问题 · 双方已填写</p>
        <div class="result-item-meta"><span>${date.getMonth() + 1}月${date.getDate()}日</span><span>${formatTime(result.createdAt)}</span></div>
      </button>
      <button class="result-item-more" type="button" data-result-more="${result.id}" aria-label="结果操作">${ICONS.more}</button>
    </div>`;
}

function renderSurveys() {
  const tabs = `
    <div class="segmented page-tabs">
      <button type="button" data-survey-tab="library" class="${ui.surveyTab === 'library' ? 'is-active' : ''}">问卷</button>
      <button type="button" data-survey-tab="results" class="${ui.surveyTab === 'results' ? 'is-active' : ''}">结果</button>
    </div>`;
  if (ui.surveyTab === 'results') {
    const results = [...state.questionnaireResults].sort((a, b) => b.createdAt - a.createdAt);
    els.surveyBody.innerHTML = `${tabs}${results.length
      ? `<div class="result-list">${results.map(surveyResultItemMarkup).join('')}</div>`
      : `<div class="empty-panel">${ICONS.card}<p>还没有结果</p></div>`}`;
    return;
  }
  const query = normalizeForCompare(ui.surveySearch);
  const surveys = state.questionnaires
    .filter((survey) => !query || normalizeForCompare(`${survey.title} ${survey.desc}`).includes(query))
    .sort((a, b) => b.createdAt - a.createdAt);
  els.surveyBody.innerHTML = `
    ${tabs}
    <label class="search-box" style="margin-bottom:12px">
      ${ICONS.search}
      <input type="search" data-survey-search placeholder="搜索问卷" value="${escapeHTML(ui.surveySearch)}" autocomplete="off">
    </label>
    ${surveys.length
      ? `<div class="survey-list">${surveys.map(surveyItemMarkup).join('')}</div>`
      : `<div class="empty-panel">${ICONS.card}<p>还没有问卷</p></div>`}`;
}

function openSurveyActions(survey) {
  openActionSheet('问卷', [
    { label: '发送到对话', icon: 'send', run: () => sendSurveyToChat(survey) },
    { label: '编辑', icon: 'edit', run: () => openSurveyEditor({ survey }) },
    { label: '复制', icon: 'card', run: () => copySurvey(survey) },
    { label: '删除', icon: 'trash', danger: true, run: () => deleteSurvey(survey) },
  ]);
}

function copySurvey(survey) {
  const now = Date.now();
  const copy = {
    id: uid('survey'),
    title: `${survey.title}（副本）`,
    desc: survey.desc,
    questions: survey.questions.map((question) => ({
      ...question,
      id: uid('q'),
      options: [...question.options],
    })),
    createdAt: now,
    updatedAt: now,
  };
  state.questionnaires.push(copy);
  persist();
  renderSurveys();
  toast('已复制');
}

async function deleteSurvey(survey) {
  const confirmed = await openConfirm({ title: '删除问卷', text: `「${survey.title}」将被删除。`, confirmText: '删除', danger: true });
  if (!confirmed) return;
  state.questionnaires = state.questionnaires.filter((item) => item.id !== survey.id);
  persist();
  renderSurveys();
  toast('已删除');
}

function questionEditorMarkup(question, index) {
  const typeOptions = [
    ['single', '单选'],
    ['multi', '多选'],
    ['text', '文字'],
  ].map(([value, label]) => `<option value="${value}"${question.type === value ? ' selected' : ''}>${label}</option>`).join('');
  const options = question.type === 'text' ? '' : `
    <div class="question-options">
      ${question.options.map((option, optionIndex) => `
        <div class="option-row">
          <input class="form-input" type="text" value="${escapeHTML(option)}" data-option-index="${optionIndex}" data-q-index="${index}" placeholder="选项">
          <button type="button" data-remove-option="${optionIndex}" data-q-index="${index}" aria-label="删除选项">${ICONS.close}</button>
        </div>`).join('')}
    </div>
    <button class="mini-button" type="button" data-add-option="${index}">添加选项</button>`;
  return `
    <div class="question-editor" data-q-index="${index}">
      <div class="question-editor-head">
        <span>问题 ${index + 1}</span>
        <button type="button" data-remove-question="${index}" aria-label="删除问题">${ICONS.trash}</button>
      </div>
      <input class="form-input" type="text" value="${escapeHTML(question.title)}" data-q-field="title" data-q-index="${index}" placeholder="问题内容">
      <select class="form-select" data-q-type="${index}">${typeOptions}</select>
      ${options}
    </div>`;
}

function openSurveyEditor({ survey = null } = {}) {
  const now = Date.now();
  const draft = survey
    ? {
        id: survey.id,
        title: survey.title,
        desc: survey.desc,
        questions: survey.questions.map((question) => ({ ...question, options: [...question.options] })),
        createdAt: survey.createdAt,
        updatedAt: survey.updatedAt,
      }
    : {
        id: uid('survey'),
        title: '',
        desc: '',
        questions: [{ id: uid('q'), type: 'single', title: '', options: ['', ''] }],
        createdAt: now,
        updatedAt: now,
      };
  openSheet({
    title: survey ? '编辑问卷' : '新建问卷',
    body: `
      <div class="form-field">
        <label class="form-label">标题</label>
        <input class="form-input" type="text" data-survey-title value="${escapeHTML(draft.title)}" placeholder="问卷标题">
      </div>
      <div class="form-field">
        <label class="form-label">说明</label>
        <textarea class="form-textarea" data-survey-desc placeholder="想了解什么？">${escapeHTML(draft.desc)}</textarea>
      </div>
      <div class="question-editor-list" data-question-editors></div>
      <button class="mini-button" type="button" data-add-question style="margin-top:10px">添加问题</button>
      <div class="sheet-buttons">
        <button class="button ghost" type="button" data-cancel>取消</button>
        <button class="button primary" type="button" data-save>保存</button>
      </div>`,
    onMount(sheet) {
      const list = sheet.querySelector('[data-question-editors]');
      const renderQuestions = () => {
        list.innerHTML = draft.questions.map(questionEditorMarkup).join('');
      };
      renderQuestions();
      list.addEventListener('input', (event) => {
        const field = event.target.closest('[data-q-field]');
        if (field) {
          const index = Number(field.dataset.qIndex);
          const question = draft.questions[index];
          if (!question) return;
          question[field.dataset.qField] = field.value;
          return;
        }
        const option = event.target.closest('[data-option-index]');
        if (option) {
          const index = Number(option.dataset.qIndex);
          const optionIndex = Number(option.dataset.optionIndex);
          const question = draft.questions[index];
          if (!question) return;
          question.options[optionIndex] = option.value;
        }
      });
      list.addEventListener('change', (event) => {
        const select = event.target.closest('[data-q-type]');
        if (!select) return;
        const index = Number(select.dataset.qType);
        const question = draft.questions[index];
        if (!question) return;
        question.type = select.value;
        if (question.type !== 'text' && question.options.length < 2) question.options = ['', ''];
        renderQuestions();
      });
      list.addEventListener('click', (event) => {
        const removeQuestion = event.target.closest('[data-remove-question]');
        if (removeQuestion) {
          draft.questions.splice(Number(removeQuestion.dataset.removeQuestion), 1);
          if (!draft.questions.length) draft.questions.push({ id: uid('q'), type: 'single', title: '', options: ['', ''] });
          renderQuestions();
          return;
        }
        const addOption = event.target.closest('[data-add-option]');
        if (addOption) {
          const question = draft.questions[Number(addOption.dataset.addOption)];
          if (!question) return;
          question.options.push('');
          renderQuestions();
          return;
        }
        const removeOption = event.target.closest('[data-remove-option]');
        if (removeOption) {
          const question = draft.questions[Number(removeOption.dataset.qIndex)];
          if (!question) return;
          question.options.splice(Number(removeOption.dataset.removeOption), 1);
          if (question.options.length < 2) question.options.push('');
          renderQuestions();
        }
      });
      sheet.querySelector('[data-add-question]').addEventListener('click', () => {
        draft.questions.push({ id: uid('q'), type: 'single', title: '', options: ['', ''] });
        renderQuestions();
      });
      sheet.querySelector('[data-cancel]').addEventListener('click', () => closeModal());
      sheet.querySelector('[data-save]').addEventListener('click', () => {
        const title = sheet.querySelector('[data-survey-title]').value.trim();
        const desc = sheet.querySelector('[data-survey-desc]').value.trim();
        if (!title) {
          toast('请输入标题');
          return;
        }
        const questions = [];
        for (const question of draft.questions) {
          const cleanTitle = question.title.trim();
          if (!cleanTitle) continue;
          const options = question.type === 'text' ? [] : question.options.map((option) => option.trim()).filter(Boolean);
          if (question.type !== 'text' && options.length < 2) {
            toast('每个选择题至少需要两个选项');
            return;
          }
          questions.push({
            id: question.id || uid('q'),
            type: question.type,
            title: cleanTitle,
            options,
          });
        }
        if (!questions.length) {
          toast('至少添加一个问题');
          return;
        }
        const updatedAt = Date.now();
        if (survey) {
          survey.title = title;
          survey.desc = desc;
          survey.questions = questions;
          survey.updatedAt = updatedAt;
        } else {
          state.questionnaires.push({ id: draft.id, title, desc, questions, createdAt: draft.createdAt, updatedAt });
        }
        persist();
        renderSurveys();
        closeModal();
        toast(survey ? '已保存' : '已创建');
      });
    },
  });
}

function surveyAnswerText(question, value) {
  if (question.type === 'multi') return Array.isArray(value) && value.length ? value.join('、') : '—';
  return typeof value === 'string' && value.trim() ? value : '—';
}

function surveyCompareMarkup(result) {
  return `<div class="survey-compare">${result.questions.map((question) => `
    <div class="survey-compare-row">
      <p class="survey-compare-question">${escapeHTML(question.title)}</p>
      <div class="survey-answer-line"><b>我</b><span>${escapeHTML(surveyAnswerText(question, result.myAnswers[question.id]))}</span></div>
      <div class="survey-answer-line"><b>对方</b><span>${escapeHTML(surveyAnswerText(question, result.theirAnswers[question.id]))}</span></div>
    </div>`).join('')}</div>`;
}

function openSurveyResult(result) {
  openSheet({
    title: result.title,
    subtitle: `${result.questions.length} 个问题`,
    body: `${surveyCompareMarkup(result)}<div class="sheet-buttons"><button class="button ghost" type="button" data-close-modal>关闭</button><button class="button danger" type="button" data-result-delete>删除结果</button></div>`,
    onMount(sheet) {
      const button = sheet.querySelector('[data-result-delete]');
      if (button) {
        button.addEventListener('click', async () => {
          const confirmed = await openConfirm({ title: '删除结果', text: '这份问卷结果将被删除。', confirmText: '删除', danger: true });
          if (!confirmed) return;
          state.questionnaireResults = state.questionnaireResults.filter((item) => item.id !== result.id);
          persist();
          renderSurveys();
          closeModal();
          toast('已删除');
        });
      }
    },
  });
}

function openSurveyResultActions(result) {
  openActionSheet('问卷结果', [
    { label: '查看', icon: 'card', run: () => openSurveyResult(result) },
    { label: '删除', icon: 'trash', danger: true, run: async () => {
      const confirmed = await openConfirm({ title: '删除结果', text: '这份问卷结果将被删除。', confirmText: '删除', danger: true });
      if (!confirmed) return;
      state.questionnaireResults = state.questionnaireResults.filter((item) => item.id !== result.id);
      persist();
      renderSurveys();
      toast('已删除');
    } },
  ]);
}

function openSurveyAnswerSheet(message) {
  const survey = message.survey;
  if (!survey) return;
  const answers = {};
  for (const question of survey.questions) {
    const value = survey.myAnswers[question.id];
    if (question.type === 'multi') answers[question.id] = Array.isArray(value) ? [...value] : [];
    else answers[question.id] = typeof value === 'string' ? value : '';
  }
  const body = `${survey.questions.map((question) => {
    if (question.type === 'text') {
      return `
        <div class="survey-question" data-survey-question="${question.id}">
          <span class="survey-question-title">${escapeHTML(question.title)}</span>
          <textarea class="survey-textarea" data-answer-text="${question.id}" placeholder="写点什么">${escapeHTML(answers[question.id] || '')}</textarea>
        </div>`;
    }
    const selected = question.type === 'multi' ? answers[question.id] : [answers[question.id]];
    return `
      <div class="survey-question" data-survey-question="${question.id}">
        <span class="survey-question-title">${escapeHTML(question.title)}</span>
        <div class="survey-options">
          ${question.options.map((option) => `<button class="survey-option${selected.includes(option) ? ' is-active' : ''}" type="button" data-answer-option="${escapeHTML(option)}" data-answer-qid="${question.id}">${escapeHTML(option)}</button>`).join('')}
        </div>
      </div>`;
  }).join('')}<div class="sheet-buttons"><button class="button ghost" type="button" data-cancel>取消</button><button class="button primary" type="button" data-save>提交</button></div>`;
  openSheet({
    title: survey.title,
    subtitle: survey.desc,
    body,
    onMount(sheet) {
      sheet.addEventListener('click', (event) => {
        const option = event.target.closest('[data-answer-option]');
        if (!option) return;
        const question = survey.questions.find((item) => item.id === option.dataset.answerQid);
        if (!question) return;
        const value = option.dataset.answerOption;
        if (question.type === 'multi') {
          const list = Array.isArray(answers[question.id]) ? answers[question.id] : [];
          const index = list.indexOf(value);
          if (index >= 0) list.splice(index, 1);
          else list.push(value);
          answers[question.id] = list;
        } else {
          answers[question.id] = value;
        }
        const container = option.closest('[data-survey-question]');
        if (container) {
          container.querySelectorAll('[data-answer-option]').forEach((button) => {
            const selected = question.type === 'multi'
              ? answers[question.id].includes(button.dataset.answerOption)
              : answers[question.id] === button.dataset.answerOption;
            button.classList.toggle('is-active', selected);
          });
        }
      });
      sheet.querySelector('[data-cancel]').addEventListener('click', () => closeModal());
      sheet.querySelector('[data-save]').addEventListener('click', () => {
        sheet.querySelectorAll('[data-answer-text]').forEach((textarea) => {
          answers[textarea.dataset.answerText] = textarea.value;
        });
        if (!isAnswerMapComplete(answers, survey.questions)) {
          toast('请完成所有问题');
          return;
        }
        survey.myAnswers = normalizeAnswerMap(answers, survey.questions);
        persist();
        if (survey.theirDone) {
          const result = finalizeSurveyResult(message);
          closeModal();
          renderChat();
          if (result) openSurveyResult(result);
        } else {
          closeModal();
          renderChat();
          toast('已提交，等待对方填写');
        }
      });
    },
  });
}

function openSurveyMessage(message) {
  const survey = message.survey;
  if (!survey) return;
  if (survey.resultId) {
    const result = state.questionnaireResults.find((item) => item.id === survey.resultId);
    if (result) {
      openSurveyResult(result);
      return;
    }
  }
  openSurveyAnswerSheet(message);
}

function generateSurveyAnswers(questions) {
  const answers = {};
  const strategy = state.settings.surveyStrategy;
  const cards = activeCards();
  const textPool = ['都挺好的。', '今天很平静。', '想起你的时候会笑。', '有些累，但还好。'];
  for (const question of questions) {
    if (question.type === 'text') {
      if (strategy === 'preset') {
        answers[question.id] = textPool[randomInt(0, textPool.length - 1)];
      } else if (cards.length && randomChance(55)) {
        answers[question.id] = cards[randomInt(0, cards.length - 1)].text;
      } else {
        answers[question.id] = textPool[randomInt(0, textPool.length - 1)];
      }
      continue;
    }
    if (!question.options.length) continue;
    if (question.type === 'single') {
      answers[question.id] = strategy === 'preset' ? question.options[0] : question.options[randomInt(0, question.options.length - 1)];
    } else if (strategy === 'preset') {
      answers[question.id] = question.options.slice(0, Math.min(2, question.options.length));
    } else {
      const count = randomInt(1, question.options.length);
      answers[question.id] = shuffle(question.options).slice(0, count);
    }
  }
  return answers;
}

function finalizeSurveyResult(message) {
  const survey = message.survey;
  if (!survey) return null;
  if (survey.resultId) return state.questionnaireResults.find((item) => item.id === survey.resultId) || null;
  const result = {
    id: uid('result'),
    surveyId: survey.surveyId,
    title: survey.title,
    questions: survey.questions.map((question) => ({ ...question, options: [...question.options] })),
    myAnswers: { ...survey.myAnswers },
    theirAnswers: { ...survey.theirAnswers },
    createdAt: Date.now(),
  };
  state.questionnaireResults.push(result);
  survey.resultId = result.id;
  persist();
  if (ui.screen === 'surveys') renderSurveys();
  toast('问卷结果已生成');
  return result;
}

function tickSurveys() {
  const now = Date.now();
  let changed = false;
  for (const message of state.messages) {
    if (message.type !== 'survey' || message.side !== 'me' || !message.survey) continue;
    const survey = message.survey;
    if (survey.theirDone || survey.dueAt > now) continue;
    if (!randomChance(state.settings.surveyAnswerChance)) {
      survey.dueAt = now + randomInt(60 * 1000, 3 * 60 * 1000);
      changed = true;
      continue;
    }
    survey.theirAnswers = generateSurveyAnswers(survey.questions);
    survey.theirDone = true;
    changed = true;
    if (isAnswerMapComplete(survey.myAnswers, survey.questions)) finalizeSurveyResult(message);
    if (ui.screen === 'chat') renderChat();
    if (ui.screen === 'surveys') renderSurveys();
  }
  if (changed) persist();
}

function exportSurveysJson() {
  const payload = {
    app: 'yuyin-surveys',
    version: 1,
    questionnaires: state.questionnaires,
    results: state.questionnaireResults,
  };
  downloadText(JSON.stringify(payload, null, 2), `yuyin-surveys-${dateStamp()}.json`, 'application/json');
  toast('问卷已导出');
}

function importSurveysJson() {
  pickFile({ accept: '.json,application/json', onFiles: async (files) => {
    let payload;
    try {
      payload = JSON.parse(await readFileAsText(files[0]));
    } catch (error) {
      toast('文件无法读取');
      return;
    }
    const incoming = payload && payload.data ? payload.data : payload;
    const surveys = Array.isArray(incoming.questionnaires) ? incoming.questionnaires : [];
    const results = Array.isArray(incoming.results) ? incoming.results : Array.isArray(incoming.questionnaireResults) ? incoming.questionnaireResults : [];
    if (!surveys.length && !results.length) {
      toast('没有可导入的问卷');
      return;
    }
    const confirmed = await openConfirm({ title: '导入问卷', text: '当前问卷与结果将被这份文件覆盖。', confirmText: '导入', danger: true });
    if (!confirmed) return;
    state.questionnaires = normalizeQuestionnaires(surveys);
    state.questionnaireResults = normalizeSurveyResults(results);
    persist();
    renderSurveys();
    toast('问卷已导入');
  } });
}

async function clearSurveyResults() {
  const confirmed = await openConfirm({ title: '清空结果', text: '所有问卷结果将被删除。', confirmText: '清空', danger: true });
  if (!confirmed) return;
  state.questionnaireResults = [];
  persist();
  renderSurveys();
  toast('已清空');
}

async function clearSurveys() {
  const confirmed = await openConfirm({ title: '清空问卷', text: '所有问卷模板将被删除，结果保留。', confirmText: '清空', danger: true });
  if (!confirmed) return;
  state.questionnaires = [];
  persist();
  renderSurveys();
  toast('已清空');
}

function exportSurveyResultsJson() {
  if (!state.questionnaireResults.length) {
    toast('还没有结果');
    return;
  }
  const payload = {
    app: 'yuyin-survey-results',
    version: 1,
    exportedAt: new Date().toISOString(),
    results: state.questionnaireResults,
  };
  downloadText(JSON.stringify(payload, null, 2), `yuyin-survey-results-${dateStamp()}.json`, 'application/json');
  toast('结果已导出');
}

function openSurveyMoreMenu() {
  openActionSheet('问卷', [
    { label: '导入问卷', icon: 'upload', run: importSurveysJson },
    { label: '导出问卷', icon: 'download', run: exportSurveysJson },
    { label: '导出结果', icon: 'download', run: exportSurveyResultsJson },
    { label: '清空结果', icon: 'trash', danger: true, run: clearSurveyResults },
    { label: '清空问卷', icon: 'trash', danger: true, run: clearSurveys },
  ]);
}

function bindSurveyInteractions() {
  els.surveyAddBtn.addEventListener('click', () => openSurveyEditor());
  els.surveyMoreBtn.addEventListener('click', openSurveyMoreMenu);
  els.surveyBody.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-survey-tab]');
    if (tab) {
      ui.surveyTab = tab.dataset.surveyTab === 'results' ? 'results' : 'library';
      renderSurveys();
      return;
    }
    const more = event.target.closest('[data-survey-more]');
    if (more) {
      const survey = state.questionnaires.find((item) => item.id === more.dataset.surveyMore);
      if (survey) openSurveyActions(survey);
      return;
    }
    const open = event.target.closest('[data-survey-open]');
    if (open) {
      const survey = state.questionnaires.find((item) => item.id === open.dataset.surveyOpen);
      if (survey) openSurveyActions(survey);
      return;
    }
    const resultMore = event.target.closest('[data-result-more]');
    if (resultMore) {
      const result = state.questionnaireResults.find((item) => item.id === resultMore.dataset.resultMore);
      if (result) openSurveyResultActions(result);
      return;
    }
    const resultOpen = event.target.closest('[data-result-open]');
    if (resultOpen) {
      const result = state.questionnaireResults.find((item) => item.id === resultOpen.dataset.resultOpen);
      if (result) openSurveyResult(result);
    }
  });
  els.surveyBody.addEventListener('input', (event) => {
    const search = event.target.closest('[data-survey-search]');
    if (!search) return;
    ui.surveySearch = search.value;
    renderSurveys();
    const next = els.surveyBody.querySelector('[data-survey-search]');
    if (next) {
      next.focus();
      next.setSelectionRange(next.value.length, next.value.length);
    }
  });
}

/* Records */

function recordPreview(record) {
  const part = (mood, text) => [mood ? `[${mood}]` : '', String(text || '').trim()].filter(Boolean).join(' ');
  return [part(record.myMood, record.mine), part(record.theirMood, record.theirs)].filter(Boolean).join(' / ');
}

function recordMoodChipsMarkup(side, selected) {
  return state.moodOptions.map((mood) => `
    <button class="mood-chip${mood === selected ? ' is-active' : ''}" type="button" data-mood-pick="${escapeHTML(mood)}" data-mood-side="${side}">${escapeHTML(mood)}</button>`).join('');
}

function renderRecords() {
  if (!ui.recordDate) ui.recordDate = dateKey(Date.now());
  if (state.settings.recordAutoEnabled) autoGenerateRecord(dateKey(Date.now()));
  const record = state.records.find((item) => item.date === ui.recordDate) || null;
  const history = [...state.records].sort((a, b) => b.date.localeCompare(a.date));
  const myMood = record ? record.myMood || '' : '';
  const theirMood = record ? record.theirMood || '' : '';
  els.recordBody.innerHTML = `
    <div class="record-date-row">
      <label>日期</label>
      <input class="record-date-input" type="date" value="${ui.recordDate}" data-record-date>
      <button class="text-button" type="button" data-mood-manage>心情</button>
    </div>
    <div class="record-fields">
      <div class="record-field" data-mood-field="mine">
        <label>我</label>
        <div class="mood-row" data-mood-row="mine">${recordMoodChipsMarkup('mine', myMood)}</div>
        <textarea data-record-field="mine" placeholder="写下今天……">${escapeHTML(record ? record.mine : '')}</textarea>
      </div>
      <div class="record-field" data-mood-field="theirs">
        <label>对方</label>
        <div class="mood-row" data-mood-row="theirs">${recordMoodChipsMarkup('theirs', theirMood)}</div>
        <textarea data-record-field="theirs" placeholder="对方会写下什么？">${escapeHTML(record ? record.theirs : '')}</textarea>
      </div>
    </div>
    <div class="record-actions">
      <button class="button primary record-save" type="button" data-record-save>保存</button>
      <button class="text-button" type="button" data-record-send>发送到对话</button>
    </div>
    <div class="section-head"><span class="section-label">历史</span><span class="section-label">${history.length} 天</span></div>
    ${history.length ? `<div class="record-history">${history.map((item) => `
      <div class="record-item">
        <button class="record-item-main" type="button" data-record-open="${item.date}">
          <span class="record-item-date">${item.date}${item.myMood || item.theirMood ? ` · ${escapeHTML([item.myMood, item.theirMood].filter(Boolean).join(' / '))}` : ''}</span>
          <span class="record-item-preview">${escapeHTML(recordPreview(item) || '空记录')}</span>
        </button>
        <button class="record-item-delete" type="button" data-record-delete="${item.date}" aria-label="删除记录">${ICONS.trash}</button>
      </div>`).join('')}</div>` : `<div class="empty-panel">${ICONS.card}<p>还没有记录</p></div>`}`;
}

function readRecordForm() {
  const dateInput = els.recordBody.querySelector('[data-record-date]');
  const mineInput = els.recordBody.querySelector('[data-record-field="mine"]');
  const theirsInput = els.recordBody.querySelector('[data-record-field="theirs"]');
  const readMood = (side) => {
    const chip = els.recordBody.querySelector(`[data-mood-row="${side}"] .mood-chip.is-active`);
    return chip ? chip.dataset.moodPick || '' : '';
  };
  return {
    date: normalizeDateValue(dateInput ? dateInput.value : '') || ui.recordDate || dateKey(Date.now()),
    mine: mineInput ? mineInput.value.trim() : '',
    theirs: theirsInput ? theirsInput.value.trim() : '',
    myMood: readMood('mine'),
    theirMood: readMood('theirs'),
  };
}

function saveRecordFromForm({ silent = false } = {}) {
  const form = readRecordForm();
  if (!form.mine && !form.theirs) {
    if (!silent) toast('请输入内容');
    return null;
  }
  let record = state.records.find((item) => item.date === form.date);
  if (record) {
    record.mine = form.mine;
    record.theirs = form.theirs;
    record.myMood = form.myMood;
    record.theirMood = form.theirMood;
    record.updatedAt = Date.now();
  } else {
    record = {
      id: uid('record'),
      date: form.date,
      mine: form.mine,
      theirs: form.theirs,
      myMood: form.myMood,
      theirMood: form.theirMood,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    state.records.push(record);
  }
  ui.recordDate = form.date;
  persist();
  if (!silent) {
    renderRecords();
    toast('已保存');
  }
  return record;
}

function openMoodManager() {
  const bodyMarkup = () => {
    const items = state.moodOptions.map((mood, index) => `
      <div class="pat-copy-item">
        <span class="pat-copy-text">${escapeHTML(mood)}</span>
        <button class="nickname-action" type="button" data-mood-delete="${index}" aria-label="删除心情">${ICONS.close}</button>
      </div>`).join('');
    return `
      <div class="pat-copy-list" data-mood-list>${items}</div>
      <div class="nickname-add-row">
        <input class="wide-input" type="text" maxlength="12" placeholder="添加心情，如 开心" data-mood-input>
        <button class="mini-button" type="button" data-mood-add>添加</button>
      </div>`;
  };
  openSheet({
    title: '心情',
    body: bodyMarkup(),
    onMount(sheet) {
      const rerenderList = () => {
        const list = sheet.querySelector('[data-mood-list]');
        if (!list) return;
        list.innerHTML = state.moodOptions.map((mood, index) => `
          <div class="pat-copy-item">
            <span class="pat-copy-text">${escapeHTML(mood)}</span>
            <button class="nickname-action" type="button" data-mood-delete="${index}" aria-label="删除心情">${ICONS.close}</button>
          </div>`).join('');
        if (ui.screen === 'records') renderRecords();
      };
      const addMood = () => {
        const input = sheet.querySelector('[data-mood-input]');
        const value = input ? input.value.trim().slice(0, 12) : '';
        if (!value) {
          toast('请输入心情');
          return;
        }
        if (state.moodOptions.includes(value)) {
          toast('这个心情已经存在');
          return;
        }
        if (state.moodOptions.length >= 24) {
          toast('心情数量已达上限');
          return;
        }
        state.moodOptions.push(value);
        persist();
        if (input) input.value = '';
        rerenderList();
        toast('已添加');
      };
      sheet.addEventListener('click', async (event) => {
        if (event.target.closest('[data-mood-add]')) {
          addMood();
          return;
        }
        const deleteButton = event.target.closest('[data-mood-delete]');
        if (deleteButton) {
          const index = Number(deleteButton.dataset.moodDelete);
          const mood = state.moodOptions[index];
          if (mood === undefined) return;
          if (state.moodOptions.length <= 1) {
            toast('至少保留一个心情');
            return;
          }
          state.moodOptions.splice(index, 1);
          persist();
          rerenderList();
          toast('已删除');
        }
      });
      sheet.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && event.target.closest('[data-mood-input]')) {
          event.preventDefault();
          addMood();
        }
      });
    },
  });
}

function autoGenerateRecord(date) {
  if (!state.settings.recordAutoEnabled) return null;
  let record = state.records.find((item) => item.date === date) || null;
  if (record && record.theirs.trim()) return record;
  let text = '';
  if (state.settings.recordAutoSource === 'cards') {
    const cards = activeCards();
    if (cards.length) {
      const count = Math.min(randomInt(1, 3), cards.length);
      text = shuffle(cards).slice(0, count).map((card) => card.text).join(' ');
    }
  }
  if (!text) {
    const pool = [
      '今天很安静，窗外的光落在桌角。',
      '路过一棵开花的树，想起你说过喜欢。',
      '有些累，但把想做的事做完了一点。',
      '晚上听了一会儿歌，心情慢慢平下来。',
      '今天没发生什么特别的事，只是有点想你。',
    ];
    text = pool[randomInt(0, pool.length - 1)];
  }
  if (!record) {
    const theirMood = state.moodOptions.length ? state.moodOptions[randomInt(0, state.moodOptions.length - 1)] : '';
    record = {
      id: uid('record'),
      date,
      mine: '',
      theirs: text,
      myMood: '',
      theirMood,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    state.records.push(record);
  } else {
    record.theirs = text;
    if (!record.theirMood && state.moodOptions.length) {
      record.theirMood = state.moodOptions[randomInt(0, state.moodOptions.length - 1)];
    }
    record.updatedAt = Date.now();
  }
  persist();
  return record;
}

function autoGenerateRecordToday() {
  const today = dateKey(Date.now());
  const record = autoGenerateRecord(today);
  if (record) {
    state.runtime.lastRecordAutoKey = today;
    persist();
    if (ui.screen === 'records') renderRecords();
  }
  return record;
}

function tickRecordAuto() {
  if (!state.settings.recordAutoEnabled) return;
  const today = dateKey(Date.now());
  if (state.runtime.lastRecordAutoKey === today) return;
  autoGenerateRecordToday();
}

function openRecordMessage(message) {
  const record = message.record || {};
  openSheet({
    title: '今日记录',
    body: `
      <p class="letter-detail-date">${escapeHTML(record.date || '')}</p>
      <div class="record-fields">
        <div class="record-field"><label>我${record.myMood ? ` · ${escapeHTML(record.myMood)}` : ''}</label><p class="letter-detail-body">${escapeHTML(record.mine || '—')}</p></div>
        <div class="record-field"><label>对方${record.theirMood ? ` · ${escapeHTML(record.theirMood)}` : ''}</label><p class="letter-detail-body">${escapeHTML(record.theirs || '—')}</p></div>
      </div>
      <div class="sheet-buttons"><button class="button ghost" type="button" data-close-modal>关闭</button></div>`,
  });
}

function exportRecordsTxt() {
  const records = [...state.records].sort((a, b) => a.date.localeCompare(b.date));
  const content = records.map((record) => {
    const mineMood = record.myMood ? `（心情：${record.myMood}）` : '';
    const theirMood = record.theirMood ? `（心情：${record.theirMood}）` : '';
    return `【${record.date}】\n我${mineMood}：${record.mine}\n对方${theirMood}：${record.theirs}`;
  }).join('\n\n');
  downloadText(content, `yuyin-records-${dateStamp()}.txt`, 'text/plain;charset=utf-8');
  toast('记录已导出');
}

function exportRecordsJson() {
  const payload = { app: 'yuyin-records', version: 1, records: state.records };
  downloadText(JSON.stringify(payload, null, 2), `yuyin-records-${dateStamp()}.json`, 'application/json');
  toast('记录已导出');
}

function parseRecordsTxt(text) {
  const records = [];
  const blocks = String(text || '').split(/\n\s*\n/);
  for (const block of blocks) {
    const lines = block.split(/\r?\n/);
    const heading = lines.shift();
    const match = String(heading || '').match(/^【(.+)】$/);
    if (!match) continue;
    const date = normalizeDateValue(match[1]);
    if (!date) continue;
    let mine = '';
    let theirs = '';
    let myMood = '';
    let theirMood = '';
    let mode = '';
    for (const line of lines) {
      const mineMatch = line.match(/^我(?:（心情：(.*?)）)?：(.*)$/);
      const theirsMatch = line.match(/^对方(?:（心情：(.*?)）)?：(.*)$/);
      if (mineMatch) {
        mode = 'mine';
        myMood = mineMatch[1] || '';
        mine += mineMatch[2];
      } else if (theirsMatch) {
        mode = 'theirs';
        theirMood = theirsMatch[1] || '';
        theirs += theirsMatch[2];
      } else if (mode === 'mine') {
        mine += `\n${line}`;
      } else if (mode === 'theirs') {
        theirs += `\n${line}`;
      }
    }
    if (mine.trim() || theirs.trim()) {
      records.push({
        id: uid('record'),
        date,
        mine: mine.trim(),
        theirs: theirs.trim(),
        myMood: myMood.trim().slice(0, 12),
        theirMood: theirMood.trim().slice(0, 12),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
    }
  }
  return records;
}

function importRecords() {
  pickFile({ accept: '.json,.txt,text/plain,application/json', onFiles: async (files) => {
    const file = files[0];
    let incoming = [];
    try {
      const text = await readFileAsText(file);
      if (file.name.toLowerCase().endsWith('.json') || text.trim().startsWith('{')) {
        const payload = JSON.parse(text);
        const data = payload && payload.data ? payload.data : payload;
        incoming = Array.isArray(data.records) ? data.records : [];
      } else {
        incoming = parseRecordsTxt(text);
      }
    } catch (error) {
      toast('文件无法读取');
      return;
    }
    if (!incoming.length) {
      toast('没有可导入的记录');
      return;
    }
    const confirmed = await openConfirm({ title: '导入记录', text: '同名日期的记录将被覆盖。', confirmText: '导入' });
    if (!confirmed) return;
    state.records = normalizeRecords([...state.records, ...incoming]);
    persist();
    renderRecords();
    toast('记录已导入');
  } });
}

async function clearRecords() {
  const confirmed = await openConfirm({ title: '清空记录', text: '所有日期的记录将被删除。', confirmText: '清空', danger: true });
  if (!confirmed) return;
  state.records = [];
  persist();
  renderRecords();
  toast('已清空');
}

function openRecordMoreMenu() {
  openActionSheet('记录', [
    { label: '导出 TXT', icon: 'download', run: exportRecordsTxt },
    { label: '导出 JSON', icon: 'download', run: exportRecordsJson },
    { label: '导入记录', icon: 'upload', run: importRecords },
    { label: '清空全部', icon: 'trash', danger: true, run: clearRecords },
  ]);
}

function bindRecordInteractions() {
  els.recordMoreBtn.addEventListener('click', openRecordMoreMenu);
  els.recordBody.addEventListener('click', async (event) => {
    if (event.target.closest('[data-mood-manage]')) {
      openMoodManager();
      return;
    }
    const moodChip = event.target.closest('[data-mood-pick]');
    if (moodChip) {
      const side = moodChip.dataset.moodSide === 'theirs' ? 'theirs' : 'mine';
      const wasActive = moodChip.classList.contains('is-active');
      els.recordBody.querySelectorAll(`[data-mood-row="${side}"] .mood-chip`).forEach((chip) => {
        chip.classList.toggle('is-active', chip === moodChip && !wasActive);
      });
      return;
    }
    const save = event.target.closest('[data-record-save]');
    if (save) {
      saveRecordFromForm();
      return;
    }
    const send = event.target.closest('[data-record-send]');
    if (send) {
      const record = saveRecordFromForm({ silent: true });
      if (record) sendRecordToChat(record);
      return;
    }
    const open = event.target.closest('[data-record-open]');
    if (open) {
      ui.recordDate = open.dataset.recordOpen;
      renderRecords();
      return;
    }
    const deleteButton = event.target.closest('[data-record-delete]');
    if (deleteButton) {
      const date = deleteButton.dataset.recordDelete;
      const confirmed = await openConfirm({ title: '删除记录', text: `${date} 的记录将被删除。`, confirmText: '删除', danger: true });
      if (!confirmed) return;
      state.records = state.records.filter((item) => item.date !== date);
      persist();
      renderRecords();
      toast('已删除');
    }
  });
  els.recordBody.addEventListener('change', (event) => {
    const dateInput = event.target.closest('[data-record-date]');
    if (!dateInput) return;
    ui.recordDate = normalizeDateValue(dateInput.value) || dateKey(Date.now());
    renderRecords();
  });
}

/* Letters */

function formatLetterDate(timestamp) {
  const date = new Date(timestamp);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${formatTime(timestamp)}`;
}

function toDatetimeLocal(timestamp) {
  const date = new Date(timestamp);
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function parseDatetimeLocal(value) {
  const timestamp = new Date(value).getTime();
  return Number.isFinite(timestamp) ? timestamp : Date.now();
}

function letterTitleFromText(text) {
  const line = String(text || '').split(/\r?\n/).map((item) => item.trim()).find(Boolean);
  return (line || '无题').slice(0, 18);
}

function getLetterCategory(categoryId) {
  return state.letterTemplates.categories.find((category) => category.id === categoryId) || null;
}

function getOrCreateLetterCategory(name) {
  const cleanName = String(name || '').trim() || '未分组';
  const existing = state.letterTemplates.categories.find((category) => category.name === cleanName);
  if (existing) return existing;
  const category = { id: uid('lcat'), name: cleanName, blocked: false, createdAt: Date.now() };
  state.letterTemplates.categories.push(category);
  return category;
}

function activeLetterTemplates() {
  const blocked = new Set(state.letterTemplates.categories.filter((category) => category.blocked).map((category) => category.id));
  return state.letterTemplates.items.filter((item) => !item.blocked && !blocked.has(item.categoryId) && item.text.trim());
}

function addLetterTemplate(text, categoryId, blocked = false, silent = false) {
  const cleanText = String(text || '').trim();
  if (!cleanText) return false;
  const category = getLetterCategory(categoryId) || state.letterTemplates.categories[0];
  if (!category) return false;
  const duplicate = state.letterTemplates.items.some((item) => normalizeForCompare(item.text) === normalizeForCompare(cleanText));
  if (duplicate) {
    if (!silent) toast('已存在相同模板');
    return false;
  }
  state.letterTemplates.items.push({
    id: uid('lt'),
    text: cleanText,
    categoryId: category.id,
    blocked,
    createdAt: Date.now(),
  });
  persist();
  return true;
}

function parseLetterTemplateText(text, fallbackCategoryId) {
  const lines = String(text || '').split(/\r?\n/);
  let currentCategory = getLetterCategory(fallbackCategoryId) || state.letterTemplates.categories[0];
  const entries = [];
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    const heading = line.match(/^【(.+)】$/);
    if (heading) {
      currentCategory = getOrCreateLetterCategory(heading[1]);
      continue;
    }
    if (!currentCategory) currentCategory = getOrCreateLetterCategory('未分组');
    entries.push({ text: line, categoryId: currentCategory.id });
  }
  return entries;
}

function letterItemMarkup(letter) {
  const unread = letter.direction === 'them' && !letter.read && !letter.draft;
  const direction = letter.direction === 'them' ? '来信' : '我写';
  return `
    <div class="letter-item${unread ? ' is-unread' : ''}" data-letter-open="${letter.id}" role="button" tabindex="0">
      <div class="letter-item-main">
        <div class="letter-item-top">
          <span class="letter-direction">${direction}${letter.draft ? ' · 草稿' : ''}</span>
          <span class="letter-title">${escapeHTML(letter.title)}</span>
          ${unread ? '<span class="letter-unread-dot"></span>' : ''}
        </div>
        <p class="letter-preview">${escapeHTML(letter.body || '')}</p>
        <span class="letter-date">${formatLetterDate(letter.ts)}</span>
      </div>
    </div>`;
}

function renderLetters() {
  const tabs = `
    <div class="segmented page-tabs">
      <button type="button" data-letter-filter="all" class="${ui.letterFilter === 'all' ? 'is-active' : ''}">全部</button>
      <button type="button" data-letter-filter="inbox" class="${ui.letterFilter === 'inbox' ? 'is-active' : ''}">来信</button>
      <button type="button" data-letter-filter="outbox" class="${ui.letterFilter === 'outbox' ? 'is-active' : ''}">我写</button>
    </div>`;
  const query = normalizeForCompare(ui.letterSearch);
  const letters = state.letters
    .filter((letter) => {
      if (ui.letterFilter === 'inbox') return letter.direction === 'them' && !letter.draft;
      if (ui.letterFilter === 'outbox') return letter.direction === 'me';
      return true;
    })
    .filter((letter) => !query || normalizeForCompare(`${letter.title} ${letter.body}`).includes(query))
    .sort((a, b) => b.ts - a.ts);
  els.letterBody.innerHTML = `
    ${tabs}
    <div class="mail-toolbar">
      <label class="search-box mail-search">
        ${ICONS.search}
        <input type="search" data-letter-search placeholder="搜索信件" value="${escapeHTML(ui.letterSearch)}" autocomplete="off">
      </label>
    </div>
    ${letters.length
      ? `<div class="letter-list">${letters.map(letterItemMarkup).join('')}</div>`
      : `<div class="empty-panel">${ICONS.bell}<p>信箱里还没有信</p></div>`}`;
}

function openLetterDetail(letter) {
  if (letter.draft) {
    openLetterCompose({ letter });
    return;
  }
  if (letter.direction === 'them' && !letter.read) {
    letter.read = true;
    persist();
    if (ui.screen === 'letters') renderLetters();
  }
  openSheet({
    title: letter.title,
    subtitle: `${letter.direction === 'them' ? '来信' : '我写'} · ${formatLetterDate(letter.ts)}`,
    body: `
      <p class="letter-detail-body">${escapeHTML(letter.body)}</p>
      <div class="letter-detail-actions">
        <button class="button ghost" type="button" data-letter-reply>写回信</button>
        <button class="button danger" type="button" data-letter-delete>删除</button>
      </div>`,
    onMount(sheet) {
      sheet.querySelector('[data-letter-reply]').addEventListener('click', () => {
        closeModal();
        openLetterCompose({ initialTitle: '回信', initialBody: '' });
      });
      sheet.querySelector('[data-letter-delete]').addEventListener('click', async () => {
        const confirmed = await openConfirm({ title: '删除信件', text: '这封信将被删除。', confirmText: '删除', danger: true });
        if (!confirmed) return;
        state.letters = state.letters.filter((item) => item.id !== letter.id);
        persist();
        renderLetters();
        closeModal();
        toast('已删除');
      });
    },
  });
}

function openLetterCompose({ letter = null, initialTitle = '', initialBody = '' } = {}) {
  const draft = letter
    ? { ...letter }
    : {
        id: uid('letter'),
        direction: 'me',
        title: initialTitle,
        body: initialBody,
        ts: Date.now(),
        read: true,
        draft: true,
      };
  openSheet({
    title: letter ? '编辑草稿' : '写信',
    body: `
      <div class="form-field">
        <label class="form-label">标题</label>
        <input class="form-input" type="text" data-letter-title value="${escapeHTML(draft.title)}" placeholder="给这封信一个标题">
      </div>
      <div class="form-field">
        <label class="form-label">日期</label>
        <input class="form-input" type="datetime-local" data-letter-date value="${toDatetimeLocal(draft.ts)}">
      </div>
      <div class="form-field">
        <label class="form-label">正文</label>
        <textarea class="form-textarea" data-letter-body placeholder="写下想说的话……">${escapeHTML(draft.body)}</textarea>
      </div>
      <div class="sheet-buttons">
        <button class="button ghost" type="button" data-letter-draft>存草稿</button>
        <button class="button primary" type="button" data-letter-send>寄出</button>
      </div>`,
    onMount(sheet) {
      const titleInput = sheet.querySelector('[data-letter-title]');
      const bodyInput = sheet.querySelector('[data-letter-body]');
      const dateInput = sheet.querySelector('[data-letter-date]');
      const collect = () => ({
        title: titleInput.value.trim() || '无题',
        body: bodyInput.value.trim(),
        ts: parseDatetimeLocal(dateInput.value),
      });
      sheet.querySelector('[data-letter-draft]').addEventListener('click', () => {
        const value = collect();
        if (!value.body) {
          toast('请输入正文');
          return;
        }
        let target = letter || state.letters.find((item) => item.id === draft.id);
        if (!target) {
          target = draft;
          state.letters.push(target);
        }
        target.title = value.title;
        target.body = value.body;
        target.ts = value.ts;
        target.draft = true;
        target.read = true;
        persist();
        closeModal();
        renderLetters();
        toast('草稿已保存');
      });
      sheet.querySelector('[data-letter-send]').addEventListener('click', () => {
        const value = collect();
        if (!value.body) {
          toast('请输入正文');
          return;
        }
        let target = letter || state.letters.find((item) => item.id === draft.id);
        if (!target) {
          target = draft;
          state.letters.push(target);
        }
        target.title = value.title;
        target.body = value.body;
        target.ts = value.ts;
        target.draft = false;
        target.read = true;
        scheduleLetterReply(target);
        persist();
        closeModal();
        renderLetters();
        toast('已寄出');
      });
    },
  });
}

function scheduleLetterReply(letter) {
  if (!state.settings.letterReplyEnabled) return;
  const unit = state.settings.letterReplyUnit === 'hours' ? 60 * 60 * 1000 : 60 * 1000;
  const min = Math.max(1, Number(state.settings.letterReplyMin) || 1);
  const max = Math.max(min, Number(state.settings.letterReplyMax) || min);
  state.letterTasks.push({
    id: uid('ltask'),
    type: 'reply',
    dueAt: Date.now() + randomInt(min * unit, max * unit),
    sourceLetterId: letter.id,
    createdAt: Date.now(),
  });
  persist();
}

function letterReplyContent() {
  const templates = activeLetterTemplates();
  const cards = activeCards();
  const source = state.settings.letterContentSource;
  const useTemplates = source === 'templates' || (source === 'mix' && Math.random() < 0.5);
  if (useTemplates && templates.length) {
    const template = templates[randomInt(0, templates.length - 1)];
    return { title: letterTitleFromText(template.text), body: template.text };
  }
  if (source !== 'templates' && cards.length) {
    const count = Math.min(randomInt(1, 3), cards.length);
    const picked = shuffle(cards).slice(0, count);
    return { title: '一些想说的话', body: picked.map((card) => card.text).join('\n') };
  }
  if (templates.length) {
    const template = templates[randomInt(0, templates.length - 1)];
    return { title: letterTitleFromText(template.text), body: template.text };
  }
  return { title: '一封回信', body: '见字如面。收到你的信了。' };
}

function notifyLetter(letter) {
  if (!state.settings.letterNotify) return;
  const preview = String(letter.body || '').replace(/\s+/g, ' ').slice(0, 42);
  const visibleElsewhere = !document.hidden && ui.screen !== 'letters';
  if (document.hidden || visibleElsewhere) {
    if (canNotify()) {
      try {
        new Notification(`来信 · ${letter.title}`, { body: preview, tag: 'yuyin-letter', silent: true });
      } catch (error) {
        // Notifications can be blocked.
      }
    }
    if (visibleElsewhere) toast(`${state.profile.contactName || '对方'}的来信：${letter.title}`);
  }
}

function createIncomingLetter({ title, body }) {
  const letter = {
    id: uid('letter'),
    direction: 'them',
    title: title || '来信',
    body: body || '',
    ts: Date.now(),
    read: false,
    draft: false,
  };
  state.letters.push(letter);
  maybeAutoOpponentPersona();
  persist();
  notifyLetter(letter);
  if (ui.screen === 'letters') renderLetters();
  return letter;
}

function tickLetterTasks() {
  const now = Date.now();
  const due = state.letterTasks.filter((task) => task.dueAt <= now);
  if (!due.length) return;
  state.letterTasks = state.letterTasks.filter((task) => task.dueAt > now);
  for (const task of due) {
    if (task.type === 'reply') {
      createIncomingLetter(letterReplyContent());
    }
  }
  persist();
}

function scheduleLetterProactive(force = false) {
  if (!state.settings.letterProactiveEnabled) {
    if (state.runtime.nextLetterProactiveAt !== null) {
      state.runtime.nextLetterProactiveAt = null;
      persist();
    }
    return;
  }
  const now = Date.now();
  if (!force && state.runtime.nextLetterProactiveAt && state.runtime.nextLetterProactiveAt > now) return;
  if (state.settings.letterProactiveMode === 'daily') {
    const today = dateKey(now);
    if (state.runtime.lastLetterDailyKey === today) {
      const tomorrow = new Date(now);
      tomorrow.setHours(24, 0, 0, 0);
      state.runtime.nextLetterProactiveAt = tomorrow.getTime() + randomInt(0, 24 * 60) * 60 * 1000;
    } else {
      state.runtime.nextLetterProactiveAt = now + randomInt(60 * 1000, 24 * 60 * 60 * 1000);
    }
  } else {
    const unit = state.settings.letterProactiveUnit === 'minutes' ? 60 * 1000 : 60 * 60 * 1000;
    const min = Math.max(1, Number(state.settings.letterProactiveMin) || 1);
    const max = Math.max(min, Number(state.settings.letterProactiveMax) || min);
    state.runtime.nextLetterProactiveAt = now + randomInt(min * unit, max * unit);
  }
  persist();
}

function sendProactiveLetter() {
  const templates = activeLetterTemplates();
  if (!templates.length) return false;
  const template = templates[randomInt(0, templates.length - 1)];
  createIncomingLetter({ title: letterTitleFromText(template.text), body: template.text });
  return true;
}

function tickLetterProactive() {
  if (!state.settings.letterProactiveEnabled) return;
  const now = Date.now();
  if (!state.runtime.nextLetterProactiveAt) {
    scheduleLetterProactive(true);
    return;
  }
  if (now < state.runtime.nextLetterProactiveAt) return;
  if (state.settings.letterProactiveMode === 'daily') {
    const today = dateKey(now);
    if (state.runtime.lastLetterDailyKey === today) {
      scheduleLetterProactive(true);
      return;
    }
    state.runtime.lastLetterDailyKey = today;
    if (randomChance(state.settings.letterDailyChance)) sendProactiveLetter();
    scheduleLetterProactive(true);
    return;
  }
  sendProactiveLetter();
  scheduleLetterProactive(true);
}

function openLetterTemplateLibrary() {
  openSheet({
    title: '信件模板',
    body: '<div data-template-body></div>',
    onMount(sheet) {
      const body = sheet.querySelector('[data-template-body]');
      let category = 'all';
      const itemMarkup = (item) => {
        const itemCategory = getLetterCategory(item.categoryId);
        return `
          <div class="letter-template-item">
            <button class="letter-template-main" type="button" data-template-edit="${item.id}">
              <span class="letter-template-title">${escapeHTML(item.text.slice(0, 26))}</span>
              <span class="letter-template-copy">${escapeHTML(itemCategory ? itemCategory.name : '未分组')}</span>
            </button>
            <div class="letter-template-actions">
              <button type="button" class="${item.blocked ? 'is-blocked' : ''}" data-template-block="${item.id}" aria-label="屏蔽模板">${ICONS.block}</button>
              <button type="button" data-template-delete="${item.id}" aria-label="删除模板">${ICONS.trash}</button>
            </div>
          </div>`;
      };
      const render = () => {
        const categories = [...state.letterTemplates.categories].sort((a, b) => a.createdAt - b.createdAt);
        const items = state.letterTemplates.items
          .filter((item) => category === 'all' || item.categoryId === category)
          .sort((a, b) => a.createdAt - b.createdAt);
        body.innerHTML = `
          <div class="sticker-panel-actions">
            <button class="mini-button" type="button" data-template-add>新增</button>
            <button class="mini-button" type="button" data-template-batch>批量</button>
            <button class="mini-button" type="button" data-template-random>随机</button>
            <button class="mini-button" type="button" data-template-groups>分组</button>
          </div>
          <div class="chips">
            <button class="chip${category === 'all' ? ' is-active' : ''}" type="button" data-template-category="all">全部<span class="chip-count">${state.letterTemplates.items.length}</span></button>
            ${categories.map((item) => `<button class="chip${category === item.id ? ' is-active' : ''}${item.blocked ? ' is-blocked' : ''}" type="button" data-template-category="${item.id}">${escapeHTML(item.name)}<span class="chip-count">${state.letterTemplates.items.filter((template) => template.categoryId === item.id).length}</span></button>`).join('')}
          </div>
          ${items.length ? items.map(itemMarkup).join('') : `<div class="empty-panel">${ICONS.card}<p>还没有模板</p></div>`}`;
      };
      body.addEventListener('click', async (event) => {
        if (event.target.closest('[data-template-add]')) {
          openLetterTemplateEditor({ categoryId: category === 'all' ? null : category, onDone: openLetterTemplateLibrary });
          return;
        }
        if (event.target.closest('[data-template-batch]')) {
          openLetterTemplateBatchEditor(category === 'all' ? null : category, openLetterTemplateLibrary);
          return;
        }
        if (event.target.closest('[data-template-random]')) {
          const templates = activeLetterTemplates();
          if (!templates.length) {
            toast('还没有可用模板');
            return;
          }
          const template = templates[randomInt(0, templates.length - 1)];
          closeModal();
          openLetterCompose({ initialTitle: letterTitleFromText(template.text), initialBody: template.text });
          return;
        }
        if (event.target.closest('[data-template-groups]')) {
          openLetterTemplateGroupManager(openLetterTemplateLibrary);
          return;
        }
        const chip = event.target.closest('[data-template-category]');
        if (chip) {
          category = chip.dataset.templateCategory;
          render();
          return;
        }
        const edit = event.target.closest('[data-template-edit]');
        if (edit) {
          const item = state.letterTemplates.items.find((template) => template.id === edit.dataset.templateEdit);
          if (item) openLetterTemplateEditor({ item, onDone: openLetterTemplateLibrary });
          return;
        }
        const block = event.target.closest('[data-template-block]');
        if (block) {
          const item = state.letterTemplates.items.find((template) => template.id === block.dataset.templateBlock);
          if (!item) return;
          item.blocked = !item.blocked;
          persist();
          render();
          return;
        }
        const deleteButton = event.target.closest('[data-template-delete]');
        if (deleteButton) {
          const item = state.letterTemplates.items.find((template) => template.id === deleteButton.dataset.templateDelete);
          if (!item) return;
          const confirmed = await openConfirm({ title: '删除模板', text: '这条模板将被删除。', confirmText: '删除', danger: true });
          if (!confirmed) return;
          state.letterTemplates.items = state.letterTemplates.items.filter((template) => template.id !== item.id);
          persist();
          openLetterTemplateLibrary();
        }
      });
      render();
    },
  });
}

function openLetterTemplateEditor({ item = null, categoryId = null, onDone = null } = {}) {
  const categories = state.letterTemplates.categories;
  const selectedCategoryId = categoryId || (item ? item.categoryId : (categories[0] && categories[0].id));
  openSheet({
    title: item ? '编辑模板' : '新增模板',
    body: `
      <div class="form-field">
        <label class="form-label">内容</label>
        <textarea class="form-textarea" data-template-text placeholder="写下一段来信内容">${escapeHTML(item ? item.text : '')}</textarea>
      </div>
      <div class="form-field">
        <label class="form-label">分组</label>
        <select class="form-select" data-template-category-select>
          ${categories.map((category) => `<option value="${category.id}"${category.id === selectedCategoryId ? ' selected' : ''}>${escapeHTML(category.name)}</option>`).join('')}
        </select>
      </div>
      <div class="sheet-buttons">
        <button class="button ghost" type="button" data-cancel>取消</button>
        <button class="button primary" type="button" data-save>保存</button>
      </div>`,
    onMount(sheet) {
      sheet.querySelector('[data-cancel]').addEventListener('click', () => closeModal());
      sheet.querySelector('[data-save]').addEventListener('click', () => {
        const text = sheet.querySelector('[data-template-text]').value.trim();
        const category = sheet.querySelector('[data-template-category-select]').value;
        if (!text) {
          toast('请输入内容');
          return;
        }
        const duplicate = state.letterTemplates.items.some((template) => template.id !== (item && item.id) && normalizeForCompare(template.text) === normalizeForCompare(text));
        if (duplicate) {
          toast('已存在相同模板');
          return;
        }
        if (item) {
          item.text = text;
          item.categoryId = category;
        } else {
          state.letterTemplates.items.push({
            id: uid('lt'),
            text,
            categoryId: category,
            blocked: false,
            createdAt: Date.now(),
          });
        }
        persist();
        closeModal();
        if (onDone) setTimeout(onDone, 180);
        toast('已保存');
      });
    },
  });
}

function openLetterTemplateBatchEditor(defaultCategoryId, onDone) {
  const categories = state.letterTemplates.categories;
  openSheet({
    title: '批量添加模板',
    body: `
      <div class="form-field">
        <label class="form-label">内容</label>
        <textarea class="form-textarea" data-batch-templates placeholder="【分组】&#10;第一段模板&#10;第二段模板&#10;【另一个分组】&#10;第三段模板"></textarea>
      </div>
      <div class="form-field">
        <label class="form-label">默认分组</label>
        <select class="form-select" data-batch-template-category>
          ${categories.map((category) => `<option value="${category.id}"${category.id === defaultCategoryId ? ' selected' : ''}>${escapeHTML(category.name)}</option>`).join('')}
        </select>
      </div>
      <div class="sheet-buttons">
        <button class="button ghost" type="button" data-cancel>取消</button>
        <button class="button primary" type="button" data-save>批量添加</button>
      </div>`,
    onMount(sheet) {
      sheet.querySelector('[data-cancel]').addEventListener('click', () => closeModal());
      sheet.querySelector('[data-save]').addEventListener('click', () => {
        const text = sheet.querySelector('[data-batch-templates]').value;
        const fallback = sheet.querySelector('[data-batch-template-category]').value;
        const entries = parseLetterTemplateText(text, fallback);
        let added = 0;
        let skipped = 0;
        for (const entry of entries) {
          if (addLetterTemplate(entry.text, entry.categoryId, false, true)) added += 1;
          else skipped += 1;
        }
        persist();
        if (!added) {
          toast(skipped ? '没有新的模板' : '请输入内容');
          return;
        }
        closeModal();
        if (onDone) setTimeout(onDone, 180);
        toast(`已添加 ${added} 条${skipped ? `，跳过 ${skipped} 条` : ''}`);
      });
    },
  });
}

function openLetterTemplateGroupManager(onDone) {
  const categories = [...state.letterTemplates.categories].sort((a, b) => a.createdAt - b.createdAt);
  const rows = categories.map((category) => {
    const count = state.letterTemplates.items.filter((item) => item.categoryId === category.id).length;
    return `
      <div class="group-row" data-group-id="${category.id}">
        <span class="group-row-name${category.blocked ? ' is-blocked' : ''}">${escapeHTML(category.name)}</span>
        <span class="group-row-count">${count}</span>
        <div class="group-row-actions">
          <button class="group-action" type="button" data-group-action="block" data-group-id="${category.id}" aria-label="屏蔽分组">${ICONS.block}</button>
          <button class="group-action" type="button" data-group-action="rename" data-group-id="${category.id}" aria-label="重命名">${ICONS.edit}</button>
          <button class="group-action" type="button" data-group-action="delete" data-group-id="${category.id}" aria-label="删除分组">${ICONS.trash}</button>
        </div>
      </div>`;
  }).join('');
  openSheet({
    title: '模板分组',
    body: `<div>${rows}</div><div class="sheet-buttons"><button class="button ghost" type="button" data-new-group>新建分组</button></div>`,
    onMount(sheet) {
      sheet.addEventListener('click', async (event) => {
        if (event.target.closest('[data-new-group]')) {
          const name = await openPrompt({ title: '新建分组', label: '名称', placeholder: '分组名称', confirmText: '新建' });
          if (!name) return;
          if (state.letterTemplates.categories.some((category) => category.name === name)) {
            toast('分组已存在');
            return;
          }
          getOrCreateLetterCategory(name);
          persist();
          openLetterTemplateGroupManager(onDone);
          return;
        }
        const button = event.target.closest('[data-group-action]');
        if (!button) return;
        const category = getLetterCategory(button.dataset.groupId);
        if (!category) return;
        if (button.dataset.groupAction === 'block') {
          category.blocked = !category.blocked;
          persist();
          openLetterTemplateGroupManager(onDone);
        }
        if (button.dataset.groupAction === 'rename') {
          const name = await openPrompt({ title: '重命名分组', label: '名称', value: category.name, confirmText: '保存' });
          if (!name) return;
          if (state.letterTemplates.categories.some((item) => item.id !== category.id && item.name === name)) {
            toast('分组已存在');
            return;
          }
          category.name = name;
          persist();
          openLetterTemplateGroupManager(onDone);
        }
        if (button.dataset.groupAction === 'delete') {
          const confirmed = await openConfirm({ title: '删除分组', text: '分组内的模板会移动到「未分组」。', confirmText: '删除', danger: true });
          if (!confirmed) return;
          let fallback = state.letterTemplates.categories.find((item) => item.name === '未分组' && item.id !== category.id);
          if (!fallback) {
            fallback = { id: uid('lcat'), name: '未分组', blocked: false, createdAt: Date.now() };
            state.letterTemplates.categories.push(fallback);
          } else {
            fallback.blocked = false;
          }
          state.letterTemplates.items.forEach((item) => {
            if (item.categoryId === category.id) item.categoryId = fallback.id;
          });
          state.letterTemplates.categories = state.letterTemplates.categories.filter((item) => item.id !== category.id);
          persist();
          openLetterTemplateGroupManager(onDone);
        }
      });
    },
  });
}

function exportLettersTxt() {
  const letters = [...state.letters].sort((a, b) => a.ts - b.ts);
  const content = letters.map((letter) => {
    const kind = letter.draft ? '草稿' : letter.direction === 'them' ? '来信' : '我写';
    return `【${kind}】${letter.title}\n时间：${formatLetterDate(letter.ts)}\n${letter.body}`;
  }).join('\n---\n');
  downloadText(content, `yuyin-letters-${dateStamp()}.txt`, 'text/plain;charset=utf-8');
  toast('信件已导出');
}

function exportLettersJson() {
  const payload = {
    app: 'yuyin-letters',
    version: 1,
    letters: state.letters,
    templates: state.letterTemplates,
    tasks: state.letterTasks,
  };
  downloadText(JSON.stringify(payload, null, 2), `yuyin-letters-${dateStamp()}.json`, 'application/json');
  toast('信件已导出');
}

function parseLettersTxt(text) {
  const letters = [];
  const blocks = String(text || '').split(/\n---\n/);
  for (const block of blocks) {
    const lines = block.split(/\r?\n/);
    const heading = lines.shift();
    const match = String(heading || '').match(/^【(来信|我写|草稿)】(.+)$/);
    if (!match) continue;
    const kind = match[1];
    const title = match[2].trim() || '无题';
    let timestamp = Date.now();
    if (lines[0] && /^时间：/.test(lines[0])) {
      const parsed = new Date(lines.shift().replace(/^时间：/, '').replace(/年/g, '-').replace(/月/g, '-').replace(/日/g, ' ')).getTime();
      if (Number.isFinite(parsed)) timestamp = parsed;
    }
    const body = lines.join('\n').trim();
    letters.push({
      id: uid('letter'),
      direction: kind === '来信' ? 'them' : 'me',
      title,
      body,
      ts: timestamp,
      read: kind !== '来信',
      draft: kind === '草稿',
    });
  }
  return letters;
}

function importLetters() {
  pickFile({ accept: '.json,.txt,text/plain,application/json', onFiles: async (files) => {
    const file = files[0];
    let incomingLetters = [];
    let incomingTemplates = null;
    let incomingTasks = [];
    try {
      const text = await readFileAsText(file);
      if (file.name.toLowerCase().endsWith('.json') || text.trim().startsWith('{')) {
        const payload = JSON.parse(text);
        const data = payload && payload.data ? payload.data : payload;
        incomingLetters = Array.isArray(data.letters) ? data.letters : [];
        incomingTemplates = data.templates || data.letterTemplates || null;
        incomingTasks = Array.isArray(data.tasks) ? data.tasks : Array.isArray(data.letterTasks) ? data.letterTasks : [];
      } else {
        incomingLetters = parseLettersTxt(text);
      }
    } catch (error) {
      toast('文件无法读取');
      return;
    }
    if (!incomingLetters.length && !incomingTemplates) {
      toast('没有可导入的信件');
      return;
    }
    const confirmed = await openConfirm({ title: '导入信件', text: '信件会加入信箱，模板会覆盖现有模板。', confirmText: '导入' });
    if (!confirmed) return;
    if (incomingLetters.length) state.letters = normalizeLetters([...state.letters, ...incomingLetters]);
    if (incomingTemplates) state.letterTemplates = normalizeLetterTemplates(incomingTemplates, state.letterTemplates);
    if (incomingTasks.length) state.letterTasks = normalizeLetterTasks([...state.letterTasks, ...incomingTasks]);
    persist();
    renderLetters();
    toast('信件已导入');
  } });
}

async function clearLetters() {
  const confirmed = await openConfirm({ title: '清空信箱', text: '所有信件与待回复任务将被删除。', confirmText: '清空', danger: true });
  if (!confirmed) return;
  state.letters = [];
  state.letterTasks = [];
  persist();
  renderLetters();
  toast('已清空');
}

function openLetterMoreMenu() {
  openActionSheet('信箱', [
    { label: '信件模板', icon: 'card', run: openLetterTemplateLibrary },
    { label: '导出 TXT', icon: 'download', run: exportLettersTxt },
    { label: '导出 JSON', icon: 'download', run: exportLettersJson },
    { label: '导入信件', icon: 'upload', run: importLetters },
    { label: '清空信箱', icon: 'trash', danger: true, run: clearLetters },
  ]);
}

function bindLetterInteractions() {
  els.letterComposeBtn.addEventListener('click', () => openLetterCompose());
  els.letterMoreBtn.addEventListener('click', openLetterMoreMenu);
  els.letterBody.addEventListener('click', (event) => {
    const filter = event.target.closest('[data-letter-filter]');
    if (filter) {
      ui.letterFilter = filter.dataset.letterFilter;
      renderLetters();
      return;
    }
    const open = event.target.closest('[data-letter-open]');
    if (open) {
      const letter = state.letters.find((item) => item.id === open.dataset.letterOpen);
      if (letter) openLetterDetail(letter);
    }
  });
  els.letterBody.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const open = event.target.closest('[data-letter-open]');
    if (!open) return;
    event.preventDefault();
    const letter = state.letters.find((item) => item.id === open.dataset.letterOpen);
    if (letter) openLetterDetail(letter);
  });
  els.letterBody.addEventListener('input', (event) => {
    const search = event.target.closest('[data-letter-search]');
    if (!search) return;
    ui.letterSearch = search.value;
    renderLetters();
    const next = els.letterBody.querySelector('[data-letter-search]');
    if (next) {
      next.focus();
      next.setSelectionRange(next.value.length, next.value.length);
    }
  });
}

/* Data and scheduling */

function dateStamp() {
  const date = new Date();
  return `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
}

function downloadText(content, filename, type = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

function exportAllData() {
  const payload = {
    app: 'yuyin',
    version: APP_VERSION,
    exportedAt: new Date().toISOString(),
    data: state,
  };
  downloadText(JSON.stringify(payload, null, 2), `yuyin-backup-${dateStamp()}.json`, 'application/json');
  toast('已导出全部数据');
}

function importAllData() {
  pickFile({ accept: '.json,application/json', onFiles: async (files) => {
    let payload;
    try {
      payload = JSON.parse(await readFileAsText(files[0]));
    } catch (error) {
      toast('文件无法读取');
      return;
    }
    const incoming = payload && payload.data ? payload.data : payload;
    if (!incoming || typeof incoming !== 'object' || !incoming.settings || !incoming.cards) {
      toast('备份格式不正确');
      return;
    }
    const confirmed = await openConfirm({
      title: '导入全部',
      text: '当前所有数据将被这份备份覆盖。',
      confirmText: '导入',
      danger: true,
    });
    if (!confirmed) return;
    state = normalizeState(incoming);
    await saveNow();
    location.reload();
  } });
}

async function resetAllData() {
  const confirmed = await openConfirm({
    title: '重置所有数据',
    text: '字卡、对话、表情、问卷、记录、信箱、形象、称呼、心情、拍一拍文案、设置、头像、背景与音效都会被清除。',
    confirmText: '全部重置',
    danger: true,
  });
  if (!confirmed) return;
  state = createDefaultState();
  await saveNow();
  location.reload();
}

function scheduleProactive(force = false) {
  if (!state.settings.proactiveEnabled) {
    if (state.runtime.nextProactiveAt !== null) {
      state.runtime.nextProactiveAt = null;
      persist();
    }
    return;
  }
  const now = Date.now();
  const overdueTooLong = state.runtime.nextProactiveAt && state.runtime.nextProactiveAt < now - 6 * 60 * 60 * 1000;
  if (force || !state.runtime.nextProactiveAt || overdueTooLong) {
    const min = Math.max(1, Number(state.settings.proactiveMin) || 1);
    const max = Math.max(min, Number(state.settings.proactiveMax) || min);
    state.runtime.nextProactiveAt = now + randomInt(min * 60 * 1000, max * 60 * 1000);
    persist();
  }
}

function sendProactiveMessage() {
  const cards = pickReplyCards();
  const finish = () => {
    maybeProactivePat();
    scheduleProactive(true);
  };
  if (!cards.length) {
    finish();
    return;
  }
  const quote = pickQuote();
  playMessageSound();
  if (state.settings.consecutiveEnabled) {
    const separator = ['，', '；', '、', '。', ' / ', ' · '][randomInt(0, 5)];
    addIncomingMessage(cards.map((card) => card.text).join(separator), quote);
    finish();
    return;
  }
  let index = 0;
  const next = () => {
    if (index >= cards.length) {
      finish();
      return;
    }
    addIncomingMessage(cards[index].text, index === 0 ? quote : null);
    index += 1;
    if (index < cards.length) {
      sequenceTimers.push(setTimeout(next, randomInt(480, 1100)));
    } else {
      finish();
    }
  };
  next();
}

function tickProactive() {
  if (!state.settings.proactiveEnabled || !state.runtime.nextProactiveAt) return;
  if (Date.now() < state.runtime.nextProactiveAt) return;
  if (replyPending || ui.typing) {
    state.runtime.nextProactiveAt = Date.now() + 60 * 1000;
    persist();
    return;
  }
  if (!activeCards().length) {
    state.runtime.nextProactiveAt = Date.now() + 60 * 1000;
    persist();
    return;
  }
  sendProactiveMessage();
}

function runScheduledTicks() {
  tickProactive();
  tickSurveys();
  tickRecordAuto();
  tickLetterTasks();
  tickLetterProactive();
}

function startScheduler() {
  if (schedulerTimer) clearInterval(schedulerTimer);
  schedulerTimer = setInterval(runScheduledTicks, 15000);
}

function applyAll() {
  applyTheme();
  applyFont();
  applyBubbleCss();
  applyChatBackground();
  tickHomeClock();
  renderChatHeader();
  if (ui.screen === 'chat') renderChat({ forceScroll: true });
  if (ui.screen === 'cards') renderCards();
  if (ui.screen === 'surveys') renderSurveys();
  if (ui.screen === 'records') renderRecords();
  if (ui.screen === 'letters') renderLetters();
  if (ui.screen === 'images') renderImages();
  if (ui.screen === 'profile') renderProfile();
  if (ui.screen === 'settings') renderSettings();
}

function bindGlobalInteractions() {
  document.querySelectorAll('[data-open]').forEach((button) => {
    button.addEventListener('click', () => openScreen(button.dataset.open));
  });
  document.querySelectorAll('[data-back]').forEach((button) => {
    button.addEventListener('click', closeScreen);
  });
  els.quickTheme.addEventListener('click', quickToggleTheme);
  els.modalRoot.addEventListener('click', (event) => {
    if (event.target.closest('[data-close-modal]')) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (els.modalRoot.classList.contains('is-open')) {
      closeModal();
    } else if (ui.screen !== 'home') {
      closeScreen();
    }
  });
  const colorScheme = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  if (colorScheme) {
    const onChange = () => {
      if (state.settings.theme === 'auto') applyTheme();
    };
    if (colorScheme.addEventListener) colorScheme.addEventListener('change', onChange);
    else if (colorScheme.addListener) colorScheme.addListener(onChange);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) persist(true);
  });
  window.addEventListener('pagehide', () => persist(true));
  window.addEventListener('pointerdown', () => {
    if (audioContext && audioContext.state === 'suspended') audioContext.resume().catch(() => {});
  }, { passive: true });
}

async function init() {
  try {
    state = await loadPersistedState();
  } catch (error) {
    state = createDefaultState();
  }
  applyAll();
  bindGlobalInteractions();
  bindChatInteractions();
  bindCardInteractions();
  bindProfileInteractions();
  bindSettingsInteractions();
  bindSurveyInteractions();
  bindRecordInteractions();
  bindLetterInteractions();
  bindImageInteractions();
  startClock();
  scheduleProactive(false);
  scheduleLetterProactive(false);
  runScheduledTicks();
  startScheduler();
  autoResizeInput();
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(() => {
    els.splash.classList.add('is-done');
  }, reducedMotion ? 120 : 1550);
}

init();
