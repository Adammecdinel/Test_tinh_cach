/**
 * Deep Psychometric Synthesis & Weighted Career-Matching Engine
 * Pure ES6 module with zero external dependencies.
 *
 * Implements 4 analytical engines in natural, insightful Vietnamese:
 * 1. Archetype & Cross-Trait Synthesis (Top 2 dominant domains -> Core Style, Decision-Making, Communication & Conflict)
 * 2. Internal Paradox & Blind-Spot Detector (Cross-facet tension detection -> Top 2–3 concrete psychological tensions)
 * 3. Weighted Career Matcher (28 careers scored via weighted domain distance + keyFacet boosters -> 60%–98% fit index, Top 6 + 2 Burnout Warnings)
 * 4. Personalized Action Playbook (4 concrete behavioral protocols for work, study, and emotional regulation from extreme/lowest facets)
 */

import { CAREER_PROFILES } from '../data/careers.js';
import { DOMAIN_INFO, FACET_INFO } from '../data/interpretations.js';
import { DOMAIN_ORDER } from './scoring.js';

// ============================================================================
// NORMALIZATION & EXTRACTION HELPERS
// ============================================================================

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

/**
 * Extracts clean percentile maps { domains: Record<O|C|E|A|N, number>, facets: Record<facetKey, number> }
 * from a `calculateProfile` output, safely defaulting missing metrics to 50.
 */
function extractPercentileMaps(profile) {
  const domainPct = {};
  const domainZ = {};
  const facetPct = {};

  for (const d of DOMAIN_ORDER) {
    const dm = profile?.domains?.[d];
    const p = Number(dm?.percentile);
    domainPct[d] = Number.isFinite(p) ? clamp(Math.round(p), 1, 99) : 50;
    domainZ[d] = Number.isFinite(Number(dm?.zScore)) ? Number(dm.zScore) : 0;

    const expectedFacets = DOMAIN_INFO[d]?.facets || [];
    for (const fk of expectedFacets) {
      facetPct[fk] = 50;
    }

    const list = profile?.facets?.[d] || [];
    for (const item of list) {
      if (item && item.facet) {
        const fp = Number(item.percentile);
        facetPct[item.facet] = Number.isFinite(fp) ? clamp(Math.round(fp), 1, 99) : 50;
      }
    }
  }

  return { domainPct, domainZ, facetPct };
}

function getFacetNameVi(facetKey) {
  return FACET_INFO[facetKey]?.nameVi || facetKey;
}

function getDomainNameVi(domainCode) {
  return DOMAIN_INFO[domainCode]?.titleVi || domainCode;
}

function formatFacetCite(facetKey, pct) {
  return `${getFacetNameVi(facetKey)} (${pct}%)`;
}

// ============================================================================
// ENGINE 1: ARCHETYPE & CROSS-TRAIT SYNTHESIS
// ============================================================================

const ARCHETYPE_MATRIX = {
  'O+C': {
    id: 'visionary_architect',
    title: 'Kiến Trúc Sư Tầm Nhìn',
    subtitleEn: 'The Visionary Architect',
    badge: 'Tư duy Hệ thống & Đổi mới Có Kỷ luật',
    essence:
      'Sự giao thoa hiếm có giữa trí tò mò khai phóng (Sẵn sàng trải nghiệm) và năng lực tổ chức bền bỉ (Tận tâm) giúp bạn không chỉ dừng ở những ý tưởng bay bổng mà còn biết cách chuyển hóa tầm nhìn trừu tượng thành lộ trình thực thi sắc nét, có cấu trúc và đo lường được.'
  },
  'O+E': {
    id: 'catalyst_explorer',
    title: 'Người Tiên Phong Truyền Cảm Hứng',
    subtitleEn: 'The Catalyst Explorer',
    badge: 'Sáng tạo Mở rộng & Dẫn dắt Năng lượng',
    essence:
      'Tổ hợp giữa tâm trí ưa khám phá cái mới (Sẵn sàng trải nghiệm) và sinh lực hướng ngoại mạnh mẽ (Hướng ngoại) biến bạn thành chất xúc tác của sự đổi mới: nhạy bén nắm bắt xu hướng sớm, giàu sức thuyết phục và hào hứng lôi cuốn tập thể bước ra khỏi lối mòn quen thuộc.'
  },
  'O+A': {
    id: 'empathetic_humanist',
    title: 'Nhà Nhân Văn Thấu Cảm',
    subtitleEn: 'The Empathetic Idealist',
    badge: 'Chiều sâu Tri thức & Giá trị Con người',
    essence:
      'Khi độ mở tư duy, cảm thụ tinh tế (Sẵn sàng trải nghiệm) kết hợp cùng lòng nhân ái chân thành (Dễ chịu), bạn nhìn thế giới qua lăng kính vừa sâu sắc vừa bao dung — luôn tìm kiếm những giải pháp sáng tạo mang lại ý nghĩa nhân bản và nâng đỡ sự phát triển của người khác.'
  },
  'O+N': {
    id: 'perceptive_contemplative',
    title: 'Nhà Thấu Thị Nội Tâm Tinh Tế',
    subtitleEn: 'The Perceptive Contemplative',
    badge: 'Nhận thức Đa tầng & Nhạy cảm Tinh vi',
    essence:
      'Đời sống trí tuệ – tưởng tượng phong phú (Sẵn sàng trải nghiệm) đi cùng hệ thống radar cảm xúc cực nhạy (Nhạy cảm tâm lý) cho phép bạn nhận diện những sắc thái ngầm, lỗ hổng logic hoặc chuyển biến tâm lý mà số đông dễ bỏ qua, tạo nên chiều sâu phân tích và sáng tạo rất riêng.'
  },
  'C+E': {
    id: 'driven_mobilizer',
    title: 'Nhà Điều Hành Quả Quyết',
    subtitleEn: 'The Driven Mobilizer',
    badge: 'Định hướng Mục tiêu & Thúc đẩy Hành động',
    essence:
      'Sự cộng hưởng giữa kỷ luật mục tiêu khắt khe (Tận tâm) và nhịp độ chủ động quyết đoán (Hướng ngoại) tạo nên mẫu người thực thi giàu sức ảnh hưởng: thiết lập tiêu chuẩn rõ ràng, vào cuộc nhanh và trực tiếp cầm nhịp đưa đội ngũ về đích đúng hạn.'
  },
  'C+A': {
    id: 'steadfast_steward',
    title: 'Người Kiến Tạo Bền Vững & Đáng Tin Cậy',
    subtitleEn: 'The Steadfast Steward',
    badge: 'Chữ Tín Chuẩn mực & Gắn kết Tập thể',
    essence:
      'Tinh thần trách nhiệm, ngăn nắp (Tận tâm) hòa quyện cùng sự tử tế, hợp tác (Dễ chịu) biến bạn thành trụ cột an tâm nhất trong mọi tổ chức: giữ trọn lời hứa, chăm chút chất lượng đến từng chi tiết nhưng luôn hành xử ôn hòa, tôn trọng và nâng đỡ đồng đội.'
  },
  'C+N': {
    id: 'vigilant_strategist',
    title: 'Người Quản Trị Chuẩn Mực Cảnh Giác',
    subtitleEn: 'The Vigilant Perfectionist',
    badge: 'Chuẩn bị Kỹ lưỡng & Dự phóng Rủi ro',
    essence:
      'Khát vọng làm tốt đến tận cùng (Tận tâm) kết hợp với độ nhạy cảnh báo rủi ro cao (Nhạy cảm tâm lý) giúp bạn sở hữu năng lực phòng ngừa sai sót vượt trội: luôn có phương án dự phòng B/C, rà soát kỹ từng kẽ hở trước khi sự cố kịp xảy ra.'
  },
  'E+A': {
    id: 'warm_connector',
    title: 'Người Kết Nối & Kiến Tạo Cộng Đồng',
    subtitleEn: 'The Warm Connector',
    badge: 'Lan tỏa Sinh khí & An toàn Tâm lý',
    essence:
      'Sự nồng hậu hoạt bát (Hướng ngoại) song hành cùng lòng vị tha, đồng cảm (Dễ chịu) tạo nên từ trường giao tiếp ấm áp tự nhiên: bạn dễ dàng phá tan khoảng cách giữa các nhóm khác biệt, khơi dậy tinh thần hợp tác và giữ lửa gắn kết cho tập thể.'
  },
  'E+N': {
    id: 'expressive_reactor',
    title: 'Người Biểu Đạt Nhiệt Huyết & Giàu Xung Lực',
    subtitleEn: 'The Expressive Catalyst',
    badge: 'Phản ứng Nhanh nhạy & Cảm xúc Chân thực',
    essence:
      'Nguồn năng lượng tương tác sôi nổi (Hướng ngoại) đi kèm biên độ dao động cảm xúc rõ nét (Nhạy cảm tâm lý) khiến bạn sống và làm việc với cường độ cảm nhận cao: nhạy bén với bầu không khí xung quanh, thẳng thắn bộc lộ nhiệt huyết và phản ứng tức thời trước biến động.'
  },
  'A+N': {
    id: 'sensitive_guardian',
    title: 'Người Đồng Hành Thấu Cảm Sâu Sắc',
    subtitleEn: 'The Sensitive Guardian',
    badge: 'Trắc ẩn Tinh tế & Trăn trở Vì Tha nhân',
    essence:
      'Trái tim giàu lòng vị tha (Dễ chịu) kết hợp cùng sự nhạy cảm nội tâm (Nhạy cảm tâm lý) giúp bạn bắt sóng rất nhanh nỗi bất an chưa nói thành lời của người đối diện, luôn ân cần chăm sóc sự an toàn cảm xúc cho những mối quan hệ thân thiết.'
  }
};

const CANONICAL_PAIR_KEYS = ['O+C', 'O+E', 'O+A', 'O+N', 'C+E', 'C+A', 'C+N', 'E+A', 'E+N', 'A+N'];

function resolvePairKey(d1, d2) {
  const direct = `${d1}+${d2}`;
  if (CANONICAL_PAIR_KEYS.includes(direct)) return direct;
  return `${d2}+${d1}`;
}

