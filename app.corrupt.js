'use strict';

const DEFAULT_FONT = '"Songti SC", "STSong", "SimSun", "Noto Serif SC", serif';
const DB_NAME = 'yuyin-private';
const DB_STORE = 'state';
const DB_KEY = 'app';
const LS_KEY = 'yuyin-private-state';
const APP_VERSION = 2;

const BUILTIN_SOUNDS = [
  { id: 'soft', name: '杞诲搷', kind: 'tone', freq: 520, type: 'sine', duration: 0.075, gain: 0.045 },
  { id: 'drop', name: '姘存淮', kind: 'tone', freq: 880, type: 'sine', duration: 0.14, gain: 0.035, drop: true },
  { id: 'wood', name: '鏈?, kind: 'tone', freq: 230, type: 'triangle', duration: 0.09, gain: 0.05 },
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
  sendBtn: document.getElementById('sendBtn'),
  talkBtn: document.getElementById('talkBtn'),
  stickerBtn: document.getElementById('stickerBtn'),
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
    title: '浠婂ぉ鐨勫績鎯?,
    desc: '闅忎究鑱婅亰姝ゅ埢鐨勬劅鍙椼€?,
    createdAt: now,
    updatedAt: now,
    questions: [
      { id: uid('q'), type: 'single', title: '浠婂ぉ杩囧緱鎬庝箞鏍凤紵', options: ['寰堝ソ', '杩樹笉閿?, '鏈夌偣绱?, '鎯冲畨闈欎竴浼?] },
      { id: uid('q'), type: 'multi', title: '浠婂ぉ鍋氫簡浠€涔堬紵', options: ['鏁ｆ', '鐪嬩功', '鍚瓕', '鍙戝憜'] },
      { id: uid('q'), type: 'text', title: '鏈変粈涔堟兂瀵规垜璇寸殑锛?, options: [] },
    ],
  }];
}

function defaultLetterTemplates() {
  const now = Date.now();
  const categoryId = uid('lcat');
  return {
    categories: [{ id: categoryId, name: '鏉ヤ俊', blocked: false, createdAt: now }],
    items: [
      { id: uid('lt'), text: '浠婂ぉ璺繃鎴戜滑甯稿幓鐨勯偅瀹跺簵锛屽拷鐒舵兂璧蜂綘銆?, categoryId, blocked: false, createdAt: now + 1 },
      { id: uid('lt'), text: '鏈€杩戣繕濂藉悧锛熶笉蹇呮€ョ潃鍥炰俊锛屾垜鍙槸鎯冲憡璇変綘锛屾垜杩欒竟涓€鍒囬兘濂姐€?, categoryId, blocked: false, createdAt: now + 2 },
      { id: uid('lt'), text: '澶滈噷涓嬩簡寰堜箙鐨勯洦锛屾垜鍚潃闆ㄥ０锛屾妸鎯宠鐨勮瘽鍐欒繘浜嗚繖灏佷俊閲屻€?, categoryId, blocked: false, createdAt: now + 3 },
      { id: uid('lt'), text: '瑙佸瓧濡傞潰銆傛効浣犱粖澶╀篃鏈変竴浠跺皬灏忕殑銆佸€煎緱楂樺叴鐨勪簨銆?, categoryId, blocked: false, createdAt: now + 4 },
    ],
  };
}

function createDefaultState() {
  const now = Date.now();
  const dailyId = uid('cat');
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
      readLabel: '宸茶',
      readStyle: 'muted',
      typingText: '姝ｅ湪杈撳叆',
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
    },
    profile: {
      contactName: '鏋?,
      myName: '鎴?,
      contactAvatar: null,
      myAvatar: null,
    },
    cards: {
      categories: [{ id: dailyId, name: '鏃ュ父', blocked: false, createdAt: now }],
      items: [
        { id: uid('card'), text: '鍡紝鎴戝湪銆?, categoryId: dailyId, blocked: false, createdAt: now + 1 },
        { id: uid('card'), text: '浣犵户缁锛屾垜鍚潃銆?, categoryId: dailyId, blocked: false, createdAt: now + 2 },
        { id: uid('card'), text: '浠婂ぉ鎬庝箞鏍凤紵', categoryId: dailyId, blocked: false, createdAt: now + 3 },
        { id: uid('card'), text: '鍒氬垰鎯冲埌浣犱簡銆?, categoryId: dailyId, blocked: false, createdAt: now + 4 },
        { id: uid('card'), text: '濂斤紝鍚綘鐨勩€?, categoryId: dailyId, blocked: false, createdAt: now + 5 },
        { id: uid('card'), text: '鏅氬畨銆?, categoryId: dailyId, blocked: false, createdAt: now + 6 },
      ],
    },
    messages: [],
    sounds: [],
    stickers: [],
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

function normalizeStickers(raw) {
  const seen = new Set();
  return Array.isArray(raw)
    ? raw
        .filter((sticker) => sticker && typeof sticker === 'object' && typeof sticker.data === 'string' && sticker.data.startsWith('data:image'))
        .map((sticker, index) => {
          let id = typeof sticker.id === 'string' && sticker.id ? sticker.id : uid('sticker');
          if (seen.has(id)) id = uid('sticker');
          seen.add(id);
          return {
            id,
            name: typeof sticker.name === 'string' && sticker.name.trim() ? sticker.name.trim() : `琛ㄦ儏 ${index + 1}`,
            data: sticker.data,
            createdAt: clampNumber(sticker.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
          };
        })
    : [];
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
            title: typeof question.title === 'string' && question.title.trim() ? question.title.trim() : `闂 ${index + 1}`,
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
    title: typeof source.title === 'string' && source.title.trim() ? source.title.trim() : '闂嵎',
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
            title: typeof survey.title === 'string' && survey.title.trim() ? survey.title.trim() : '鏈懡鍚嶉棶鍗?,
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
            title: typeof result.title === 'string' && result.title.trim() ? result.title.trim() : '闂嵎缁撴灉',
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
          const title = typeof letter.title === 'string' && letter.title.trim() ? letter.title.trim() : '鏃犻';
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
            name: typeof category.name === 'string' && category.name.trim() ? category.name.trim() : `鍒嗙粍 ${index + 1}`,
            blocked: pickBoolean(category.blocked, false),
            createdAt: clampNumber(category.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
          };
        })
    : [];
  if (!categories.length) {
    categories = [{ id: uid('lcat'), name: '鏈垎缁?, blocked: false, createdAt: Date.now() }];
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
  settings.readLabel = typeof settings.readLabel === 'string' && settings.readLabel.trim() ? settings.readLabel : '宸茶';
  settings.readStyle = ['muted', 'italic', 'pill'].includes(settings.readStyle) ? settings.readStyle : 'muted';
  settings.typingText = typeof settings.typingText === 'string' && settings.typingText.trim() ? settings.typingText : '姝ｅ湪杈撳叆';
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

  const profile = { ...base.profile, ...(raw.profile && typeof raw.profile === 'object' ? raw.profile : {}) };
  profile.contactName = typeof profile.contactName === 'string' ? profile.contactName : '鏋?;
  profile.myName = typeof profile.myName === 'string' ? profile.myName : '鎴?;
  profile.contactAvatar = typeof profile.contactAvatar === 'string' && profile.contactAvatar ? profile.contactAvatar : null;
  profile.myAvatar = typeof profile.myAvatar === 'string' && profile.myAvatar ? profile.myAvatar : null;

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
            name: typeof category.name === 'string' && category.name.trim() ? category.name.trim() : `鍒嗙粍 ${index + 1}`,
            blocked: pickBoolean(category.blocked, false),
            createdAt: clampNumber(category.createdAt, 0, Number.MAX_SAFE_INTEGER, Date.now() + index),
          };
        })
    : [];
  if (!categories.length) {
    categories = [{ id: uid('cat'), name: '鏈垎缁?, blocked: false, createdAt: Date.now() }];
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
  const seenMessageIds = new Set();
  const messages = Array.isArray(raw.messages)
    ? raw.messages
        .filter((message) => message && typeof message === 'object' && (message.side === 'me' || message.side === 'them'))
        .map((message, index) => {
          let id = typeof message.id === 'string' && message.id ? message.id : uid('msg');
          if (seenMessageIds.has(id)) id = uid('msg');
          seenMessageIds.add(id);
          const type = ['text', 'sticker', 'survey', 'record'].includes(message.type) ? message.type : 'text';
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
            let data = typeof message.data === 'string' && message.data.startsWith('data:image') ? message.data : '';
            if (!data && stickerId) {
              const sticker = stickers.find((item) => item.id === stickerId);
              if (sticker) data = sticker.data;
            }
            if (!data) return null;
            return { ...base, stickerId, data };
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
          name: typeof sound.name === 'string' && sound.name.trim() ? sound.name.trim() : '鑷畾涔夐煶鏁?,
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
  try {
    const value = await idbGet(DB_KEY);
    if (value) return normalizeState(value);
  } catch (error) {
    // Fall through to localStorage.
  }
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return normalizeState(JSON.parse(raw));
  } catch (error) {
    // Use defaults.
  }
  return createDefaultState();
}

async function saveNow() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  try {
    await idbPut(DB_KEY, state);
  } catch (error) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch (storageError) {
      toast('瀛樺偍绌洪棿涓嶈冻');
    }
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
  const weekdays = ['鏃?, '涓€', '浜?, '涓?, '鍥?, '浜?, '鍏?];
  return `${date.getMonth() + 1}鏈?{date.getDate()}鏃?路 鍛?{weekdays[date.getDay()]}`;
}

function formatTime(timestamp) {
  const date = new Date(timestamp);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function dateKey(timestamp) {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function formatDateSeparator(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);
  if (dateKey(timestamp) === dateKey(now.getTime())) return '浠婂ぉ';
  if (dateKey(timestamp) === dateKey(yesterday.getTime())) return '鏄ㄥぉ';
  if (date.getFullYear() === now.getFullYear()) return `${date.getMonth() + 1}鏈?{date.getDate()}鏃;
  return `${date.getFullYear()}骞?{date.getMonth() + 1}鏈?{date.getDate()}鏃;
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

function avatarHTML(avatar, name, extraClass = '') {
  const safeClass = extraClass ? ` ${extraClass}` : '';
  if (avatar) {
    return `<span class="avatar${safeClass}"><img src="${escapeHTML(avatar)}" alt=""></span>`;
  }
  const initial = String(name || '').trim().slice(0, 1);
  return `<span class="avatar${safeClass}${initial ? '' : ' avatar-empty'}">${initial ? escapeHTML(initial) : ''}</span>`;
}

function openScreen(name) {
  if (!['chat', 'cards', 'surveys', 'records', 'letters', 'profile', 'settings'].includes(name)) return;
  closeModal(true);
  if (name === 'chat') {
    markAllUserMessagesRead();
    renderChat({ forceScroll: true });
  }
  if (name === 'cards') renderCards();
  if (name === 'surveys') renderSurveys();
  if (name === 'records') renderRecords();
  if (name === 'letters') renderLetters();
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
      ${title ? `<div class="sheet-head"><div><h2 class="sheet-title">${escapeHTML(title)}</h2>${subtitle ? `<p class="sheet-subtitle">${escapeHTML(subtitle)}</p>` : ''}</div><button class="sheet-close" type="button" data-close-modal aria-label="鍏抽棴">${ICONS.close}</button></div>` : ''}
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

function openConfirm({ title, text, confirmText = '纭', danger = false }) {
  return new Promise((resolve) => {
    openSheet({
      title,
      body: `
        <p class="confirm-copy">${escapeHTML(text)}</p>
        <div class="sheet-buttons">
          <button class="button ghost" type="button" data-confirm-cancel>鍙栨秷</button>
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

function openPrompt({ title, label = '', value = '', placeholder = '', confirmText = '淇濆瓨' }) {
  return new Promise((resolve) => {
    openSheet({
      title,
      body: `
        <div class="form-field">
          ${label ? `<label class="form-label">${escapeHTML(label)}</label>` : ''}
          <input class="form-input" type="text" value="${escapeHTML(value)}" placeholder="${escapeHTML(placeholder)}" data-prompt-input>
        </div>
        <div class="sheet-buttons">
          <button class="button ghost" type="button" data-prompt-cancel>鍙栨秷</button>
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
        new Notification(state.profile.contactName || '浣欓煶', options);
      } catch (error) {
        // Notifications can be blocked by the browser.
      }
    }
    if (visibleElsewhere) {
      const preview = text.length > 30 ? `${text.slice(0, 30)}鈥 : text;
      toast(`${state.profile.contactName || '瀵规柟'}锛?{preview}`);
    }
  }
}

/* Chat */

function renderChatHeader() {
  const showName = state.settings.showName;
  const showAvatar = state.settings.showAvatar;
  if (!showName && !showAvatar) {
    els.chatIdentity.innerHTML = '<span class="chat-name">瀵硅瘽</span>';
    return;
  }
  const avatar = showAvatar ? avatarHTML(state.profile.contactAvatar, state.profile.contactName) : '';
  const name = showName ? `<span class="chat-name">${escapeHTML(state.profile.contactName || '瀵硅瘽')}</span>` : '';
  els.chatIdentity.innerHTML = `${avatar}${name}`;
}

function quoteMarkup(quote) {
  if (!quote) return '';
  const who = quote.side === 'me' ? state.profile.myName || '鎴? : state.profile.contactName || '瀵规柟';
  return `<div class="quote">${escapeHTML(who)}锛?{escapeHTML(quote.text)}</div>`;
}

function messageQuoteText(message) {
  if (message.type === 'sticker') return '[琛ㄦ儏]';
  if (message.type === 'survey') return `闂嵎锛?{message.survey ? message.survey.title : ''}`;
  if (message.type === 'record') return `璁板綍锛?{message.record ? message.record.date : ''}`;
  return message.text || '';
}

function surveyMessageStatus(message) {
  const survey = message.survey;
  if (!survey) return '';
  const myDone = isAnswerMapComplete(survey.myAnswers, survey.questions);
  if (survey.resultId || (myDone && survey.theirDone)) return '鏌ョ湅缁撴灉';
  if (myDone) return '宸插～鍐?路 绛夊緟瀵规柟';
  if (survey.theirDone) return '瀵规柟宸插～鍐?路 鐐瑰嚮濉啓';
  return '鐐瑰嚮濉啓';
}

function messageBubbleContent(message) {
  const quote = quoteMarkup(message.quote);
  if (message.type === 'sticker') {
    return `${quote}<img src="${escapeHTML(message.data)}" alt="琛ㄦ儏">`;
  }
  if (message.type === 'survey') {
    const survey = message.survey || {};
    return `${quote}<div class="survey-kicker">闂嵎</div><strong class="survey-card-title">${escapeHTML(survey.title || '闂嵎')}</strong>${survey.desc ? `<p class="survey-card-desc">${escapeHTML(survey.desc)}</p>` : ''}<span class="survey-card-status">${escapeHTML(surveyMessageStatus(message))}</span>`;
  }
  if (message.type === 'record') {
    const record = message.record || {};
    const preview = [record.mine, record.theirs].map((item) => String(item || '').trim()).filter(Boolean).join(' / ');
    return `${quote}<span class="record-card-date">${escapeHTML(record.date || '')}</span><strong class="record-card-title">浠婃棩璁板綍</strong>${preview ? `<p class="record-card-copy">${escapeHTML(preview)}</p>` : ''}`;
  }
  return `${quote}${escapeHTML(message.text)}`;
}

function messageMarkup(message, { showName = state.settings.showName } = {}) {
  const isMe = message.side === 'me';
  const showAvatar = state.settings.showAvatar;
  const revealed = ui.revealedMeta.has(message.id);
  const always = state.settings.showTime;
  const name = isMe ? state.profile.myName : state.profile.contactName;
  const avatar = showAvatar ? avatarHTML(isMe ? state.profile.myAvatar : state.profile.contactAvatar, name, isMe ? 'msg-avatar avatar-me' : 'msg-avatar') : '';
  const readClass = state.settings.readStyle === 'italic' ? ' read-italic' : state.settings.readStyle === 'pill' ? ' read-pill' : '';
  const readLabel = state.settings.showRead && isMe && message.read
    ? `<span class="meta-read${readClass}">${escapeHTML(state.settings.readLabel || '宸茶')}</span>`
    : '';
  const bubbleClass = message.type === 'sticker' ? ' sticker-bubble' : message.type === 'survey' ? ' survey-bubble' : message.type === 'record' ? ' record-bubble' : '';
  const saveButton = isMe && message.type === 'text'
    ? `<button class="meta-action" type="button" data-meta-action="save" data-id="${message.id}" aria-label="瀛樺叆瀛楀崱">${ICONS.card}</button>`
    : '';
  return `
    <div class="msg-row ${isMe ? 'me' : 'them'}${revealed ? ' reveal' : ''}${always ? ' meta-always' : ''}" data-message-id="${message.id}">
      ${avatar}
      <div class="msg-stack">
        ${showName ? `<span class="msg-name">${escapeHTML(name || (isMe ? '我' : '对方'))}</span>` : '}
        <div class="bubble${bubbleClass}" role="button" tabindex="0" data-bubble-id="${message.id}">${messageBubbleContent(message)}</div>
        <div class="msg-meta">
          <span class="meta-time">${formatTime(message.ts)}</span>
          ${readLabel}
          ${saveButton}
          <button class="meta-action" type="button" data-meta-action="delete" data-id="${message.id}" aria-label="鍒犻櫎娑堟伅">${ICONS.trash}</button>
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
        <span>${escapeHTML(state.settings.typingText || '姝ｅ湪杈撳叆')}</span>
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
        <span>璇磋璇?/span>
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
  return { text: message.text, side: 'me' };
}

function pickReplyCards() {
  const pool = activeCards();
  if (!pool.length) return [];
  const count = Math.min(randomInt(1, 3), pool.length);
  return shuffle(pool).slice(0, count);
}

function startReply() {
  if (replyPending) return;
  const pool = activeCards();
  if (!pool.length) {
    toast('瀛楀崱搴撲腑娌℃湁鍙敤鍐呭');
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

function deliverReply() {
  const cards = pickReplyCards();
  if (!cards.length) {
    finishReply();
    return;
  }
  const quote = pickQuote();
  playMessageSound();
  if (state.settings.consecutiveEnabled) {
    const separator = ['锛?, '锛?, '銆?, '銆?, ' / ', ' 路 '][randomInt(0, 5)];
    const text = cards.map((card) => card.text).join(separator);
    addIncomingMessage(text, quote);
    finishReply();
    return;
  }
  let index = 0;
  const next = () => {
    if (index >= cards.length) {
      finishReply();
      return;
    }
    addIncomingMessage(cards[index].text, index === 0 ? quote : null);
    index += 1;
    if (index < cards.length) {
      sequenceTimers.push(setTimeout(next, randomInt(480, 1100)));
    } else {
      finishReply();
    }
  };
  next();
}

function addIncomingMessage(text, quote = null) {
  const message = {
    id: uid('msg'),
    side: 'them',
    text,
    ts: Date.now(),
    read: true,
    quote,
  };
  state.messages.push(message);
  markAllUserMessagesRead();
  persist();
  if (ui.screen === 'chat') renderChat({ forceScroll: true });
  notifyIncoming(text);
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
  toast('宸插垹闄?);
}

function openMessageActions(messageId) {
  const message = state.messages.find((item) => item.id === messageId);
  if (!message) return;
  const actions = [];
  if (message.side === 'me') {
    actions.push({ label: '瀛樺叆瀛楀崱', icon: 'card', run: () => openCardFromMessage(message) });
  }
  actions.push({ label: '鍒犻櫎杩欐潯', icon: 'trash', danger: true, run: () => deleteMessage(message.id) });
  openActionSheet('娑堟伅', actions);
}

async function clearChat() {
  const confirmed = await openConfirm({
    title: '娓呯┖瀵硅瘽',
    text: '鎵€鏈夋秷鎭皢琚垹闄ゃ€?,
    confirmText: '娓呯┖',
    danger: true,
  });
  if (!confirmed) return;
  cancelPendingReply();
  state.messages = [];
  ui.revealedMeta.clear();
  persist();
  renderChat({ forceScroll: true });
  toast('宸叉竻绌?);
}

function openChatMenu() {
  openActionSheet('瀵硅瘽', [
    { label: '鑱婂ぉ璧勬枡', icon: 'user', run: () => openScreen('profile') },
    { label: '璁剧疆', icon: 'settings', run: () => openScreen('settings') },
    { label: '娓呯┖瀵硅瘽', icon: 'trash', danger: true, run: clearChat },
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
    .map((category) => `<option value="${category.id}"${category.id === selectedId ? ' selected' : ''}>${escapeHTML(category.name)}${category.blocked ? '锛堝睆钄斤級' : ''}</option>`)
    .join('');
}

function activeCards() {
  const blockedCategories = new Set(state.cards.categories.filter((category) => category.blocked).map((category) => category.id));
  return state.cards.items.filter((card) => !card.blocked && !blockedCategories.has(card.categoryId) && card.text.trim());
}

function getOrCreateCategory(name) {
  const cleanName = String(name || '').trim() || '鏈垎缁?;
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
    if (!silent) toast('宸插瓨鍦ㄧ浉鍚屽瓧鍗?);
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
    const heading = line.match(/^銆?.+)銆?/);
    if (heading) {
      currentCategory = getOrCreateCategory(heading[1]);
      continue;
    }
    if (!currentCategory) currentCategory = getOrCreateCategory('鏈垎缁?);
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
    `<button class="chip${ui.cardCategory === 'all' ? ' is-active' : ''}" type="button" data-category="all">鍏ㄩ儴<span class="chip-count">${allCount}</span></button>`,
    ...categories.map((category) => {
      const count = state.cards.items.filter((card) => card.categoryId === category.id).length;
      return `<button class="chip${ui.cardCategory === category.id ? ' is-active' : ''}${category.blocked ? ' is-blocked' : ''}" type="button" data-category="${category.id}">${escapeHTML(category.name)}<span class="chip-count">${count}</span></button>`;
    }),
    `<button class="chip chip-add" type="button" data-add-category aria-label="鏂板缓鍒嗙粍">+</button>`,
  ];
  els.cardChips.innerHTML = chips.join('');
}

function cardItemMarkup(card) {
  const category = getCategory(card.categoryId);
  const selected = ui.selectedCards.has(card.id);
  const manage = ui.manageMode;
  return `
    <div class="card-item${card.blocked ? ' is-blocked' : ''}${selected ? ' is-selected' : ''}" data-card-id="${card.id}">
      ${manage ? `<button class="select-dot" type="button" data-select-card="${card.id}" aria-label="閫夋嫨">${ICONS.check}</button>` : ''}
      <button class="card-main" type="button" data-card-main="${card.id}">
        <p class="card-text">${escapeHTML(card.text)}</p>
        <span class="card-group">${escapeHTML(category ? category.name : '鏈垎缁?)}${category && category.blocked ? ' 路 灞忚斀' : ''}</span>
      </button>
      ${manage ? '' : `<button class="card-more" type="button" data-card-more="${card.id}" aria-label="瀛楀崱鎿嶄綔">${ICONS.more}</button>`}
    </div>`;
}

function renderCardList() {
  const list = filteredCards();
  els.cardCount.textContent = `${list.length} 寮燻;
  if (!list.length) {
    els.cardList.innerHTML = `
      <div class="empty-list">
        ${ICONS.card}
        <p>${state.cards.items.length ? '娌℃湁缁撴灉' : '杩樻病鏈夊瓧鍗?}</p>
      </div>`;
    return;
  }
  els.cardList.innerHTML = list.map(cardItemMarkup).join('');
}

function updateBulkBar() {
  els.bulkBar.hidden = !ui.manageMode;
  els.manageBtn.textContent = ui.manageMode ? '瀹屾垚' : '绠＄悊';
  if (!ui.manageMode) return;
  const count = ui.selectedCards.size;
  els.bulkCount.textContent = `宸查€?${count}`;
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

function openCategoryPicker({ title = '绉诲姩瀛楀崱', selectedId = '', onPick }) {
  const options = state.cards.categories
    .map((category) => `<button class="category-option${category.id === selectedId ? ' is-active' : ''}" type="button" data-pick-category="${category.id}">${escapeHTML(category.name)}${category.blocked ? '锛堝睆钄斤級' : ''}</button>`)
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
  openActionSheet('瀛楀崱', [
    { label: '缂栬緫', icon: 'edit', run: () => openCardEditor({ card }) },
    { label: '绉诲姩', icon: 'move', run: () => openCategoryPicker({ selectedId: card.categoryId, onPick: (categoryId) => {
      card.categoryId = categoryId;
      persist();
      renderCards();
      toast('宸茬Щ鍔?);
    } }) },
    { label: card.blocked ? '鍙栨秷灞忚斀' : '灞忚斀', icon: 'block', run: () => {
      card.blocked = !card.blocked;
      persist();
      renderCards();
      toast(card.blocked ? '宸插睆钄? : '宸插彇娑堝睆钄?);
    } },
    { label: '鍒犻櫎', icon: 'trash', danger: true, run: async () => {
      const confirmed = await openConfirm({ title: '鍒犻櫎瀛楀崱', text: '杩欏紶瀛楀崱灏嗚鍒犻櫎銆?, confirmText: '鍒犻櫎', danger: true });
      if (!confirmed) return;
      state.cards.items = state.cards.items.filter((item) => item.id !== card.id);
      ui.selectedCards.delete(card.id);
      persist();
      renderCards();
      toast('宸插垹闄?);
    } },
  ]);
}

function openCardEditor({ card = null, initialText = '', initialCategoryId = null, showTabs = false, fromMessage = false } = {}) {
  const isEdit = Boolean(card);
  const categories = state.cards.categories;
  const selectedCategoryId = initialCategoryId || (ui.cardCategory !== 'all' && getCategory(ui.cardCategory) ? ui.cardCategory : (categories[0] && categories[0].id));
  const title = isEdit ? '缂栬緫瀛楀崱' : fromMessage ? '瀛樺叆瀛楀崱' : '娣诲姞瀛楀崱';
  const singleValue = card ? card.text : initialText;
  let blocked = card ? card.blocked : false;
  const singlePanel = `
    <div data-panel="single">
      <div class="form-field">
        <label class="form-label">鍐呭</label>
        <textarea class="form-textarea" data-card-text placeholder="鍐欎笅涓€鍙ヨ瘽">${escapeHTML(singleValue)}</textarea>
      </div>
      <div class="form-field">
        <label class="form-label">鍒嗙粍</label>
        <select class="form-select" data-card-category>${categoryOptions(selectedCategoryId)}</select>
      </div>
      ${isEdit ? `<div class="setting-row" style="padding-left:0;padding-right:0"><span class="setting-label">灞忚斀</span><button class="switch" type="button" data-card-blocked aria-pressed="${blocked ? 'true' : 'false'}"></button></div>` : ''}
    </div>`;
  const batchPanel = `
    <div data-panel="batch" hidden>
      <div class="form-field">
        <label class="form-label">鎵归噺鍐呭</label>
        <textarea class="form-textarea" data-batch-text placeholder="銆愬垎缁勩€?#10;绗竴寮犲瓧鍗?#10;绗簩寮犲瓧鍗?#10;銆愬彟涓€涓垎缁勩€?#10;绗笁寮犲瓧鍗?></textarea>
      </div>
      <div class="form-field">
        <label class="form-label">榛樿鍒嗙粍</label>
        <select class="form-select" data-batch-category>${categoryOptions(selectedCategoryId)}</select>
      </div>
    </div>`;
  const body = `
    ${showTabs ? `<div class="tab-row"><button class="is-active" type="button" data-tab="single">鍗曟潯</button><button type="button" data-tab="batch">鎵归噺</button></div>` : ''}
    ${showTabs ? singlePanel + batchPanel : singlePanel}
    <div class="sheet-buttons">
      <button class="button ghost" type="button" data-cancel>鍙栨秷</button>
      <button class="button primary" type="button" data-save>${isEdit ? '淇濆瓨' : '娣诲姞'}</button>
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
            saveButton.textContent = activeTab === 'batch' ? '鎵归噺娣诲姞' : '娣诲姞';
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
            toast(result.skipped ? '娌℃湁鏂扮殑瀛楀崱' : '璇疯緭鍏ュ唴瀹?);
            return;
          }
          closeModal();
          renderCards();
          toast(`宸叉坊鍔?${result.added} 寮?{result.skipped ? `锛岃烦杩?${result.skipped} 寮燻 : ''}`);
          return;
        }
        const text = textArea.value.trim();
        if (!text) {
          toast('璇疯緭鍏ュ唴瀹?);
          return;
        }
        const categoryId = sheet.querySelector('[data-card-category]').value;
        if (isEdit) {
          const duplicate = state.cards.items.some((item) => item.id !== card.id && normalizeForCompare(item.text) === normalizeForCompare(text));
          if (duplicate) {
            toast('宸插瓨鍦ㄧ浉鍚屽瓧鍗?);
            return;
          }
          card.text = text;
          card.categoryId = categoryId;
          card.blocked = blocked;
          persist();
          closeModal();
          renderCards();
          toast('宸蹭繚瀛?);
          return;
        }
        if (addCardToLibrary(text, categoryId, false)) {
          closeModal();
          renderCards();
          toast('宸插姞鍏ュ瓧鍗?);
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
  openPrompt({ title: '鏂板缓鍒嗙粍', label: '鍚嶇О', placeholder: '鍒嗙粍鍚嶇О', confirmText: '鏂板缓' }).then((name) => {
    if (!name) return;
    const duplicate = state.cards.categories.some((category) => category.name === name);
    if (duplicate) {
      toast('鍒嗙粍宸插瓨鍦?);
      return;
    }
    const category = getOrCreateCategory(name);
    persist();
    renderCards();
    toast(`宸叉柊寤恒€?{category.name}銆峘);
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
          <button class="group-action" type="button" data-group-action="block" data-group-id="${category.id}" aria-label="灞忚斀鍒嗙粍">${ICONS.block}</button>
          <button class="group-action" type="button" data-group-action="rename" data-group-id="${category.id}" aria-label="閲嶅懡鍚?>${ICONS.edit}</button>
          <button class="group-action" type="button" data-group-action="delete" data-group-id="${category.id}" aria-label="鍒犻櫎鍒嗙粍">${ICONS.trash}</button>
        </div>
      </div>`;
  }).join('');
  openSheet({
    title: '鍒嗙粍',
    body: `<div>${rows}</div><div class="sheet-buttons"><button class="button ghost" type="button" data-new-group>鏂板缓鍒嗙粍</button></div>`,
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
          const name = await openPrompt({ title: '閲嶅懡鍚嶅垎缁?, label: '鍚嶇О', value: category.name, confirmText: '淇濆瓨' });
          if (!name) return;
          if (state.cards.categories.some((item) => item.id !== category.id && item.name === name)) {
            toast('鍒嗙粍宸插瓨鍦?);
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
            title: '鍒犻櫎鍒嗙粍',
            text: '鍒嗙粍鍐呯殑瀛楀崱浼氱Щ鍔ㄥ埌銆屾湭鍒嗙粍銆嶃€?,
            confirmText: '鍒犻櫎',
            danger: true,
          });
          if (!confirmed) return;
          let fallback = state.cards.categories.find((item) => item.name === '鏈垎缁? && item.id !== category.id);
          if (!fallback) {
            fallback = { id: uid('cat'), name: '鏈垎缁?, blocked: false, createdAt: Date.now() };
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
          toast('宸插垹闄ゅ垎缁?);
        }
      });
    },
  });
}

async function runBulkAction(action) {
  const selected = [...ui.selectedCards];
  if (!selected.length) {
    toast('璇峰厛閫夋嫨瀛楀崱');
    return;
  }
  if (action === 'cancel') {
    setManageMode(false);
    return;
  }
  if (action === 'move') {
    openCategoryPicker({
      title: '绉诲姩鎵€閫夊瓧鍗?,
      onPick(categoryId) {
        state.cards.items.forEach((card) => {
          if (ui.selectedCards.has(card.id)) card.categoryId = categoryId;
        });
        persist();
        renderCards();
        toast('宸茬Щ鍔?);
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
    toast(allBlocked ? '宸插彇娑堝睆钄? : '宸插睆钄?);
    return;
  }
  if (action === 'delete') {
    const confirmed = await openConfirm({
      title: '鍒犻櫎鎵€閫夊瓧鍗?,
      text: `灏嗗垹闄?${selected.length} 寮犲瓧鍗°€俙,
      confirmText: '鍒犻櫎',
      danger: true,
    });
    if (!confirmed) return;
    state.cards.items = state.cards.items.filter((card) => !ui.selectedCards.has(card.id));
    ui.selectedCards.clear();
    persist();
    renderCards();
    toast('宸插垹闄?);
  }
}

function exportCardsTxt() {
  const categories = [...state.cards.categories].sort((a, b) => a.createdAt - b.createdAt);
  const chunks = categories.map((category) => {
    const cards = state.cards.items
      .filter((card) => card.categoryId === category.id)
      .sort((a, b) => a.createdAt - b.createdAt)
      .map((card) => card.text);
    return `銆?{category.name}銆慭n${cards.join('\n')}`;
  });
  downloadText(chunks.join('\n\n'), `yuyin-cards-${dateStamp()}.txt`, 'text/plain;charset=utf-8');
  toast('瀛楀崱宸插鍑?);
}

async function importCardsTxt() {
  pickFile({ accept: '.txt,text/plain', onFiles: async (files) => {
    const text = await readFileAsText(files[0]);
    const fallback = getOrCreateCategory('鏈垎缁?);
    const result = addCardsFromText(text, fallback.id);
    renderCards();
    toast(`宸插鍏?${result.added} 寮?{result.skipped ? `锛岃烦杩?${result.skipped} 寮燻 : ''}`);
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
    openActionSheet('瀛楀崱搴?, [
      { label: '瀵煎叆 TXT', icon: 'upload', run: importCardsTxt },
      { label: '瀵煎嚭 TXT', icon: 'download', run: exportCardsTxt },
      { label: '鍒嗙粍绠＄悊', icon: 'folder', run: openGroupManager },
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
      <button class="profile-avatar" type="button" data-avatar="contact" aria-label="鏇存崲澶村儚">
        ${avatar ? `<img src="${escapeHTML(avatar)}" alt="">` : `<span>${escapeHTML(initial)}</span>`}
        <span class="avatar-camera">${ICONS.camera}</span>
      </button>`;
  }
  return `
    <button class="avatar${avatar ? '' : ' avatar-empty'}" type="button" data-avatar="my" aria-label="鏇存崲澶村儚">
      ${avatar ? `<img src="${escapeHTML(avatar)}" alt="">` : escapeHTML(initial)}
    </button>`;
}

function renderProfile() {
  const showName = state.settings.showName;
  const showAvatar = state.settings.showAvatar;
  els.profileBody.innerHTML = `
    <section class="profile-hero">
      ${profileAvatarMarkup('contact')}
      <input class="profile-name-input" type="text" value="${escapeHTML(state.profile.contactName)}" data-profile-name="contactName" aria-label="瀵规柟鍚嶇О">
    </section>

    <section class="profile-section">
      <h2 class="section-label">鏄剧ず</h2>
      <div class="toggle-grid">
        <div class="toggle-cell"><span>鍚嶇О</span><button class="switch" type="button" data-toggle="showName" aria-pressed="${showName ? 'true' : 'false'}" aria-label="鏄剧ず鍚嶇О"></button></div>
        <div class="toggle-cell"><span>澶村儚</span><button class="switch" type="button" data-toggle="showAvatar" aria-pressed="${showAvatar ? 'true' : 'false'}" aria-label="鏄剧ず澶村儚"></button></div>
      </div>
    </section>

    <section class="profile-section">
      <h2 class="section-label">鎴?/h2>
      <div class="profile-card">
        <div class="profile-row">
          ${profileAvatarMarkup('my')}
          <div class="profile-row-main">
            <input class="profile-name-input" type="text" value="${escapeHTML(state.profile.myName)}" data-profile-name="myName" aria-label="鎴戠殑鍚嶇О" style="margin:0;padding:4px 0;text-align:left;font-size:16px;">
          </div>
        </div>
      </div>
    </section>`;
}

function openAvatarMenu(side) {
  const isContact = side === 'contact';
  const avatar = isContact ? state.profile.contactAvatar : state.profile.myAvatar;
  const actions = [
    { label: '涓婁紶澶村儚', icon: 'image', run: () => pickAvatar(side) },
  ];
  if (avatar) {
    actions.push({
      label: '绉婚櫎澶村儚',
      icon: 'trash',
      danger: true,
      run: () => {
        if (isContact) state.profile.contactAvatar = null;
        else state.profile.myAvatar = null;
        persist();
        renderProfile();
        if (ui.screen === 'chat') renderChat();
        toast('宸茬Щ闄?);
      },
    });
  }
  openActionSheet('澶村儚', actions);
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
      toast('澶村儚宸叉洿鏂?);
    } catch (error) {
      toast('澶村儚澶勭悊澶辫触');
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
      toast('褰撳墠鐜涓嶆敮鎸侀€氱煡');
      return;
    }
    if (Notification.permission === 'denied') {
      toast('閫氱煡鏉冮檺宸茶鎷掔粷');
      return;
    }
    let permission = Notification.permission;
    if (permission !== 'granted') {
      permission = await Notification.requestPermission();
    }
    if (permission !== 'granted') {
      toast('閫氱煡鏉冮檺鏈紑鍚?);
      return;
    }
    state.settings.notifications = true;
    syncToggle('notifications');
    persist();
    toast('閫氱煡宸插紑鍚?);
    return;
  }
  state.settings[key] = !state.settings[key];
  syncToggle(key);
  persist();
  if (key === 'proactiveEnabled') scheduleProactive(true);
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
        <button class="sound-radio" type="button" data-action="select-sound" data-id="${sound.id}" aria-label="閫夋嫨闊虫晥"></button>
        <span class="sound-name">${escapeHTML(sound.name)}</span>
        <button class="sound-action" type="button" data-action="preview-sound" data-id="${sound.id}" aria-label="璇曞惉">${ICONS.play}</button>
        ${sound.kind === 'custom' ? `<button class="sound-action" type="button" data-action="delete-sound" data-id="${sound.id}" aria-label="鍒犻櫎闊虫晥">${ICONS.trash}</button>` : ''}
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
  els.settingsBody.innerHTML = `
    <section class="settings-section">
      <h2 class="settings-title">瀵硅瘽</h2>
      <div class="settings-card">
        <div class="setting-row">
          <span class="setting-label">鍥炲寤惰繜</span>
          <div class="inline-range">
            <input class="number-input" type="number" min="0" max="600" value="${settings.replyMin}" data-field="replyMin">
            <span>鈥?/span>
            <input class="number-input" type="number" min="0" max="600" value="${settings.replyMax}" data-field="replyMax">
            <span>绉?/span>
          </div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>涓诲姩娑堟伅</label>${switchMarkup('proactiveEnabled', '涓诲姩娑堟伅')}</div>
          <div class="inline-range">
            <span>姣?/span>
            <input class="number-input" type="number" min="1" max="1440" value="${settings.proactiveMin}" data-field="proactiveMin">
            <span>鈥?/span>
            <input class="number-input" type="number" min="1" max="1440" value="${settings.proactiveMax}" data-field="proactiveMax">
            <span>鍒嗛挓</span>
          </div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>宸茶涓嶅洖</label>${switchMarkup('readNoReply', '宸茶涓嶅洖')}</div>
          <div class="dual-range">
            <input class="range" type="range" min="0" max="100" value="${settings.readNoReplyChance}" data-field="readNoReplyChance" style="--range-progress:${rangeProgress(settings.readNoReplyChance, 0, 100)}">
            <output data-output="readNoReplyChance">${Math.round(settings.readNoReplyChance)}%</output>
          </div>
        </div>
        <div class="toggle-grid settings-toggle-grid">
          <div class="toggle-cell"><span>寮曠敤鍥炲</span>${switchMarkup('quoteEnabled', '寮曠敤鍥炲')}</div>
          <div class="toggle-cell"><span>杩炲彞妯″紡</span>${switchMarkup('consecutiveEnabled', '杩炲彞妯″紡')}</div>
        </div>
        <div class="setting-row">
          <span class="setting-label">姝ｅ湪杈撳叆</span>
          <input class="wide-input" type="text" value="${escapeHTML(settings.typingText)}" data-field="typingText">
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">鎻愰啋</h2>
      <div class="settings-card">
        <div class="setting-row"><span class="setting-label">绯荤粺閫氱煡</span>${switchMarkup('notifications', '绯荤粺閫氱煡')}</div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">澶栬</h2>
      <div class="settings-card">
        <div class="setting-row">
          <span class="setting-label">涓婚</span>
          <div class="segmented">
            <button type="button" data-theme-option="auto" class="${settings.theme === 'auto' ? 'is-active' : ''}">鑷姩</button>
            <button type="button" data-theme-option="light" class="${settings.theme === 'light' ? 'is-active' : ''}">鏃ラ棿</button>
            <button type="button" data-theme-option="dark" class="${settings.theme === 'dark' ? 'is-active' : ''}">澶滈棿</button>
          </div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>瀛楀彿</label><output data-output="fontSize">${Math.round(settings.fontSize)}</output></div>
          <input class="range" type="range" min="12" max="22" step="1" value="${settings.fontSize}" data-field="fontSize" style="--range-progress:${rangeProgress(settings.fontSize, 12, 22)}">
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>绯荤粺瀛椾綋</label></div>
          <input class="wide-input" type="text" value="${escapeHTML(settings.fontFamily)}" data-field="fontFamily">
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>瀛椾綋閾炬帴</label></div>
          <input class="wide-input" type="text" value="${escapeHTML(settings.fontUrl)}" data-field="fontUrl" placeholder="https://">
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>姘旀场 CSS</label></div>
          <textarea class="wide-textarea" data-field="bubbleCss" placeholder="border-radius: 20px;">${escapeHTML(settings.bubbleCss)}</textarea>
        </div>
        <div class="setting-row">
          <span class="setting-label">鑱婂ぉ鑳屾櫙</span>
          <div class="background-actions">
            <div class="background-preview${background ? '' : ' is-empty'}" data-bg-preview${background ? ` style="background-image:url('${background}')"` : ''}></div>
            <button class="mini-button" type="button" data-action="upload-background">涓婁紶</button>
            ${background ? '<button class="mini-button" type="button" data-action="remove-background">绉婚櫎</button>' : ''}
          </div>
        </div>
        <div class="toggle-grid settings-toggle-grid">
          <div class="toggle-cell"><span>鏃堕棿鎴?/span>${switchMarkup('showTime', '鏃堕棿鎴?)}</div>
          <div class="toggle-cell"><span>宸茶</span>${switchMarkup('showRead', '宸茶')}</div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>宸茶鏍峰紡</label></div>
          <input class="wide-input" type="text" value="${escapeHTML(settings.readLabel)}" data-field="readLabel">
          <div class="segmented" style="margin-top:10px">
            <button type="button" data-read-style="muted" class="${settings.readStyle === 'muted' ? 'is-active' : ''}">娣¤壊</button>
            <button type="button" data-read-style="italic" class="${settings.readStyle === 'italic' ? 'is-active' : ''}">鏂滀綋</button>
            <button type="button" data-read-style="pill" class="${settings.readStyle === 'pill' ? 'is-active' : ''}">鎻忚竟</button>
          </div>
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">澹伴煶</h2>
      <div class="settings-card">
        <div class="toggle-grid settings-toggle-grid">
          <div class="toggle-cell"><span>娑堟伅闊虫晥</span>${switchMarkup('soundEnabled', '娑堟伅闊虫晥')}</div>
          <div class="toggle-cell"><span>闅忔満鎾斁</span>${switchMarkup('randomSound', '闅忔満鎾斁')}</div>
        </div>
        <div class="setting-stack">
          <div class="setting-stack-head"><label>闊虫晥鍒楄〃</label><button class="text-button" type="button" data-action="upload-sound">娣诲姞</button></div>
          <div class="sound-list" data-sound-list>${soundListMarkup()}</div>
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 class="settings-title">鏁版嵁</h2>
      <div class="settings-card">
        <div class="data-grid">
          <button class="data-button" type="button" data-action="export-all">${ICONS.download}<span>瀵煎嚭鍏ㄩ儴</span></button>
          <button class="data-button" type="button" data-action="import-all">${ICONS.upload}<span>瀵煎叆鍏ㄩ儴</span></button>
          <button class="data-button" type="button" data-action="export-cards">${ICONS.download}<span>瀵煎嚭瀛楀崱</span></button>
          <button class="data-button" type="button" data-action="import-cards">${ICONS.upload}<span>瀵煎叆瀛楀崱</span></button>
          <button class="data-button danger full" type="button" data-action="reset-all">${ICONS.reset}<span>閲嶇疆鎵€鏈夋暟鎹?/span></button>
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
    state.settings.typingText = input.value || '姝ｅ湪杈撳叆';
    persist();
    return;
  }
  if (key === 'readLabel') {
    state.settings.readLabel = input.value || '宸茶';
    persist();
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
      toast('鑳屾櫙宸叉洿鏂?);
    } catch (error) {
      toast('鑳屾櫙澶勭悊澶辫触');
    }
  } });
}

function removeBackground() {
  state.settings.chatBackground = null;
  applyChatBackground();
  persist();
  renderSettings();
  toast('鑳屾櫙宸茬Щ闄?);
}

function uploadSounds() {
  pickFile({ accept: 'audio/*', multiple: true, onFiles: async (files) => {
    let added = 0;
    for (const file of files) {
      if (file.size > 5 * 1024 * 1024) {
        toast(`銆?{file.name}銆嶈繃澶);
        continue;
      }
      try {
        const data = await readFileAsDataURL(file);
        state.sounds.push({
          id: uid('sound'),
          name: file.name.replace(/\.[^.]+$/, '') || '鑷畾涔夐煶鏁?,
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
      toast(`宸叉坊鍔?${added} 涓煶鏁坄);
    }
  } });
}

async function deleteSound(soundId) {
  const sound = state.sounds.find((item) => item.id === soundId);
  if (!sound) return;
  const confirmed = await openConfirm({ title: '鍒犻櫎闊虫晥', text: `銆?{sound.name}銆嶅皢琚垹闄ゃ€俙, confirmText: '鍒犻櫎', danger: true });
  if (!confirmed) return;
  state.sounds = state.sounds.filter((item) => item.id !== soundId);
  if (state.settings.selectedSoundId === soundId) state.settings.selectedSoundId = 'soft';
  persist();
  renderSoundList();
  toast('宸插垹闄?);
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
  toast('宸插鍑哄叏閮ㄦ暟鎹?);
}

function importAllData() {
  pickFile({ accept: '.json,application/json', onFiles: async (files) => {
    let payload;
    try {
      payload = JSON.parse(await readFileAsText(files[0]));
    } catch (error) {
      toast('鏂囦欢鏃犳硶璇诲彇');
      return;
    }
    const incoming = payload && payload.data ? payload.data : payload;
    if (!incoming || typeof incoming !== 'object' || !incoming.settings || !incoming.cards) {
      toast('澶囦唤鏍煎紡涓嶆纭?);
      return;
    }
    const confirmed = await openConfirm({
      title: '瀵煎叆鍏ㄩ儴',
      text: '褰撳墠鎵€鏈夋暟鎹皢琚繖浠藉浠借鐩栥€?,
      confirmText: '瀵煎叆',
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
    title: '閲嶇疆鎵€鏈夋暟鎹?,
    text: '瀛楀崱銆佸璇濄€佽缃€佸ご鍍忋€佽儗鏅笌闊虫晥閮戒細琚竻闄ゃ€?,
    confirmText: '鍏ㄩ儴閲嶇疆',
    danger: true,
  });
  if (!confirmed) return;
  state = createDefaultState();
  await saveNow();
  try {
    localStorage.removeItem(LS_KEY);
  } catch (error) {
    // Ignore storage cleanup failures.
  }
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
  if (!cards.length) {
    scheduleProactive(true);
    return;
  }
  const quote = pickQuote();
  playMessageSound();
  if (state.settings.consecutiveEnabled) {
    const separator = ['锛?, '锛?, '銆?, '銆?, ' / ', ' 路 '][randomInt(0, 5)];
    addIncomingMessage(cards.map((card) => card.text).join(separator), quote);
    scheduleProactive(true);
    return;
  }
  let index = 0;
  const next = () => {
    if (index >= cards.length) {
      scheduleProactive(true);
      return;
    }
    addIncomingMessage(cards[index].text, index === 0 ? quote : null);
    index += 1;
    if (index < cards.length) {
      sequenceTimers.push(setTimeout(next, randomInt(480, 1100)));
    } else {
      scheduleProactive(true);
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
    scheduleProactive(true);
    return;
  }
  sendProactiveMessage();
}

function startScheduler() {
  if (schedulerTimer) clearInterval(schedulerTimer);
  schedulerTimer = setInterval(tickProactive, 15000);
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
  startClock();
  scheduleProactive(false);
  startScheduler();
  autoResizeInput();
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(() => {
    els.splash.classList.add('is-done');
  }, reducedMotion ? 120 : 1550);
}

init();
