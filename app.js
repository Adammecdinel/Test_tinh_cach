/**
 * Big 5 (OCEAN + 30 Facets) Psychometric Web Application
 * Zero-backend ES6 frontend with LZ-String URL sharing, Chart.js radar visualizations,
 * html2canvas PNG summary export, and nuanced 2-person psychometric synergy analysis.
 */

import { QUESTIONS } from './data/questions.js';
import { DOMAIN_INFO, FACET_INFO } from './data/interpretations.js';
import {
  DOMAIN_ORDER,
  calculateProfile,
  getQuestionsForMode,
  getTier,
  getInterpretationTierKey
} from './utils/scoring.js';
import { generateDeepInsights } from './utils/analyzer.js';

// ============================================================================
// CONSTANTS & LOCAL STORAGE KEYS
// ============================================================================

const STORAGE_KEYS = {
  PROGRESS: 'big5_vn_progress_v1',
  LATEST_PROFILE: 'big5_vn_latest_profile_v1',
  NICKNAME: 'big5_vn_nickname_v1'
};

const QUESTIONS_PER_PAGE = 6;

const LIKERT_OPTIONS = [
  { value: 1, label: 'Rất không đồng ý', shortLabel: 'Rất không đồng ý' },
  { value: 2, label: 'Không đồng ý', shortLabel: 'Không đồng ý' },
  { value: 3, label: 'Trung lập', shortLabel: 'Trung lập' },
  { value: 4, label: 'Đồng ý', shortLabel: 'Đồng ý' },
  { value: 5, label: 'Rất đồng ý', shortLabel: 'Rất đồng ý' }
];

const TIER_STYLES = {
  'Rất thấp': 'bg-slate-100 text-slate-700 border-slate-300',
  'Thấp': 'bg-sky-50 text-sky-700 border-sky-200',
  'Trung bình': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Cao': 'bg-violet-50 text-violet-700 border-violet-200',
  'Rất cao': 'bg-indigo-600 text-white border-indigo-600'
};

// ============================================================================
// APPLICATION STATE
// ============================================================================

const state = {
  currentView: 'landing', // 'landing' | 'quiz' | 'results' | 'compare'
  quiz: {
    mode: 'deep',
    name: 'Bạn',
    questions: [],
    answers: {},
    currentPage: 0,
    activeQuestionIndexOnPage: 0
  },
  // Pending friend compressed payload when user clicks "Làm bài test để so sánh với [Tên]"
  compareIntent: null, // { compressed: string, name: string } | null
  // Currently rendered individual profile
  viewedProfile: null, // Hydrated profile object
  viewedInsights: null, // Output of generateDeepInsights(profile)
  viewedCompressed: null, // Compressed string for current individual profile
  isViewingSharedLink: false,
  activeResultTab: 'facets', // 'facets' | 'deep-analysis' | 'careers' | 'growth'
  // Currently rendered comparison pair
  comparePair: null, // { a: HydratedProfile, b: HydratedProfile, compressedA: string, compressedB: string }
  // Modal file buffers
  modalFiles: {
    a: null, // HydratedProfile | null
    b: null
  },
  compareModalMode: 'two', // 'two' | 'with-current'
  // Chart.js instances
  charts: {
    individual: null,
    compare: null
  }
};

// ============================================================================
// DOM SHORTCUTS
// ============================================================================

const $ = (id) => document.getElementById(id);

const views = {
  landing: $('view-landing'),
  quiz: $('view-quiz'),
  results: $('view-results'),
  compare: $('view-compare')
};

// ============================================================================
// MATH & FORMATTING HELPERS
// ============================================================================

/**
 * Rational approximation (Acklam's algorithm) for the inverse standard normal CDF (probit).
 * Used to estimate Z-score cleanly when loading a compact #r= link that omits raw Z-scores.
 */