function buildArchetypeSynthesis(domainPct, domainZ, facetPct) {
  const ranked = DOMAIN_ORDER.map((code) => ({
    code,
    titleVi: getDomainNameVi(code),
    percentile: domainPct[code],
    zScore: domainZ[code],
    tier:
      domainPct[code] <= 14
        ? 'Rất thấp'
        : domainPct[code] <= 34
        ? 'Thấp'
        : domainPct[code] <= 65
        ? 'Trung bình'
        : domainPct[code] <= 85
        ? 'Cao'
        : 'Rất cao'
  })).sort((a, b) => {
    if (b.percentile !== a.percentile) return b.percentile - a.percentile;
    return b.zScore - a.zScore;
  });

  const primary = ranked[0];
  const secondary = ranked[1];
  const pairKey = resolvePairKey(primary.code, secondary.code);
  const baseArch = ARCHETYPE_MATRIX[pairKey] || ARCHETYPE_MATRIX['O+C'];

  // Identify top facet in each of the top 2 dominant domains
  const topFacetPrimary = [...DOMAIN_INFO[primary.code].facets].sort(
    (a, b) => facetPct[b] - facetPct[a]
  )[0];
  const topFacetSecondary = [...DOMAIN_INFO[secondary.code].facets].sort(
    (a, b) => facetPct[b] - facetPct[a]
  )[0];

  // Modulate title/narrative if profile is calm-pragmatic (all low) or balanced (all mid)
  let title = baseArch.title;
  let badge = baseArch.badge;
  let calibrationNote = '';

  if (primary.percentile < 45) {
    title = `Người Thực Dụng Điềm Tĩnh (${baseArch.title})`;
    badge = 'Bản lĩnh Độc lập & Ổn định Thực tế';
    calibrationNote = ` Đáng chú ý, toàn bộ các miền của bạn đều nằm ở vùng tiết chế vừa phải đến thấp — đặc biệt Nhạy cảm tâm lý ở mức ${domainPct.N}% tạo nên nền tảng thần kinh vững vàng, thực tế, ít bị cuốn theo sự cường điệu cảm xúc hay trào lưu bề nổi.`;
  } else if (primary.percentile <= 60 && secondary.percentile <= 58) {
    title = `${baseArch.title} (Phiên bản Linh hoạt Cân bằng)`;
    badge = 'Thích nghi Đa bối cảnh & Điều tiết Hài hòa';
    calibrationNote = ` Điểm số hai miền dẫn đầu của bạn nằm ở vùng cân bằng cao vừa phải (${primary.percentile}% và ${secondary.percentile}%), cho phép bạn linh hoạt xoay chuyển vai trò tùy hoàn cảnh mà không bị đóng khung cực đoan vào một thói quen cứng nhắc.`;
  } else {
    calibrationNote = ` Trong cặp trục này, ${primary.titleVi} (${primary.percentile}%) giữ vai trò dẫn hướng chủ đạo và được tiếp lực trực tiếp bởi ${secondary.titleVi} (${secondary.percentile}%), nổi bật nhất qua hai mũi nhọn hành vi là ${formatFacetCite(topFacetPrimary, facetPct[topFacetPrimary])} và ${formatFacetCite(topFacetSecondary, facetPct[topFacetSecondary])}.`;
  }

  const coreStyle = `${baseArch.essence}${calibrationNote}`;

  // Decision-Making Style (O × C × A × N + C6_Cautiousness / O5_Intellect)
  const O = domainPct.O;
  const C = domainPct.C;
  const A = domainPct.A;
  const N = domainPct.N;
  const E = domainPct.E;
  const c6 = facetPct.C6_Cautiousness;
  const o5 = facetPct.O5_Intellect;

  let cognitiveAxis = '';
  if (O >= 62 && C >= 62) {
    cognitiveAxis = `Bạn ra quyết định theo mô hình "Khám phá rộng rồi lọc chặt": ${formatFacetCite('O5_Intellect', o5)} thúc đẩy bạn thu thập nhiều góc nhìn mới và mô hình hóa nguyên lý gốc, sau đó ${formatFacetCite('C6_Cautiousness', c6)} giúp sàng lọc tính khả thi trước khi chốt phương án.`;
  } else if (O >= 62 && C < 45) {
    cognitiveAxis = `Động lực ra quyết định của bạn thiên mạnh về trực giác ý niệm và cơ hội đổi mới (Sẵn sàng trải nghiệm ${O}%). Bạn nắm bắt bức tranh lớn rất nhanh và sẵn sàng xoay trục linh hoạt khi dữ kiện mới xuất hiện, dù đôi khi cần thêm bước kiểm chứng chi tiết (${formatFacetCite('C6_Cautiousness', c6)}) để tránh quyết định theo hứng khởi nhất thời.`;
  } else if (O < 45 && C >= 62) {
    cognitiveAxis = `Bạn ưu tiên phương pháp ra quyết định thực chứng, tuần tự và dựa trên tiền lệ đã được kiểm nghiệm (Tận tâm ${C}%, ${formatFacetCite('C6_Cautiousness', c6)}). Bạn ít bị lung lạc bởi các lời hứa hẹn trừu tượng mà luôn hỏi về con số cụ thể, nguồn lực thực tế và rủi ro vận hành.`;
  } else if (O < 45 && C < 45) {
    cognitiveAxis = `Bạn ra quyết định theo hướng thực tế ứng biến nhanh (pragmatic agility): tập trung giải quyết bài toán trước mắt bằng cách tiếp cận gọn nhẹ nhất thay vì tốn quá nhiều thời gian cho lý thuyết dài dòng hay thủ tục rườm rà.`;
  } else {
    cognitiveAxis = `Bạn kết hợp cân bằng giữa trực giác thực tế và sự cân nhắc có chừng mực (Sẵn sàng trải nghiệm ${O}%, Tận tâm ${C}%), biết mở rộng phương án khi bài toán mới lạ nhưng vẫn bám sát hiệu quả đầu ra với ${formatFacetCite('C6_Cautiousness', c6)}.`;
  }

  let riskAndValueAxis = '';
  if (A >= 64 && N >= 60) {
    riskAndValueAxis = ` Khi đứng trước lựa chọn khó, bạn đặc biệt cân nhắc hệ quả lên con người (Dễ chịu ${A}%) đồng thời dự phòng kỹ các kịch bản rủi ro xấu (Nhạy cảm tâm lý ${N}%) — điều này giúp quyết định giàu tính nhân văn và an toàn, nhưng đôi khi khiến bạn trăn trở lâu nếu phương án tối ưu buộc phải làm mất lòng một ai đó.`;
  } else if (A < 42 && N < 42) {
    riskAndValueAxis = ` Nhờ cái đầu lạnh ổn định (Nhạy cảm tâm lý ${N}%) và tư duy khách quan tách bạch tình cảm (Dễ chịu ${A}%), bạn có khả năng đưa ra những quyết định tái cấu trúc, cắt lỗ hoặc đàm phán khó khăn dưới áp lực cao mà không bị cảm tính làm chệch hướng.`;
  } else if (A >= 64) {
    riskAndValueAxis = ` Hệ giá trị nhân văn (Dễ chịu ${A}%) giữ vai trò bộ lọc đạo đức quan trọng: bạn luôn tìm kiếm phương án cùng thắng (win-win) để bảo toàn niềm tin dài hạn của tập thể song song với hiệu quả công việc.`;
  } else if (N >= 62) {
    riskAndValueAxis = ` Hệ thống cảnh báo sớm nhạy bén (Nhạy cảm tâm lý ${N}%) khiến bạn luôn tự đặt câu hỏi "Điều gì có thể sai sót?" trước mỗi bước ngoặt — một lợi thế lớn trong quản trị rủi ro nếu bạn đặt giới hạn thời gian rõ ràng để không rơi vào tê liệt phân tích.`;
  } else {
    riskAndValueAxis = ` Tâm thế ổn định vừa phải (Nhạy cảm tâm lý ${N}%) cùng ranh giới hợp tác thực tế (Dễ chịu ${A}%) giúp bạn giữ nhịp cân nhắc tỉnh táo giữa lợi ích công việc và sự đồng thuận chung.`;
  }

  const decisionMakingStyle = `${cognitiveAxis}${riskAndValueAxis}`;

  // Communication & Conflict Style (E × A × N + E3_Assertiveness / A4_Cooperation / N2_Anger)
  const e3 = facetPct.E3_Assertiveness;
  const a4 = facetPct.A4_Cooperation;
  const n2 = facetPct.N2_Anger;
  const n4 = facetPct.N4_SelfConsciousness;

  let commBase = '';
  if (E >= 60 && A < 45) {
    commBase = `Trong giao tiếp hàng ngày lẫn khi bất đồng, bạn thể hiện phong cách "Trực diện & Đấu lý Sắc bén" (Hướng ngoại ${E}%, ${formatFacetCite('E3_Assertiveness', e3)}, ${formatFacetCite('A4_Cooperation', a4)}). Bạn nói thẳng vào trọng tâm, không ngại va chạm quan điểm để tìm ra sự thật hoặc đẩy nhanh tiến độ, tạo sự minh bạch cao nhưng đôi khi khiến người nhạy cảm cảm thấy bị áp đảo.`;
  } else if (E >= 60 && A >= 60) {
    commBase = `Bạn sở hữu phong cách giao tiếp "Chủ động Kết nối & Thương lượng Cầu thị" (Hướng ngoại ${E}%, Dễ chịu ${A}%). Bạn sẵn sàng lên tiếng định hướng (${formatFacetCite('E3_Assertiveness', e3)}) nhưng luôn bọc lập luận trong sự tôn trọng và thiện chí hợp tác (${formatFacetCite('A4_Cooperation', a4)}), nhờ đó hóa giải xung đột bằng đối thoại cởi mở.`;
  } else if (E < 45 && A >= 60) {
    commBase = `Bạn mang phong cách giao tiếp "Điềm đạm Lắng nghe & Giữ Hòa khí" (Hướng ngoại ${E}%, Dễ chịu ${A}%). Bạn trao đổi sâu sắc trong không gian một-đối-một và ưu tiên nhượng bộ hợp lý (${formatFacetCite('A4_Cooperation', a4)}); tuy nhiên, khi xảy ra xung đột gay gắt, bạn dễ chọn cách im lặng chịu thiệt hoặc kìm nén bất đồng vào bên trong để tránh căng thẳng bề mặt.`;
  } else if (E < 45 && A < 45) {
    commBase = `Bạn giao tiếp theo hướng "Cô đọng Lý tính & Độc lập Ranh giới" (Hướng ngoại ${E}%, Dễ chịu ${A}%). Bạn kiệm lời xã giao, chỉ phát biểu khi có dữ kiện xác đáng và giữ lập trường rất vững khi bất đồng (${formatFacetCite('A4_Cooperation', a4)}), chuộng giải quyết mâu thuẫn bằng văn bản, số liệu hoặc nguyên tắc rõ ràng hơn là tranh cãi cảm xúc.`;
  } else {
    commBase = `Bạn duy trì phong cách giao tiếp "Linh hoạt Chừng mực" (Hướng ngoại ${E}%, Dễ chịu ${A}%): biết lắng nghe trước khi nêu chính kiến (${formatFacetCite('E3_Assertiveness', e3)}) và ưu tiên giải quyết bất đồng trên tinh thần tôn trọng lẫn nhau (${formatFacetCite('A4_Cooperation', a4)}) mà không đánh mất ranh giới cốt lõi.`;
  }

  let conflictStressMod = '';
  if (n2 >= 65) {
    conflictStressMod = ` Lưu ý rằng khi bị cản trở vô lý hoặc gặp sự thiếu trách nhiệm, chỉ số ${formatFacetCite('N2_Anger', n2)} có thể khiến giọng điệu của bạn trở nên gay gắt nhanh hơn dự định; một khoảng dừng ngắn trước khi phản hồi sẽ bảo vệ uy tín của bạn rất tốt.`;
  } else if (n4 >= 65) {
    conflictStressMod = ` Bên cạnh đó, ${formatFacetCite('N4_SelfConsciousness', n4)} khiến bạn khá nhạy cảm với dư âm phán xét sau tranh luận, dễ suy nghĩ lại nhiều lần về câu chữ mình đã nói.`;
  } else if (N <= 35) {
    conflictStressMod = ` Điểm cộng lớn là nền tảng tâm lý vững vàng (Nhạy cảm tâm lý ${N}%) giúp bạn không để xung đột công việc leo thang thành hiềm khích cá nhân và phục hồi sự bình tĩnh rất nhanh.`;
  } else {
    conflictStressMod = ` Khi áp lực tăng cao, bạn vẫn giữ được khả năng tự điều chỉnh tương đối ổn định miễn là cuộc trao đổi tập trung vào giải pháp thay vì công kích cá nhân.`;
  }

  const communicationConflictStyle = `${commBase}${conflictStressMod}`;

  return {
    id: baseArch.id,
    name: title,
    subtitleEn: baseArch.subtitleEn,
    badge,
    dominantDomains: [primary, secondary],
    coreStyle,
    decisionMakingStyle,
    communicationConflictStyle
  };
}

