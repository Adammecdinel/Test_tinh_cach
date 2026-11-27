/**
 * Big 5 (OCEAN + 30 Facets) Psychometric Scoring Engine
 * Pure ES6 module with zero external dependencies.
 *
 * Implements:
 * - Open-science IPIP adult normative baselines (1.00–5.00 item-average scale)
 * - Abramowitz & Stegun (7.1.26) error-function approximation for standard normal CDF
 * - Reverse scoring, short (60-item) and deep (120-item) modes, percentile clamping (1–99),
 *   and 5-tier Vietnamese psychometric classification.
 */

import { QUESTIONS } from '../data/questions.js';

export const DOMAIN_ORDER = ['O', 'C', 'E', 'A', 'N'];

/**
 * Adult population normative baselines (mean & SD on a 1.00–5.00 item-average scale)
 * modeled on large-sample open-science IPIP-NEO-120 adult distributions.
 */
export const NORMS = {
  domains: {
    O: { mean: 3.52, sd: 0.56 },
    C: { mean: 3.55, sd: 0.58 },
    E: { mean: 3.34, sd: 0.61 },
    A: { mean: 3.64, sd: 0.55 },
    N: { mean: 2.86, sd: 0.64 }
  },
  facets: {
    // Domain O — Sẵn sàng trải nghiệm
    O1_Imagination: { mean: 3.48, sd: 0.72 },
    O2_ArtisticInterests: { mean: 3.65, sd: 0.74 },
    O3_Emotionality: { mean: 3.62, sd: 0.65 },
    O4_Adventurousness: { mean: 3.24, sd: 0.68 },
    O5_Intellect: { mean: 3.68, sd: 0.69 },
    O6_Liberalism: { mean: 3.45, sd: 0.73 },

    // Domain C — Tận tâm
    C1_SelfEfficacy: { mean: 3.74, sd: 0.60 },
    C2_Orderliness: { mean: 3.28, sd: 0.75 },
    C3_Dutifulness: { mean: 3.75, sd: 0.58 },
    C4_AchievementStriving: { mean: 3.64, sd: 0.66 },
    C5_SelfDiscipline: { mean: 3.36, sd: 0.72 },
    C6_Cautiousness: { mean: 3.52, sd: 0.69 },

    // Domain E — Hướng ngoại
    E1_Friendliness: { mean: 3.58, sd: 0.71 },
    E2_Gregariousness: { mean: 3.12, sd: 0.75 },
    E3_Assertiveness: { mean: 3.32, sd: 0.72 },
    E4_ActivityLevel: { mean: 3.26, sd: 0.66 },
    E5_ExcitementSeeking: { mean: 3.15, sd: 0.74 },
    E6_Cheerfulness: { mean: 3.60, sd: 0.68 },

    // Domain A — Dễ chịu
    A1_Trust: { mean: 3.44, sd: 0.71 },
    A2_Morality: { mean: 3.75, sd: 0.62 },
    A3_Altruism: { mean: 3.74, sd: 0.58 },
    A4_Cooperation: { mean: 3.62, sd: 0.65 },
    A5_Modesty: { mean: 3.42, sd: 0.69 },
    A6_Sympathy: { mean: 3.72, sd: 0.63 },

    // Domain N — Nhạy cảm tâm lý
    N1_Anxiety: { mean: 3.12, sd: 0.74 },
    N2_Anger: { mean: 2.82, sd: 0.72 },
    N3_Depression: { mean: 2.68, sd: 0.75 },
    N4_SelfConsciousness: { mean: 2.98, sd: 0.71 },
    N5_Immoderation: { mean: 2.94, sd: 0.70 },
    N6_Vulnerability: { mean: 2.64, sd: 0.68 }
  }
};

/**
 * Error function erf(x) using Abramowitz & Stegun formula 7.1.26.
 * Maximum absolute error < 1.5e-7.
 *
 * @param {number} x
 * @returns {number}
 */
