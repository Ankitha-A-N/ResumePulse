const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

export const LIVE_ATS_SOURCES = [
  { company: 'Stripe', ats: 'greenhouse', board: 'stripe', archetype: 'big_tech' },
  { company: 'Figma', ats: 'greenhouse', board: 'figma', archetype: 'high_growth_startup' },
  { company: 'Databricks', ats: 'greenhouse', board: 'databricks', archetype: 'high_growth_startup' },
  { company: 'Cloudflare', ats: 'greenhouse', board: 'cloudflare', archetype: 'high_growth_startup' },
  { company: 'Vercel', ats: 'greenhouse', board: 'vercel', archetype: 'high_growth_startup' },
  { company: 'Anthropic', ats: 'greenhouse', board: 'anthropic', archetype: 'high_growth_startup' },
  { company: 'Scale AI', ats: 'greenhouse', board: 'scaleai', archetype: 'high_growth_startup' },
  { company: 'MongoDB', ats: 'greenhouse', board: 'mongodb', archetype: 'enterprise' },
  { company: 'GitLab', ats: 'greenhouse', board: 'gitlab', archetype: 'enterprise' },
  { company: 'Twilio', ats: 'greenhouse', board: 'twilio', archetype: 'enterprise' },
  { company: 'Airbnb', ats: 'greenhouse', board: 'airbnb', archetype: 'big_tech' },
  { company: 'Lyft', ats: 'greenhouse', board: 'lyft', archetype: 'big_tech' },
  { company: 'Dropbox', ats: 'greenhouse', board: 'dropbox', archetype: 'big_tech' },
  { company: 'Reddit', ats: 'greenhouse', board: 'reddit', archetype: 'big_tech' },
  { company: 'Coinbase', ats: 'greenhouse', board: 'coinbase', archetype: 'big_tech' },
  { company: 'Discord', ats: 'greenhouse', board: 'discord', archetype: 'high_growth_startup' },
  { company: 'Linear', ats: 'ashby', board: 'linear', archetype: 'high_growth_startup' },
  { company: 'Palantir', ats: 'lever', board: 'palantir', archetype: 'enterprise' },
  { company: 'Arbeitnow (Multi-Industry)', ats: 'arbeitnow', board: 'arbeitnow', archetype: 'general' },
  { company: 'Remotive (Remote Global)', ats: 'remotive', board: 'remotive', archetype: 'general' },
];

const INTERN_REGEX = /\b(intern|internship|co-op|coop|new grad|university|campus|apprentice|fellowship|early career)\b/i;

let cachedListings = null;
let cacheExpiresAt = 0;

function normalizeLocation(raw) {
  if (!raw) return 'Unspecified';
  if (typeof raw === 'string') return raw.trim() || 'Unspecified';
  if (typeof raw?.name === 'string') return raw.name.trim() || 'Unspecified';
  return 'Unspecified';
}

async function fetchSourceJobs(source, fetchImpl = fetch) {
  const signal = AbortSignal.timeout(5500);

  if (source.ats === 'greenhouse') {
    const url = `https://boards-api.greenhouse.io/v1/boards/${source.board}/jobs`;
    const res = await fetchImpl(url, { signal });
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data?.jobs) ? data.jobs : [];
    return list
      .filter((j) => j?.title && j?.absolute_url)
      .map((j) => ({
        id: `gh-${source.board}-${j.id}`,
        company: source.company,
        archetype: source.archetype,
        title: String(j.title).trim(),
        location: normalizeLocation(j.location),
        isInternship: INTERN_REGEX.test(j.title),
        updatedAt: j.updated_at || null,
        applyUrl: j.absolute_url,
        source: 'Greenhouse ATS',
      }));
  }

  if (source.ats === 'lever') {
    const url = `https://api.lever.co/v0/postings/${source.board}?mode=json`;
    const res = await fetchImpl(url, { signal });
    if (!res.ok) return [];
    const list = await res.json();
    if (!Array.isArray(list)) return [];
    return list
      .filter((j) => j?.text && j?.hostedUrl)
      .map((j) => ({
        id: `lv-${source.board}-${j.id}`,
        company: source.company,
        archetype: source.archetype,
        title: String(j.text).trim(),
        location: normalizeLocation(j.categories?.location),
        isInternship: INTERN_REGEX.test(j.text),
        updatedAt: j.createdAt ? new Date(j.createdAt).toISOString() : null,
        applyUrl: j.hostedUrl,
        source: 'Lever ATS',
      }));
  }

  if (source.ats === 'ashby') {
    const url = `https://api.ashbyhq.com/posting-api/job-board/${source.board}`;
    const res = await fetchImpl(url, { signal });
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data?.jobs) ? data.jobs : [];
    return list
      .filter((j) => j?.title && j?.jobUrl && j?.isListed !== false)
      .map((j) => ({
        id: `ash-${source.board}-${j.id || j.title}`,
        company: source.company,
        archetype: source.archetype,
        title: String(j.title).trim(),
        location: normalizeLocation(j.location),
        isInternship: INTERN_REGEX.test(j.title),
        updatedAt: j.publishedAt || null,
        applyUrl: j.jobUrl,
        source: 'Ashby ATS',
      }));
  }

  if (source.ats === 'arbeitnow') {
    const url = 'https://www.arbeitnow.com/api/job-board-api';
    const res = await fetchImpl(url, { signal });
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data?.data) ? data.data : [];
    return list
      .filter((j) => j?.title && j?.url && j?.company_name)
      .slice(0, 120)
      .map((j) => ({
        id: `ab-${j.slug || j.title}`,
        company: String(j.company_name).trim(),
        archetype: 'general',
        title: String(j.title).trim(),
        location: j.remote ? `Remote (${j.location || 'Global'})` : normalizeLocation(j.location),
        isInternship: INTERN_REGEX.test(j.title),
        updatedAt: j.created_at ? new Date(j.created_at * 1000).toISOString() : null,
        applyUrl: j.url,
        source: 'Arbeitnow Live',
      }));
  }

  if (source.ats === 'remotive') {
    const url = 'https://remotive.com/api/remote-jobs?limit=60';
    const res = await fetchImpl(url, { signal });
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data?.jobs) ? data.jobs : [];
    return list
      .filter((j) => j?.title && j?.url && j?.company_name)
      .map((j) => ({
        id: `rm-${j.id}`,
        company: String(j.company_name).trim(),
        archetype: 'general',
        title: String(j.title).trim(),
        location: normalizeLocation(j.candidate_required_location || 'Remote'),
        isInternship: INTERN_REGEX.test(j.title),
        updatedAt: j.publication_date || null,
        applyUrl: j.url,
        source: 'Remotive Live',
      }));
  }

  return [];
}