// ============================================================================
// ENGINE 2: INTERNAL PARADOX & BLIND-SPOT DETECTOR
// ============================================================================

function detectInternalParadoxes(domainPct, facetPct) {
  const candidates = [];

  // 1. High Openness / Imagination + Low Self-Discipline
  {
    const openPeak = Math.max(domainPct.O, facetPct.O1_Imagination, facetPct.O4_Adventurousness);
    const openKey =
      facetPct.O1_Imagination >= facetPct.O4_Adventurousness ? 'O1_Imagination' : 'O4_Adventurousness';
    const disc = facetPct.C5_SelfDiscipline;
    if (openPeak >= 58 && disc <= 46) {
      candidates.push({
        id: 'vision_vs_discipline',
        score: (openPeak - 50) + (50 - disc) * 1.15,
        title: 'Nghịch lý Ý tưởng Bùng nổ × Đứt quãng Thực thi',
        involvedFacets: [
          { key: openKey, nameVi: getFacetNameVi(openKey), percentile: facetPct[openKey], role: 'Kích hoạt mở mới' },
          { key: 'C5_SelfDiscipline', nameVi: getFacetNameVi('C5_SelfDiscipline'), percentile: disc, role: 'Phanh duy trì' }
        ],
        explanation: `Não bộ của bạn liên tục được kích thích bởi những ý tưởng và hướng đi mới mẻ (Sẵn sàng trải nghiệm ${domainPct.O}%, ${formatFacetCite(openKey, facetPct[openKey])}), nhưng nguồn pin duy trì việc lặp lại đều đặn lại khá mỏng (${formatFacetCite('C5_SelfDiscipline', disc)}). Hệ quả tâm lý là bạn rất hào hứng ở 20% giai đoạn khởi đầu sáng tạo nhưng dễ chán nản, trì hoãn ở 80% chặng đường đóng gói hoàn thiện.`,
        reframeTip:
          'Tách bạch khâu "phát kiến" và "vận hành": đóng khung dự án thành các chặng chạy nước rút ngắn 1–2 tuần hoặc bắt cặp với một người đồng hành mạnh về quy trình.'
      });
    }
  }

  // 2. High Achievement Striving + High Anxiety / Vulnerability
  {
    const ach = facetPct.C4_AchievementStriving;
    const stressKey = facetPct.N1_Anxiety >= facetPct.N6_Vulnerability ? 'N1_Anxiety' : 'N6_Vulnerability';
    const stressVal = facetPct[stressKey];
    if (ach >= 58 && stressVal >= 58) {
      candidates.push({
        id: 'ambition_vs_anxiety',
        score: (ach - 50) + (stressVal - 50) * 1.15,
        title: 'Nghịch lý Khát vọng Đỉnh cao × Hệ Thần kinh Luôn Căng dây',
        involvedFacets: [
          { key: 'C4_AchievementStriving', nameVi: getFacetNameVi('C4_AchievementStriving'), percentile: ach, role: 'Chân ga tham vọng' },
          { key: stressKey, nameVi: getFacetNameVi(stressKey), percentile: stressVal, role: 'Áp lực cảnh giác' }
        ],
        explanation: `Bạn vừa tự đặt ra những cột mốc thành tích khắt khe (${formatFacetCite('C4_AchievementStriving', ach)}) vừa sở hữu hệ thống báo động cảm xúc rất nhạy trước rủi ro sai sót (${formatFacetCite(stressKey, stressVal)}). Sự kết hợp này tạo ra động cơ đẩy hiệu suất rất mạnh trong ngắn hạn, nhưng khiến tâm trí bạn hiếm khi thực sự được phép nghỉ ngơi vì nỗi sợ "chưa đủ tốt", tiềm ẩn nguy cơ kiệt sức ngầm (high-functioning burnout).`,
        reframeTip:
          'Định nghĩa rõ ngưỡng "Hoàn thành xuất sắc vừa đủ (85%)" cho các việc thường nhật và tách giá trị bản thân ra khỏi biến động kết quả ngắn hạn.'
      });
    }
  }

  // 3. High Assertiveness + Low Cooperation
  {
    const assert = facetPct.E3_Assertiveness;
    const coop = facetPct.A4_Cooperation;
    if (assert >= 58 && coop <= 45) {
      candidates.push({
        id: 'assertiveness_vs_cooperation',
        score: (assert - 50) + (50 - coop) * 1.15,
        title: 'Nghịch lý Bản lĩnh Cầm trịch × Ngưỡng Nhượng bộ Thấp',
        involvedFacets: [
          { key: 'E3_Assertiveness', nameVi: getFacetNameVi('E3_Assertiveness'), percentile: assert, role: 'Lực đẩy dẫn dắt' },
          { key: 'A4_Cooperation', nameVi: getFacetNameVi('A4_Cooperation'), percentile: coop, role: 'Độ mở nhượng bộ' }
        ],
        explanation: `Bạn có xu hướng tự nhiên bước lên cầm lái quyết liệt (${formatFacetCite('E3_Assertiveness', assert)}) và sẵn sàng tranh luận thẳng thắn không né tránh (${formatFacetCite('A4_Cooperation', coop)}). Điểm mù nằm ở chỗ tốc độ và cường độ lập luận của bạn đôi khi vô tình dập tắt các tín hiệu cảnh báo sớm từ những đồng sự trầm tính, khiến họ chọn im lặng tuân thủ bề mặt thay vì đóng góp góc nhìn phản biện quý giá.`,
        reframeTip:
          'Áp dụng quy tắc "Người nói sau cùng": trong cuộc họp, hãy chủ động hỏi ý kiến 2 người ít nói nhất trước khi bạn chốt quan điểm định hướng.'
      });
    }
  }

  // 4. High Sympathy / Altruism + Low Self-Efficacy
  {
    const careKey = facetPct.A6_Sympathy >= facetPct.A3_Altruism ? 'A6_Sympathy' : 'A3_Altruism';
    const careVal = facetPct[careKey];
    const eff = facetPct.C1_SelfEfficacy;
    if (careVal >= 58 && eff <= 46) {
      candidates.push({
        id: 'sympathy_vs_efficacy',
        score: (careVal - 50) + (50 - eff) * 1.15,
        title: 'Nghịch lý Trái tim Thấu cảm × Hoài nghi Nội lực Cá nhân',
        involvedFacets: [
          { key: careKey, nameVi: getFacetNameVi(careKey), percentile: careVal, role: 'Thấu cảm hướng ngoại' },
          { key: 'C1_SelfEfficacy', nameVi: getFacetNameVi('C1_SelfEfficacy'), percentile: eff, role: 'Niềm tin năng lực' }
        ],
        explanation: `Bạn rất nhạy cảm trước khó khăn của người xung quanh và luôn muốn sẻ chia nâng đỡ (${formatFacetCite(careKey, careVal)}), nhưng lại hay tự nghi ngờ khả năng xử lý bài toán lớn của chính mình (${formatFacetCite('C1_SelfEfficacy', eff)}). Sự lệch pha này dễ khiến bạn nhận gánh cảm xúc thay người khác trong tâm thế lo âu bất lực, hoặc dồn hết năng lượng hỗ trợ tập thể mà chần chừ trước cơ hội thăng tiến riêng.`,
        reframeTip:
          'Lập nhật ký bằng chứng năng lực (ghi lại 3 việc khó bạn đã giải quyết xong mỗi tuần) và chỉ nhận hỗ trợ người khác trong phạm vi nguồn lực bạn thực sự kiểm soát.'
      });
    }
  }

  // 5. High Excitement Seeking + Low Cautiousness
  {
    const exc = facetPct.E5_ExcitementSeeking;
    const caut = facetPct.C6_Cautiousness;
    if (exc >= 58 && caut <= 45) {
      candidates.push({
        id: 'excitement_vs_cautiousness',
        score: (exc - 50) + (50 - caut) * 1.15,
        title: 'Nghịch lý Ưa Cảm giác Mạnh × Bộ Phanh Rà soát Mỏng',
        involvedFacets: [
          { key: 'E5_ExcitementSeeking', nameVi: getFacetNameVi('E5_ExcitementSeeking'), percentile: exc, role: 'Xung lực mạo hiểm' },
          { key: 'C6_Cautiousness', nameVi: getFacetNameVi('C6_Cautiousness'), percentile: caut, role: 'Kiểm chứng hậu quả' }
        ],
        explanation: `Sự kịch tính và cơ hội tốc độ cao kích hoạt mạnh mẽ năng lượng của bạn (${formatFacetCite('E5_ExcitementSeeking', exc)}), trong khi thói quen dừng lại đọc kỹ rủi ro chi tiết lại thấp (${formatFacetCite('C6_Cautiousness', caut)}). Bạn có lợi thế chớp thời cơ cực nhanh nơi người khác còn do dự, nhưng dễ phải trả học phí đắt cho các điều khoản ràng buộc ngầm hoặc quyết định tài chính – sự nghiệp bốc đồng.`,
        reframeTip:
          'Thiết lập quy tắc "Độ trễ 24 giờ": với mọi cam kết tài chính, hợp đồng hoặc bước ngoặt lớn, bắt buộc ngủ qua một đêm và viết ra 3 rủi ro xấu nhất trước khi ký.'
      });
    }
  }

  // 6. High Dutifulness + High Cooperation + Low Assertiveness (Over-commitment trap)
  {
    const duty = facetPct.C3_Dutifulness;
    const coop = facetPct.A4_Cooperation;
    const assert = facetPct.E3_Assertiveness;
    if (duty >= 60 && coop >= 60 && assert <= 46) {
      candidates.push({
        id: 'dutiful_pleaser_trap',
        score: (duty - 50) * 0.7 + (coop - 50) * 0.7 + (50 - assert),
        title: 'Nghịch lý Giữ Chữ Tín Tuyệt đối × Khó Cất Lời Từ chối',
        involvedFacets: [
          { key: 'C3_Dutifulness', nameVi: getFacetNameVi('C3_Dutifulness'), percentile: duty, role: 'Trách nhiệm cam kết' },
          { key: 'E3_Assertiveness', nameVi: getFacetNameVi('E3_Assertiveness'), percentile: assert, role: 'Khẳng định ranh giới' }
        ],
        explanation: `Vì rất ngại làm mất hòa khí (${formatFacetCite('A4_Cooperation', coop)}) và ít khi lên tiếng đẩy lùi yêu cầu (${formatFacetCite('E3_Assertiveness', assert)}), bạn dễ gật đầu nhận thêm việc của người khác; sau đó chính tinh thần trách nhiệm cao (${formatFacetCite('C3_Dutifulness', duty)}) lại buộc bạn phải thức khuya gồng gánh làm cho tròn chữ tín.`,
        reframeTip:
          'Xem lời từ chối rõ ràng từ đầu là cách bảo vệ chữ tín cao nhất: thay vì nói "Để mình cố", hãy phản hồi "Mình có thể nhận việc X nếu lùi hạn việc Y sang thứ Năm".'
      });
    }
  }

  // 7. High Orderliness + High Anger (Rigidity frustration)
  {
    const ord = facetPct.C2_Orderliness;
    const anger = facetPct.N2_Anger;
    if (ord >= 60 && anger >= 58) {
      candidates.push({
        id: 'order_vs_anger',
        score: (ord - 50) + (anger - 50) * 1.1,
        title: 'Nghịch lý Chuẩn mực Trật tự Cao × Ngưỡng Bức bối Nhanh',
        involvedFacets: [
          { key: 'C2_Orderliness', nameVi: getFacetNameVi('C2_Orderliness'), percentile: ord, role: 'Khuôn mẫu hệ thống' },
          { key: 'N2_Anger', nameVi: getFacetNameVi('N2_Anger'), percentile: anger, role: 'Phản ứng bực dọc' }
        ],
        explanation: `Bạn vận hành hiệu quả nhất khi mọi thứ ngăn nắp, đúng quy chuẩn (${formatFacetCite('C2_Orderliness', ord)}), nhưng lại dễ bùng lên cảm giác bức bối khi gặp sự lộn xộn hoặc chậm trễ từ ngoại cảnh (${formatFacetCite('N2_Anger', anger)}). Trong môi trường làm việc nhóm đa phong cách, điều này dễ khiến bạn ôm đồm tự làm hết vì thấy người khác làm không vừa mắt.`,
        reframeTip:
          'Phân tách "Chuẩn đầu ra bắt buộc" với "Cách làm cá nhân": miễn đồng nghiệp đạt đúng kết quả cuối cùng, hãy cho phép họ linh hoạt phương pháp thực hiện.'
      });
    }
  }

  // 8. High Intellect/Adventurousness + High Anxiety/Cautiousness (Push-pull hesitation)
  {
    const explore = Math.max(facetPct.O4_Adventurousness, facetPct.O6_Liberalism);
    const expKey = facetPct.O4_Adventurousness >= facetPct.O6_Liberalism ? 'O4_Adventurousness' : 'O6_Liberalism';
    const brake = Math.max(facetPct.N1_Anxiety, facetPct.C6_Cautiousness);
    const brakeKey = facetPct.N1_Anxiety >= facetPct.C6_Cautiousness ? 'N1_Anxiety' : 'C6_Cautiousness';
    if (explore >= 60 && brake >= 64) {
      candidates.push({
        id: 'curiosity_vs_caution_brake',
        score: (explore - 50) * 0.9 + (brake - 50),
        title: 'Nghịch lý Vừa Khao khát Đổi mới × Vừa Đạp Phanh Cảnh giác',
        involvedFacets: [
          { key: expKey, nameVi: getFacetNameVi(expKey), percentile: explore, role: 'Khát khao bước ra mới' },
          { key: brakeKey, nameVi: getFacetNameVi(brakeKey), percentile: brake, role: 'Cơ chế phòng vệ rủi ro' }
        ],
        explanation: `Tâm trí bạn luôn bị cuốn hút bởi những chân trời mới và cách làm đột phá (${formatFacetCite(expKey, explore)}), nhưng ngay khi chuẩn bị bước chân đi thì hệ thống kiểm soát an toàn (${formatFacetCite(brakeKey, brake)}) lại dựng lên hàng loạt kịch bản bất trắc, tạo ra sự giằng co nội tâm tốn nhiều năng lượng.`,
        reframeTip:
          'Thay thế quyết định "Tất cả hoặc không có gì" bằng các thử nghiệm nhỏ chi phí thấp (low-stakes experiments) có giới hạn thiệt hại tối đa định trước.'
      });
    }
  }

  // 9. High Emotionality + Low Friendliness/Gregariousness (Hidden inner ocean)
  {
    const emo = facetPct.O3_Emotionality;
    const socKey = facetPct.E2_Gregariousness <= facetPct.E1_Friendliness ? 'E2_Gregariousness' : 'E1_Friendliness';
    const soc = facetPct[socKey];
    if (emo >= 62 && soc <= 42) {
      candidates.push({
        id: 'deep_emotion_reserved_shell',
        score: (emo - 50) + (50 - soc),
        title: 'Nghịch lý Nội tâm Giàu Sóng ngầm × Vỏ bọc Kín đáo Kiệm lời',
        involvedFacets: [
          { key: 'O3_Emotionality', nameVi: getFacetNameVi('O3_Emotionality'), percentile: emo, role: 'Độ nhạy cảm nhận' },
          { key: socKey, nameVi: getFacetNameVi(socKey), percentile: soc, role: 'Mức bộc lộ xã hội' }
        ],
        explanation: `Bên trong bạn cảm nhận cực kỳ tinh tế và sâu sắc mọi biến chuyển tình cảm (${formatFacetCite('O3_Emotionality', emo)}), nhưng ra bên ngoài bạn lại giữ khoảng cách dè dặt, ít phô bày cảm xúc trước đám đông (${formatFacetCite(socKey, soc)}). Người mới quen dễ lầm tưởng bạn lạnh lùng hoặc không bận tâm, dẫn đến khoảng cách hiểu lầm không đáng có.`,
        reframeTip:
          'Chủ động phát tín hiệu ngắn gọn bằng lời nói hoặc tin nhắn với đồng sự/người thân để họ hiểu sự im lặng của bạn là không gian suy ngẫm chứ không phải sự xa cách.'
      });
    }
  }

  // 10. Low Trust + High Cooperation (Polite guardedness)
  {
    const trust = facetPct.A1_Trust;
    const coop = facetPct.A4_Cooperation;
    if (trust <= 42 && coop >= 60) {
      candidates.push({
        id: 'low_trust_high_cooperation',
        score: (50 - trust) + (coop - 50),
        title: 'Nghịch lý Hòa nhã Bề mặt × Phòng vệ Niềm tin Ngầm',
        involvedFacets: [
          { key: 'A4_Cooperation', nameVi: getFacetNameVi('A4_Cooperation'), percentile: coop, role: 'Ứng xử ôn hòa' },
          { key: 'A1_Trust', nameVi: getFacetNameVi('A1_Trust'), percentile: trust, role: 'Hoài nghi động cơ' }
        ],
        explanation: `Trong giao tiếp bạn luôn cư xử lịch thiệp, nhường nhịn để giữ hòa khí (${formatFacetCite('A4_Cooperation', coop)}), nhưng sâu bên trong lại cảnh giác cao và khó tin tưởng trọn vẹn vào thiện chí hay năng lực người khác (${formatFacetCite('A1_Trust', trust)}). Điều này khiến bạn hiếm khi cãi vã nhưng lại âm thầm giữ khoảng cách hoặc tự gánh việc vì khó ủy quyền.`,
        reframeTip:
          'Trao niềm tin theo từng nấc kiểm chứng nhỏ kèm kỳ vọng minh bạch thay vì giữ hoài nghi im lặng kéo dài.'
      });
    }
  }

  // 11. Low Self-Discipline + High Depression/Self-Consciousness (Procrastination-guilt loop)
  {
    const disc = facetPct.C5_SelfDiscipline;
    const guiltKey = facetPct.N3_Depression >= facetPct.N4_SelfConsciousness ? 'N3_Depression' : 'N4_SelfConsciousness';
    const guilt = facetPct[guiltKey];
    if (disc <= 44 && guilt >= 58) {
      candidates.push({
        id: 'procrastination_guilt_loop',
        score: (50 - disc) + (guilt - 50) * 1.1,
        title: 'Vòng lặp Trì hoãn Khởi động × Tự Phê bình Nặng nề',
        involvedFacets: [
          { key: 'C5_SelfDiscipline', nameVi: getFacetNameVi('C5_SelfDiscipline'), percentile: disc, role: 'Độ ì khởi động' },
          { key: guiltKey, nameVi: getFacetNameVi(guiltKey), percentile: guilt, role: 'Tự trách nội tâm' }
        ],
        explanation: `Khi gặp đầu việc lớn hoặc mơ hồ, độ ì khởi động (${formatFacetCite('C5_SelfDiscipline', disc)}) khiến bạn chần chừ chưa bắt tay ngay; thế nhưng thay vì thư giãn, ${formatFacetCite(guiltKey, guilt)} lại kích hoạt cảm giác áy náy, tự trách bản thân — chính cảm xúc nặng nề đó càng làm cạn năng lượng bắt đầu, tạo thành vòng xoắn trì hoãn vì quá tải cảm xúc.`,
        reframeTip:
          'Hạ chuẩn khởi động xuống mức siêu nhỏ ("chỉ mở tài liệu làm đúng 5 phút") và thực hành lòng trắc ẩn tự thân thay vì tự mắng mình khi chậm tiến độ.'
      });
    }
  }

  // 12. High Self-Efficacy + Very Low Anxiety & Low Cautiousness (Overconfidence blind spot)
  {
    const eff = facetPct.C1_SelfEfficacy;
    const anx = facetPct.N1_Anxiety;
    const caut = facetPct.C6_Cautiousness;
    if (eff >= 64 && anx <= 38 && caut <= 46) {
      candidates.push({
        id: 'calm_overconfidence_blindspot',
        score: (eff - 50) + (50 - anx) * 0.7 + (50 - caut) * 0.7,
        title: 'Điểm mù Tự tin Bản lĩnh Cao × Đánh giá Thấp Rủi ro Tích tụ',
        involvedFacets: [
          { key: 'C1_SelfEfficacy', nameVi: getFacetNameVi('C1_SelfEfficacy'), percentile: eff, role: 'Tự tin làm chủ' },
          { key: 'N1_Anxiety', nameVi: getFacetNameVi('N1_Anxiety'), percentile: anx, role: 'Độ nhạy cảnh báo' }
        ],
        explanation: `Sự vững vàng tâm lý (${formatFacetCite('N1_Anxiety', anx)}) cộng hưởng với niềm tin năng lực cao (${formatFacetCite('C1_SelfEfficacy', eff)}) giúp bạn cực kỳ bình tĩnh giữa tâm bão; tuy nhiên khi đi cùng ${formatFacetCite('C6_Cautiousness', caut)}, bạn có thể chủ quan cho rằng "đến đâu xử lý đến đó", bỏ lỡ thời điểm vàng để phòng ngừa rủi ro hệ thống từ sớm.`,
        reframeTip:
          'Chủ động mời một đồng nghiệp có tính cẩn trọng cao đóng vai "Người phản biện kịch bản xấu" (Red Team) trước khi phê duyệt kế hoạch lớn.'
      });
    }
  }

  // 13. High Gregariousness/Cheerfulness + High Immoderation (Impulse drain)
  {
    const soc = Math.max(facetPct.E2_Gregariousness, facetPct.E6_Cheerfulness);
    const socKey = facetPct.E2_Gregariousness >= facetPct.E6_Cheerfulness ? 'E2_Gregariousness' : 'E6_Cheerfulness';
    const immod = facetPct.N5_Immoderation;
    if (soc >= 60 && immod >= 58) {
      candidates.push({
        id: 'social_spark_vs_immoderation',
        score: (soc - 50) + (immod - 50) * 1.05,
        title: 'Nghịch lý Hứng khởi Giao lưu × Khó Phanh Ham muốn Tức thời',
        involvedFacets: [
          { key: socKey, nameVi: getFacetNameVi(socKey), percentile: soc, role: 'Hưng phấn xã hội' },
          { key: 'N5_Immoderation', nameVi: getFacetNameVi('N5_Immoderation'), percentile: immod, role: 'Xung động ngắn hạn' }
        ],
        explanation: `Nguồn năng lượng vui vẻ, thích hòa mình vào tập thể (${formatFacetCite(socKey, soc)}) khi đi kèm ${formatFacetCite('N5_Immoderation', immod)} khiến bạn rất dễ bị cuốn quá đà vào các cuộc vui, mua sắm ngẫu hứng hoặc thức khuya giải trí bù đắp sau giờ làm, làm xáo trộn nhịp sinh học và mục tiêu dài hạn.`,
        reframeTip:
          'Thiết lập sẵn "Rào chắn mặc định" (giới hạn ngân sách tự động, giờ rời buổi tiệc cố định) từ lúc tâm trí còn tỉnh táo trước khi bước vào môi trường nhiều kích thích.'
      });
    }
  }

  // Sort detected paradoxes by tension score descending
  candidates.sort((a, b) => b.score - a.score);

  // Ensure we always return 2–3 meaningful, concrete psychological tensions even for uniform/extreme-flat profiles
  if (candidates.length < 2) {
    const allFacetEntries = Object.entries(facetPct).sort((a, b) => b[1] - a[1]);
    const highest = allFacetEntries[0];
    const secondHighest = allFacetEntries[1];
    const lowest = allFacetEntries[allFacetEntries.length - 1];
    const secondLowest = allFacetEntries[allFacetEntries.length - 2];
    const spread = highest[1] - lowest[1];

    if (spread >= 12) {
      candidates.push({
        id: 'peak_trough_asymmetry',
        score: spread,
        title: `Độ chênh Nội tại giữa ${getFacetNameVi(highest[0])} & ${getFacetNameVi(lowest[0])}`,
        involvedFacets: [
          { key: highest[0], nameVi: getFacetNameVi(highest[0]), percentile: highest[1], role: 'Mũi nhọn nổi trội' },
          { key: lowest[0], nameVi: getFacetNameVi(lowest[0]), percentile: lowest[1], role: 'Vùng tiết chế thấp' }
        ],
        explanation: `Trong bức tranh 30 khía cạnh của bạn, khoảng cách lớn nhất nằm giữa xu hướng phát huy mạnh ${formatFacetCite(highest[0], highest[1])} và xu hướng tiết chế thấp ở ${formatFacetCite(lowest[0], lowest[1])}. Khi gặp tình huống thuận lợi, mũi nhọn đầu tạo ra lợi thế rõ rệt; nhưng dưới áp lực trái sở trường, sự thiếu hụt ở cực còn lại dễ trở thành nút thắt làm giảm hiệu quả tổng thể.`,
        reframeTip: `Tận dụng tối đa ${getFacetNameVi(highest[0])} làm đòn bẩy chính trong công việc, đồng thời xây dựng bảng kiểm (checklist) hỗ trợ ngoài để bù đắp cho ${getFacetNameVi(lowest[0])}.`
      });
    }

    if (candidates.length < 2 && highest[1] <= 35) {
      candidates.push({
        id: 'stoic_detachment_vs_drive',
        score: 20,
        title: 'Nghịch lý Tâm thế Siêu Điềm tĩnh × Thiếu Xung lực Tự Tạo Đột phá',
        involvedFacets: [
          { key: 'N1_Anxiety', nameVi: getFacetNameVi('N1_Anxiety'), percentile: facetPct.N1_Anxiety, role: 'Bình thản trước áp lực' },
          { key: 'C4_AchievementStriving', nameVi: getFacetNameVi('C4_AchievementStriving'), percentile: facetPct.C4_AchievementStriving, role: 'Động lực bứt phá' }
        ],
        explanation: `Sự kết hợp giữa mức lo âu rất thấp (${formatFacetCite('N1_Anxiety', facetPct.N1_Anxiety)}) và mức khát vọng cạnh tranh tiết chế (${formatFacetCite('C4_AchievementStriving', facetPct.C4_AchievementStriving)}) giúp bạn miễn nhiễm trước áp lực ganh đua độc hại, nhưng đồng thời dễ dẫn đến trạng thái "đủ dùng an toàn" — thiếu lực đẩy nội tại để tự bứt khỏi vùng thoải mái khi không có yêu cầu bắt buộc từ bên ngoài.`,
        reframeTip:
          'Thiết lập các cam kết định kỳ với một người đồng hành hoặc cột mốc ngoại vi rõ ràng để duy trì đà phát triển dài hạn.'
      });
    }

    if (candidates.length < 2) {
      candidates.push({
        id: 'adaptive_middle_dilemma',
        score: 15,
        title: 'Điểm mù Đa năng Trung dung: Tốn Năng lượng Cân nhắc Hai Cực',
        involvedFacets: [
          { key: secondHighest[0], nameVi: getFacetNameVi(secondHighest[0]), percentile: secondHighest[1], role: 'Xu hướng nhỉnh hơn' },
          { key: secondLowest[0], nameVi: getFacetNameVi(secondLowest[0]), percentile: secondLowest[1], role: 'Đối trọng cân bằng' }
        ],
        explanation: `Hồ sơ của bạn phân bổ khá cân bằng (như ${formatFacetCite(secondHighest[0], secondHighest[1])} đối trọng cùng ${formatFacetCite(secondLowest[0], secondLowest[1])}). Ưu thế lớn là khả năng thích nghi mềm dẻo với nhiều kiểu môi trường, nhưng điểm mù tinh tế là bạn dễ nhận thấy lý lẽ hợp lý ở cả hai chiều đối lập, dẫn đến mất thêm thời gian chọn hướng đi dứt khoát.`,
        reframeTip:
          'Chủ động chọn trước 1–2 nguyên tắc ưu tiên cốt lõi cho từng giai đoạn sự nghiệp để ra quyết định dứt khoát thay vì cố gắng dung hòa mọi biến số cùng lúc.'
      });
    }

    if (candidates.length < 2) {
      candidates.push({
        id: 'autonomy_vs_visibility_gap',
        score: 12,
        title: 'Điểm mù Tự chủ Độc lập × Độ Nhận diện Giá trị Trước Tập thể',
        involvedFacets: [
          { key: 'E3_Assertiveness', nameVi: getFacetNameVi('E3_Assertiveness'), percentile: facetPct.E3_Assertiveness, role: 'Mức lên tiếng dẫn dắt' },
          { key: 'A5_Modesty', nameVi: getFacetNameVi('A5_Modesty'), percentile: facetPct.A5_Modesty, role: 'Sự tiết chế thể hiện' }
        ],
        explanation: `Khi cả xu hướng chủ động cầm trịch (${formatFacetCite('E3_Assertiveness', facetPct.E3_Assertiveness)}) lẫn nhu cầu phô bày cá nhân (${formatFacetCite('A5_Modesty', facetPct.A5_Modesty)}) đều ở ngưỡng tiết chế, những đóng góp thực chất của bạn dễ bị đánh giá thấp hơn giá trị thật trong các môi trường đề cao sự hiện diện sôi nổi.`,
        reframeTip:
          'Duy trì thói quen gửi báo cáo tóm tắt kết quả ngắn gọn theo tuần/tháng để thành quả chuyên môn tự lên tiếng một cách khách quan.'
      });
    }
  }

  return candidates.slice(0, 3).map((item) => ({
    id: item.id,
    title: item.title,
    severity: item.score >= 48 ? 'Cao' : item.score >= 28 ? 'Đáng chú ý' : 'Tinh tế',
    involvedFacets: item.involvedFacets,
    explanation: item.explanation,
    reframeTip: item.reframeTip
  }));
}