function invNormalCDF(p) {
  const clamped = Math.min(0.995, Math.max(0.005, p));
  const a = [
    -3.969683028665376e1,
    2.209460984245205e2,
    -2.759285104469687e2,
    1.38357751867269e2,
    -3.066479806614716e1,
    2.506628277459239
  ];
  const b = [
    -5.447609879822406e1,
    1.615858368580409e2,
    -1.556989798598866e2,
    6.680131188771972e1,
    -1.328068155288572e1
  ];
  const c = [
    -7.784894002430293e-3,
    -3.223964580411365e-1,
    -2.400758277161838,
    -2.549732539343734,
    4.374664141464968,
    2.938163982698783
  ];
  const d = [
    7.784695709041462e-3,
    3.224671290700398e-1,
    2.445134137142996,
    3.754408661907416
  ];

  const pLow = 0.02425;
  const pHigh = 1 - pLow;
  let q;
  let r;

  if (clamped < pLow) {
    q = Math.sqrt(-2 * Math.log(clamped));
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  if (clamped <= pHigh) {
    q = clamped - 0.5;
    r = q * q;
    return (
      ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
    );
  }
  q = Math.sqrt(-2 * Math.log(1 - clamped));
  return -(
    (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  );
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeName(raw) {
  const cleaned = String(raw ?? '').trim().slice(0, 40);
  return cleaned || 'Bạn';
}

function formatZScore(z) {
  if (!Number.isFinite(z)) return 'Z = 0.00';
  const sign = z >= 0 ? '+' : '';
  return `Z = ${sign}${z.toFixed(2)}`;
}

function formatDateVi(iso) {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return '';
  }
}

function formatModeLabel(mode) {
  return mode === 'short' ? 'Bản Tiêu Chuẩn (60 câu)' : 'Bản Chuyên Sâu (120 câu)';
}

function showToast(message, type = 'info') {
  const container = $('toast-container');
  const toast = document.createElement('div');
  const palette =
    type === 'success'
      ? 'bg-emerald-700 text-white'
      : type === 'error'
      ? 'bg-rose-700 text-white'
      : 'bg-slate-900 text-white';

  toast.className = `toast-enter pointer-events-auto px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium max-w-sm ${palette}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.25s ease';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

// ============================================================================
// PROFILE ENCODING / DECODING (LZ-STRING & JSON)
// ============================================================================

/**
 * Converts a full calculateProfile() result into the compact serverless payload:
 * { n: name, m: mode, t: timestamp, d: domainPercentiles, f: facetPercentiles }
 */
function profileToCompactPayload(profile) {
  const d = {};
  const dz = {};
  const f = {};

  for (const dom of DOMAIN_ORDER) {
    d[dom] = profile.domains[dom]?.percentile ?? 50;
    if (Number.isFinite(profile.domains[dom]?.zScore)) {
      dz[dom] = Number(profile.domains[dom].zScore.toFixed(2));
    }
    const facetList = profile.facets[dom] || [];
    for (const item of facetList) {
      f[item.facet] = item.percentile ?? 50;
    }
  }

  return {
    n: sanitizeName(profile.name),
    m: profile.mode === 'short' ? 'short' : 'deep',
    t: profile.timestamp || new Date().toISOString(),
    d,
    f,
    dz
  };
}

function encodeProfileToCompressed(profile) {
  const payload = profileToCompactPayload(profile);
  return window.LZString.compressToEncodedURIComponent(JSON.stringify(payload));
}

/**
 * Hydrates a compact payload { n, m, t, d, f, dz? } into the standard profile shape
 * consumed by both the individual results dashboard and 2-person comparison dashboard.
 */
function hydrateFromCompactPayload(payload) {
  if (!payload || typeof payload !== 'object' || !payload.d || !payload.f) {
    throw new Error('Cấu trúc dữ liệu hồ sơ không hợp lệ.');
  }

  const domains = {};
  const facets = {};

  for (const dom of DOMAIN_ORDER) {
    const rawP = Number(payload.d[dom]);
    if (!Number.isFinite(rawP)) {
      throw new Error(`Thiếu điểm bách phân vị cho miền ${dom}.`);
    }
    const percentile = Math.min(99, Math.max(1, Math.round(rawP)));
    const exactZ = payload.dz && Number.isFinite(Number(payload.dz[dom])) ? Number(payload.dz[dom]) : null;
    const zScore = exactZ !== null ? exactZ : Number(invNormalCDF(percentile / 100).toFixed(2));

    domains[dom] = {
      rawMean: null,
      zScore,
      percentile,
      tier: getTier(percentile),
      tierKey: getInterpretationTierKey(percentile)
    };

    const domFacetKeys = DOMAIN_INFO[dom].facets;
    facets[dom] = domFacetKeys
      .map((facetKey) => {
        const fp = Math.min(99, Math.max(1, Math.round(Number(payload.f[facetKey] ?? 50))));
        const fz = Number(invNormalCDF(fp / 100).toFixed(2));
        return {
          facet: facetKey,
          domain: dom,
          rawMean: null,
          zScore: fz,
          percentile: fp,
          tier: getTier(fp),
          tierKey: getInterpretationTierKey(fp)
        };
      })
      .sort((a, b) => b.percentile - a.percentile);
  }

  return {
    name: sanitizeName(payload.n),
    mode: payload.m === 'short' ? 'short' : 'deep',
    timestamp: payload.t || new Date().toISOString(),
    totalQuestions: payload.m === 'short' ? 60 : 120,
    totalAnswered: payload.m === 'short' ? 60 : 120,
    domains,
    facets
  };
}

function decodeCompressedToProfile(compressed) {
  if (!compressed || typeof compressed !== 'string') {
    throw new Error('Chuỗi mã hóa trống.');
  }
  const clean = compressed.trim();
  const jsonStr = window.LZString.decompressFromEncodedURIComponent(clean);
  if (!jsonStr) {
    throw new Error('Không thể giải mã đường dẫn chia sẻ.');
  }
  const parsed = JSON.parse(jsonStr);
  return hydrateFromCompactPayload(parsed);
}

/**
 * Accepts a full URL containing #r=..., a #r=... hash, or a raw LZ-String token
 * and returns { profile, compressed }.
 */
function parseShareInput(rawInput) {
  const text = String(rawInput ?? '').trim();
  if (!text) throw new Error('Vui lòng nhập đường dẫn chia sẻ hoặc tải tệp JSON.');

  let token = text;
  const match = text.match(/#r=([^&\s]+)/);
  if (match) {
    token = match[1];
  } else if (text.startsWith('r=')) {
    token = text.slice(2);
  }

  const profile = decodeCompressedToProfile(token);
  return { profile, compressed: token };
}

/**
 * Parses an exported .json file (either full profile export or compact payload).
 */
function parseJsonProfile(jsonObj) {
  if (!jsonObj || typeof jsonObj !== 'object') {
    throw new Error('Tệp JSON không đúng định dạng.');
  }
  // Case 1: Full exported JSON with domains & facets
  if (jsonObj.domains && jsonObj.facets) {
    const profile = {
      name: sanitizeName(jsonObj.name),
      mode: jsonObj.mode === 'short' ? 'short' : 'deep',
      timestamp: jsonObj.timestamp || new Date().toISOString(),
      totalQuestions: jsonObj.totalQuestions || (jsonObj.mode === 'short' ? 60 : 120),
      totalAnswered: jsonObj.totalAnswered || (jsonObj.mode === 'short' ? 60 : 120),
      domains: jsonObj.domains,
      facets: jsonObj.facets
    };
    const compressed = encodeProfileToCompressed(profile);
    return { profile, compressed };
  }
  // Case 2: Export includes compactPayload field
  if (jsonObj.compactPayload) {
    const profile = hydrateFromCompactPayload(jsonObj.compactPayload);
    return { profile, compressed: encodeProfileToCompressed(profile) };
  }
  // Case 3: Raw compact payload { n, m, t, d, f }
  if (jsonObj.d && jsonObj.f) {
    const profile = hydrateFromCompactPayload(jsonObj);
    return { profile, compressed: encodeProfileToCompressed(profile) };
  }
  throw new Error('Tệp JSON không chứa dữ liệu hồ sơ Big 5 hợp lệ.');
}

// ============================================================================
// LOCAL STORAGE PERSISTENCE
// ============================================================================

function loadSavedProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.answers || typeof parsed.answers !== 'object') return null;
    const count = Object.keys(parsed.answers).length;
    if (count === 0) return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveProgress() {
  try {
    const payload = {
      mode: state.quiz.mode,
      name: state.quiz.name,
      answers: state.quiz.answers,
      currentPage: state.quiz.currentPage,
      compareIntent: state.compareIntent,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function clearSavedProgress() {
  try {
    localStorage.removeItem(STORAGE_KEYS.PROGRESS);
  } catch {
    // Ignore
  }
}

function loadLatestProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LATEST_PROFILE);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.profile || !parsed.compressed) return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveLatestProfile(profile, compressed) {
  try {
    localStorage.setItem(
      STORAGE_KEYS.LATEST_PROFILE,
      JSON.stringify({ profile, compressed, savedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore
  }
}

function loadSavedNickname() {
  try {
    return localStorage.getItem(STORAGE_KEYS.NICKNAME) || '';
  } catch {
    return '';
  }
}

function saveNickname(val) {
  try {
    localStorage.setItem(STORAGE_KEYS.NICKNAME, val.trim());
  } catch {
    // Ignore
  }
}

// ============================================================================
// VIEW SWITCHING & URL HASH ROUTING
// ============================================================================

function setView(viewName) {
  state.currentView = viewName;
  for (const [key, el] of Object.entries(views)) {
    el.classList.toggle('hidden', key !== viewName);
  }
  updateNavbarState();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function updateNavbarState() {
  const saved = loadLatestProfile();
  const btnNavResult = $('nav-my-result-btn');
  if (saved) {
    btnNavResult.classList.remove('hidden');
  } else {
    btnNavResult.classList.add('hidden');
  }
}

function updateUrlHashSilently(hashStr) {
  const normalized = hashStr ? (hashStr.startsWith('#') ? hashStr : `#${hashStr}`) : '';
  if (window.location.hash !== normalized) {
    history.replaceState(null, '', normalized || window.location.pathname + window.location.search);
  }
}

function handleHashRoute() {
  const hash = window.location.hash || '';

  if (hash.startsWith('#r=')) {
    const compressed = hash.slice(3);
    try {
      const profile = decodeCompressedToProfile(compressed);
      const saved = loadLatestProfile();
      const isOwn = Boolean(saved && saved.compressed === compressed);
      openIndividualResults(profile, compressed, !isOwn, false);
      return;
    } catch (err) {
      showToast('Liên kết kết quả không hợp lệ hoặc đã bị cắt ngắn.', 'error');
      updateUrlHashSilently('');
      renderLanding();
      return;
    }
  }

  if (hash.startsWith('#c=')) {
    const parts = hash.slice(3).split('&');
    if (parts.length >= 2 && parts[0] && parts[1]) {
      try {
        const profileA = decodeCompressedToProfile(parts[0]);
        const profileB = decodeCompressedToProfile(parts[1]);
        openCompareDashboard(profileA, parts[0], profileB, parts[1], false);
        return;
      } catch {
        showToast('Liên kết so sánh 2 hồ sơ không hợp lệ.', 'error');
        updateUrlHashSilently('');
        renderLanding();
        return;
      }
    }
  }

  renderLanding();
}

// ============================================================================
// VIEW 1: LANDING SCREEN
// ============================================================================

function renderLanding() {
  setView('landing');

  // Restore saved nickname if empty
  const nicknameInput = $('input-nickname');
  if (!nicknameInput.value) {
    nicknameInput.value = loadSavedNickname();
  }

  // Compare intent banner
  const intentBanner = $('compare-intent-banner');
  if (state.compareIntent) {
    $('compare-intent-text').textContent = `Bạn đang chuẩn bị làm bài để so sánh tính cách với ${state.compareIntent.name}`;
    intentBanner.classList.remove('hidden');
  } else {
    intentBanner.classList.add('hidden');
  }

  // Resume unfinished test banner
  const savedProgress = loadSavedProgress();
  const resumeBanner = $('resume-banner');
  if (savedProgress) {
    const total = savedProgress.mode === 'short' ? 60 : 120;
    const answered = Object.keys(savedProgress.answers).length;
    const pct = Math.round((answered / total) * 100);
    $('resume-meta').textContent = `${formatModeLabel(savedProgress.mode)} • Đã trả lời ${answered}/${total} câu (${pct}%) • Lưu lúc ${formatDateVi(savedProgress.updatedAt)}`;
    resumeBanner.classList.remove('hidden');
  } else {
    resumeBanner.classList.add('hidden');
  }

  // Latest saved result shortcut
  const latest = loadLatestProfile();
  const btnSaved = $('btn-view-saved-result');
  if (latest) {
    btnSaved.classList.remove('hidden');
  } else {
    btnSaved.classList.add('hidden');
  }
}

// ============================================================================
// VIEW 2: SMOOTH ASSESSMENT FLOW
// ============================================================================

function startAssessment(mode, resumeData = null) {
  const inputName = $('input-nickname').value;
  if (!resumeData) {
    saveNickname(inputName);
  }

  const chosenMode = resumeData ? resumeData.mode : mode;
  const chosenName = resumeData ? sanitizeName(resumeData.name) : sanitizeName(inputName);
  const questions = getQuestionsForMode(chosenMode);

  state.quiz = {
    mode: chosenMode,
    name: chosenName,
    questions,
    answers: resumeData ? { ...resumeData.answers } : {},
    currentPage: resumeData ? Math.min(resumeData.currentPage || 0, Math.ceil(questions.length / QUESTIONS_PER_PAGE) - 1) : 0,
    activeQuestionIndexOnPage: 0
  };

  if (resumeData && resumeData.compareIntent) {
    state.compareIntent = resumeData.compareIntent;
  }

  updateUrlHashSilently('');
  setView('quiz');
  renderQuizPage();
}

function getPageQuestions() {
  const start = state.quiz.currentPage * QUESTIONS_PER_PAGE;
  return state.quiz.questions.slice(start, start + QUESTIONS_PER_PAGE);
}

function findFirstUnansweredIndexOnPage(pageQuestions) {
  const idx = pageQuestions.findIndex((q) => !state.quiz.answers[q.id]);
  return idx === -1 ? pageQuestions.length - 1 : idx;
}

function updateQuizProgressHeader() {
  const total = state.quiz.questions.length;
  const answered = Object.keys(state.quiz.answers).length;
  const pct = Math.round((answered / total) * 100);
  const totalPages = Math.ceil(total / QUESTIONS_PER_PAGE);

  $('quiz-mode-badge').textContent = state.quiz.mode === 'short' ? 'Tiêu chuẩn • 60 câu' : 'Chuyên sâu • 120 câu';
  $('quiz-progress-text').textContent = `Câu ${answered}/${total}`;
  $('quiz-progress-percent').textContent = `${pct}%`;
  $('quiz-progress-bar').style.width = `${pct}%`;
  $('quiz-page-indicator').textContent = `• Trang ${state.quiz.currentPage + 1}/${totalPages}`;

  const compareReminder = $('quiz-compare-reminder');
  if (state.compareIntent) {
    compareReminder.textContent = `Sẽ so sánh với ${state.compareIntent.name}`;
    compareReminder.classList.remove('hidden');
  } else {
    compareReminder.classList.add('hidden');
  }
}

function renderQuizPage() {
  const pageQuestions = getPageQuestions();
  const totalPages = Math.ceil(state.quiz.questions.length / QUESTIONS_PER_PAGE);
  const startNumber = state.quiz.currentPage * QUESTIONS_PER_PAGE;

  state.quiz.activeQuestionIndexOnPage = findFirstUnansweredIndexOnPage(pageQuestions);
  updateQuizProgressHeader();

  const container = $('quiz-questions-container');
  container.innerHTML = pageQuestions
    .map((q, idx) => {
      const globalNum = startNumber + idx + 1;
      const selectedVal = state.quiz.answers[q.id] || null;
      const isActive = idx === state.quiz.activeQuestionIndexOnPage;

      const buttonsHtml = LIKERT_OPTIONS.map((opt) => {
        const isPressed = selectedVal === opt.value;
        return `
          <button
            type="button"
            class="likert-btn flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl border text-center cursor-pointer ${
              isPressed
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-slate-50/70 hover:bg-indigo-50/70 hover:border-indigo-300 text-slate-700'
            }"
            data-qid="${q.id}"
            data-val="${opt.value}"
            data-page-idx="${idx}"
            aria-pressed="${isPressed ? 'true' : 'false'}"
          >
            <span class="text-sm font-bold leading-none">${opt.value}</span>
            <span class="text-[11px] leading-tight font-medium opacity-90">${opt.shortLabel}</span>
          </button>
        `;
      }).join('');

      return `
        <div
          class="question-card bg-white rounded-2xl border ${
            selectedVal ? 'border-slate-200' : 'border-slate-200'
          } ${isActive ? 'is-active' : ''} p-5 sm:p-6 shadow-sm"
          data-card-idx="${idx}"
          data-qid="${q.id}"
        >
          <div class="flex items-start gap-3 mb-4">
            <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold shrink-0 ${
              selectedVal
                ? 'bg-indigo-100 text-indigo-700'
                : 'bg-slate-100 text-slate-600'
            }">
              ${globalNum}
            </span>
            <p class="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed pt-0.5">
              ${escapeHtml(q.text)}
            </p>
          </div>
          <div class="grid grid-cols-5 gap-2 sm:gap-3">
            ${buttonsHtml}
          </div>
        </div>
      `;
    })
    .join('');

  // Update pagination buttons
  $('btn-quiz-prev').disabled = state.quiz.currentPage === 0;
  const isLastPage = state.quiz.currentPage === totalPages - 1;
  const nextBtn = $('btn-quiz-next');
  nextBtn.innerHTML = isLastPage
    ? `<span>Hoàn thành &amp; Xem kết quả</span><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`
    : `<span>Trang tiếp theo</span><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>`;
}

function setActiveQuestionCard(idx, shouldScroll = false) {
  const cards = document.querySelectorAll('#quiz-questions-container .question-card');
  if (!cards.length) return;
  const clamped = Math.max(0, Math.min(cards.length - 1, idx));
  state.quiz.activeQuestionIndexOnPage = clamped;

  cards.forEach((card, i) => {
    card.classList.toggle('is-active', i === clamped);
  });

  if (shouldScroll) {
    const target = cards[clamped];
    const rect = target.getBoundingClientRect();
    const outOfView = rect.top < 150 || rect.bottom > window.innerHeight - 40;
    if (outOfView) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}

function answerQuestion(questionId, value, pageIdx) {
  state.quiz.answers[questionId] = value;
  saveProgress();
  updateQuizProgressHeader();

  // Update DOM states cleanly without re-rendering the entire page
  const card = document.querySelector(`#quiz-questions-container .question-card[data-card-idx="${pageIdx}"]`);
  if (card) {
    const badge = card.querySelector('span');
    if (badge) {
      badge.className = 'inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold shrink-0 bg-indigo-100 text-indigo-700';
    }
    const buttons = card.querySelectorAll('.likert-btn');
    buttons.forEach((btn) => {
      const isSelected = Number(btn.dataset.val) === value;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      if (isSelected) {
        btn.className = 'likert-btn flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl border text-center cursor-pointer border-indigo-600 bg-indigo-600 text-white';
      } else {
        btn.className = 'likert-btn flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl border text-center cursor-pointer border-slate-200 bg-slate-50/70 hover:bg-indigo-50/70 hover:border-indigo-300 text-slate-700';
      }
    });
  }

  // Advance focus to the next unanswered question on the current page
  const pageQuestions = getPageQuestions();
  let nextUnanswered = -1;
  for (let i = pageIdx + 1; i < pageQuestions.length; i++) {
    if (!state.quiz.answers[pageQuestions[i].id]) {
      nextUnanswered = i;
      break;
    }
  }
  if (nextUnanswered === -1) {
    nextUnanswered = pageQuestions.findIndex((q) => !state.quiz.answers[q.id]);
  }

  if (nextUnanswered !== -1) {
    setActiveQuestionCard(nextUnanswered, true);
  } else {
    // All 6 items on the page are answered — keep active on last answered & subtly highlight next button
    setActiveQuestionCard(pageIdx, false);
    $('btn-quiz-next').focus({ preventScroll: true });
  }
}

function goNextQuizPage() {
  const pageQuestions = getPageQuestions();
  const unansweredIdx = pageQuestions.findIndex((q) => !state.quiz.answers[q.id]);
  if (unansweredIdx !== -1) {
    setActiveQuestionCard(unansweredIdx, true);
    showToast('Vui lòng hoàn thành tất cả 6 câu trên trang này trước khi tiếp tục.', 'error');
    return;
  }

  const totalPages = Math.ceil(state.quiz.questions.length / QUESTIONS_PER_PAGE);
  if (state.quiz.currentPage < totalPages - 1) {
    state.quiz.currentPage += 1;
    saveProgress();
    renderQuizPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    finishAssessment();
  }
}

function goPrevQuizPage() {
  if (state.quiz.currentPage > 0) {
    state.quiz.currentPage -= 1;
    saveProgress();
    renderQuizPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function finishAssessment() {
  const rawResult = calculateProfile(state.quiz.answers, state.quiz.mode);
  const fullProfile = {
    name: sanitizeName(state.quiz.name),
    ...rawResult
  };
  const compressed = encodeProfileToCompressed(fullProfile);

  saveLatestProfile(fullProfile, compressed);
  clearSavedProgress();

  // If the user started this quiz to compare with a shared friend profile
  if (state.compareIntent) {
    const friendCompressed = state.compareIntent.compressed;
    state.compareIntent = null;
    try {
      const friendProfile = decodeCompressedToProfile(friendCompressed);
      showToast('Đã hoàn thành bài đánh giá! Đang mở bảng so sánh 2 hồ sơ.', 'success');
      openCompareDashboard(fullProfile, compressed, friendProfile, friendCompressed, true);
      return;
    } catch {
      // Fallback to own profile if friend link failed
    }
  }

  showToast('Hoàn thành đánh giá! Hồ sơ tâm lý của bạn đã sẵn sàng.', 'success');
  openIndividualResults(fullProfile, compressed, false, true);
}

/**
 * Generates a realistic correlated 120-item demo profile (so the radar polygon
 * has distinct, realistic personality peaks and troughs rather than flat ~50% noise).
 */
function runDemoFill() {
  const nickname = sanitizeName($('input-nickname').value || 'Minh Khôi (Demo)');
  const latentDomains = {
    O: 2.3 + Math.random() * 2.4,
    C: 2.3 + Math.random() * 2.4,
    E: 2.1 + Math.random() * 2.5,
    A: 2.4 + Math.random() * 2.3,
    N: 1.8 + Math.random() * 2.4
  };

  const facetLatents = {};
  for (const d of DOMAIN_ORDER) {
    for (const f of DOMAIN_INFO[d].facets) {
      facetLatents[f] = Math.min(4.85, Math.max(1.2, latentDomains[d] + (Math.random() - 0.5) * 1.4));
    }
  }

  const demoAnswers = {};
  for (const item of QUESTIONS) {
    const noise = (Math.random() - 0.5) * 1.1;
    const trueTraitScore = Math.min(5, Math.max(1, Math.round(facetLatents[item.facet] + noise)));
    demoAnswers[item.id] = item.reverse ? 6 - trueTraitScore : trueTraitScore;
  }

  const result = calculateProfile(demoAnswers, 'deep');
  const fullProfile = {
    name: nickname,
    ...result
  };
  const compressed = encodeProfileToCompressed(fullProfile);
  saveLatestProfile(fullProfile, compressed);

  if (state.compareIntent) {
    const friendCompressed = state.compareIntent.compressed;
    state.compareIntent = null;
    try {
      const friendProfile = decodeCompressedToProfile(friendCompressed);
      showToast('Đã tạo hồ sơ Demo và đối chiếu với hồ sơ chia sẻ!', 'success');
      openCompareDashboard(fullProfile, compressed, friendProfile, friendCompressed, true);
      return;
    } catch {
      // Fallback
    }
  }

  showToast('Đã điền mẫu ngẫu nhiên 120 câu (Chế độ Demo).', 'success');
  openIndividualResults(fullProfile, compressed, false, true);
}

// ============================================================================
// VIEW 3: DEEP INDIVIDUAL RESULTS DASHBOARD
// ============================================================================

function openIndividualResults(profile, compressed, isSharedVisitor = false, updateHash = true) {
  state.viewedProfile = profile;
  state.viewedInsights = generateDeepInsights(profile);
  state.viewedCompressed = compressed;
  state.isViewingSharedLink = isSharedVisitor;

  if (updateHash) {
    updateUrlHashSilently(`#r=${compressed}`);
  }

  setView('results');
  renderSharedVisitorBanner();
  renderResultsHeader();
  renderArchetypeHero(state.viewedInsights);
  renderIndividualRadar(profile);
  renderResultHighlights(profile);
  renderDomainCards(profile);
  renderDeepAnalysisTab(state.viewedInsights);
  renderCareersTab(state.viewedInsights);
  renderGrowthTab(state.viewedInsights);
  setActiveResultTab('facets', false);
}

function setActiveResultTab(tabId, shouldScrollToTabs = false) {
  const validTabs = ['facets', 'deep-analysis', 'careers', 'growth'];
  const nextTab = validTabs.includes(tabId) ? tabId : 'facets';
  state.activeResultTab = nextTab;

  const buttons = document.querySelectorAll('#results-tab-bar .results-tab-btn');
  buttons.forEach((btn) => {
    const isActive = btn.dataset.tab === nextTab;
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.tabIndex = isActive ? 0 : -1;
  });

  const panels = {
    facets: $('tab-panel-facets'),
    'deep-analysis': $('tab-panel-deep-analysis'),
    careers: $('tab-panel-careers'),
    growth: $('tab-panel-growth')
  };

  for (const [key, panelEl] of Object.entries(panels)) {
    if (panelEl) {
      panelEl.classList.toggle('hidden', key !== nextTab);
    }
  }

  if (shouldScrollToTabs) {
    const bar = $('results-tab-bar');
    if (bar) {
      const y = bar.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  }
}

function renderSharedVisitorBanner() {
  const banner = $('shared-result-banner');
  const titleEl = $('shared-result-banner-title');
  const ctaBtn = $('shared-result-banner-cta');

  if (!state.isViewingSharedLink) {
    banner.classList.add('hidden');
    return;
  }

  const name = state.viewedProfile.name;
  titleEl.textContent = `Đang xem hồ sơ chia sẻ của ${name}`;
  banner.classList.remove('hidden');

  const ownSaved = loadLatestProfile();
  if (ownSaved) {
    ctaBtn.textContent = 'So sánh với kết quả của bạn';
    ctaBtn.onclick = () => {
      openCompareDashboard(
        ownSaved.profile,
        ownSaved.compressed,
        state.viewedProfile,
        state.viewedCompressed,
        true
      );
    };
  } else {
    ctaBtn.textContent = `Làm bài test để so sánh với ${name}`;
    ctaBtn.onclick = () => {
      state.compareIntent = {
        compressed: state.viewedCompressed,
        name
      };
      updateUrlHashSilently('');
      renderLanding();
    };
  }
}

function renderResultsHeader() {
  const p = state.viewedProfile;
  $('result-user-name').textContent = p.name;
  $('result-meta-badge').textContent = formatModeLabel(p.mode);
  $('result-date-text').textContent = p.timestamp ? `Thực hiện ngày ${formatDateVi(p.timestamp)}` : '';
}

function renderIndividualRadar(profile) {
  const canvas = $('individual-radar-canvas');
  if (state.charts.individual) {
    state.charts.individual.destroy();
  }

  const labels = DOMAIN_ORDER.map((d) => DOMAIN_INFO[d].titleVi);
  const values = DOMAIN_ORDER.map((d) => profile.domains[d].percentile);

  state.charts.individual = new window.Chart(canvas, {
    type: 'radar',
    data: {
      labels,
      datasets: [
        {
          label: profile.name,
          data: values,
          fill: true,
          backgroundColor: 'rgba(79, 70, 229, 0.18)',
          borderColor: '#4f46e5',
          borderWidth: 2.5,
          pointBackgroundColor: '#4f46e5',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 4.5,
          pointHoverRadius: 6
        },
        {
          label: 'Trung bình dân số',
          data: [50, 50, 50, 50, 50],
          fill: false,
          borderColor: '#94a3b8',
          borderWidth: 1.75,
          borderDash: [6, 5],
          pointRadius: 0,
          pointHoverRadius: 0
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      animation: { duration: 450 },
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: {
            stepSize: 25,
            backdropColor: 'transparent',
            color: '#94a3b8',
            font: { size: 10, family: 'Inter' },
            callback: (v) => `${v}%`
          },
          grid: { color: '#e2e8f0' },
          angleLines: { color: '#e2e8f0' },
          pointLabels: {
            color: '#1e293b',
            font: { size: 12, weight: '600', family: 'Inter' },
            padding: 8
          }
        }
      },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            usePointStyle: true,
            padding: 18,
            color: '#334155',
            font: { size: 12, weight: '600', family: 'Inter' }
          }
        },
        tooltip: {
          backgroundColor: '#0f172a',
          padding: 10,
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: Bách phân vị ${ctx.parsed.r}%`
          }
        }
      }
    }
  });
}

function renderResultHighlights(profile) {
  const sortedDomains = DOMAIN_ORDER.map((d) => ({
    code: d,
    ...profile.domains[d],
    info: DOMAIN_INFO[d]
  })).sort((a, b) => b.percentile - a.percentile);

  const allFacets = DOMAIN_ORDER.flatMap((d) => profile.facets[d] || []);
  const topFacets = [...allFacets].sort((a, b) => b.percentile - a.percentile).slice(0, 3);

  const domainSummaryRows = sortedDomains
    .map((item) => {
      const tierBadge = TIER_STYLES[item.tier] || TIER_STYLES['Trung bình'];
      return `
        <div class="flex items-center justify-between gap-2 text-sm">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-6 h-6 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center shrink-0">${item.code}</span>
            <span class="font-medium text-slate-800 truncate">${escapeHtml(item.info.titleVi)}</span>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="text-xs px-2 py-0.5 rounded-full border font-semibold ${tierBadge}">${escapeHtml(item.tier)}</span>
            <span class="w-10 text-right font-bold text-slate-900 tabular-nums">${item.percentile}%</span>
          </div>
        </div>
      `;
    })
    .join('');

  const topFacetsHtml = topFacets
    .map(
      (f) => `
      <div class="flex items-center justify-between bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 text-xs">
        <span class="font-semibold text-slate-800">${escapeHtml(FACET_INFO[f.facet].nameVi)}</span>
        <span class="font-bold text-indigo-600 tabular-nums">${f.percentile}%</span>
      </div>
    `
    )
    .join('');

  $('result-highlights-container').innerHTML = `
    <div class="space-y-2.5">${domainSummaryRows}</div>
    <div class="pt-4 border-t border-slate-100">
      <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">3 khía cạnh nổi trội nhất</div>
      <div class="space-y-2">${topFacetsHtml}</div>
    </div>
  `;
}

function renderArchetypeHero(insights) {
  const container = $('result-archetype-hero');
  if (!container || !insights) return;

  const { archetype, paradoxes, careerMatching } = insights;
  const topCareer = careerMatching.topMatches[0];

  const badgeEl = $('tab-badge-paradoxes');
  if (badgeEl) {
    badgeEl.textContent = `${paradoxes.length} điểm mù`;
  }

  const domPillsHtml = archetype.dominantDomains
    .map(
      (d, i) => `
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
        i === 0
          ? 'bg-indigo-500 text-white shadow-sm'
          : 'bg-white/15 text-indigo-100 border border-white/20'
      }">
        <span>Trục #${i + 1}: ${escapeHtml(d.titleVi)}</span>
        <span class="tabular-nums opacity-95">(${d.percentile}%)</span>
      </span>
    `
    )
    .join('');

  container.innerHTML = `
    <section class="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white rounded-3xl shadow-md p-6 sm:p-7 relative overflow-hidden">
      <div class="relative z-10 flex flex-col gap-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-semibold">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            Nguyên mẫu Tính cách Cốt lõi • ${escapeHtml(archetype.badge)}
          </span>
          <div class="flex flex-wrap gap-2">${domPillsHtml}</div>
        </div>

        <div>
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
            ${escapeHtml(archetype.name)}
          </h2>
          <p class="text-sm sm:text-base text-slate-200 leading-relaxed mt-2.5 max-w-4xl">
            ${escapeHtml(archetype.coreStyle)}
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
          ${
            topCareer
              ? `<div class="inline-flex items-center gap-2 text-xs sm:text-sm text-indigo-100">
                  <span class="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 font-bold tabular-nums">Khớp ${topCareer.fitScore}%</span>
                  <span class="truncate max-w-md"><strong class="text-white">Gợi ý nghề nghiệp #1:</strong> ${escapeHtml(topCareer.title)}</span>
                </div>`
              : '<div></div>'
          }

          <div class="flex flex-wrap items-center gap-2">
            <button type="button" data-jump-tab="deep-analysis" class="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors">
              Xem mâu thuẫn nội tại →
            </button>
            <button type="button" data-jump-tab="careers" class="px-3 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-xs font-semibold text-white shadow-sm transition-colors">
              Xem Top 6 nghề nghiệp →
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderDeepAnalysisTab(insights) {
  const container = $('deep-analysis-content');
  if (!container || !insights) return;

  const { archetype, paradoxes } = insights;

  const domBadges = archetype.dominantDomains
    .map(
      (d, i) => `
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
        i === 0
          ? 'bg-indigo-600 text-white'
          : 'bg-indigo-50 text-indigo-800 border border-indigo-200'
      }">
        Trục #${i + 1}: ${escapeHtml(d.titleVi)} (${d.percentile}% • ${escapeHtml(d.tier)})
      </span>
    `
    )
    .join('');

  const paradoxCardsHtml = paradoxes
    .map((px) => {
      const sevClass =
        px.severity === 'Cao'
          ? 'bg-rose-100 text-rose-800 border-rose-200'
          : px.severity === 'Đáng chú ý'
          ? 'bg-amber-100 text-amber-800 border-amber-200'
          : 'bg-slate-100 text-slate-700 border-slate-200';

      const borderAccent =
        px.severity === 'Cao'
          ? 'border-l-4 border-l-rose-500 border-rose-200/80 bg-gradient-to-br from-rose-50/40 via-white to-white'
          : 'border-l-4 border-l-amber-500 border-amber-200/80 bg-gradient-to-br from-amber-50/45 via-white to-white';

      const facetsChips = px.involvedFacets
        .map(
          (f) => `
          <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700">
            <span class="text-slate-400 font-normal">${escapeHtml(f.role)}:</span>
            <span>${escapeHtml(f.nameVi)}</span>
            <strong class="text-indigo-700 tabular-nums">${f.percentile}%</strong>
          </span>
        `
        )
        .join('');

      return `
        <article class="rounded-2xl border ${borderAccent} p-5 flex flex-col justify-between gap-4 shadow-sm">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${sevClass}">
                <span>⚠</span>
                <span>Cường độ mâu thuẫn: ${escapeHtml(px.severity)}</span>
              </span>
            </div>
            <h3 class="text-base font-bold text-slate-900 leading-snug mb-2.5">${escapeHtml(px.title)}</h3>
            <div class="flex flex-wrap gap-1.5 mb-3">${facetsChips}</div>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escapeHtml(px.explanation)}</p>
          </div>
          <div class="rounded-xl bg-indigo-50/70 border border-indigo-200/70 p-3.5 text-xs text-slate-700 leading-relaxed">
            <div class="font-bold text-indigo-800 uppercase tracking-wider text-[10px] mb-1">Chiến lược cân bằng</div>
            ${escapeHtml(px.reframeTip)}
          </div>
        </article>
      `;
    })
    .join('');

  container.innerHTML = `
    <!-- Core Archetype + Decision & Conflict Cards -->
    <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-5">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div class="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">Tổng hợp Phong cách Cốt lõi</div>
          <h2 class="text-xl font-extrabold text-slate-900">${escapeHtml(archetype.name)}</h2>
          <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(archetype.badge)}</p>
        </div>
        <div class="flex flex-wrap gap-2">${domBadges}</div>
      </div>

      <p class="text-sm text-slate-700 leading-relaxed">
        ${escapeHtml(archetype.coreStyle)}
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="rounded-2xl border border-indigo-200/80 bg-indigo-50/35 p-5">
          <div class="flex items-center gap-2 mb-2.5">
            <span class="w-7 h-7 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0">01</span>
            <h3 class="text-sm sm:text-base font-bold text-slate-900">Động lực ra quyết định</h3>
          </div>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escapeHtml(archetype.decisionMakingStyle)}</p>
        </div>

        <div class="rounded-2xl border border-emerald-200/80 bg-emerald-50/35 p-5">
          <div class="flex items-center gap-2 mb-2.5">
            <span class="w-7 h-7 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0">02</span>
            <h3 class="text-sm sm:text-base font-bold text-slate-900">Phong cách giao tiếp &amp; Xử lý xung đột</h3>
          </div>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escapeHtml(archetype.communicationConflictStyle)}</p>
        </div>
      </div>
    </div>

    <!-- Highlighted Internal Paradoxes & Blind Spots -->
    <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
      <div class="mb-5">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-600 mb-1">Cảnh báo Xung lực Chéo 30 Facets</div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900">Mâu thuẫn nội tại &amp; Điểm mù</h2>
        <p class="text-xs sm:text-sm text-slate-500 mt-0.5">Nhận diện các cặp khía cạnh đối nghịch tạo ra lực giằng co tâm lý và cách chủ động cân bằng chúng trong đời sống thực tế.</p>
      </div>
      <div class="grid grid-cols-1 ${paradoxes.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-4">
        ${paradoxCardsHtml}
      </div>
    </div>
  `;
}

function renderCareersTab(insights) {
  const container = $('careers-tab-content');
  if (!container || !insights) return;

  const { careerMatching } = insights;

  const topCareersHtml = careerMatching.topMatches
    .map((c, idx) => {
      const rankBadge =
        idx === 0
          ? 'bg-indigo-600 text-white border-indigo-600'
          : idx <= 2
          ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
          : 'bg-slate-100 text-slate-700 border-slate-200';

      const facetBadges = c.matchedFacets
        .map(
          (mf) => `
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border ${
            mf.percentile >= 62
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-slate-50 text-slate-600 border-slate-200'
          }">
            ${escapeHtml(mf.nameVi)} <strong class="tabular-nums">${mf.percentile}%</strong>
          </span>
        `
        )
        .join('');

      return `
        <article class="rounded-2xl border ${
          idx === 0 ? 'border-indigo-300 ring-1 ring-indigo-500/15 bg-indigo-50/15' : 'border-slate-200/90 bg-white'
        } p-5 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow">
          <div>
            <div class="flex items-start justify-between gap-3 mb-2.5">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2 py-0.5 rounded-md text-xs font-extrabold border ${rankBadge}">#${idx + 1}</span>
                <span class="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold">${escapeHtml(c.category)}</span>
              </div>
              <span class="inline-flex items-center px-2.5 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-sm font-extrabold tabular-nums shrink-0">
                ${c.fitScore}% phù hợp
              </span>
            </div>

            <h3 class="text-base font-bold text-slate-900 leading-snug">${escapeHtml(c.title)}</h3>
            <p class="text-xs text-slate-600 leading-relaxed mt-1.5">${escapeHtml(c.summary)}</p>

            <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden my-3">
              <div class="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full" style="width: ${c.fitScore}%"></div>
            </div>

            <div class="mb-3">
              <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Khía cạnh cộng hưởng</div>
              <div class="flex flex-wrap gap-1.5">${facetBadges}</div>
            </div>

            <div class="rounded-xl bg-emerald-50/60 border border-emerald-200/70 p-3 text-xs text-slate-700 leading-relaxed">
              <strong class="text-emerald-800">Vì sao hợp với bạn:</strong> ${escapeHtml(c.whyFit)}
            </div>
          </div>

          <div class="space-y-2.5 pt-3 border-t border-slate-100 text-xs leading-relaxed">
            <div class="text-slate-600">
              <strong class="text-slate-800">Môi trường làm việc lý tưởng:</strong> ${escapeHtml(c.workEnvironment)}
            </div>
            <div class="rounded-xl bg-amber-50/60 border border-amber-200/70 px-3 py-2 text-amber-950/90">
              <strong class="text-amber-800">Lưu ý phòng tránh kiệt sức:</strong> ${escapeHtml(c.burnoutWarning)}
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  const burnoutCareersHtml = careerMatching.burnoutRisks
    .map(
      (b) => `
      <div class="rounded-2xl border border-rose-200/90 bg-rose-50/35 p-5 flex flex-col justify-between gap-3">
        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-bold">
              Nguy cơ hao hụt năng lượng • ${escapeHtml(b.category)}
            </span>
            <span class="text-sm font-extrabold text-rose-700 tabular-nums">${b.fitScore}% phù hợp</span>
          </div>
          <h4 class="text-sm sm:text-base font-bold text-slate-900">${escapeHtml(b.title)}</h4>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed mt-2">${escapeHtml(b.whyBurnout)}</p>
        </div>
        <div class="flex flex-wrap gap-1.5 pt-2.5 border-t border-rose-200/60">
          ${b.frictionPoints
            .map(
              (fp) => `
              <span class="px-2 py-0.5 rounded-md bg-white border border-rose-200 text-[11px] text-rose-800 font-medium">
                ${escapeHtml(fp.nameVi)}: Bạn <strong>${fp.userPercentile}%</strong> vs Mục tiêu <strong>${fp.idealPercentile}%</strong>
              </span>
            `
            )
            .join('')}
        </div>
      </div>
    `
    )
    .join('');

  const all28RowsHtml = careerMatching.allRanked
    .map(
      (c, i) => `
      <div class="flex items-center justify-between gap-3 py-2 px-3 rounded-xl hover:bg-slate-50 text-xs border-b border-slate-100 last:border-0">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-6 text-slate-400 font-mono font-bold shrink-0">#${i + 1}</span>
          <div class="truncate">
            <span class="font-semibold text-slate-800">${escapeHtml(c.title)}</span>
            <span class="text-slate-400 ml-1.5 hidden sm:inline">• ${escapeHtml(c.category)}</span>
          </div>
        </div>
        <div class="flex items-center gap-2.5 shrink-0">
          <div class="w-20 sm:w-28 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
            <div class="h-full ${i < 6 ? 'bg-indigo-600' : i >= 26 ? 'bg-rose-500' : 'bg-slate-400'} rounded-full" style="width: ${c.fitScore}%"></div>
          </div>
          <span class="w-10 text-right font-bold tabular-nums ${
            i < 6 ? 'text-indigo-700' : i >= 26 ? 'text-rose-600' : 'text-slate-700'
          }">${c.fitScore}%</span>
        </div>
      </div>
    `
    )
    .join('');

  container.innerHTML = `
    <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-6">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">Đối sánh Định lượng 28 Lộ trình Sự nghiệp Hiện đại</div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900">Top 6 Nghề nghiệp phù hợp nhất</h2>
        <p class="text-xs sm:text-sm text-slate-500 mt-0.5">Tính toán từ khoảng cách trọng số 5 miền OCEAN kết hợp điểm thưởng trên các khía cạnh mũi nhọn, chuẩn hóa trên thang tương thích 60%–98%.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${topCareersHtml}
      </div>

      <!-- Collapsible Section: Môi trường cần cân nhắc kỹ -->
      <div class="rounded-2xl border border-rose-200/90 bg-rose-50/20 overflow-hidden">
        <button id="btn-toggle-caution-careers" type="button" class="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-rose-50/60 transition-colors">
          <div>
            <div class="flex items-center gap-2">
              <span class="text-sm sm:text-base font-bold text-rose-800">⚠ Môi trường cần cân nhắc kỹ</span>
              <span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-bold">2 nhóm nghề dễ gây kiệt sức</span>
            </div>
            <p class="text-xs text-slate-600 mt-0.5">Nhấn để mở xem những vai trò có ma sát cao với cấu trúc tính cách tự nhiên của bạn.</p>
          </div>
          <svg class="accordion-chevron w-5 h-5 text-rose-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
        </button>
        <div id="panel-caution-careers" class="hidden p-5 pt-4 border-t border-rose-200/70 bg-white">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${burnoutCareersHtml}
          </div>
        </div>
      </div>

      <!-- Collapsible Full 28 Careers Ranking -->
      <div class="rounded-2xl border border-slate-200/80 overflow-hidden">
        <button id="btn-toggle-all-careers" type="button" class="w-full px-5 py-3.5 bg-slate-50 hover:bg-slate-100/80 flex items-center justify-between text-left transition-colors">
          <span class="text-xs sm:text-sm font-semibold text-slate-700">Xem bảng xếp hạng đầy đủ toàn bộ 28 nghề nghiệp</span>
          <svg class="accordion-chevron w-4 h-4 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
        </button>
        <div id="panel-all-careers" class="hidden p-4 bg-white border-t border-slate-100 max-h-96 overflow-y-auto">
          ${all28RowsHtml}
        </div>
      </div>
    </div>
  `;
}

function mapPlaybookCategory(pillar) {
  if (pillar === 'Điều hòa Cảm xúc') {
    return {
      group: 'Quản trị cảm xúc',
      subLabel: 'Điều hòa Cảm xúc',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      accentBar: 'bg-emerald-500'
    };
  }
  if (pillar === 'Giao tiếp & Quản trị Năng lượng') {
    return {
      group: 'Giao tiếp',
      subLabel: 'Giao tiếp & Ranh giới',
      badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
      accentBar: 'bg-sky-500'
    };
  }
  if (pillar === 'Học tập & Tư duy') {
    return {
      group: 'Hiệu suất công việc',
      subLabel: 'Học tập & Tư duy',
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      accentBar: 'bg-indigo-500'
    };
  }
  return {
    group: 'Hiệu suất công việc',
    subLabel: 'Thực thi & Kỷ luật',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    accentBar: 'bg-indigo-600'
  };
}

function renderGrowthTab(insights) {
  const container = $('growth-tab-content');
  if (!container || !insights) return;

  const { actionPlaybook } = insights;

  const groupedOrder = ['Hiệu suất công việc', 'Quản trị cảm xúc', 'Giao tiếp'];
  const groupMeta = {
    'Hiệu suất công việc': {
      desc: 'Tối ưu năng lực tập trung, học tập chuyên sâu và chuyển hóa kế hoạch thành đầu ra thực tế.',
      pillClass: 'bg-indigo-50 text-indigo-700 border-indigo-200'
    },
    'Quản trị cảm xúc': {
      desc: 'Ổn định hệ thần kinh cảm xúc, ngăn ngừa quá tải áp lực và duy trì sức bền tâm lý dài hạn.',
      pillClass: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    'Giao tiếp': {
      desc: 'Nâng cao sức ảnh hưởng, bảo vệ ranh giới cá nhân và tạo độ cộng hưởng tích cực khi làm việc nhóm.',
      pillClass: 'bg-sky-50 text-sky-700 border-sky-200'
    }
  };

  const sectionsHtml = groupedOrder
    .map((groupName) => {
      const items = actionPlaybook
        .map((pb, idx) => ({ pb, idx, meta: mapPlaybookCategory(pb.pillar) }))
        .filter((x) => x.meta.group === groupName);

      if (!items.length) return '';

      const cardsHtml = items
        .map(({ pb, idx, meta }) => `
          <article class="rounded-2xl border border-slate-200/90 bg-slate-50/40 p-5 flex flex-col justify-between gap-3.5 relative overflow-hidden">
            <div class="absolute top-0 left-0 right-0 h-1 ${meta.accentBar}"></div>
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span class="px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${meta.badgeClass}">
                  Giao thức 0${idx + 1} • ${escapeHtml(meta.subLabel)}
                </span>
                <span class="text-[11px] font-semibold text-slate-500">
                  Dựa trên ${escapeHtml(pb.basedOnFacet.nameVi)} (${pb.basedOnFacet.percentile}%)
                </span>
              </div>
              <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-1.5">${escapeHtml(pb.title)}</h3>
              <p class="text-xs text-slate-500 leading-relaxed mb-2.5">${escapeHtml(pb.rationale)}</p>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escapeHtml(pb.habitProtocol)}</p>
            </div>
            <div class="rounded-xl bg-white border border-slate-200/80 px-3.5 py-2.5 text-xs text-slate-800">
              <strong class="text-indigo-700">Thực hành ngay hôm nay:</strong> ${escapeHtml(pb.microAction)}
            </div>
          </article>
        `)
        .join('');

      return `
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full border text-xs font-bold ${groupMeta[groupName].pillClass} mb-1">
                ${escapeHtml(groupName)}
              </span>
              <p class="text-xs text-slate-500">${escapeHtml(groupMeta[groupName].desc)}</p>
            </div>
          </div>
          <div class="grid grid-cols-1 ${items.length >= 2 ? 'md:grid-cols-2' : ''} gap-4">
            ${cardsHtml}
          </div>
        </div>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-6">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1">Lộ trình Hành vi Ứng dụng</div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900">4 Giao thức Phát triển Cá nhân hóa</h2>
        <p class="text-xs sm:text-sm text-slate-500 mt-0.5">Được thiết kế trực tiếp từ các khía cạnh thấp nhất hoặc nổi trội cực đoan nhất của bạn, phân nhóm theo Hiệu suất công việc, Quản trị cảm xúc và Giao tiếp.</p>
      </div>

      <div class="space-y-6">
        ${sectionsHtml}
      </div>

      <!-- AI Deep-Dive Consultation Callout -->
      <div class="rounded-2xl bg-gradient-to-r from-violet-50 via-indigo-50/70 to-white border border-violet-200/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div class="text-xs font-bold uppercase tracking-wider text-violet-700 mb-1">Hỏi sâu thêm với AI (Gemini / ChatGPT)</div>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Bạn đang phân vân chọn chuyên ngành, cân nhắc lời mời công việc cụ thể hay gặp tình huống khó xử cá nhân? Hãy sao chép bộ dữ liệu chuẩn hóa này để AI tư vấn sát theo hồ sơ Big 5 của riêng bạn.
          </p>
        </div>
        <button type="button" data-action="copy-ai-prompt" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors shrink-0">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
          <span>Sao chép dữ liệu hỏi AI</span>
        </button>
      </div>
    </div>
  `;
}

function buildAiConsultationPrompt(profile, insights) {
  const activeInsights = insights || generateDeepInsights(profile);
  const { archetype, paradoxes, careerMatching } = activeInsights;

  const domainLines = DOMAIN_ORDER.map((d) => {
    const m = profile.domains[d];
    return `- ${DOMAIN_INFO[d].titleVi} (${d}): Bách phân vị ${m.percentile}% | ${formatZScore(m.zScore)} | Mức: ${m.tier}`;
  }).join('\n');

  const allFacets = DOMAIN_ORDER.flatMap((d) => profile.facets[d] || []);
  const sortedFacets = [...allFacets].sort((a, b) => b.percentile - a.percentile);
  const top5Facets = sortedFacets
    .slice(0, 5)
    .map((f, i) => `${i + 1}. ${FACET_INFO[f.facet].nameVi} (${f.domain}): ${f.percentile}% (${f.tier})`)
    .join('\n');
  const bottom5Facets = sortedFacets
    .slice(-5)
    .reverse()
    .map((f, i) => `${i + 1}. ${FACET_INFO[f.facet].nameVi} (${f.domain}): ${f.percentile}% (${f.tier})`)
    .join('\n');

  const paradoxLines = paradoxes
    .map(
      (px, i) =>
        `${i + 1}. ${px.title} [${px.involvedFacets.map((f) => `${f.nameVi}: ${f.percentile}%`).join(' vs ')}]`
    )
    .join('\n');

  const topCareerLines = careerMatching.topMatches
    .map((c, i) => `${i + 1}. ${c.title} — ${c.fitScore}% phù hợp (${c.category})`)
    .join('\n');

  const cautionCareerLines = careerMatching.burnoutRisks
    .map((b, i) => `${i + 1}. ${b.title} — ${b.fitScore}% phù hợp`)
    .join('\n');

  return [
    'Bạn là một chuyên gia tâm lý học tổ chức (I/O Psychologist) và cố vấn hướng nghiệp dựa trên bằng chứng khoa học (khung Big 5 / IPIP 30-Facet). Hãy phân tích khách quan, thực tế, không tâng bốc và chỉ rõ đánh đổi dựa trên hồ sơ chuẩn hóa bách phân vị dân số của tôi dưới đây:',
    '',
    `### 1. Tổng quan hồ sơ (${profile.name} — ${formatModeLabel(profile.mode)})`,
    `- Phong cách cốt lõi: ${archetype.name} (${archetype.badge})`,
    `- 2 trục trội nhất: ${archetype.dominantDomains.map((d) => `${d.titleVi} (${d.percentile}%)`).join(' & ')}`,
    '',
    '### 2. Chỉ số 5 miền tính cách OCEAN (Bách phân vị dân số 1–99%)',
    domainLines,
    '',
    '### 3. Top 5 khía cạnh cao nhất (Điểm mạnh nổi trội)',
    top5Facets,
    '',
    '### 4. Top 5 khía cạnh thấp nhất (Vùng tiết chế / cần lưu tâm)',
    bottom5Facets,
    '',
    '### 5. Mâu thuẫn nội tại & Điểm mù nổi bật',
    paradoxLines,
    '',
    '### 6. Đối sánh nghề nghiệp (28 lộ trình hiện đại)',
    '**Top 6 nghề nghiệp phù hợp nhất:**',
    topCareerLines,
    '',
    '**2 môi trường cần cân nhắc kỹ (dễ hao hụt năng lượng):**',
    cautionCareerLines,
    '',
    '### 7. Câu hỏi tôi muốn bạn tư vấn sâu hơn:',
    '[Điền câu hỏi cụ thể của bạn tại đây — ví dụ: So sánh giúp tôi 2 lựa chọn ngành học/lời mời công việc A và B dựa trên hồ sơ trên; hoặc gợi ý cách tôi xử lý tình huống xung đột/kiệt sức hiện tại.]'
  ].join('\n');
}

function copyAiConsultationPrompt() {
  if (!state.viewedProfile) return;
  const promptText = buildAiConsultationPrompt(state.viewedProfile, state.viewedInsights);
  copyTextToClipboard(
    promptText,
    'Đã sao chép bộ dữ liệu chuẩn hóa! Bạn có thể dán ngay vào Gemini hoặc ChatGPT để hỏi sâu thêm.'
  );
}

function getFacetContextualInsight(facetKey, percentile) {
  const info = FACET_INFO[facetKey];
  if (percentile < 35) {
    return {
      tag: 'Xu hướng Thấp',
      tagClass: 'text-sky-700 bg-sky-50',
      text: info.lowText
    };
  }
  if (percentile > 65) {
    return {
      tag: 'Xu hướng Cao',
      tagClass: 'text-indigo-700 bg-indigo-50',
      text: info.highText
    };
  }
  return {
    tag: 'Cân bằng Linh hoạt',
    tagClass: 'text-slate-700 bg-slate-100',
    text: `Mức cân bằng hài hòa giữa hai cực: vừa có nét ổn định (${info.lowText.charAt(0).toLowerCase() + info.lowText.slice(1).replace(/\.$/, '')}) vừa linh hoạt thể hiện khi bối cảnh đòi hỏi.`
  };
}

function renderDomainCards(profile) {
  const sortedDomains = DOMAIN_ORDER.map((d) => ({
    code: d,
    metric: profile.domains[d],
    info: DOMAIN_INFO[d],
    facets: profile.facets[d] || []
  })).sort((a, b) => b.metric.percentile - a.metric.percentile);

  const container = $('domain-cards-container');
  container.innerHTML = sortedDomains
    .map((item, idx) => {
      const { code, metric, info, facets } = item;
      const tierProfile = info.tiers[metric.tierKey] || info.tiers.average;
      const tierBadge = TIER_STYLES[metric.tier] || TIER_STYLES['Trung bình'];
      const isExpandedByDefault = idx === 0;

      const facetsHtml = facets
        .map((f) => {
          const fi = FACET_INFO[f.facet];
          const insight = getFacetContextualInsight(f.facet, f.percentile);
          const fBadge = TIER_STYLES[f.tier] || TIER_STYLES['Trung bình'];
          return `
            <div class="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div>
                  <span class="text-sm font-bold text-slate-900">${escapeHtml(fi.nameVi)}</span>
                  <span class="text-xs text-slate-500 ml-1.5 hidden sm:inline">— ${escapeHtml(fi.description)}</span>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <span class="text-[11px] px-2 py-0.5 rounded-full border font-semibold ${fBadge}">${escapeHtml(f.tier)}</span>
                  <span class="text-sm font-extrabold text-indigo-700 tabular-nums w-10 text-right">${f.percentile}%</span>
                </div>
              </div>
              <p class="text-xs text-slate-500 mb-2 sm:hidden">${escapeHtml(fi.description)}</p>
              <div class="relative w-full h-2 bg-slate-200/80 rounded-full overflow-hidden my-2.5">
                <div class="absolute top-0 bottom-0 left-1/2 w-0.5 bg-slate-400/70 z-10" title="Trung bình dân số (50%)"></div>
                <div class="h-full bg-indigo-600 rounded-full" style="width: ${f.percentile}%"></div>
              </div>
              <p class="text-xs text-slate-700 leading-relaxed mt-2">
                <span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold mr-1.5 ${insight.tagClass}">${insight.tag}</span>
                ${escapeHtml(insight.text)}
              </p>
            </div>
          `;
        })
        .join('');

      return `
        <article class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="p-6">
            <!-- Top Row -->
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div class="flex items-center gap-2.5">
                  <span class="w-8 h-8 rounded-xl bg-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shrink-0">${code}</span>
                  <div>
                    <h3 class="text-lg font-extrabold text-slate-900 leading-tight">${escapeHtml(info.titleVi)}</h3>
                    <div class="text-xs font-medium text-slate-500">${escapeHtml(info.subtitleEn)}</div>
                  </div>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-mono font-semibold">${formatZScore(metric.zScore)}</span>
                <span class="px-2.5 py-1 rounded-lg border text-xs font-bold ${tierBadge}">${escapeHtml(metric.tier)}</span>
                <span class="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 text-sm font-extrabold tabular-nums">${metric.percentile}%</span>
              </div>
            </div>

            <!-- Percentile Bar with 50% marker -->
            <div class="mt-4">
              <div class="relative w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div class="absolute top-0 bottom-0 left-1/2 w-0.5 bg-slate-400 z-10" title="Trung bình dân số (50%)"></div>
                <div class="h-full bg-indigo-600 rounded-full transition-all" style="width: ${metric.percentile}%"></div>
              </div>
              <div class="flex justify-between text-[10px] font-medium text-slate-400 mt-1">
                <span>1%</span>
                <span>Trung bình dân số (50%)</span>
                <span>99%</span>
              </div>
            </div>

            <!-- Core Profile Label & Summary -->
            <div class="mt-4 bg-slate-50 rounded-2xl border border-slate-200/70 p-4">
              <div class="text-sm font-bold text-slate-900 mb-1">${escapeHtml(tierProfile.label)}</div>
              <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(tierProfile.summary)}</p>
            </div>

            <!-- 3 Behavioral Pillars -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-4">
              <div class="rounded-2xl border border-slate-200/80 p-4">
                <div class="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1.5">Phong cách làm việc</div>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${escapeHtml(tierProfile.workplaceStyle)}</p>
              </div>
              <div class="rounded-2xl border border-slate-200/80 p-4">
                <div class="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1.5">Tương tác xã hội</div>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${escapeHtml(tierProfile.interpersonalDynamics)}</p>
              </div>
              <div class="rounded-2xl border border-slate-200/80 p-4">
                <div class="text-xs font-bold uppercase tracking-wider text-amber-600 mb-1.5">Điểm mù cần lưu ý</div>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${escapeHtml(tierProfile.blindSpots)}</p>
              </div>
            </div>
          </div>

          <!-- Accordion Trigger -->
          <button
            type="button"
            class="domain-accordion-btn w-full px-6 py-3.5 bg-slate-50/80 hover:bg-slate-100/80 border-t border-slate-200/80 flex items-center justify-between text-left transition-colors ${isExpandedByDefault ? 'accordion-open' : ''}"
            data-target="facets-panel-${code}"
          >
            <span class="text-xs sm:text-sm font-semibold text-indigo-700">
              Xem chi tiết 6 khía cạnh (Facets) của ${escapeHtml(info.titleVi)}
            </span>
            <svg class="accordion-chevron w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </button>

          <!-- Facets Panel -->
          <div id="facets-panel-${code}" class="${isExpandedByDefault ? '' : 'hidden'} p-6 pt-4 border-t border-slate-100 bg-white space-y-3">
            ${facetsHtml}
          </div>
        </article>
      `;
    })
    .join('');
}

// ============================================================================
// VIEW 4: 2-PERSON COMPARISON & SYNERGY DASHBOARD
// ============================================================================

function openCompareDashboard(profileA, compressedA, profileB, compressedB, updateHash = true) {
  state.comparePair = {
    a: profileA,
    b: profileB,
    compressedA,
    compressedB
  };

  if (updateHash) {
    updateUrlHashSilently(`#c=${compressedA}&${compressedB}`);
  }

  setView('compare');

  $('compare-name-a').textContent = profileA.name;
  $('compare-name-b').textContent = profileB.name;
  $('compare-meta-a').textContent = `${profileA.name}: ${formatModeLabel(profileA.mode)}`;
  $('compare-meta-b').textContent = `${profileB.name}: ${formatModeLabel(profileB.mode)}`;
  $('btn-view-profile-a').textContent = `Xem hồ sơ chi tiết của ${profileA.name} →`;
  $('btn-view-profile-b').textContent = `Xem hồ sơ chi tiết của ${profileB.name} →`;

  renderCompareRadar(profileA, profileB);
  renderCompareDomainBars(profileA, profileB);
  renderSynergyAndDifferences(profileA, profileB);
  renderDynamicInteractionInsights(profileA, profileB);
  renderCompareFacetsMatrix(profileA, profileB);
}

function renderCompareRadar(profileA, profileB) {
  const canvas = $('compare-radar-canvas');
  if (state.charts.compare) {
    state.charts.compare.destroy();
  }

  const labels = DOMAIN_ORDER.map((d) => DOMAIN_INFO[d].titleVi);
  const dataA = DOMAIN_ORDER.map((d) => profileA.domains[d].percentile);
  const dataB = DOMAIN_ORDER.map((d) => profileB.domains[d].percentile);

  state.charts.compare = new window.Chart(canvas, {
    type: 'radar',
    data: {
      labels,
      datasets: [
        {
          label: profileA.name,
          data: dataA,
          fill: true,
          backgroundColor: 'rgba(79, 70, 229, 0.17)',
          borderColor: '#4f46e5',
          borderWidth: 2.5,
          pointBackgroundColor: '#4f46e5',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 4.5
        },
        {
          label: profileB.name,
          data: dataB,
          fill: true,
          backgroundColor: 'rgba(5, 150, 105, 0.16)',
          borderColor: '#059669',
          borderWidth: 2.5,
          pointBackgroundColor: '#059669',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 4.5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      animation: { duration: 450 },
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: {
            stepSize: 25,
            backdropColor: 'transparent',
            color: '#94a3b8',
            font: { size: 10, family: 'Inter' },
            callback: (v) => `${v}%`
          },
          grid: { color: '#e2e8f0' },
          angleLines: { color: '#e2e8f0' },
          pointLabels: {
            color: '#1e293b',
            font: { size: 12, weight: '600', family: 'Inter' },
            padding: 8
          }
        }
      },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            usePointStyle: true,
            padding: 18,
            color: '#334155',
            font: { size: 12, weight: '600', family: 'Inter' }
          }
        },
        tooltip: {
          backgroundColor: '#0f172a',
          padding: 10,
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.r}%`
          }
        }
      }
    }
  });
}

function renderCompareDomainBars(profileA, profileB) {
  const container = $('compare-domain-bars');
  container.innerHTML = DOMAIN_ORDER.map((d) => {
    const pA = profileA.domains[d].percentile;
    const pB = profileB.domains[d].percentile;
    const delta = Math.abs(pA - pB);
    const deltaBadge =
      delta <= 12
        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
        : delta >= 28
        ? 'bg-amber-50 text-amber-800 border-amber-200'
        : 'bg-slate-100 text-slate-700 border-slate-200';

    return `
      <div>
        <div class="flex items-center justify-between gap-2 mb-1.5">
          <span class="text-sm font-bold text-slate-900">${escapeHtml(DOMAIN_INFO[d].titleVi)}</span>
          <span class="text-xs font-mono font-bold px-2 py-0.5 rounded-md border ${deltaBadge}">Δ = ${delta}%</span>
        </div>
        <div class="space-y-1.5">
          <div class="flex items-center gap-2.5 text-xs">
            <span class="w-24 truncate font-medium text-indigo-700">${escapeHtml(profileA.name)}</span>
            <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-indigo-600 rounded-full" style="width: ${pA}%"></div>
            </div>
            <span class="w-9 text-right font-bold text-indigo-700 tabular-nums">${pA}%</span>
          </div>
          <div class="flex items-center gap-2.5 text-xs">
            <span class="w-24 truncate font-medium text-emerald-700">${escapeHtml(profileB.name)}</span>
            <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-emerald-600 rounded-full" style="width: ${pB}%"></div>
            </div>
            <span class="w-9 text-right font-bold text-emerald-700 tabular-nums">${pB}%</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function getFacetMap(profile) {
  const map = {};
  for (const d of DOMAIN_ORDER) {
    for (const item of profile.facets[d] || []) {
      map[item.facet] = item.percentile;
    }
  }
  return map;
}

function buildSynergyExplanation(entry, nameA, nameB) {
  const avg = (entry.pA + entry.pB) / 2;
  const levelDesc =
    avg >= 65
      ? 'cùng ở ngưỡng cao'
      : avg <= 35
      ? 'cùng ở ngưỡng thấp'
      : 'cùng ở mức cân bằng';

  if (entry.kind === 'domain') {
    const info = DOMAIN_INFO[entry.key];
    const tierKey = getInterpretationTierKey(Math.round(avg));
    return `${nameA} và ${nameB} ${levelDesc} ở miền ${info.titleVi} (${info.tiers[tierKey].label.toLowerCase()}), giúp hai người dễ bắt nhịp kỳ vọng và giảm đáng kể chi phí giải thích khi phối hợp.`;
  }

  const fi = FACET_INFO[entry.key];
  const anchor = avg >= 65 ? fi.highText : avg <= 35 ? fi.lowText : fi.description;
  return `Hai bạn ${levelDesc} ở khía cạnh "${fi.nameVi}": ${anchor.charAt(0).toLowerCase() + anchor.slice(1)}`;
}

function buildDifferenceExplanation(entry, nameA, nameB) {
  const higherName = entry.pA >= entry.pB ? nameA : nameB;
  const lowerName = entry.pA >= entry.pB ? nameB : nameA;

  if (entry.kind === 'domain') {
    const info = DOMAIN_INFO[entry.key];
    return `${higherName} nổi trội hơn rõ rệt ở ${info.titleVi} so với ${lowerName} (chênh lệch ${entry.delta} điểm bách phân vị). Sự đối lập này tạo sức mạnh bổ trợ nếu phân vai rõ ràng, nhưng dễ phát sinh hiểu lầm nếu cả hai mặc định đối phương nhìn vấn đề giống mình.`;
  }

  const fi = FACET_INFO[entry.key];
  return `${higherName} thiên về cực cao hơn ở "${fi.nameVi}" trong khi ${lowerName} giữ xu hướng đối trọng (Δ = ${entry.delta}%). Nhận diện rõ sự khác biệt này giúp hai bạn tận dụng điểm mạnh riêng thay vì kéo nhau về một khuôn mẫu.`;
}

function renderSynergyAndDifferences(profileA, profileB) {
  const facetsA = getFacetMap(profileA);
  const facetsB = getFacetMap(profileB);

  const items = [];
  for (const d of DOMAIN_ORDER) {
    const pA = profileA.domains[d].percentile;
    const pB = profileB.domains[d].percentile;
    items.push({
      kind: 'domain',
      key: d,
      title: DOMAIN_INFO[d].titleVi,
      subtitle: 'Miền tính cách chính',
      pA,
      pB,
      delta: Math.abs(pA - pB)
    });
  }

  for (const facetKey of Object.keys(FACET_INFO)) {
    const pA = facetsA[facetKey] ?? 50;
    const pB = facetsB[facetKey] ?? 50;
    items.push({
      kind: 'facet',
      key: facetKey,
      domain: FACET_INFO[facetKey].domain,
      title: FACET_INFO[facetKey].nameVi,
      subtitle: `Khía cạnh thuộc ${DOMAIN_INFO[FACET_INFO[facetKey].domain].titleVi}`,
      pA,
      pB,
      delta: Math.abs(pA - pB)
    });
  }

  // Pick Top 3 Synergies (preferring distinct domains/facets for richer insight)
  const sortedClosest = [...items].sort((a, b) => {
    if (a.delta !== b.delta) return a.delta - b.delta;
    // Prefer extreme shared traits over flat 50/50 when delta ties
    const extA = Math.abs((a.pA + a.pB) / 2 - 50);
    const extB = Math.abs((b.pA + b.pB) / 2 - 50);
    return extB - extA;
  });

  const synergies = [];
  const usedSynergyDomains = new Set();
  for (const item of sortedClosest) {
    const domTag = item.kind === 'domain' ? item.key : item.domain;
    if (synergies.length < 3 && !usedSynergyDomains.has(domTag)) {
      synergies.push(item);
      usedSynergyDomains.add(domTag);
    }
  }
  for (const item of sortedClosest) {
    if (synergies.length >= 3) break;
    if (!synergies.includes(item)) synergies.push(item);
  }

  // Pick Top 3 Notable Differences (largest Δ, distinct domains where possible)
  const sortedWidest = [...items].sort((a, b) => b.delta - a.delta);
  const differences = [];
  const usedDiffDomains = new Set();
  for (const item of sortedWidest) {
    const domTag = item.kind === 'domain' ? item.key : item.domain;
    if (differences.length < 3 && !usedDiffDomains.has(domTag)) {
      differences.push(item);
      usedDiffDomains.add(domTag);
    }
  }
  for (const item of sortedWidest) {
    if (differences.length >= 3) break;
    if (!differences.includes(item)) differences.push(item);
  }

  $('compare-synergies-list').innerHTML = synergies
    .map(
      (s) => `
      <div class="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4">
        <div class="flex items-start justify-between gap-2 mb-1.5">
          <div>
            <div class="text-sm font-bold text-slate-900">${escapeHtml(s.title)}</div>
            <div class="text-[11px] text-slate-500">${escapeHtml(s.subtitle)}</div>
          </div>
          <span class="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 shrink-0">Δ = ${s.delta}%</span>
        </div>
        <div class="flex items-center gap-3 text-xs font-semibold mb-2">
          <span class="text-indigo-700">${escapeHtml(profileA.name)}: ${s.pA}%</span>
          <span class="text-slate-300">•</span>
          <span class="text-emerald-700">${escapeHtml(profileB.name)}: ${s.pB}%</span>
        </div>
        <p class="text-xs text-slate-700 leading-relaxed">${escapeHtml(buildSynergyExplanation(s, profileA.name, profileB.name))}</p>
      </div>
    `
    )
    .join('');

  $('compare-differences-list').innerHTML = differences
    .map(
      (diff) => `
      <div class="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-4">
        <div class="flex items-start justify-between gap-2 mb-1.5">
          <div>
            <div class="text-sm font-bold text-slate-900">${escapeHtml(diff.title)}</div>
            <div class="text-[11px] text-slate-500">${escapeHtml(diff.subtitle)}</div>
          </div>
          <span class="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 shrink-0">Δ = ${diff.delta}%</span>
        </div>
        <div class="flex items-center gap-3 text-xs font-semibold mb-2">
          <span class="text-indigo-700">${escapeHtml(profileA.name)}: ${diff.pA}%</span>
          <span class="text-slate-300">•</span>
          <span class="text-emerald-700">${escapeHtml(profileB.name)}: ${diff.pB}%</span>
        </div>
        <p class="text-xs text-slate-700 leading-relaxed">${escapeHtml(buildDifferenceExplanation(diff, profileA.name, profileB.name))}</p>
      </div>
    `
    )
    .join('');
}

function renderDynamicInteractionInsights(profileA, profileB) {
  const nA = profileA.name;
  const nB = profileB.name;
  const dA = profileA.domains;
  const dB = profileB.domains;
  const insights = [];

  // 1. Conscientiousness (Planning, Deadlines & Execution)
  const cGap = Math.abs(dA.C.percentile - dB.C.percentile);
  if (cGap >= 25) {
    const structured = dA.C.percentile > dB.C.percentile ? nA : nB;
    const flexible = dA.C.percentile > dB.C.percentile ? nB : nA;
    insights.push({
      tag: 'Tiến độ & Kế hoạch (Tận tâm)',
      title: `Chênh lệch nhịp kỷ luật (Δ = ${cGap}%)`,
      body: `${structured} đề cao kế hoạch rõ ràng và chốt sớm trước hạn, trong khi ${flexible} làm việc linh hoạt theo cảm hứng hoặc nước rút. Để tránh ma sát, hãy thống nhất các mốc bàn giao cứng (milestone) nhưng để ${flexible} tự do lựa chọn cách làm bên trong khoảng thời gian đó.`
    });
  } else if (dA.C.percentile >= 65 && dB.C.percentile >= 65) {
    insights.push({
      tag: 'Tiến độ & Kế hoạch (Tận tâm)',
      title: 'Cặp đôi vận hành kỷ luật cao',
      body: `Cả ${nA} và ${nB} đều có tinh thần trách nhiệm và tiêu chuẩn công việc cao. Hai bạn rất dễ tin tưởng bàn giao việc cho nhau, nhưng cần chú ý chia rõ phạm vi sở hữu để tránh cùng cầu toàn tiểu tiết gây quá tải.`
    });
  } else if (dA.C.percentile <= 35 && dB.C.percentile <= 35) {
    insights.push({
      tag: 'Tiến độ & Kế hoạch (Tận tâm)',
      title: 'Phóng khoáng cao — cần công cụ neo tiến độ',
      body: `Cả hai đều ưa sự ứng biến linh hoạt hơn quy trình chặt chẽ. Điều này tạo không khí làm việc cởi mở nhưng tiềm ẩn rủi ro trễ hạn; hai bạn nên dùng lịch nhắc tự động hoặc checklist tối giản để khóa các đầu việc quan trọng.`
    });
  } else {
    insights.push({
      tag: 'Tiến độ & Kế hoạch (Tận tâm)',
      title: 'Nhịp độ tổ chức tương đồng',
      body: `Mức độ Tận tâm của ${nA} (${dA.C.percentile}%) và ${nB} (${dB.C.percentile}%) khá tương thích, giúp hai bạn dễ đạt đồng thuận về mức độ chi tiết khi lập kế hoạch và đánh giá chất lượng đầu ra.`
    });
  }

  // 2. Extraversion (Social Energy & Communication Rhythm)
  const eGap = Math.abs(dA.E.percentile - dB.E.percentile);
  if (eGap >= 25) {
    const extro = dA.E.percentile > dB.E.percentile ? nA : nB;
    const intro = dA.E.percentile > dB.E.percentile ? nB : nA;
    insights.push({
      tag: 'Năng lượng Xã hội (Hướng ngoại)',
      title: `Nhịp giao tiếp bổ trợ (Δ = ${eGap}%)`,
      body: `${extro} nạp năng lượng qua trao đổi nhanh, thảo luận mở và tương tác đối ngoại, còn ${intro} phát huy chiều sâu khi có thời gian suy ngẫm độc lập. Gửi trước tài liệu/câu hỏi cho ${intro} trước cuộc họp sẽ giúp cả hai kết hợp cực kỳ ăn ý.`
    });
  } else if (dA.E.percentile >= 65 && dB.E.percentile >= 65) {
    insights.push({
      tag: 'Năng lượng Xã hội (Hướng ngoại)',
      title: 'Tần số tương tác sôi nổi',
      body: `Cả ${nA} và ${nB} đều giàu năng lượng giao tiếp, dễ tạo bầu không khí hào hứng khi brainstorm hoặc làm đối ngoại. Điểm cần lưu ý là chủ động dành khoảng lặng lắng nghe để ý tưởng không trôi nhanh hơn bước kiểm chứng.`
    });
  } else if (dA.E.percentile <= 35 && dB.E.percentile <= 35) {
    insights.push({
      tag: 'Năng lượng Xã hội (Hướng ngoại)',
      title: 'Không gian làm việc điềm tĩnh, chiều sâu',
      body: `Hai bạn tôn trọng sự yên tĩnh và không gây áp lực xã giao cho nhau — lý tưởng cho công việc chuyên môn sâu. Tuy nhiên, khi cần kết nối mở rộng hoặc trình bày trước đám đông, hãy chủ động phân công người đại diện từ sớm.`
    });
  } else {
    insights.push({
      tag: 'Năng lượng Xã hội (Hướng ngoại)',
      title: 'Cân bằng nhịp giao tiếp',
      body: `Hai bạn có nhu cầu tương tác xã hội gần nhau (${nA}: ${dA.E.percentile}%, ${nB}: ${dB.E.percentile}%), dễ dàng chuyển đổi nhịp nhàng giữa họp nhóm trao đổi và thời gian tập trung cá nhân.`
    });
  }

  // 3. Agreeableness + Neuroticism (Conflict & Emotional Safety Dynamics)
  const lowAMeetsHighN =
    (dA.A.percentile <= 35 && dB.N.percentile >= 65) ||
    (dB.A.percentile <= 35 && dA.N.percentile >= 65);
  if (lowAMeetsHighN) {
    const blunt = dA.A.percentile <= 35 && dB.N.percentile >= 65 ? nA : nB;
    const sensitive = blunt === nA ? nB : nA;
    insights.push({
      tag: 'Xung đột & An toàn Cảm xúc (Dễ chịu × Nhạy cảm)',
      title: 'Lưu ý sắc thái khi góp ý trực diện',
      body: `Phong cách phản biện thẳng thắn, thiên về lý lẽ của ${blunt} có thể vô tình kích hoạt sự căng thẳng hoặc cảm giác bị đánh giá ở ${sensitive}. Khi có bất đồng, ${blunt} nên tách rõ "nhận xét công việc" khỏi "con người", còn ${sensitive} có thể chủ động hỏi lại mục đích góp ý để tránh suy diễn.`
    });
  } else if (dA.A.percentile >= 65 && dB.A.percentile >= 65) {
    insights.push({
      tag: 'Xung đột & An toàn Cảm xúc (Dễ chịu × Nhạy cảm)',
      title: 'Hòa khí cao — cẩn trọng tâm lý "ngại nói thẳng"',
      body: `Cả ${nA} và ${nB} đều ưu tiên sự êm đẹp và cảm nhận của đối phương. Đây là nền tảng tin cậy tuyệt vời, nhưng hãy thống nhất cơ chế góp ý định kỳ để những bất đồng nhỏ không bị né tránh rồi tích tụ lâu ngày.`
    });
  } else if (dA.N.percentile >= 65 && dB.N.percentile >= 65) {
    insights.push({
      tag: 'Xung đột & An toàn Cảm xúc (Dễ chịu × Nhạy cảm)',
      title: 'Cùng nhạy bén rủi ro — cần van giảm áp khi căng thẳng',
      body: `Cả hai đều có hệ thống cảnh báo rủi ro nhạy, dễ thấu hiểu nỗi lo của nhau nhưng cũng có thể vô tình khuếch đại áp lực khi gặp khủng hoảng. Thống nhất quy tắc "tạm dừng 15 phút" khi tranh luận nóng sẽ bảo vệ chất lượng quyết định rất hiệu quả.`
    });
  } else if (dA.N.percentile <= 35 && dB.N.percentile <= 35) {
    insights.push({
      tag: 'Xung đột & An toàn Cảm xúc (Dễ chịu × Nhạy cảm)',
      title: 'Tâm lý vững vàng dưới áp lực',
      body: `Cả ${nA} và ${nB} đều giữ được sự điềm tĩnh cao khi sự cố xảy ra, giúp các cuộc trao đổi khó khăn luôn bám sát giải pháp thực tế. Chỉ cần thỉnh thoảng kiểm tra lại các tín hiệu rủi ro sớm để không quá chủ quan.`
    });
  } else {
    const calmer = dA.N.percentile <= dB.N.percentile ? nA : nB;
    const moreAlert = calmer === nA ? nB : nA;
    insights.push({
      tag: 'Xung đột & An toàn Cảm xúc (Dễ chịu × Nhạy cảm)',
      title: 'Cơ chế cân bằng giữa cảnh giác và điềm tĩnh',
      body: `${moreAlert} có xu hướng nhận diện sớm các bất trắc và sắc thái cảm xúc, trong khi ${calmer} đóng vai trò điểm neo ổn định giúp hạ nhiệt áp lực. Lắng nghe cảnh báo của ${moreAlert} kết hợp với góc nhìn bình tĩnh của ${calmer} là công thức xử lý vấn đề rất bền vững.`
    });
  }

  // 4. Openness + Conscientiousness (Innovation vs Implementation)
  const oGap = Math.abs(dA.O.percentile - dB.O.percentile);
  if (oGap >= 25) {
    const explorer = dA.O.percentile > dB.O.percentile ? nA : nB;
    const pragmatist = explorer === nA ? nB : nA;
    insights.push({
      tag: 'Đổi mới & Thực thi (Sẵn sàng trải nghiệm)',
      title: `Cầu nối Ý tưởng & Thực tiễn (Δ = ${oGap}%)`,
      body: `${explorer} mạnh về mở rộng góc nhìn mới và thử nghiệm phương án sáng tạo, còn ${pragmatist} giỏi kiểm định tính khả thi và giữ chân trên mặt đất. Cặp đôi này rất mạnh khi ${explorer} đề xuất ý tưởng đầu vào và ${pragmatist} giúp sàng lọc thành quy trình chạy được.`
    });
  } else if (dA.O.percentile >= 65 && dB.O.percentile >= 65) {
    insights.push({
      tag: 'Đổi mới & Thực thi (Sẵn sàng trải nghiệm)',
      title: 'Cộng hưởng sáng tạo mạnh mẽ',
      body: `Cả ${nA} và ${nB} đều cởi mở với tri thức và góc nhìn đa chiều, dễ tạo ra những cuộc đối thoại truyền cảm hứng và giải pháp đột phá. Hãy đặt giới hạn thời gian cho giai đoạn lên ý tưởng để sớm chuyển sang đóng gói sản phẩm thực tế.`
    });
  } else {
    insights.push({
      tag: 'Đổi mới & Thực thi (Sẵn sàng trải nghiệm)',
      title: 'Đồng thuận trong cách tiếp cận vấn đề',
      body: `Cách nhìn nhận giữa đổi mới và ổn định của ${nA} (${dA.O.percentile}%) và ${nB} (${dB.O.percentile}%) tương đối gần nhau, giúp hai bạn ít tốn công thuyết phục nhau về hướng tiếp cận cốt lõi.`
    });
  }

  $('compare-dynamics-list').innerHTML = insights
    .map(
      (ins) => `
      <div class="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600 mb-1">${escapeHtml(ins.tag)}</div>
        <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">${escapeHtml(ins.title)}</h3>
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${escapeHtml(ins.body)}</p>
      </div>
    `
    )
    .join('');
}

function renderCompareFacetsMatrix(profileA, profileB) {
  const facetsA = getFacetMap(profileA);
  const facetsB = getFacetMap(profileB);

  $('compare-facets-container').innerHTML = DOMAIN_ORDER.map((d) => {
    const rows = DOMAIN_INFO[d].facets
      .map((fKey) => {
        const pA = facetsA[fKey] ?? 50;
        const pB = facetsB[fKey] ?? 50;
        const delta = Math.abs(pA - pB);
        return `
          <div class="grid grid-cols-12 items-center gap-2 py-2 border-b border-slate-100 last:border-0 text-xs">
            <div class="col-span-5 sm:col-span-4 font-medium text-slate-800">${escapeHtml(FACET_INFO[fKey].nameVi)}</div>
            <div class="col-span-5 sm:col-span-6 space-y-1">
              <div class="flex items-center gap-1.5">
                <div class="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div class="h-full bg-indigo-600 rounded-full" style="width: ${pA}%"></div>
                </div>
                <span class="w-8 text-right font-semibold text-indigo-700 tabular-nums">${pA}%</span>
              </div>
              <div class="flex items-center gap-1.5">
                <div class="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div class="h-full bg-emerald-600 rounded-full" style="width: ${pB}%"></div>
                </div>
                <span class="w-8 text-right font-semibold text-emerald-700 tabular-nums">${pB}%</span>
              </div>
            </div>
            <div class="col-span-2 text-right font-mono font-bold ${delta >= 28 ? 'text-amber-700' : delta <= 10 ? 'text-emerald-700' : 'text-slate-500'}">Δ${delta}</div>
          </div>
        `;
      })
      .join('');

    return `
      <div>
        <div class="flex items-center gap-2 mb-2">
          <span class="w-6 h-6 rounded-md bg-slate-900 text-white text-xs font-bold flex items-center justify-center">${d}</span>
          <h3 class="text-sm font-bold text-slate-900">${escapeHtml(DOMAIN_INFO[d].titleVi)}</h3>
        </div>
        <div class="rounded-2xl border border-slate-200/80 px-4 py-1 bg-white">${rows}</div>
      </div>
    `;
  }).join('');
}

// ============================================================================
// EXPORT ACTIONS (CLIPBOARD LINK, JSON DOWNLOAD, PNG CARD MODAL)
// ============================================================================

async function copyTextToClipboard(text, successMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(successMsg, 'success');
  } catch {
    showToast('Không thể tự động sao chép. Bạn hãy sao chép trực tiếp từ thanh địa chỉ trình duyệt.', 'error');
  }
}

function buildShareUrl(hash) {
  return `${window.location.origin}${window.location.pathname}${window.location.search}${hash}`;
}

function downloadProfileJson() {
  const p = state.viewedProfile;
  if (!p) return;

  const deepInsights = generateDeepInsights(p);

  const exportPayload = {
    schemaVersion: 'big5-ocean-30-v2',
    name: p.name,
    mode: p.mode,
    timestamp: p.timestamp,
    totalQuestions: p.totalQuestions,
    totalAnswered: p.totalAnswered,
    domains: p.domains,
    facets: p.facets,
    deepInsights,
    compactPayload: profileToCompactPayload(p),
    shareLink: buildShareUrl(`#r=${state.viewedCompressed}`)
  };

  const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const slug = p.name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'ho-so';
  const datePart = new Date(p.timestamp || Date.now()).toISOString().slice(0, 10);
  a.href = url;
  a.download = `big5-${slug}-${datePart}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Đã tải xuống tệp dữ liệu .JSON!', 'success');
}

function openPngModal() {
  const p = state.viewedProfile;
  if (!p) return;

  const radarImgUrl = state.charts.individual ? state.charts.individual.toBase64Image('image/png', 1) : '';
  const sortedDomains = DOMAIN_ORDER.map((d) => ({
    code: d,
    metric: p.domains[d],
    info: DOMAIN_INFO[d]
  })).sort((a, b) => b.metric.percentile - a.metric.percentile);

  const allFacets = DOMAIN_ORDER.flatMap((d) => p.facets[d] || []);
  const topFacets = [...allFacets].sort((a, b) => b.percentile - a.percentile).slice(0, 4);

  const barsHtml = sortedDomains
    .map(
      (item) => `
      <div class="mb-2.5">
        <div class="flex items-center justify-between text-xs mb-1">
          <span class="font-bold text-slate-800">${escapeHtml(item.info.titleVi)}</span>
          <span class="font-semibold text-indigo-700">${item.metric.percentile}% • ${escapeHtml(item.metric.tier)} (${formatZScore(item.metric.zScore)})</span>
        </div>
        <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div class="h-full bg-indigo-600 rounded-full" style="width: ${item.metric.percentile}%"></div>
        </div>
      </div>
    `
    )
    .join('');

  const topFacetsHtml = topFacets
    .map(
      (f) => `
      <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">
        ${escapeHtml(FACET_INFO[f.facet].nameVi)} <strong class="text-indigo-600">${f.percentile}%</strong>
      </span>
    `
    )
    .join('');

  const pngInsights = state.viewedInsights || generateDeepInsights(p);
  const top3Careers = pngInsights.careerMatching.topMatches.slice(0, 3);

  const top3CareersHtml = top3Careers
    .map(
      (c, i) => `
      <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl ${
        i === 0
          ? 'bg-indigo-50/90 border border-indigo-200'
          : 'bg-white border border-slate-200/90'
      }">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-5 h-5 rounded-md ${
            i === 0 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
          } text-[10px] font-extrabold flex items-center justify-center shrink-0">#${i + 1}</span>
          <div class="min-w-0">
            <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(c.title)}</div>
            <div class="text-[10px] text-slate-500 truncate">${escapeHtml(c.category)}</div>
          </div>
        </div>
        <span class="px-2 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-extrabold tabular-nums shrink-0">${c.fitScore}%</span>
      </div>
    `
    )
    .join('');

  $('png-card-content').innerHTML = `
    <div class="flex items-start justify-between gap-3 border-b border-slate-200 pb-4 mb-4">
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-11 h-11 rounded-xl bg-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shrink-0">B5</div>
        <div class="min-w-0">
          <div class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">Hồ sơ Big 5 (OCEAN) • ${escapeHtml(formatModeLabel(p.mode))}</div>
          <div class="text-xl font-extrabold text-slate-900 leading-tight truncate">${escapeHtml(p.name)}</div>
        </div>
      </div>
      <div class="text-right shrink-0">
        <div class="inline-block px-2.5 py-1 rounded-lg bg-indigo-950 text-indigo-100 text-[11px] font-bold">
          ${escapeHtml(pngInsights.archetype.name)}
        </div>
        <div class="text-[10px] text-slate-500 mt-1">${escapeHtml(formatDateVi(p.timestamp))}</div>
      </div>
    </div>

    <div class="grid grid-cols-12 gap-5 items-center">
      <div class="col-span-5 flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200/80 p-3">
        ${radarImgUrl ? `<img src="${radarImgUrl}" alt="Biểu đồ Radar Big 5" class="w-full h-auto" />` : ''}
        <div class="mt-2 flex flex-wrap justify-center gap-1">
          ${pngInsights.archetype.dominantDomains
            .map(
              (d) =>
                `<span class="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[10px] font-bold">${escapeHtml(d.titleVi)} ${d.percentile}%</span>`
            )
            .join('')}
        </div>
      </div>
      <div class="col-span-7">
        ${barsHtml}
      </div>
    </div>

    <div class="mt-4 pt-4 border-t border-slate-200">
      <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-700 mb-2">Top 3 Nghề nghiệp phù hợp nhất</div>
      <div class="space-y-1.5">${top3CareersHtml}</div>
    </div>

    <div class="mt-4 pt-3 border-t border-slate-200">
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Khía cạnh nổi trội nhất (30 Facets)</div>
      <div class="flex flex-wrap gap-1.5">${topFacetsHtml}</div>
    </div>

    <div class="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-[10px] text-slate-500">
      <span>Big 5 Psychometrics • Chuẩn bách phân vị dân số trưởng thành (IPIP 30-Facet)</span>
      <span>100% Client-side Assessment</span>
    </div>
  `;

  $('modal-png').classList.remove('hidden');
}

async function downloadPngFromModal() {
  const cardEl = $('png-card-capture');
  const btn = $('btn-download-png');
  const originalText = btn.innerHTML;
  btn.disabled = true;
  btn.textContent = 'Đang tạo ảnh PNG...';

  try {
    const canvas = await window.html2canvas(cardEl, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
      logging: false
    });
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    const slug = (state.viewedProfile?.name || 'big5')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'ho-so';
    a.href = dataUrl;
    a.download = `big5-card-${slug}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('Đã tải xuống thẻ ảnh PNG!', 'success');
  } catch {
    showToast('Không thể xuất ảnh PNG trên trình duyệt này.', 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = originalText;
  }
}

// ============================================================================
// MODAL 1: COMPARE TWO PROFILES / COMPARE WITH CURRENT
// ============================================================================

function openCompareModal(mode = 'two') {
  state.compareModalMode = mode;
  state.modalFiles = { a: null, b: null };

  $('input-link-a').value = '';
  $('input-link-b').value = '';
  $('input-file-a').value = '';
  $('input-file-b').value = '';
  $('file-status-a').textContent = '';
  $('file-status-b').textContent = '';
  $('compare-modal-error').classList.add('hidden');
  $('compare-modal-error').textContent = '';

  const ownSaved = loadLatestProfile();
  const btnUseA = $('btn-use-my-profile-a');
  const btnUseB = $('btn-use-my-profile-b');
  btnUseA.classList.toggle('hidden', !ownSaved);
  btnUseB.classList.toggle('hidden', !ownSaved);

  if (mode === 'with-current' && state.viewedProfile && state.viewedCompressed) {
    $('modal-compare-title').textContent = `So sánh hồ sơ của ${state.viewedProfile.name} với người khác`;
    $('modal-compare-subtitle').textContent = 'Hồ sơ A đã được điền sẵn. Hãy dán link (#r=...) của bạn bè hoặc tải tệp .JSON cũ để so sánh sự thay đổi theo thời gian.';
    $('input-link-a').value = buildShareUrl(`#r=${state.viewedCompressed}`);
    $('file-status-a').textContent = `Đã chọn: ${state.viewedProfile.name}`;
  } else {
    $('modal-compare-title').textContent = 'So sánh 2 hồ sơ tính cách';
    $('modal-compare-subtitle').textContent = 'Dán 2 đường dẫn chia sẻ (#r=...) hoặc tải lên 2 tệp .JSON để đối chiếu ngay lập tức.';
    if (ownSaved) {
      $('input-link-a').value = buildShareUrl(`#r=${ownSaved.compressed}`);
      $('file-status-a').textContent = `Gợi ý sẵn: ${ownSaved.profile.name}`;
    }
  }

  $('modal-compare').classList.remove('hidden');
}

function closeCompareModal() {
  $('modal-compare').classList.add('hidden');
}

function closePngModal() {
  $('modal-png').classList.add('hidden');
}

function handleJsonFileUpload(slot, file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      const resolved = parseJsonProfile(parsed);
      state.modalFiles[slot] = resolved;
      $(`input-link-${slot}`).value = '';
      $(`file-status-${slot}`).textContent = `✓ ${resolved.profile.name} (${file.name})`;
      $('compare-modal-error').classList.add('hidden');
    } catch (err) {
      state.modalFiles[slot] = null;
      $(`file-status-${slot}`).textContent = '';
      $('compare-modal-error').textContent = `Lỗi tệp Hồ sơ ${slot.toUpperCase()}: ${err.message}`;
      $('compare-modal-error').classList.remove('hidden');
    }
  };
  reader.readAsText(file, 'utf-8');
}

function submitCompareModal() {
  const errEl = $('compare-modal-error');
  errEl.classList.add('hidden');

  try {
    const resA = state.modalFiles.a
      ? state.modalFiles.a
      : parseShareInput($('input-link-a').value);
    const resB = state.modalFiles.b
      ? state.modalFiles.b
      : parseShareInput($('input-link-b').value);

    closeCompareModal();
    openCompareDashboard(resA.profile, resA.compressed, resB.profile, resB.compressed, true);
  } catch (err) {
    errEl.textContent = err.message || 'Vui lòng kiểm tra lại đường dẫn chia sẻ hoặc tệp JSON của cả 2 hồ sơ.';
    errEl.classList.remove('hidden');
  }
}

// ============================================================================
// EVENT LISTENERS & KEYBOARD SHORTCUTS
// ============================================================================

function bindEvents() {
  // Navbar
  $('nav-home-btn').addEventListener('click', () => {
    updateUrlHashSilently('');
    renderLanding();
  });

  $('nav-my-result-btn').addEventListener('click', () => {
    const saved = loadLatestProfile();
    if (saved) {
      openIndividualResults(saved.profile, saved.compressed, false, true);
    }
  });

  $('nav-compare-btn').addEventListener('click', () => {
    openCompareModal('two');
  });

  // Landing
  $('btn-start-short').addEventListener('click', () => startAssessment('short'));
  $('btn-start-deep').addEventListener('click', () => startAssessment('deep'));
  $('btn-demo-fill').addEventListener('click', runDemoFill);
  $('btn-open-compare-two').addEventListener('click', () => openCompareModal('two'));

  $('btn-view-saved-result').addEventListener('click', () => {
    const saved = loadLatestProfile();
    if (saved) {
      openIndividualResults(saved.profile, saved.compressed, false, true);
    }
  });

  $('btn-resume-quiz').addEventListener('click', () => {
    const progress = loadSavedProgress();
    if (progress) {
      startAssessment(progress.mode, progress);
    }
  });

  $('btn-discard-quiz').addEventListener('click', () => {
    clearSavedProgress();
    renderLanding();
    showToast('Đã xóa tiến độ bài làm dở.', 'info');
  });

  $('compare-intent-cancel').addEventListener('click', () => {
    state.compareIntent = null;
    renderLanding();
  });

  // Quiz interactions (delegated)
  $('quiz-questions-container').addEventListener('click', (e) => {
    const btn = e.target.closest('.likert-btn');
    if (btn) {
      const qid = Number(btn.dataset.qid);
      const val = Number(btn.dataset.val);
      const pageIdx = Number(btn.dataset.pageIdx);
      answerQuestion(qid, val, pageIdx);
      return;
    }

    const card = e.target.closest('.question-card');
    if (card) {
      setActiveQuestionCard(Number(card.dataset.cardIdx), false);
    }
  });

  $('btn-quiz-prev').addEventListener('click', goPrevQuizPage);
  $('btn-quiz-next').addEventListener('click', goNextQuizPage);
  $('btn-quiz-exit').addEventListener('click', () => {
    saveProgress();
    showToast('Đã lưu tiến độ bài làm.', 'info');
    renderLanding();
  });

  // Results Toolbar
  $('btn-copy-result-link').addEventListener('click', () => {
    const url = buildShareUrl(`#r=${state.viewedCompressed}`);
    copyTextToClipboard(url, 'Đã sao chép đường dẫn kết quả vào bộ nhớ tạm!');
  });

  $('btn-compare-with-other').addEventListener('click', () => {
    openCompareModal('with-current');
  });

  $('btn-export-png').addEventListener('click', openPngModal);
  $('btn-export-json').addEventListener('click', downloadProfileJson);
  $('btn-copy-ai-prompt').addEventListener('click', copyAiConsultationPrompt);

  $('btn-retake-test').addEventListener('click', () => {
    state.compareIntent = null;
    updateUrlHashSilently('');
    renderLanding();
  });

  // Results 4-Tab Navigation + Arrow Key Accessibility
  $('results-tab-bar').addEventListener('click', (e) => {
    const tabBtn = e.target.closest('.results-tab-btn');
    if (!tabBtn) return;
    setActiveResultTab(tabBtn.dataset.tab, false);
  });

  $('results-tab-bar').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const tabs = Array.from(document.querySelectorAll('#results-tab-bar .results-tab-btn'));
    const curIdx = tabs.findIndex((b) => b.dataset.tab === state.activeResultTab);
    if (curIdx === -1) return;
    e.preventDefault();
    const nextIdx = e.key === 'ArrowRight' ? (curIdx + 1) % tabs.length : (curIdx - 1 + tabs.length) % tabs.length;
    setActiveResultTab(tabs[nextIdx].dataset.tab, false);
    tabs[nextIdx].focus();
  });

  // Hero Banner Quick-Jump Tab Buttons
  $('result-archetype-hero').addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('[data-jump-tab]');
    if (!jumpBtn) return;
    setActiveResultTab(jumpBtn.dataset.jumpTab, true);
  });

  // Careers Tab Collapsible Accordions ("Môi trường cần cân nhắc kỹ" & "Toàn bộ 28 nghề nghiệp")
  $('careers-tab-content').addEventListener('click', (e) => {
    const cautionBtn = e.target.closest('#btn-toggle-caution-careers');
    if (cautionBtn) {
      const panel = $('panel-caution-careers');
      if (panel) {
        const isNowHidden = panel.classList.toggle('hidden');
        cautionBtn.classList.toggle('accordion-open', !isNowHidden);
      }
      return;
    }

    const allBtn = e.target.closest('#btn-toggle-all-careers');
    if (allBtn) {
      const panel = $('panel-all-careers');
      if (panel) {
        const isNowHidden = panel.classList.toggle('hidden');
        allBtn.classList.toggle('accordion-open', !isNowHidden);
      }
    }
  });

  // Delegated "Copy AI Prompt" CTA inside Results view tabs
  $('view-results').addEventListener('click', (e) => {
    const aiBtn = e.target.closest('[data-action="copy-ai-prompt"]');
    if (!aiBtn) return;
    copyAiConsultationPrompt();
  });

  // Domain cards accordion delegation
  $('domain-cards-container').addEventListener('click', (e) => {
    const trigger = e.target.closest('.domain-accordion-btn');
    if (!trigger) return;
    const panel = $(trigger.dataset.target);
    if (!panel) return;
    const isNowHidden = panel.classList.toggle('hidden');
    trigger.classList.toggle('accordion-open', !isNowHidden);
  });

  // Compare View Actions
  $('btn-copy-compare-link').addEventListener('click', () => {
    if (!state.comparePair) return;
    const url = buildShareUrl(`#c=${state.comparePair.compressedA}&${state.comparePair.compressedB}`);
    copyTextToClipboard(url, 'Đã sao chép đường dẫn so sánh 2 hồ sơ!');
  });

  $('btn-swap-profiles').addEventListener('click', () => {
    if (!state.comparePair) return;
    const { a, b, compressedA, compressedB } = state.comparePair;
    openCompareDashboard(b, compressedB, a, compressedA, true);
  });

  $('btn-compare-new').addEventListener('click', () => openCompareModal('two'));

  $('btn-view-profile-a').addEventListener('click', () => {
    if (!state.comparePair) return;
    const saved = loadLatestProfile();
    const isOwn = Boolean(saved && saved.compressed === state.comparePair.compressedA);
    openIndividualResults(state.comparePair.a, state.comparePair.compressedA, !isOwn, true);
  });

  $('btn-view-profile-b').addEventListener('click', () => {
    if (!state.comparePair) return;
    const saved = loadLatestProfile();
    const isOwn = Boolean(saved && saved.compressed === state.comparePair.compressedB);
    openIndividualResults(state.comparePair.b, state.comparePair.compressedB, !isOwn, true);
  });

  $('compare-facets-accordion-btn').addEventListener('click', () => {
    const panel = $('compare-facets-container');
    const btn = $('compare-facets-accordion-btn');
    const isNowHidden = panel.classList.toggle('hidden');
    btn.classList.toggle('accordion-open', !isNowHidden);
  });

  // Compare Modal
  $('btn-close-compare-modal').addEventListener('click', closeCompareModal);
  $('btn-cancel-compare-modal').addEventListener('click', closeCompareModal);
  $('btn-submit-compare').addEventListener('click', submitCompareModal);

  $('modal-compare').addEventListener('click', (e) => {
    if (e.target === $('modal-compare')) closeCompareModal();
  });

  $('input-file-a').addEventListener('change', (e) => handleJsonFileUpload('a', e.target.files?.[0]));
  $('input-file-b').addEventListener('change', (e) => handleJsonFileUpload('b', e.target.files?.[0]));
  $('input-link-a').addEventListener('input', () => {
    state.modalFiles.a = null;
    $('file-status-a').textContent = '';
  });
  $('input-link-b').addEventListener('input', () => {
    state.modalFiles.b = null;
    $('file-status-b').textContent = '';
  });

  $('btn-use-my-profile-a').addEventListener('click', () => {
    const own = loadLatestProfile();
    if (!own) return;
    state.modalFiles.a = null;
    $('input-link-a').value = buildShareUrl(`#r=${own.compressed}`);
    $('file-status-a').textContent = `Đã chọn: ${own.profile.name}`;
  });

  $('btn-use-my-profile-b').addEventListener('click', () => {
    const own = loadLatestProfile();
    if (!own) return;
    state.modalFiles.b = null;
    $('input-link-b').value = buildShareUrl(`#r=${own.compressed}`);
    $('file-status-b').textContent = `Đã chọn: ${own.profile.name}`;
  });

  // PNG Modal
  $('btn-close-png-modal').addEventListener('click', closePngModal);
  $('btn-cancel-png-modal').addEventListener('click', closePngModal);
  $('btn-download-png').addEventListener('click', downloadPngFromModal);
  $('modal-png').addEventListener('click', (e) => {
    if (e.target === $('modal-png')) closePngModal();
  });

  // Global Keyboard Shortcuts (Quiz 1-5 & Enter + Escape for Modals)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCompareModal();
      closePngModal();
      return;
    }

    if (state.currentView !== 'quiz') return;
    if (!$('modal-compare').classList.contains('hidden') || !$('modal-png').classList.contains('hidden')) {
      return;
    }

    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key >= '1' && e.key <= '5') {
      e.preventDefault();
      const pageQuestions = getPageQuestions();
      const activeIdx = state.quiz.activeQuestionIndexOnPage;
      const targetQuestion = pageQuestions[activeIdx];
      if (targetQuestion) {
        answerQuestion(targetQuestion.id, Number(e.key), activeIdx);
      }
      return;
    }

    if (e.key === 'Enter') {
      const pageQuestions = getPageQuestions();
      const allAnswered = pageQuestions.every((q) => Boolean(state.quiz.answers[q.id]));
      if (allAnswered) {
        e.preventDefault();
        goNextQuizPage();
      } else {
        e.preventDefault();
        const firstMissing = pageQuestions.findIndex((q) => !state.quiz.answers[q.id]);
        setActiveQuestionCard(firstMissing, true);
        showToast('Hãy trả lời hết 6 câu trên trang này rồi nhấn Enter.', 'info');
      }
    }
  });

  // Hash navigation
  window.addEventListener('hashchange', handleHashRoute);
}

// ============================================================================
// BOOTSTRAP
// ============================================================================

function init() {
  bindEvents();
  handleHashRoute();
}

init();