function erf(x) {
  const sign = x < 0 ? -1 : 1;
  const absX = Math.abs(x);

  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;

  const t = 1 / (1 + p * absX);
  const poly = (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t;
  const y = 1 - poly * Math.exp(-absX * absX);

  return sign * y;
}

/**
 * Standard normal cumulative distribution function Φ(z).
 * Accurate to 7 decimal places with zero external dependencies.
 *
 * @param {number} z - Standard score (z-score)
 * @returns {number} Probability in [0, 1]
 */
export function normalCDF(z) {
  if (!Number.isFinite(z)) {
    return z > 0 ? 1 : 0;
  }
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

/**
 * Converts a z-score into an integer percentile clamped between 1 and 99.
 *
 * @param {number} zScore
 * @returns {number}
 */
export function zToPercentile(zScore) {
  const raw = Math.round(normalCDF(zScore) * 100);
  return Math.min(99, Math.max(1, raw));
}

/**
 * Classifies a 1–99 percentile into one of 5 Vietnamese psychometric tiers.
 *
 * @param {number} percentile
 * @returns {string}
 */
export function getTier(percentile) {
  if (percentile <= 14) return 'Rất thấp';
  if (percentile <= 34) return 'Thấp';
  if (percentile <= 65) return 'Trung bình';
  if (percentile <= 85) return 'Cao';
  return 'Rất cao';
}

/**
 * Maps a 1–99 percentile to the 3-tier interpretation key used in DOMAIN_INFO.tiers.
 *
 * @param {number} percentile
 * @returns {'low' | 'average' | 'high'}
 */
export function getInterpretationTierKey(percentile) {
  if (percentile < 35) return 'low';
  if (percentile <= 65) return 'average';
  return 'high';
}

/**
 * Returns the active question subset for the selected assessment mode.
 * - 'short': first 2 items per facet (60 items, balanced 1 positive + 1 reverse per facet)
 * - 'deep': all 4 items per facet (120 items)
 *
 * @param {'short' | 'deep'} [mode='deep']
 * @returns {Array<object>}
 */
export function getQuestionsForMode(mode = 'deep') {
  if (mode !== 'short') {
    return QUESTIONS.slice();
  }

  const facetCounts = new Map();
  const selected = [];

  for (const item of QUESTIONS) {
    const count = facetCounts.get(item.facet) ?? 0;
    if (count < 2) {
      selected.push(item);
      facetCounts.set(item.facet, count + 1);
    }
  }

  return selected;
}

/**
 * Computes normalized score metrics from a raw item average and normative baseline.
 *
 * @param {number | null} rawMean
 * @param {{ mean: number, sd: number }} norm
 * @param {number} answered
 * @param {number} total
 */
function buildScoreMetric(rawMean, norm, answered, total) {
  if (rawMean === null || answered === 0) {
    return {
      rawMean: null,
      zScore: null,
      percentile: null,
      tier: null,
      tierKey: null,
      answered: 0,
      total
    };
  }

  const z = (rawMean - norm.mean) / norm.sd;
  const percentile = zToPercentile(z);

  return {
    rawMean: Number(rawMean.toFixed(2)),
    zScore: Number(z.toFixed(2)),
    percentile,
    tier: getTier(percentile),
    tierKey: getInterpretationTierKey(percentile),
    answered,
    total
  };
}

/**
 * Calculates a complete Big 5 (5 domains + 30 facets) personality profile from raw Likert answers.
 *
 * @param {Record<number | string, number>} answers - Map of { [questionId]: 1..5 }
 * @param {'short' | 'deep'} [mode='deep'] - 'short' (60 items) or 'deep' (120 items)
 * @returns {{
 *   timestamp: string,
 *   mode: 'short' | 'deep',
 *   totalQuestions: number,
 *   totalAnswered: number,
 *   domains: Record<string, object>,
 *   facets: Record<string, Array<object>>
 * }}
 */
export function calculateProfile(answers = {}, mode = 'deep') {
  const normalizedMode = mode === 'short' ? 'short' : 'deep';
  const activeQuestions = getQuestionsForMode(normalizedMode);

  const domainBuckets = new Map();
  const facetBuckets = new Map();

  for (const d of DOMAIN_ORDER) {
    domainBuckets.set(d, { sum: 0, answered: 0, total: 0 });
  }

  let totalAnswered = 0;

  for (const item of activeQuestions) {
    const dBucket = domainBuckets.get(item.domain);
    dBucket.total += 1;

    if (!facetBuckets.has(item.facet)) {
      facetBuckets.set(item.facet, {
        facet: item.facet,
        domain: item.domain,
        sum: 0,
        answered: 0,
        total: 0
      });
    }
    const fBucket = facetBuckets.get(item.facet);
    fBucket.total += 1;

    const rawVal = answers[item.id] ?? answers[String(item.id)];
    const numVal = Number(rawVal);

    if (Number.isFinite(numVal) && numVal >= 1 && numVal <= 5) {
      const scoredVal = item.reverse ? 6 - numVal : numVal;
      dBucket.sum += scoredVal;
      dBucket.answered += 1;
      fBucket.sum += scoredVal;
      fBucket.answered += 1;
      totalAnswered += 1;
    }
  }

  const domains = {};
  for (const d of DOMAIN_ORDER) {
    const bucket = domainBuckets.get(d);
    const mean = bucket.answered > 0 ? bucket.sum / bucket.answered : null;
    domains[d] = buildScoreMetric(mean, NORMS.domains[d], bucket.answered, bucket.total);
  }

  const facets = {};
  for (const d of DOMAIN_ORDER) {
    facets[d] = [];
  }

  for (const bucket of facetBuckets.values()) {
    const mean = bucket.answered > 0 ? bucket.sum / bucket.answered : null;
    const metric = buildScoreMetric(
      mean,
      NORMS.facets[bucket.facet],
      bucket.answered,
      bucket.total
    );
    facets[bucket.domain].push({
      facet: bucket.facet,
      domain: bucket.domain,
      ...metric
    });
  }

  // Sort facets within each domain by percentile descending (tie-break by rawMean descending)
  for (const d of DOMAIN_ORDER) {
    facets[d].sort((a, b) => {
      const pDiff = (b.percentile ?? -1) - (a.percentile ?? -1);
      if (pDiff !== 0) return pDiff;
      return (b.rawMean ?? -1) - (a.rawMean ?? -1);
    });
  }

  return {
    timestamp: new Date().toISOString(),
    mode: normalizedMode,
    totalQuestions: activeQuestions.length,
    totalAnswered,
    domains,
    facets
  };
}