// ============================================================================
// ENGINE 3: WEIGHTED CAREER MATCHER (28 CAREERS -> 60%–98% FIT INDEX)
// ============================================================================

function buildWhyFitExplanation(career, domainPct, facetPct, matchedFacets) {
  const highFacets = matchedFacets.filter((f) => f.percentile >= 60);
  const topTwoMatched = matchedFacets.slice(0, 2);

  // Identify top weighted aligned domain(s)
  const coreDomains = DOMAIN_ORDER.filter((d) => (career.domainWeights[d] || 1) >= 2)
    .map((d) => ({
      code: d,
      nameVi: getDomainNameVi(d),
      userPct: domainPct[d],
      idealPct: career.idealDomains[d],
      diff: Math.abs(domainPct[d] - career.idealDomains[d])
    }))
    .sort((a, b) => a.diff - b.diff);

  const bestDom = coreDomains[0] || {
    code: 'O',
    nameVi: getDomainNameVi('O'),
    userPct: domainPct.O,
    idealPct: career.idealDomains.O
  };

  let facetClause = '';
  if (highFacets.length >= 2) {
    facetClause = `Lợi thế cạnh tranh tự nhiên của bạn đến trực tiếp từ các khía cạnh mũi nhọn ${highFacets
      .slice(0, 3)
      .map((f) => `${f.nameVi} (${f.percentile}%)`)
      .join(', ')} — đây chính là những tố chất cốt lõi giúp bứt phá chiều sâu chuyên môn trong vai trò này.`;
  } else if (highFacets.length === 1) {
    const second = topTwoMatched[1];
    facetClause = `Điểm nổi trội ở khía cạnh ${highFacets[0].nameVi} (${highFacets[0].percentile}%)${
      second ? ` kết hợp nhịp nhàng cùng ${second.nameVi} (${second.percentile}%)` : ''
    } mang lại cho bạn đòn bẩy hành vi rất sát với đòi hỏi thực chiến của công việc.`;
  } else {
    // Fallback: also cite user's highest facet overall in the best aligned weighted domain
    const domFacets = [...(DOMAIN_INFO[bestDom.code]?.facets || [])]
      .map((fk) => ({ facet: fk, nameVi: getFacetNameVi(fk), percentile: facetPct[fk] }))
      .sort((a, b) => b.percentile - a.percentile);
    const standout = domFacets[0] || topTwoMatched[0];
    facetClause = `Sự ổn định đồng đều trên nhóm khía cạnh trọng tâm (${topTwoMatched
      .map((f) => `${f.nameVi} ${f.percentile}%`)
      .join(', ')})${
      standout && !topTwoMatched.some((x) => x.facet === standout.facet)
        ? ` cùng điểm tựa ${standout.nameVi} (${standout.percentile}%)`
        : ''
    } giúp bạn duy trì phong độ bền bỉ mà ít gặp xung đột nội tâm.`;
  }

  let domainClause = '';
  if (bestDom.code === 'N' && bestDom.userPct <= 40) {
    domainClause = `Đồng thời, nền tảng tâm lý vững vàng (${bestDom.nameVi} ${bestDom.userPct}% so với ngưỡng mục tiêu ${bestDom.idealPct}%) giúp bạn giữ sự tỉnh táo cao trước áp lực đặc thù của ngành.`;
  } else {
    domainClause = `Cấu trúc miền ${bestDom.nameVi} (${bestDom.userPct}% — rất gần ngưỡng tối ưu ${bestDom.idealPct}%) giúp bạn hòa nhập tự nhiên vào môi trường làm việc này mà không phải gồng ép trái bản chất.`;
  }

  return `${facetClause} ${domainClause}`;
}