/**
 * Loads all currently active jobs from configured company ATS boards (cached 15 min).
 */
export async function getAllLiveJobs({ fetchImpl = fetch, forceRefresh = false } = {}) {
  const now = Date.now();
  if (!forceRefresh && cachedListings && now < cacheExpiresAt) {
    return cachedListings;
  }

  const settled = await Promise.allSettled(
    LIVE_ATS_SOURCES.map((src) => fetchSourceJobs(src, fetchImpl))
  );

  let activeBoards = 0;
  const allJobs = [];
  for (const result of settled) {
    if (result.status === 'fulfilled' && result.value.length > 0) {
      activeBoards += 1;
      allJobs.push(...result.value);
    }
  }

  const payload = {
    jobs: allJobs,
    activeBoards,
    totalActiveOpenings: allJobs.length,
    fetchedAt: new Date().toISOString(),
  };

  if (allJobs.length > 0) {
    cachedListings = payload;
    cacheExpiresAt = now + CACHE_TTL_MS;
  }

  return payload;
}

/**
 * Filters and ranks live active jobs/internships for a candidate's role, skills, and seniority.
 */
export async function findMatchingLiveJobs({
  role = '',
  skills = [],
  seniority = '',
  jobType = 'all', // 'all' | 'internship' | 'fulltime'
  query = '',
  limit = 18,
  fetchImpl = fetch,
} = {}) {
  const catalog = await getAllLiveJobs({ fetchImpl });

  const normalizedType = String(jobType || 'all').toLowerCase();
  const isEntry = /student|entry|intern|junior/i.test(seniority);
  const roleTokens = String(role || '')
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/)
    .filter((t) => t.length >= 2 && !['and', 'or', 'the', 'for'].includes(t));
  const skillTokens = (skills || []).map((s) => s.toLowerCase());
  const searchLower = String(query || '').trim().toLowerCase();

  let filtered = catalog.jobs;
  if (normalizedType === 'internship') {
    filtered = filtered.filter((j) => j.isInternship);
  } else if (normalizedType === 'fulltime') {
    filtered = filtered.filter((j) => !j.isInternship);
  }

  if (searchLower) {
    filtered = filtered.filter(
      (j) =>
        j.title.toLowerCase().includes(searchLower) ||
        j.company.toLowerCase().includes(searchLower) ||
        j.location.toLowerCase().includes(searchLower)
    );
  }

  const scored = filtered.map((job) => {
    const titleLower = job.title.toLowerCase();
    let score = 0;

    for (const token of roleTokens) {
      if (titleLower.includes(token)) score += 12;
    }
    for (const skill of skillTokens) {
      if (skill.length >= 2 && titleLower.includes(skill)) score += 10;
    }

    // General engineering / analyst / product baseline alignment if role mentions it
    if (/engineer|developer|software/i.test(role) && /\b(engineer|developer|software)\b/i.test(titleLower)) {
      score += 15;
    }
    if (/data|ml|ai/i.test(role) && /\b(data|machine learning|ai|analytics)\b/i.test(titleLower)) {
      score += 15;
    }
    if (/product/i.test(role) && /\b(product manager|product)\b/i.test(titleLower)) {
      score += 15;
    }
    if (/marketing|growth|seo|content/i.test(role) && /\b(marketing|growth|seo|content|brand)\b/i.test(titleLower)) {
      score += 15;
    }
    if (/sales|account|customer|business/i.test(role) && /\b(sales|account|customer|business development|success)\b/i.test(titleLower)) {
      score += 15;
    }
    if (/finance|operations|hr|recruiting/i.test(role) && /\b(finance|accounting|operations|supply|hr|people|recruiter|talent)\b/i.test(titleLower)) {
      score += 15;
    }
    if (/design|ui\/ux/i.test(role) && /\b(design|designer|ux|ui|creative)\b/i.test(titleLower)) {
      score += 15;
    }

    if (isEntry && job.isInternship) score += 20;
    if (!isEntry && !job.isInternship) score += 6;

    return {
      ...job,
      relevanceScore: score,
    };
  });

  scored.sort((a, b) => b.relevanceScore - a.relevanceScore);

  const totalMatching = scored.length;
  const internshipCount = catalog.jobs.filter((j) => j.isInternship).length;

  return {
    activeBoards: catalog.activeBoards,
    totalActiveOpenings: catalog.totalActiveOpenings,
    totalInternshipOpenings: internshipCount,
    totalMatching,
    fetchedAt: catalog.fetchedAt,
    jobs: scored.slice(0, limit),
  };
}

export function clearLiveJobsCache() {
  cachedListings = null;
  cacheExpiresAt = 0;
}
