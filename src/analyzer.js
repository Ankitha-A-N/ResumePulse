import { buildJobSearchLinks, selectCompaniesForArchetype } from './companies.js';
import {
  ROLE_PROFILES,
  SECTION_PATTERNS,
  SKILL_CATALOG,
  STRONG_ACTION_VERBS,
  WEAK_PHRASES,
} from './taxonomy.js';

const CURRENT_YEAR = new Date().getFullYear();

function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(val)));
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasSkill(lowerText, skill) {
  const escaped = escapeRegex(skill.toLowerCase());
  // Use custom boundaries so tokens like c++, c#, .net, node.js, ci/cd match accurately
  const pattern = new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`, 'i');
  return pattern.test(lowerText);
}

/**
 * Splits resume lines into logical sections based on recognized section headings.
 */
function parseSections(lines) {
  const sections = {
    header: [],
    summary: [],
    experience: [],
    projects: [],
    skills: [],
    education: [],
    certifications: [],
    other: [],
  };

  let current = 'header';
  const detectedHeaders = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // Clean decorative bullets/colons around short heading candidates
    const cleanCandidate = line.replace(/^[\W_]+|[:|\-–—]+$/g, '').trim();
    let matchedSection = null;

    if (cleanCandidate.length > 0 && cleanCandidate.length <= 45) {
      for (const [secName, regex] of Object.entries(SECTION_PATTERNS)) {
        if (regex.test(cleanCandidate)) {
          matchedSection = secName;
          break;
        }
      }
    }

    if (matchedSection) {
      current = matchedSection;
      if (!detectedHeaders.includes(matchedSection)) {
        detectedHeaders.push(matchedSection);
      }
      continue;
    }

    sections[current].push(line);
  }

  return { sections, detectedHeaders };
}

/**
 * Extracts contact channels from the full text (prioritizing header/footer).
 */
function extractContacts(text) {
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const phoneMatch = text.match(/(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}|\d{5}[\s.-]?\d{5})/);
  const linkedinMatch = text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+/i);
  const githubMatch = text.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9_-]+/i);
  const portfolioMatch = text.match(/https?:\/\/(?!(?:www\.)?(?:linkedin|github)\.com)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(?:\/[^\s)]*)?/i);

  return {
    email: emailMatch ? emailMatch[0] : null,
    phone: phoneMatch ? phoneMatch[0].trim() : null,
    linkedin: linkedinMatch ? linkedinMatch[0] : null,
    github: githubMatch ? githubMatch[0] : null,
    portfolio: portfolioMatch ? portfolioMatch[0] : null,
  };
}

/**
 * Estimates total years of professional experience from date ranges outside education.
 */
function estimateExperienceYears(sections, fullText) {
  const expText =
    sections.experience.length > 0
      ? sections.experience.join('\n')
      : fullText;

  const rangeRegex =
    /(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+)?(19\d{2}|20\d{2})\s*(?:-|–|—|to)\s*(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+)?(19\d{2}|20\d{2}|present|current|now)/gi;

  const intervals = [];
  let match;
  while ((match = rangeRegex.exec(expText)) !== null) {
    const startYear = parseInt(match[1], 10);
    const endRaw = match[2].toLowerCase();
    const endYear =
      endRaw === 'present' || endRaw === 'current' || endRaw === 'now'
        ? CURRENT_YEAR
        : parseInt(endRaw, 10);

    if (startYear >= 1980 && endYear >= startYear && endYear <= CURRENT_YEAR + 1) {
      intervals.push([startYear, Math.min(endYear, CURRENT_YEAR)]);
    }
  }

  if (intervals.length === 0) {
    const yearMatches = expText.match(/\b(20[0-2]\d)\b/g);
    if (sections.experience.length === 0 || !yearMatches) return 0;
    const years = yearMatches.map(Number).filter((y) => y <= CURRENT_YEAR);
    if (years.length >= 2) {
      return Math.min(20, Math.max(0.5, Math.max(...years) - Math.min(...years)));
    }
    return sections.experience.length >= 4 ? 1 : 0;
  }

  // Merge overlapping year intervals to avoid double counting concurrent roles
  intervals.sort((a, b) => a[0] - b[0]);
  const merged = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const prev = merged[merged.length - 1];
    const curr = intervals[i];
    if (curr[0] <= prev[1]) {
      prev[1] = Math.max(prev[1], curr[1]);
    } else {
      merged.push(curr);
    }
  }

  const totalYears = merged.reduce((sum, [s, e]) => sum + Math.max(0.5, e - s + 0.5), 0);
  return Math.min(25, Math.round(totalYears * 10) / 10);
}

function classifySeniority(years, textLower, hasExperienceSection) {
  const isInternOrStudent =
    /\b(intern|internship|undergraduate|b\.tech|b\.s\.|bachelor|expected\s+202\d|fresher|graduate\s+student)\b/i.test(
      textLower
    ) && years < 1.5;

  if (years === 0 && !hasExperienceSection) return 'Student / Entry-Level';
  if (isInternOrStudent || years < 1) return 'Entry-Level / Intern';
  if (years < 2.5) return 'Junior (1–2 yrs)';
  if (years < 5.5) return 'Mid-Level (3–5 yrs)';
  return 'Senior / Lead (5+ yrs)';
}

/**
 * Extracts bullet lines and analyzes quantification, action verbs, and weak phrases.
 */
function analyzeBullets(lines, sections) {
  const workLines = [...sections.experience, ...sections.projects];
  const candidateLines = workLines.length >= 3 ? workLines : lines;

  const bullets = [];
  const bulletPrefixRegex = /^([•●◦▪▫▸▹\-*]|\d+\.)\s+/;

  for (const line of candidateLines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.length < 18) continue;

    const isExplicitBullet = bulletPrefixRegex.test(trimmed);
    const cleaned = trimmed.replace(bulletPrefixRegex, '').trim();
    const firstWord = cleaned.split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, '') || '';
    const startsWithVerb = STRONG_ACTION_VERBS.includes(firstWord);

    if (isExplicitBullet || (workLines.length > 0 && startsWithVerb && cleaned.length > 25)) {
      bullets.push(cleaned);
    }
  }

  const metricRegex =
    /(\d+(?:\.\d+)?\s*%|\$\s*\d+(?:[.,]\d+)?[kKmMbB]?|\b\d+(?:\.\d+)?x\b|\b\d{1,3}(?:,\d{3})+\b|\b\d+\s*(?:ms|sec|seconds|mins|minutes|hrs|hours|days|users|customers|clients|requests|rps|qps|engineers|members|projects|endpoints|microservices|million|billion|k\+?)\b)/i;

  const quantifiedBullets = [];
  const unquantifiedBullets = [];
  const strongVerbBullets = [];
  const weakPhraseHits = [];

  for (const b of bullets) {
    const lower = b.toLowerCase();
    if (metricRegex.test(b)) {
      quantifiedBullets.push(b);
    } else {
      unquantifiedBullets.push(b);
    }

    const firstWord = lower.split(/\s+/)[0]?.replace(/[^a-z]/g, '') || '';
    if (STRONG_ACTION_VERBS.includes(firstWord) || STRONG_ACTION_VERBS.some((v) => lower.startsWith(`${v} `))) {
      strongVerbBullets.push(b);
    }

    for (const phrase of WEAK_PHRASES) {
      if (lower.includes(phrase)) {
        weakPhraseHits.push({ phrase, line: b });
        break;
      }
    }
  }

  // Also scan full text for weak phrases even if not formatted as bullets
  if (weakPhraseHits.length === 0) {
    const lowerLines = lines.map((l) => l.trim()).filter((l) => l.length > 15);
    for (const l of lowerLines) {
      const lower = l.toLowerCase();
      for (const phrase of WEAK_PHRASES) {
        if (lower.includes(phrase)) {
          weakPhraseHits.push({ phrase, line: l });
          break;
        }
      }
      if (weakPhraseHits.length >= 4) break;
    }
  }

  return {
    totalBullets: bullets.length,
    quantifiedCount: quantifiedBullets.length,
    quantifiedRatio: bullets.length > 0 ? quantifiedBullets.length / bullets.length : 0,
    strongVerbCount: strongVerbBullets.length,
    strongVerbRatio: bullets.length > 0 ? strongVerbBullets.length / bullets.length : 0,
    weakPhraseHits: weakPhraseHits.slice(0, 4),
    sampleWeakOrUnquantified: unquantifiedBullets.slice(0, 3),
  };
}

/**
 * Extracts recognized skills grouped by category.
 */
function extractSkills(lowerText) {
  const byCategory = {};
  const allFound = [];

  for (const [category, skills] of Object.entries(SKILL_CATALOG)) {
    const matched = [];
    for (const skill of skills) {
      if (hasSkill(lowerText, skill)) {
        matched.push(skill);
        if (!allFound.includes(skill)) {
          allFound.push(skill);
        }
      }
    }
    if (matched.length > 0) {
      byCategory[category] = matched;
    }
  }

  return { byCategory, allFound };
}

/**
 * Matches resume against an optional Job Description text.
 */
function matchJobDescription(lowerResume, jdText) {
  if (!jdText || jdText.trim().length < 20) return null;
  const lowerJd = jdText.toLowerCase();

  // Extract skills mentioned in JD from our catalog
  const catalogJdSkills = [];
  for (const skills of Object.values(SKILL_CATALOG)) {
    for (const s of skills) {
      if (hasSkill(lowerJd, s) && !catalogJdSkills.includes(s)) {
        catalogJdSkills.push(s);
      }
    }
  }

  // Also extract meaningful domain words from JD
  const stopWords = new Set([
    'about', 'above', 'after', 'again', 'against', 'all', 'also', 'and', 'any', 'are', 'as', 'at',
    'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can',
    'could', 'did', 'do', 'does', 'doing', 'down', 'during', 'each', 'few', 'for', 'from',
    'further', 'had', 'has', 'have', 'having', 'he', 'her', 'here', 'hers', 'herself', 'him',
    'himself', 'his', 'how', 'if', 'in', 'into', 'is', 'it', 'its', 'itself', 'just', 'more',
    'most', 'must', 'my', 'no', 'nor', 'not', 'now', 'of', 'off', 'on', 'once', 'only', 'or',
    'other', 'our', 'ours', 'out', 'over', 'own', 'same', 'she', 'should', 'so', 'some', 'such',
    'than', 'that', 'the', 'their', 'theirs', 'them', 'then', 'there', 'these', 'they', 'this',
    'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 'we', 'were', 'what',
    'when', 'where', 'which', 'while', 'who', 'whom', 'why', 'will', 'with', 'would', 'you',
    'your', 'yours', 'experience', 'work', 'working', 'team', 'role', 'position', 'company',
    'looking', 'join', 'using', 'years', 'year', 'strong', 'ability', 'skills', 'required',
    'preferred', 'plus', 'bonus', 'responsibilities', 'requirements', 'qualifications', 'build',
    'building', 'develop', 'developing', 'collaborate', 'support', 'ensure', 'including',
  ]);

  const matchedSkills = catalogJdSkills.filter((s) => hasSkill(lowerResume, s));
  const missingSkills = catalogJdSkills.filter((s) => !hasSkill(lowerResume, s));

  // If JD didn't hit many catalog skills, fall back to top significant JD keywords
  let extraMatched = [];
  let extraMissing = [];
  if (catalogJdSkills.length < 5) {
    const freq = new Map();
    const tokens = lowerJd.match(/\b[a-z][a-z0-9+#.-]{2,}\b/g) || [];
    for (const t of tokens) {
      if (!stopWords.has(t)) {
        freq.set(t, (freq.get(t) || 0) + 1);
      }
    }
    const topJdTerms = [...freq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(([w]) => w);

    for (const term of topJdTerms) {
      if (catalogJdSkills.includes(term)) continue;
      if (hasSkill(lowerResume, term)) extraMatched.push(term);
      else extraMissing.push(term);
    }
  }

  const allMatched = [...new Set([...matchedSkills, ...extraMatched])];
  const allMissing = [...new Set([...missingSkills, ...extraMissing])];
  const total = allMatched.length + allMissing.length;
  const matchPercentage = total > 0 ? clamp((allMatched.length / total) * 100) : 50;

  return {
    matchPercentage,
    matchedKeywords: allMatched,
    missingKeywords: allMissing.slice(0, 14),
    totalTracked: total,
  };
}

/**
 * Recommends best-fitting job roles from detected skills & text.
 */
function evaluateRoleFit(lowerText, detectedSkills) {
  const ranked = ROLE_PROFILES.map((profile) => {
    const hits = profile.keywords.filter(
      (kw) => detectedSkills.includes(kw) || hasSkill(lowerText, kw)
    );
    const ratio = hits.length / Math.min(profile.keywords.length, 9);
    const score = clamp(ratio * 100, 15, 98);
    return {
      id: profile.id,
      title: profile.title,
      matchPercentage: score,
      matchedSkills: hits,
      missingCoreSkills: profile.keywords.filter((kw) => !hits.includes(kw)).slice(0, 5),
    };
  });

  ranked.sort((a, b) => b.matchPercentage - a.matchPercentage);
  return ranked.slice(0, 4);
}

/**
 * Computes suitability percentages & application strategy across company archetypes.
 */
function evaluateCompanyFit({
  overallScore,
  dimensions,
  skills,
  contacts,
  bullets,
  yearsOfExperience,
  sections,
  lowerText,
}) {
  const allSkills = skills.allFound;
  const categories = skills.byCategory;
  const hasGithubOrPortfolio = Boolean(contacts.github || contacts.portfolio);
  const hasProjects = sections.projects.length >= 2;
  const hasCerts = sections.certifications.length >= 1;

  const cloudScaleCount = (categories['Cloud, DevOps & Data'] || []).length;
  const fwCount = (categories['Frameworks & Libraries'] || []).length;
  const langCount = (categories['Languages & Core'] || []).length;
  const bizCount = (categories['Product, Design & Business'] || []).length;
  const leadCount = (categories['Leadership & Collaboration'] || []).length;
  const aiSecCount = (categories['AI & Security'] || []).length;

  const hasScaleSignals =
    /\b(distributed|scalability|high availability|latency|throughput|microservices|architecture|system design|millions?|billions?)\b/i.test(
      lowerText
    );
  const hasOwnershipSignals =
    /\b(end-to-end|0-to-1|from scratch|launched|shipped|mvp|startup|owned|founder|built)\b/i.test(
      lowerText
    );
  const hasEnterpriseSignals =
    /\b(compliance|soc 2|gdpr|hipaa|governance|enterprise|stakeholder|cross-functional|sla|migration|audit|security)\b/i.test(
      lowerText
    );
  const hasConsultingSignals =
    /\b(client|stakeholder|consulting|vendor|requirements|delivery|agile|scrum|presentation|workshop|engagement)\b/i.test(
      lowerText
    );

  // 1. FAANG / Big Tech & Tier-1 Product Companies
  const bigTechScore = clamp(
    dimensions.impactAndMetrics * 0.35 +
      dimensions.atsCompatibility * 0.15 +
      Math.min(100, (langCount * 12 + cloudScaleCount * 10 + (hasScaleSignals ? 25 : 0))) * 0.30 +
      Math.min(100, yearsOfExperience * 15 + (leadCount > 0 ? 20 : 0) + (bullets.strongVerbRatio * 35)) * 0.20
  );

  // 2. High-Growth Startups & Scale-ups (Series A–D)
  const startupScore = clamp(
    dimensions.impactAndMetrics * 0.25 +
      Math.min(100, fwCount * 15 + langCount * 10 + (hasGithubOrPortfolio ? 22 : 0) + (hasProjects ? 15 : 0)) * 0.40 +
      Math.min(100, (hasOwnershipSignals ? 35 : 10) + aiSecCount * 12 + cloudScaleCount * 8) * 0.20 +
      dimensions.structureAndCompleteness * 0.15
  );

  // 3. Enterprise / Fortune 500 & Regulated Corps (FinTech, HealthTech, Banks)
  const enterpriseScore = clamp(
    dimensions.atsCompatibility * 0.30 +
      dimensions.structureAndCompleteness * 0.25 +
      Math.min(100, (hasEnterpriseSignals ? 30 : 8) + (hasCerts ? 20 : 0) + cloudScaleCount * 10 + Math.min(35, yearsOfExperience * 9)) * 0.30 +
      dimensions.impactAndMetrics * 0.15
  );

  // 4. Consulting, Agencies & IT Services
  const consultingScore = clamp(
    dimensions.atsCompatibility * 0.20 +
      dimensions.structureAndCompleteness * 0.20 +
      Math.min(100, (hasConsultingSignals ? 35 : 10) + bizCount * 14 + allSkills.length * 4 + (hasCerts ? 18 : 0)) * 0.40 +
      dimensions.impactAndMetrics * 0.20
  );

  // 5. Early-Stage Startups / Internships / Junior Programs
  const juniorBonus = yearsOfExperience <= 2 ? 25 : 5;
  const earlyStageScore = clamp(
    juniorBonus +
      (hasProjects ? 22 : 6) +
      (hasGithubOrPortfolio ? 20 : 4) +
      Math.min(25, allSkills.length * 3) +
      dimensions.structureAndCompleteness * 0.15
  );

  const archetypes = [
    {
      id: 'high_growth_startup',
      name: 'High-Growth Startups & Scale-ups',
      examples: 'Series A–D tech startups, AI-native startups, fast-moving SaaS teams',
      fitPercentage: startupScore,
      whyItFits: [
        fwCount >= 3 ? `Strong modern build stack (${(categories['Frameworks & Libraries'] || []).slice(0, 4).join(', ')})` : null,
        hasGithubOrPortfolio ? 'Active GitHub/Portfolio link signals builder mindset' : null,
        hasOwnershipSignals ? 'Shows 0-to-1 / end-to-end ownership language' : null,
        hasProjects ? 'Dedicated Projects section proves hands-on execution' : null,
      ].filter(Boolean),
      gapsToClose: [
        !hasGithubOrPortfolio ? 'Add a GitHub or live portfolio link so founders/CTOs can inspect shipped work' : null,
        bullets.quantifiedRatio < 0.35 ? 'Highlight speed & user/revenue metrics (e.g., launch timelines, adoption %)' : null,
        fwCount < 2 ? 'Surface practical frameworks/tools used to ship production features' : null,
      ].filter(Boolean),
      howToApply:
        'Apply directly via startup boards (Wellfound, YC Work at a Startup, company careers) and send a crisp 3-line cold note to the hiring manager or engineering lead linking to 1 shipped project.',
    },
    {
      id: 'big_tech',
      name: 'Big Tech / FAANG & Tier-1 Product Companies',
      examples: 'Google, Microsoft, Amazon, Meta, Stripe, Atlassian, Uber',
      fitPercentage: bigTechScore,
      whyItFits: [
        bullets.quantifiedRatio >= 0.4 ? `Strong impact quantification (${Math.round(bullets.quantifiedRatio * 100)}% of bullets include numbers)` : null,
        hasScaleSignals ? 'Contains system design, latency, or large-scale engineering signals' : null,
        cloudScaleCount >= 3 ? `Solid infrastructure/data depth (${(categories['Cloud, DevOps & Data'] || []).slice(0, 4).join(', ')})` : null,
        dimensions.atsCompatibility >= 75 ? 'Clean ATS-friendly layout and standard section structure' : null,
      ].filter(Boolean),
      gapsToClose: [
        bullets.quantifiedRatio < 0.5 ? 'Raise quantified impact bullets to 50%+ with scale metrics (latency, throughput, % improvement, revenue)' : null,
        !hasScaleSignals ? 'Add architectural depth: scale handled, trade-offs, system reliability, or cross-team scope' : null,
        bullets.strongVerbRatio < 0.6 ? 'Start every bullet with strong impact verbs (Architected, Scaled, Reduced, Optimized)' : null,
      ].filter(Boolean),
      howToApply:
        'Tailor keywords tightly to the exact job requisition, secure an employee referral on LinkedIn before submitting, and prepare for structured DSA/system design + behavioral (STAR) interviews.',
    },
    {
      id: 'enterprise',
      name: 'Enterprise / Fortune 500 & Regulated Industries',
      examples: 'FinTech banks, Healthcare, Insurance, Telecom, Global Enterprise SaaS',
      fitPercentage: enterpriseScore,
      whyItFits: [
        dimensions.atsCompatibility >= 70 ? 'High ATS parseability for Workday / Taleo / Greenhouse portals' : null,
        hasEnterpriseSignals ? 'Demonstrates reliability, compliance, security, or cross-functional rigor' : null,
        yearsOfExperience >= 2 ? `Clear progression (${yearsOfExperience}+ yrs estimated experience)` : null,
        hasCerts ? 'Includes certifications/credentials valued by enterprise recruiters' : null,
      ].filter(Boolean),
      gapsToClose: [
        !hasCerts ? 'Consider adding relevant cloud/domain certifications (e.g., AWS, Azure, Scrum, Security)' : null,
        !hasEnterpriseSignals ? 'Highlight reliability, testing, security practices, or cross-team collaboration' : null,
        !sections.summary.length ? 'Add a concise 2–3 line Professional Summary aligned to enterprise roles' : null,
      ].filter(Boolean),
      howToApply:
        'Optimize exact job-title and skill keywords for automated ATS screening (Workday/SuccessFactors), emphasize stability, documentation, security/compliance awareness, and measurable operational gains.',
    },
    {
      id: 'consulting',
      name: 'Consulting, Agencies & IT Services',
      examples: 'Accenture, Deloitte, ThoughtWorks, Slalom, specialized digital agencies',
      fitPercentage: consultingScore,
      whyItFits: [
        allSkills.length >= 8 ? `Broad multi-tool versatility (${allSkills.length} recognized skills)` : null,
        hasConsultingSignals ? 'Shows client, stakeholder, or agile delivery experience' : null,
        bizCount >= 2 ? 'Good blend of technical + business/analytical fluency' : null,
      ].filter(Boolean),
      gapsToClose: [
        !hasConsultingSignals ? 'Emphasize stakeholder communication, client delivery, agile sprints, and gathering requirements' : null,
        bizCount < 2 ? 'Include business-outcome framing (cost saved, delivery speed, stakeholder alignment)' : null,
        !contacts.linkedin ? 'Add a polished LinkedIn URL—consulting recruiters heavily screen LinkedIn profiles' : null,
      ].filter(Boolean),
      howToApply:
        'Lead with adaptability across tech stacks, client-facing communication, and on-time delivery metrics. Connect with campus/experienced recruiters and highlight domain breadth.',
    },
    {
      id: 'early_stage_grad',
      name: 'Early-Stage / Seed Startups & Intern / Grad Roles',
      examples: 'Seed-stage teams, University Grad Programs, Rotational Apprenticeships',
      fitPercentage: earlyStageScore,
      whyItFits: [
        hasProjects ? 'Projects section demonstrates practical building ability' : null,
        hasGithubOrPortfolio ? 'Code/portfolio links make skills easy to verify quickly' : null,
        yearsOfExperience <= 2 ? 'Experience profile matches entry/junior or rotational expectations' : null,
      ].filter(Boolean),
      gapsToClose: [
        !hasProjects ? 'Add 2–3 detailed projects with problem, tech stack, and measurable outcome' : null,
        !hasGithubOrPortfolio ? 'Include GitHub + live demo links for your best projects' : null,
        overallScore < 65 ? 'Tighten formatting to 1 clean page and eliminate weak passive phrases' : null,
      ].filter(Boolean),
      howToApply:
        'Showcase live demos and GitHub repos right near the top, apply early in hiring cycles, and send brief personalized messages showing genuine interest in the company’s product.',
    },
  ];

  // Add readiness tier label to each archetype
  for (const item of archetypes) {
    if (item.fitPercentage >= 78) item.tier = 'Strong Best Fit';
    else if (item.fitPercentage >= 62) item.tier = 'Good Match';
    else if (item.fitPercentage >= 46) item.tier = 'Stretch Target';
    else item.tier = 'Build Gaps First';
  }

  archetypes.sort((a, b) => b.fitPercentage - a.fitPercentage);
  return archetypes;
}

/**
 * Builds prioritized improvement recommendations grounded in actual resume findings.
 */
function buildRecommendations({
  contacts,
  sections,
  detectedHeaders,
  wordCount,
  bullets,
  skills,
  jdMatch,
  pronounCount,
}) {
  const recs = [];

  if (!contacts.email || !contacts.phone) {
    recs.push({
      priority: 'High',
      category: 'Contact & ATS',
      title: 'Complete essential contact details',
      detail: `Missing ${[!contacts.email && 'email address', !contacts.phone && 'phone number'].filter(Boolean).join(' and ')}. Recruiters and ATS parsers require both at the top of your resume.`,
    });
  }

  if (!contacts.linkedin && !contacts.github && !contacts.portfolio) {
    recs.push({
      priority: 'High',
      category: 'Credibility',
      title: 'Add LinkedIn, GitHub, or Portfolio links',
      detail: 'No LinkedIn, GitHub, or personal website link was found. Adding clickable profile links significantly boosts callback rates across both startups and enterprise teams.',
    });
  }

  if (bullets.totalBullets < 4) {
    recs.push({
      priority: 'High',
      category: 'Readability',
      title: 'Convert dense paragraphs into scannable bullet points',
      detail: `Only ${bullets.totalBullets} bullet point(s) were detected. Recruiters spend ~7 seconds on an initial scan—use concise 1–2 line bullets starting with action verbs.`,
    });
  } else if (bullets.quantifiedRatio < 0.35) {
    recs.push({
      priority: 'High',
      category: 'Impact & Metrics',
      title: 'Quantify more achievements with numbers and outcomes',
      detail: `Only ${bullets.quantifiedCount} of ${bullets.totalBullets} bullets (${Math.round(bullets.quantifiedRatio * 100)}%) contain measurable metrics. Aim for 45%+ using %, $, latency, user counts, or time saved (XYZ formula: "Accomplished X as measured by Y by doing Z").`,
    });
  }

  if (bullets.weakPhraseHits.length > 0) {
    const phrases = [...new Set(bullets.weakPhraseHits.map((h) => `"${h.phrase}"`))].join(', ');
    recs.push({
      priority: 'High',
      category: 'Action Language',
      title: 'Replace passive filler phrases with strong action verbs',
      detail: `Detected passive phrases (${phrases}). Replace phrases like "Responsible for building..." with direct ownership verbs like "Architected...", "Automated...", or "Reduced...".`,
    });
  }

  if (!detectedHeaders.includes('skills')) {
    recs.push({
      priority: 'High',
      category: 'ATS Keywords',
      title: 'Add a dedicated Skills section',
      detail: 'No explicit Skills heading was detected. Group your core tools, languages, and methodologies cleanly so both ATS parsers and hiring managers spot them instantly.',
    });
  }

  if (!detectedHeaders.includes('experience') && !detectedHeaders.includes('projects')) {
    recs.push({
      priority: 'High',
      category: 'Structure',
      title: 'Include Experience or Projects with dates & outcomes',
      detail: 'Neither an Experience nor a Projects section was clearly detected. Use standard section headings ("Experience", "Projects") so ATS systems categorize your work accurately.',
    });
  }

  if (!detectedHeaders.includes('summary')) {
    recs.push({
      priority: 'Medium',
      category: 'Positioning',
      title: 'Add a tailored 2–3 line Professional Summary',
      detail: 'A crisp summary at the top immediately frames your seniority, core domain, and target company/role value proposition.',
    });
  }

  if (wordCount < 250) {
    recs.push({
      priority: 'High',
      category: 'Depth',
      title: 'Expand resume detail—currently too brief',
      detail: `Your resume has ~${wordCount} words. Most competitive 1-page resumes fall in the 350–700 word range with concrete project scope, tech stack, and results.`,
    });
  } else if (wordCount > 1100) {
    recs.push({
      priority: 'Medium',
      category: 'Conciseness',
      title: 'Trim length for faster recruiter scanning',
      detail: `Your resume is ~${wordCount} words. Unless you have 8+ years of senior leadership, tightening older/low-impact bullets to ~450–800 words improves readability.`,
    });
  }

  if (pronounCount >= 3) {
    recs.push({
      priority: 'Low',
      category: 'Style',
      title: 'Remove first-person pronouns ("I", "my", "me")',
      detail: `Found ${pronounCount} first-person pronoun occurrences. Standard resumes use implied first-person action statements (e.g., "Built..." instead of "I built...").`,
    });
  }

  if (skills.allFound.length < 6) {
    recs.push({
      priority: 'Medium',
      category: 'Skills Density',
      title: 'Surface more concrete technical or domain skills',
      detail: `Only ${skills.allFound.length} standardized skill keywords were matched. Make sure tools, frameworks, methodologies, and domain competencies are written explicitly (not hidden in vague prose).`,
    });
  }

  if (jdMatch && jdMatch.missingKeywords.length > 0) {
    recs.push({
      priority: jdMatch.matchPercentage < 60 ? 'High' : 'Medium',
      category: 'Job Match',
      title: 'Bridge missing Job Description keywords',
      detail: `Your resume matches ${jdMatch.matchPercentage}% of tracked JD terms. Consider naturally incorporating missing skills you genuinely possess: ${jdMatch.missingKeywords.slice(0, 8).join(', ')}.`,
    });
  }

  return recs;
}

/**
 * Computes a dedicated ATS compatibility score and granular checklist audit.
 */
function buildAtsAudit({
  contacts,
  detectedHeaders,
  wordCount,
  bullets,
  skills,
  pronounCount,
  atsCompatibility,
  jdMatch,
}) {
  const hasCoreContact = Boolean(contacts.email && contacts.phone);
  const hasAnyProfile = Boolean(contacts.linkedin || contacts.github || contacts.portfolio);
  const coreSections = ['experience', 'education', 'skills'].filter((s) =>
    detectedHeaders.includes(s)
  );
  const hasProjectFallback = detectedHeaders.includes('projects');

  const checks = [
    {
      id: 'contact_header',
      label: 'Contact Header Parseability',
      status: hasCoreContact ? (hasAnyProfile ? 'pass' : 'warn') : 'fail',
      detail: hasCoreContact
        ? hasAnyProfile
          ? 'Email, phone, and profile URL are cleanly parseable.'
          : 'Email & phone detected; add LinkedIn/GitHub for stronger recruiter lookup.'
        : `Missing ${[!contacts.email && 'email', !contacts.phone && 'phone'].filter(Boolean).join(' & ')} in parseable text.`,
    },
    {
      id: 'standard_headings',
      label: 'Standard ATS Section Headings',
      status:
        coreSections.length === 3
          ? 'pass'
          : coreSections.length >= 2 || (coreSections.length >= 1 && hasProjectFallback)
            ? 'warn'
            : 'fail',
      detail:
        detectedHeaders.length > 0
          ? `Detected headings: ${detectedHeaders.join(', ')}.`
          : 'No standard section headings detected (Experience, Education, Skills).',
    },
    {
      id: 'length_density',
      label: 'Length & Word Count Sweet Spot',
      status:
        wordCount >= 300 && wordCount <= 900
          ? 'pass'
          : wordCount >= 200 && wordCount <= 1150
            ? 'warn'
            : 'fail',
      detail: `${wordCount} words detected (ideal ATS range: 300–900 words).`,
    },
    {
      id: 'bullet_structure',
      label: 'Scannable Bullet Formatting',
      status: bullets.totalBullets >= 6 ? 'pass' : bullets.totalBullets >= 3 ? 'warn' : 'fail',
      detail: `${bullets.totalBullets} structured bullet(s) detected; ${bullets.quantifiedCount} quantified.`,
    },
    {
      id: 'keyword_readiness',
      label: jdMatch ? 'ATS & Job Description Keyword Density' : 'ATS Skill Keyword Density',
      status: jdMatch
        ? jdMatch.matchPercentage >= 70
          ? 'pass'
          : jdMatch.matchPercentage >= 45
            ? 'warn'
            : 'fail'
        : skills.allFound.length >= 8
          ? 'pass'
          : skills.allFound.length >= 4
            ? 'warn'
            : 'fail',
      detail: jdMatch
        ? `${jdMatch.matchPercentage}% JD keyword match (${jdMatch.matchedKeywords.length}/${jdMatch.totalTracked} keywords).`
        : `${skills.allFound.length} standardized skill keywords indexed.`,
    },
    {
      id: 'clean_language',
      label: 'Passive Phrase & Pronoun Check',
      status:
        bullets.weakPhraseHits.length === 0 && pronounCount <= 1
          ? 'pass'
          : bullets.weakPhraseHits.length <= 1 && pronounCount <= 3
            ? 'warn'
            : 'fail',
      detail:
        bullets.weakPhraseHits.length === 0 && pronounCount <= 1
          ? 'Direct, active phrasing with minimal first-person pronouns.'
          : `Found ${bullets.weakPhraseHits.length} passive phrase hit(s) and ${pronounCount} first-person pronoun(s).`,
    },
  ];

  // Blend formatting ATS compatibility with section/keyword/JD signals for final ATS Score %
  const sectionSignal = clamp((coreSections.length / 3) * 100);
  const keywordSignal = jdMatch
    ? jdMatch.matchPercentage
    : clamp(Math.min(100, skills.allFound.length * 9));
  const atsScore = clamp(
    atsCompatibility * 0.55 + sectionSignal * 0.25 + keywordSignal * 0.20
  );

  let atsStatus = 'High ATS Risk';
  if (atsScore >= 82) atsStatus = 'ATS-Optimized';
  else if (atsScore >= 68) atsStatus = 'ATS-Friendly';
  else if (atsScore >= 50) atsStatus = 'Needs ATS Fixes';

  return {
    atsScore,
    atsStatus,
    passedCount: checks.filter((c) => c.status === 'pass').length,
    totalChecks: checks.length,
    checks,
  };
}

/**
 * Runs a full scan and quality/company-fit analysis on plain resume text.
 * @param {string} rawText
 * @param {{ jobDescription?: string, targetRole?: string }} [options]
 */
export function analyzeResume(rawText, options = {}) {
  const text = String(rawText || '').trim();
  if (text.length < 40) {
    throw new Error('Resume text is too short to analyze. Please provide a complete resume.');
  }

  const lines = text.split(/\r?\n/);
  const lowerText = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const { sections, detectedHeaders } = parseSections(lines);
  const contacts = extractContacts(text);
  const yearsOfExperience = estimateExperienceYears(sections, text);
  const seniority = classifySeniority(
    yearsOfExperience,
    lowerText,
    sections.experience.length > 0 || detectedHeaders.includes('experience')
  );
  const bullets = analyzeBullets(lines, sections);
  const skills = extractSkills(lowerText);
  const jdMatch = matchJobDescription(lowerText, options.jobDescription);

  const pronounMatches = text.match(/\b(I|my|me|myself)\b/g) || [];
  const pronounCount = pronounMatches.length;

  // --- Compute 4 Core Dimension Percentages (0–100) ---

  // 1. ATS & Formatting Compatibility
  let atsScore = 25;
  if (contacts.email) atsScore += 18;
  if (contacts.phone) atsScore += 12;
  if (contacts.linkedin || contacts.github || contacts.portfolio) atsScore += 12;
  if (wordCount >= 300 && wordCount <= 900) atsScore += 20;
  else if (wordCount >= 200 && wordCount <= 1150) atsScore += 12;
  else atsScore += 4;
  if (bullets.totalBullets >= 6) atsScore += 10;
  else if (bullets.totalBullets >= 3) atsScore += 5;
  if (pronounCount === 0) atsScore += 3;
  else if (pronounCount >= 4) atsScore -= 8;
  const atsCompatibility = clamp(atsScore);

  // 2. Impact & Quantification
  let impactScore = 15;
  if (bullets.totalBullets > 0) {
    impactScore += Math.min(45, bullets.quantifiedRatio * 75);
    impactScore += Math.min(30, bullets.strongVerbRatio * 42);
    impactScore += bullets.totalBullets >= 6 ? 10 : bullets.totalBullets * 1.5;
    impactScore -= Math.min(20, bullets.weakPhraseHits.length * 6);
  } else {
    // Fallback if unbulleted prose still contains numbers/verbs
    const numberCount = (text.match(/\d+%|\$\d+/g) || []).length;
    impactScore += Math.min(35, numberCount * 8);
  }
  const impactAndMetrics = clamp(impactScore);

  // 3. Skills & Technical/Domain Depth
  const categoryCount = Object.keys(skills.byCategory).length;
  let skillsScore = Math.min(55, skills.allFound.length * 4.5) + Math.min(30, categoryCount * 8);
  if (detectedHeaders.includes('skills')) skillsScore += 15;
  if (jdMatch) {
    skillsScore = skillsScore * 0.65 + jdMatch.matchPercentage * 0.35;
  }
  const skillsAndDepth = clamp(skillsScore);

  // 4. Structure & Completeness
  let structureScore = 10;
  if (detectedHeaders.includes('experience')) structureScore += 25;
  else if (detectedHeaders.includes('projects')) structureScore += 16;
  if (detectedHeaders.includes('education')) structureScore += 20;
  if (detectedHeaders.includes('skills')) structureScore += 18;
  if (detectedHeaders.includes('summary')) structureScore += 12;
  if (detectedHeaders.includes('projects') && detectedHeaders.includes('experience')) structureScore += 8;
  if (detectedHeaders.includes('certifications')) structureScore += 7;
  const structureAndCompleteness = clamp(structureScore);

  const dimensions = {
    atsCompatibility,
    impactAndMetrics,
    skillsAndDepth,
    structureAndCompleteness,
  };

  // Weighted Overall Resume Percentage
  let overallScore = clamp(
    atsCompatibility * 0.25 +
      impactAndMetrics * 0.32 +
      skillsAndDepth * 0.25 +
      structureAndCompleteness * 0.18
  );
  if (jdMatch) {
    overallScore = clamp(overallScore * 0.82 + jdMatch.matchPercentage * 0.18);
  }

  let grade = 'C';
  let readinessLabel = 'Needs Targeted Improvements';
  if (overallScore >= 85) {
    grade = 'A';
    readinessLabel = 'Interview-Ready (Top Tier)';
  } else if (overallScore >= 72) {
    grade = 'B+';
    readinessLabel = 'Strong & Competitive';
  } else if (overallScore >= 58) {
    grade = 'B-';
    readinessLabel = 'Solid Base — Improve Impact & Keywords';
  } else if (overallScore >= 42) {
    grade = 'C';
    readinessLabel = 'Needs Restructuring & Quantification';
  } else {
    grade = 'D';
    readinessLabel = 'Major Overhaul Recommended';
  }

  const companyMatches = evaluateCompanyFit({
    overallScore,
    dimensions,
    skills,
    contacts,
    bullets,
    yearsOfExperience,
    sections,
    lowerText,
  });

  const recommendedRoles = evaluateRoleFit(lowerText, skills.allFound);
  const primaryRoleQuery =
    (options.targetRole && String(options.targetRole).trim()) ||
    recommendedRoles[0]?.title ||
    'Software Engineer';

  for (const companyType of companyMatches) {
    companyType.suggestedCompanies = selectCompaniesForArchetype(
      companyType.id,
      skills.allFound,
      primaryRoleQuery
    );
  }

  // Deduplicate top suggested companies from the #1 and #2 best-fit company types
  const seenCompanyNames = new Set();
  const topSuggestedCompanies = [];
  for (const tier of companyMatches.slice(0, 2)) {
    for (const c of tier.suggestedCompanies || []) {
      if (!seenCompanyNames.has(c.name)) {
        seenCompanyNames.add(c.name);
        topSuggestedCompanies.push({
          ...c,
          companyType: tier.name,
          fitPercentage: tier.fitPercentage,
        });
      }
    }
  }

  const jobBoardLinks = buildJobSearchLinks(primaryRoleQuery, seniority);

  const recommendations = buildRecommendations({
    contacts,
    sections,
    detectedHeaders,
    wordCount,
    bullets,
    skills,
    jdMatch,
    pronounCount,
  });

  const atsAudit = buildAtsAudit({
    contacts,
    detectedHeaders,
    wordCount,
    bullets,
    skills,
    pronounCount,
    atsCompatibility,
    jdMatch,
  });

  return {
    overallScore,
    atsScore: atsAudit.atsScore,
    atsAudit,
    grade,
    readinessLabel,
    dimensions,
    profile: {
      wordCount,
      estimatedReadingSeconds: Math.max(10, Math.round((wordCount / 220) * 60)),
      yearsOfExperience,
      seniority,
      contacts,
      detectedSections: detectedHeaders,
      totalBullets: bullets.totalBullets,
      quantifiedBullets: bullets.quantifiedCount,
      quantifiedPercentage: clamp(bullets.quantifiedRatio * 100),
      strongVerbPercentage: clamp(bullets.strongVerbRatio * 100),
    },
    skills: {
      totalDetected: skills.allFound.length,
      byCategory: skills.byCategory,
      all: skills.allFound,
    },
    companyRecommendations: {
      topPick: companyMatches[0],
      runnerUp: companyMatches[1],
      allCompanyTypes: companyMatches,
    },
    applyResources: {
      primaryRoleQuery,
      topSuggestedCompanies,
      jobBoardLinks,
    },
    recommendedRoles,
    jdMatch,
    bulletDiagnostics: {
      weakPhraseHits: bullets.weakPhraseHits,
      unquantifiedSamples: bullets.sampleWeakOrUnquantified,
    },
    recommendations,
    targetRoleInput: options.targetRole ? String(options.targetRole).trim() : null,
  };
}