function buildBurnoutExplanation(career, domainPct) {
  // Find the domain(s) contributing the greatest weighted friction
  const frictions = DOMAIN_ORDER.map((d) => {
    const weight = career.domainWeights[d] || 1;
    const ideal = career.idealDomains[d];
    const user = domainPct[d];
    const gap = user - ideal;
    return {
      code: d,
      nameVi: getDomainNameVi(d),
      weight,
      ideal,
      user,
      absGap: Math.abs(gap),
      weightedFriction: weight * Math.abs(gap),
      gap
    };
  }).sort((a, b) => b.weightedFriction - a.weightedFriction);

  const topFriction = frictions[0];
  const secondFriction = frictions[1];

  let mismatchDetail = '';
  if (topFriction.code === 'N' && topFriction.gap > 15) {
    mismatchDetail = `Độ nhạy cảm cảm xúc của bạn (${topFriction.nameVi} ${topFriction.user}%) cao hơn đáng kể so với ngưỡng chịu tải lý tưởng của vị trí này (${topFriction.ideal}%), khiến áp lực dồn dập dễ bào mòn hệ thần kinh.`;
  } else if (topFriction.gap < -15) {
    mismatchDetail = `Vai trò này đòi hỏi mức ${topFriction.nameVi} rất cao (mục tiêu ${topFriction.ideal}%) trong khi xu hướng tự nhiên của bạn ở mức ${topFriction.user}%, buộc bạn phải liên tục "đóng vai" tiêu hao nhiều năng lượng tâm lý.`;
  } else if (topFriction.gap > 15) {
    mismatchDetail = `Xu hướng ${topFriction.nameVi} mạnh của bạn (${topFriction.user}%) dễ cảm thấy bị gò bó hoặc lệch pha lớn so với khuôn khổ chuẩn của vị trí này (mục tiêu ${topFriction.ideal}%).`;
  } else {
    mismatchDetail = `Độ lệch tổng hợp trên các trục trọng tâm như ${topFriction.nameVi} (${topFriction.user}% vs mục tiêu ${topFriction.ideal}%) và ${secondFriction.nameVi} (${secondFriction.user}% vs ${secondFriction.ideal}%) tạo ra lực ma sát dài hạn.`;
  }

  return `${mismatchDetail} Cảnh báo thực tế: ${career.burnoutWarning}`;
}

function matchCareers(careerProfiles, domainPct, facetPct) {
  const scoredRaw = careerProfiles.map((career) => {
    let weightSum = 0;
    let weightedAbsSum = 0;
    let weightedSqSum = 0;

    for (const d of DOMAIN_ORDER) {
      const w = Number(career.domainWeights?.[d] ?? 1);
      const ideal = Number(career.idealDomains?.[d] ?? 50);
      const user = domainPct[d];
      let diff = Math.abs(user - ideal);

      // Asymmetric adjustment on Neuroticism: being slightly calmer than a low-N target is beneficial,
      // whereas exceeding a low-N stress threshold carries full weight.
      if (d === 'N' && user < ideal && ideal <= 36) {
        diff *= 0.45;
      }

      weightSum += w;
      weightedAbsSum += w * diff;
      weightedSqSum += w * diff * diff;
    }

    const meanAbsDiff = weightSum > 0 ? weightedAbsSum / weightSum : 25;
    const rmsDiff = weightSum > 0 ? Math.sqrt(weightedSqSum / weightSum) : 25;
    const effectiveDistance = 0.58 * meanAbsDiff + 0.42 * rmsDiff;
    const domainSimilarity = clamp(100 - effectiveDistance * 1.28, 15, 99);

    // Key Facet Booster Scoring
    const keyFacets = Array.isArray(career.keyFacets) ? career.keyFacets : [];
    const matchedFacets = keyFacets
      .map((fk) => ({
        facet: fk,
        nameVi: getFacetNameVi(fk),
        percentile: facetPct[fk] ?? 50
      }))
      .sort((a, b) => b.percentile - a.percentile);

    let facetBonus = 0;
    if (matchedFacets.length > 0) {
      const avgKeyPct =
        matchedFacets.reduce((acc, item) => acc + item.percentile, 0) / matchedFacets.length;
      const highBooster =
        matchedFacets.reduce((acc, item) => acc + Math.max(0, item.percentile - 55) * 0.26, 0) /
        matchedFacets.length;
      facetBonus = (avgKeyPct - 50) * 0.22 + highBooster;
    }

    const rawComposite = domainSimilarity + facetBonus;

    return {
      career,
      domainSimilarity: Number(domainSimilarity.toFixed(2)),
      facetBonus: Number(facetBonus.toFixed(2)),
      rawComposite,
      matchedFacets
    };
  });

  // Normalize into realistic 60%–98% fit index combining absolute psychometric calibration + relative spread
  const rawValues = scoredRaw.map((x) => x.rawComposite);
  const maxRaw = Math.max(...rawValues);
  const minRaw = Math.min(...rawValues);
  const rawRange = Math.max(1, maxRaw - minRaw);

  const normalized = scoredRaw
    .map((item) => {
      // Absolute mapping: rawComposite in [38..99] -> [60..98]
      const absNorm = 60 + ((clamp(item.rawComposite, 38, 99) - 38) / (99 - 38)) * 38;
      // Relative rank anchor across the 28 careers -> [61..96]
      const relNorm = 61 + ((item.rawComposite - minRaw) / rawRange) * 35;

      // Blend 72% absolute psychometric accuracy + 28% relative differentiation
      const blended = 0.72 * absNorm + 0.28 * relNorm;
      const fitScore = clamp(Math.round(blended), 60, 98);

      return {
        ...item.career,
        fitScore,
        rawComposite: Number(item.rawComposite.toFixed(2)),
        domainAlignmentScore: Math.round(item.domainSimilarity),
        facetBonusScore: Number(item.facetBonus.toFixed(1)),
        matchedFacets: item.matchedFacets
      };
    })
    .sort((a, b) => {
      if (b.fitScore !== a.fitScore) return b.fitScore - a.fitScore;
      return b.rawComposite - a.rawComposite;
    });

  const topMatches = normalized.slice(0, 6).map((item) => ({
    ...item,
    whyFit: buildWhyFitExplanation(item, domainPct, facetPct, item.matchedFacets)
  }));

  // Bottom 2 lowest-fit careers -> "Môi trường dễ gây kiệt sức" (sorted from highest burnout risk / lowest fit)
  const lowestTwo = [...normalized]
    .slice(-2)
    .reverse()
    .map((item) => {
      const frictionPoints = DOMAIN_ORDER.map((d) => ({
        domain: d,
        nameVi: getDomainNameVi(d),
        userPercentile: domainPct[d],
        idealPercentile: item.idealDomains[d],
        weight: item.domainWeights[d],
        weightedGap: item.domainWeights[d] * Math.abs(domainPct[d] - item.idealDomains[d])
      }))
        .sort((a, b) => b.weightedGap - a.weightedGap)
        .slice(0, 2);

      return {
        ...item,
        frictionPoints,
        whyBurnout: buildBurnoutExplanation(item, domainPct)
      };
    });

  return {
    allRanked: normalized,
    topMatches,
    burnoutRisks: lowestTwo
  };
}

// ============================================================================
// ENGINE 4: PERSONALIZED ACTION PLAYBOOK (4 BEHAVIORAL HABITS / PROTOCOLS)
// ============================================================================

const WORK_PROTOCOLS = {
  low_C5_SelfDiscipline: (pct) => ({
    id: 'work_timebox_sprint',
    pillar: 'Công việc & Thực thi',
    title: 'Giao thức Khởi động 5 Phút & Khóa Khung Giờ Ngắn',
    facetKey: 'C5_SelfDiscipline',
    direction: 'low',
    rationale: `Với ${formatFacetCite('C5_SelfDiscipline', pct)}, lực cản lớn nhất của bạn nằm ở khoảnh khắc bắt đầu đầu việc khô khan chứ không phải ở năng lực tư duy.`,
    habitProtocol:
      'Áp dụng quy tắc "Khởi động Tối thiểu 5 Phút": chia nhỏ nhiệm vụ lớn thành các mảnh việc hoàn thành được trong 25 phút, tắt toàn bộ thông báo và tự cho phép dừng lại sau 5 phút nếu thực sự không vào guồng (thực tế 80% trường hợp đà quán tính sẽ giữ bạn làm tiếp).',
    microAction: 'Chốt đúng 1 việc quan trọng nhất (MIT) lên giấy nhớ trước khi mở email/tin nhắn mỗi sáng.'
  }),
  low_C2_Orderliness: (pct) => ({
    id: 'work_external_second_brain',
    pillar: 'Công việc & Thực thi',
    title: 'Giao thức Hộp Thu Gom Duy Nhất & Dọn Bàn 3 Phút Cuối Ngày',
    facetKey: 'C2_Orderliness',
    direction: 'low',
    rationale: `Chỉ số ${formatFacetCite('C2_Orderliness', pct)} cho thấy bạn dễ bị thất lạc thông tin nếu dùng hệ thống phân loại quá phức tạp nhiều tầng thư mục.`,
    habitProtocol:
      'Chỉ duy trì duy nhất 1 danh sách thu gom công việc (Single Inbox) thay vì ghi chú rải rác nhiều nơi, kết hợp nghi thức 3 phút cuối giờ chiều để đóng các tab trình duyệt thừa và ghi sẵn 3 gạch đầu dòng việc ngày mai.',
    microAction: 'Đặt báo thức 17:15 hàng ngày mang tên "Đóng tab & Chốt 3 dòng cho ngày mai".'
  }),
  low_C6_Cautiousness: (pct) => ({
    id: 'work_premortem_checklist',
    pillar: 'Công việc & Thực thi',
    title: 'Giao thức Rà Soát Ngược (Pre-Mortem) Trước Khi Bấm Gửi',
    facetKey: 'C6_Cautiousness',
    direction: 'low',
    rationale: `Tốc độ ra quyết định nhanh từ ${formatFacetCite('C6_Cautiousness', pct)} giúp bạn linh hoạt nhưng dễ vấp lỗi sơ suất ở khâu kiểm tra cuối.`,
    habitProtocol:
      'Trước khi phê duyệt tài liệu, chuyển khoản hoặc chốt cam kết quan trọng, hãy lùi lại 3 phút tự hỏi: "Nếu 3 tháng tới quyết định này thất bại, 2 nguyên nhân khả dĩ nhất là gì?" và kiểm tra đúng 2 điểm đó.',
    microAction: 'Bật chế độ trễ gửi email 60 giây và đọc thành tiếng các con số/điều khoản quan trọng một lần.'
  }),
  high_C4_AchievementStriving: (pct) => ({
    id: 'work_strategic_85_cap',
    pillar: 'Công việc & Thực thi',
    title: 'Giao thức Phân tầng Chuẩn 85% vs 100% Chống Cầu Toàn Quá Tải',
    facetKey: 'C4_AchievementStriving',
    direction: 'high',
    rationale: `Động lực mạnh mẽ từ ${formatFacetCite('C4_AchievementStriving', pct)} dễ khiến bạn dồn 100% sức lực như nhau cho cả việc cốt lõi lẫn việc phụ trợ.`,
    habitProtocol:
      'Khi nhận bất kỳ dự án nào, hãy gắn nhãn ngay từ đầu: nhóm A (tạo tác động chiến lược — đầu tư độ trau chuốt 95–100%) và nhóm B (vận hành thường nhật — chủ động dừng lại và bàn giao ngay khi đạt chuẩn tốt 85%).',
    microAction: 'Ghi rõ thời lượng tối đa cho phép bên cạnh mỗi đầu việc nhóm B để chặn đà sa đà tiểu tiết.'
  }),
  low_C1_SelfEfficacy: (pct) => ({
    id: 'work_evidence_log',
    pillar: 'Công việc & Thực thi',
    title: 'Giao thức Cắt Nhỏ Cột Mốc & Hồ Sơ Bằng Chứng Năng Lực',
    facetKey: 'C1_SelfEfficacy',
    direction: 'low',
    rationale: `Mức ${formatFacetCite('C1_SelfEfficacy', pct)} khiến bạn dễ choáng ngợp khi nhìn toàn cảnh bài toán mới chưa có hướng dẫn chi tiết.`,
    habitProtocol:
      'Thay vì đánh giá xem mình đã đủ giỏi cho cả dự án chưa, chỉ tập trung xác định bước kiểm thử đầu tiên kéo dài dưới 45 phút; cuối mỗi tuần ghi lại 3 vấn đề thực tế bạn đã tự tháo gỡ thành công để củng cố niềm tin nội tại bằng dữ kiện thật.',
    microAction: 'Tạo tệp ghi chú "Việc khó mình đã làm được" và cập nhật vào chiều thứ Sáu hàng tuần.'
  })
};

const STUDY_PROTOCOLS = {
  low_O5_Intellect: (pct) => ({
    id: 'study_case_first_learning',
    pillar: 'Học tập & Tư duy',
    title: 'Phương pháp Học Ngược Từ Tình Huống Thực Tiễn (Case-First)',
    facetKey: 'O5_Intellect',
    direction: 'low',
    rationale: `Với ${formatFacetCite('O5_Intellect', pct)}, não bộ bạn ghi nhớ sâu nhất qua ứng dụng cụ thể thay vì đọc lý thuyết trừu tượng dài dòng.`,
    habitProtocol:
      'Khi học kỹ năng hay kiến thức mới, hãy bắt đầu ngay bằng một bài toán mẫu hoặc dự án nhỏ thực tế trước; chỉ tra cứu lý thuyết đúng phần đang vướng mắc rồi áp dụng sửa ngay trên sản phẩm thật.',
    microAction: 'Với mỗi chương sách/khóa học, viết ra đúng 1 thao tác thực hành áp dụng được trong 48 giờ tới.'
  }),
  high_O5_Intellect: (pct) => ({
    id: 'study_output_ratio',
    pillar: 'Học tập & Tư duy',
    title: 'Quy tắc Tỷ lệ Đầu ra 1:1 & Giảng Giải Feynman Chống Quá Tải Lý Thuyết',
    facetKey: 'O5_Intellect',
    direction: 'high',
    rationale: `Sự tò mò tri thức rất mạnh (${formatFacetCite('O5_Intellect', pct)}) dễ cuốn bạn vào "bẫy thu thập kiến thức vô tận" (research rabbit-hole) mà chậm chuyển hóa thành sản phẩm.`,
    habitProtocol:
      'Áp dụng tỷ lệ 1:1 giữa Tiêu thụ và Kiến tạo: cứ mỗi 60 phút đọc tài liệu chuyên sâu, hãy dành tối thiểu 20–30 phút tóm tắt lại cơ chế cốt lõi bằng ngôn ngữ bình dân (kỹ thuật Feynman) hoặc đóng gói thành công cụ/bài viết ứng dụng.',
    microAction: 'Giới hạn tối đa 3 nguồn tài liệu tham khảo trước khi bắt buộc viết bản nháp đầu tiên.'
  }),
  low_O4_Adventurousness: (pct) => ({
    id: 'study_micro_stretch',
    pillar: 'Học tập & Tư duy',
    title: 'Giao thức Mở Rộng Vùng Quen Thuộc 10% Mỗi Tuần',
    facetKey: 'O4_Adventurousness',
    direction: 'low',
    rationale: `Xu hướng chuộng quy trình ổn định (${formatFacetCite('O4_Adventurousness', pct)}) giúp bạn làm việc chắc chắn nhưng có thể làm chậm tốc độ cập nhật công cụ mới.`,
    habitProtocol:
      'Giữ nguyên 90% quy trình làm việc – học tập quen thuộc để bảo toàn cảm giác an tâm, nhưng dành cố định 30 phút mỗi tuần thử nghiệm đúng 1 công cụ mới, góc nhìn trái chiều hoặc phương pháp giải quyết khác đi.',
    microAction: 'Chọn 1 thao tác lặp lại thủ công trong tuần này và thử tự động hóa hoặc đổi cách làm mới.'
  }),
  high_O1_Imagination: (pct) => ({
    id: 'study_idea_parking_lot',
    pillar: 'Học tập & Tư duy',
    title: 'Trạm Đỗ Ý Tưởng (Idea Parking Lot) Giữ Mạch Tập Trung Sâu',
    facetKey: 'O1_Imagination',
    direction: 'high',
    rationale: `Trí liên tưởng phong phú (${formatFacetCite('O1_Imagination', pct)}) là kho báu sáng tạo nhưng dễ kéo sự chú ý của bạn trôi khỏi tài liệu đang học dở.`,
    habitProtocol:
      'Đặt một tờ giấy nháp cạnh máy tính khi học hoặc nghiên cứu: mỗi khi nảy ra ý tưởng hay nhưng lệch chủ đề hiện tại, viết nhanh 1 dòng từ khóa vào "Trạm đỗ" trong 5 giây rồi quay lại ngay nội dung chính, chỉ xem lại tờ giấy sau khi hết phiên tập trung.',
    microAction: 'Chuẩn bị sẵn sổ tay nháp vật lý bên cạnh mỗi khi vào phiên học sâu 45 phút.'
  })
};

const EMOTION_PROTOCOLS = {
  high_N1_Anxiety: (pct) => ({
    id: 'emotion_worry_window',
    pillar: 'Điều hòa Cảm xúc',
    title: 'Khung Giờ Lo Âu Có Kiểm Soát & Tách Bạch Rủi Ro Kiểm Soát Được',
    facetKey: 'N1_Anxiety',
    direction: 'high',
    rationale: `Hệ thống dự cảm rủi ro nhạy bén (${formatFacetCite('N1_Anxiety', pct)}) dễ khiến dòng suy nghĩ lo xa chiếm dụng băng thông làm việc cả ngày.`,
    habitProtocol:
      'Khi cơn lo lắng xuất hiện giữa giờ làm, hãy ghi nhanh nỗi lo đó ra giấy và hẹn giải quyết vào "Khung giờ rà soát 15 phút" cố định cuối chiều. Tới giờ hẹn, kẻ đôi trang giấy: cột trái ghi việc nằm ngoài tầm kiểm soát (chủ động buông), cột phải ghi 1 hành động phòng ngừa cụ thể trong tầm tay.',
    microAction: 'Thực hành 3 nhịp thở sinh lý (hít sâu 2 nhịp qua mũi, thở ra chậm dài qua miệng) khi thấy tim đập nhanh.'
  }),
  high_N6_Vulnerability: (pct) => ({
    id: 'emotion_crisis_triage',
    pillar: 'Điều hòa Cảm xúc',
    title: 'Giao thức Hạ Tải Nhận Thức Khi Khủng Hoảng Dồn Dập',
    facetKey: 'N6_Vulnerability',
    direction: 'high',
    rationale: `Với ${formatFacetCite('N6_Vulnerability', pct)}, khi nhiều áp lực ập đến cùng lúc, bộ nhớ làm việc dễ bị quá tải gây tê liệt tạm thời.`,
    habitProtocol:
      'Ngay khi cảm thấy đầu óc rối bời vì quá nhiều đầu việc khẩn, dừng mọi thao tác trong 3 phút để xả toàn bộ suy nghĩ ra giấy (Brain Dump), gạch bỏ mọi việc có thể dời sang ngày mai và chỉ giữ lại duy nhất 1 bước vật lý nhỏ nhất trước mặt.',
    microAction: 'Luôn chừa khoảng đệm trống 20% trong lịch trình hàng tuần thay vì xếp kín 100% công suất.'
  }),
  high_N5_Immoderation: (pct) => ({
    id: 'emotion_friction_design',
    pillar: 'Điều hòa Cảm xúc',
    title: 'Thiết Kế Ma Sát Môi Trường & Quy Tắc Đợi 10 Phút Trước Xung Động',
    facetKey: 'N5_Immoderation',
    direction: 'high',
    rationale: `Chỉ số ${formatFacetCite('N5_Immoderation', pct)} cho thấy khi mệt mỏi hoặc căng thẳng, não bộ bạn dễ tìm kiếm phần thưởng xoa dịu tức thời.`,
    habitProtocol:
      'Thay vì dùng ý chí thuần túy chống lại cơn thèm (lướt mạng vô thức, mua sắm, ăn ngọt đêm khuya), hãy tăng "ma sát vật lý": đăng xuất ứng dụng giải trí, để điện thoại ngoài phòng ngủ và áp dụng quy tắc chờ 10 phút uống một cốc nước ấm trước khi chiều theo xung động.',
    microAction: 'Đặt sạc điện thoại cách giường ngủ tối thiểu 3 mét từ 22:30 mỗi tối.'
  }),
  high_N2_Anger: (pct) => ({
    id: 'emotion_physiological_pause',
    pillar: 'Điều hòa Cảm xúc',
    title: 'Khoảng Đệm Sinh Lý 90 Giây Trước Khi Phản Hồi Xung Đột',
    facetKey: 'N2_Anger',
    direction: 'high',
    rationale: `Phản ứng bức bối nhanh (${formatFacetCite('N2_Anger', pct)}) thường đạt đỉnh hóa học thần kinh trong 90 giây đầu tiên khi bạn gặp sự cản trở vô lý.`,
    habitProtocol:
      'Thiết lập luật cá nhân bất khả xâm phạm: không bao giờ bấm gửi tin nhắn hay trả lời gay gắt ngay lúc đang nóng mặt. Soạn nháp nếu cần xả cơn bực, đứng dậy đi lấy nước 2 phút rồi chỉnh lại câu chữ hướng vào tiêu chuẩn công việc thay vì thái độ cá nhân.',
    microAction: 'Chuyển tin nhắn căng thẳng sang chế độ soạn nháp không điền tên người nhận trong 5 phút đầu.'
  }),
  low_N_stoic_check: (pct) => ({
    id: 'emotion_body_scan_recovery',
    pillar: 'Điều hòa Cảm xúc',
    title: 'Quét Tín Hiệu Cơ Thể Định Kỳ Tránh Căng Thẳng Tích Tụ Âm Ỉ',
    facetKey: 'N1_Anxiety',
    direction: 'low',
    rationale: `Tâm lý bình thản hiếm có (${formatFacetCite('N1_Anxiety', pct)}) giúp bạn ít thấy lo âu tinh thần, nhưng đôi khi khiến bạn phớt lờ tín hiệu mệt mỏi thể chất cho tới khi cạn pin.`,
    habitProtocol:
      'Duy trì nhịp kiểm tra sinh học chủ động (giấc ngủ, độ căng vùng vai gáy, nhịp nghỉ mắt mỗi 90 phút làm việc) theo đồng hồ thay vì đợi đến lúc cảm thấy căng thẳng mới nghỉ, đồng thời lắng nghe kiên nhẫn hơn khi đồng đội chia sẻ nỗi lo của họ.',
    microAction: 'Đứng dậy vươn vai và rời màn hình 5 phút sau mỗi chu kỳ 90 phút làm việc tập trung.'
  })
};

const INTERPERSONAL_PROTOCOLS = {
  low_E3_Assertiveness: (pct) => ({
    id: 'social_structured_voice',
    pillar: 'Giao tiếp & Quản trị Năng lượng',
    title: 'Kịch Bản Phát Biểu Mở Đầu 3 Phút Đầu Cuộc Họp',
    facetKey: 'E3_Assertiveness',
    direction: 'low',
    rationale: `Với ${formatFacetCite('E3_Assertiveness', pct)}, bạn thường có ý kiến sắc sảo nhưng đợi khoảng trống hoàn hảo mới nói nên dễ bị lướt qua.`,
    habitProtocol:
      'Chuẩn bị sẵn 2 gạch đầu dòng nhận định cốt lõi trước mỗi buổi họp quan trọng và chủ động lên tiếng đóng góp hoặc đặt câu hỏi ngay trong 10 phút đầu tiên — việc cất lời sớm giúp phá vỡ quán tính im lặng cho cả buổi.',
    microAction: 'Gửi trước tóm tắt góc nhìn chuyên môn bằng văn bản 15 phút trước cuộc họp đông người.'
  }),
  high_A4_Cooperation_or_A6: (facetKey, pct) => ({
    id: 'social_compassionate_boundary',
    pillar: 'Giao tiếp & Quản trị Năng lượng',
    title: 'Công Thức Từ Chối Ấm Áp Có Điều Kiện (Warm-Firm Boundary)',
    facetKey,
    direction: 'high',
    rationale: `Sự tử tế và thấu cảm cao (${formatFacetCite(facetKey, pct)}) là phẩm chất quý nhưng dễ khiến bạn gánh quá tải việc phát sinh của người xung quanh.`,
    habitProtocol:
      'Sử dụng mẫu câu 3 bước giữ trọn thiện chí mà vẫn bảo vệ thời gian: (1) Ghi nhận tầm quan trọng của yêu cầu -> (2) Nêu rõ giới hạn ưu tiên hiện tại của bạn -> (3) Đề xuất phương án thay thế nhẹ nhàng hoặc khung thời gian khác bạn thực sự trống.',
    microAction: 'Tập nói "Để mình kiểm tra lại lịch ưu tiên rồi báo bạn sau 30 phút nhé" thay vì nhận lời ngay lập tức.'
  }),
  low_E2_Gregariousness: (pct) => ({
    id: 'social_introvert_recharge',
    pillar: 'Giao tiếp & Quản trị Năng lượng',
    title: 'Khoảng Đệm Tĩnh Lặng Bảo Vệ Pin Năng Lượng Xã Hội',
    facetKey: 'E2_Gregariousness',
    direction: 'low',
    rationale: `Mức ${formatFacetCite('E2_Gregariousness', pct)} cho thấy bạn tái tạo năng lượng tối ưu trong không gian yên tĩnh và tương tác chiều sâu chọn lọc.`,
    habitProtocol:
      'Chủ động gom các cuộc họp giao tiếp vào cùng một khung buổi chiều và khóa cứng khung giờ "Không họp (No-Meeting Block)" 2 tiếng buổi sáng cho tư duy sâu; sau sự kiện đông người, dành 20 phút yên tĩnh một mình để hồi phục hệ thần kinh.',
    microAction: 'Chặn sẵn khung giờ làm việc tập trung cá nhân cố định trên lịch làm việc đầu mỗi tuần.'
  }),
  low_A4_Cooperation: (pct) => ({
    id: 'social_steelman_critique',
    pillar: 'Giao tiếp & Quản trị Năng lượng',
    title: 'Kỹ Thuật Tóm Tắt Thiện Chí (Steelmanning) Trước Khi Phản Biện',
    facetKey: 'A4_Cooperation',
    direction: 'low',
    rationale: `Tính phản biện thẳng thắn (${formatFacetCite('A4_Cooperation', pct)}) giúp nâng chuẩn chất lượng nhưng dễ kích hoạt tâm lý phòng vệ ở người nghe.`,
    habitProtocol:
      'Trước khi chỉ ra lỗ hổng trong đề xuất của đồng nghiệp, hãy tóm tắt lại đúng 1 điểm hợp lý nhất trong ý tưởng của họ bằng thái độ trân trọng, sau đó đặt câu hỏi mở ("Chúng ta sẽ xử lý rủi ro X thế nào?") thay vì phủ định trực diện.',
    microAction: 'Chuyển ít nhất 1 câu nhận xét phê bình mỗi ngày sang dạng câu hỏi cùng tháo gỡ giải pháp.'
  })
};

function buildActionPlaybook(facetPct) {
  const playbook = [];

  // Pillar 1: Work & Execution (pick most salient C extreme/deficit)
  const workCandidates = [
    { score: 50 - facetPct.C5_SelfDiscipline, build: () => WORK_PROTOCOLS.low_C5_SelfDiscipline(facetPct.C5_SelfDiscipline) },
    { score: 50 - facetPct.C2_Orderliness, build: () => WORK_PROTOCOLS.low_C2_Orderliness(facetPct.C2_Orderliness) },
    { score: 50 - facetPct.C6_Cautiousness, build: () => WORK_PROTOCOLS.low_C6_Cautiousness(facetPct.C6_Cautiousness) },
    { score: 50 - facetPct.C1_SelfEfficacy, build: () => WORK_PROTOCOLS.low_C1_SelfEfficacy(facetPct.C1_SelfEfficacy) },
    { score: facetPct.C4_AchievementStriving - 52, build: () => WORK_PROTOCOLS.high_C4_AchievementStriving(facetPct.C4_AchievementStriving) }
  ].sort((a, b) => b.score - a.score);
  playbook.push(workCandidates[0].build());

  // Pillar 2: Study & Cognitive Growth (pick most salient O extreme/deficit)
  const studyCandidates = [
    { score: 50 - facetPct.O5_Intellect, build: () => STUDY_PROTOCOLS.low_O5_Intellect(facetPct.O5_Intellect) },
    { score: facetPct.O5_Intellect - 54, build: () => STUDY_PROTOCOLS.high_O5_Intellect(facetPct.O5_Intellect) },
    { score: 50 - facetPct.O4_Adventurousness, build: () => STUDY_PROTOCOLS.low_O4_Adventurousness(facetPct.O4_Adventurousness) },
    { score: facetPct.O1_Imagination - 54, build: () => STUDY_PROTOCOLS.high_O1_Imagination(facetPct.O1_Imagination) }
  ].sort((a, b) => b.score - a.score);
  playbook.push(studyCandidates[0].build());

  // Pillar 3: Emotional Regulation (pick most salient N extreme/low)
  const emotionCandidates = [
    { score: facetPct.N1_Anxiety - 48, build: () => EMOTION_PROTOCOLS.high_N1_Anxiety(facetPct.N1_Anxiety) },
    { score: facetPct.N6_Vulnerability - 48, build: () => EMOTION_PROTOCOLS.high_N6_Vulnerability(facetPct.N6_Vulnerability) },
    { score: facetPct.N5_Immoderation - 48, build: () => EMOTION_PROTOCOLS.high_N5_Immoderation(facetPct.N5_Immoderation) },
    { score: facetPct.N2_Anger - 48, build: () => EMOTION_PROTOCOLS.high_N2_Anger(facetPct.N2_Anger) },
    { score: 45 - facetPct.N1_Anxiety, build: () => EMOTION_PROTOCOLS.low_N_stoic_check(facetPct.N1_Anxiety) }
  ].sort((a, b) => b.score - a.score);
  playbook.push(emotionCandidates[0].build());

  // Pillar 4: Interpersonal Boundaries & Energy Management (pick most salient E/A extreme)
  const highCareKey = facetPct.A4_Cooperation >= facetPct.A6_Sympathy ? 'A4_Cooperation' : 'A6_Sympathy';
  const socialCandidates = [
    { score: 50 - facetPct.E3_Assertiveness, build: () => INTERPERSONAL_PROTOCOLS.low_E3_Assertiveness(facetPct.E3_Assertiveness) },
    {
      score: facetPct[highCareKey] - 54,
      build: () => INTERPERSONAL_PROTOCOLS.high_A4_Cooperation_or_A6(highCareKey, facetPct[highCareKey])
    },
    { score: 50 - facetPct.E2_Gregariousness, build: () => INTERPERSONAL_PROTOCOLS.low_E2_Gregariousness(facetPct.E2_Gregariousness) },
    { score: 50 - facetPct.A4_Cooperation, build: () => INTERPERSONAL_PROTOCOLS.low_A4_Cooperation(facetPct.A4_Cooperation) }
  ].sort((a, b) => b.score - a.score);
  playbook.push(socialCandidates[0].build());

  return playbook.map((item) => ({
    id: item.id,
    pillar: item.pillar,
    title: item.title,
    basedOnFacet: {
      key: item.facetKey,
      nameVi: getFacetNameVi(item.facetKey),
      percentile: facetPct[item.facetKey],
      direction: item.direction
    },
    rationale: item.rationale,
    habitProtocol: item.habitProtocol,
    microAction: item.microAction
  }));
}

// ============================================================================
// PUBLIC API
// ============================================================================

/**
 * Generates deep cross-trait psychometric synthesis, internal paradoxes,
 * weighted 28-career match rankings (60%–98% fit index), and a 4-part action playbook.
 *
 * @param {object} profile - Output from `calculateProfile()` in `./scoring.js`
 * @param {Array<object>} [careers=CAREER_PROFILES] - Career definitions from `../data/careers.js`
 */
export function generateDeepInsights(profile, careers = CAREER_PROFILES) {
  const { domainPct, domainZ, facetPct } = extractPercentileMaps(profile);
  const activeCareers = Array.isArray(careers) && careers.length > 0 ? careers : CAREER_PROFILES;

  const archetype = buildArchetypeSynthesis(domainPct, domainZ, facetPct);
  const paradoxes = detectInternalParadoxes(domainPct, facetPct);
  const careerMatching = matchCareers(activeCareers, domainPct, facetPct);
  const actionPlaybook = buildActionPlaybook(facetPct);

  return {
    archetype,
    paradoxes,
    careerMatching,
    // Convenience top-level aliases for straightforward destructuring
    topCareers: careerMatching.topMatches,
    burnoutCareers: careerMatching.burnoutRisks,
    actionPlaybook
  };
}
