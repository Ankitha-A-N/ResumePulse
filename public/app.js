const SAMPLES = {
  senior: `Alex Rivera
alex.rivera@email.com | +1 (415) 555-0192 | linkedin.com/in/alexrivera | github.com/arivera

SUMMARY
Senior Full-Stack Engineer with 5+ years of experience building high-throughput SaaS platforms, distributed APIs, and modern React applications.

EXPERIENCE
Senior Software Engineer — CloudScale Inc. (2022 - Present)
- Architected a multi-tenant Node.js and TypeScript microservices backend serving 1.2M+ monthly active users at 99.98% availability.
- Reduced p95 API latency by 42% (from 380ms to 220ms) by introducing Redis caching and optimizing PostgreSQL query indexes.
- Led migration from monolith CI/CD to Docker, Kubernetes, and GitHub Actions, cutting deployment time by 65%.
- Mentored 4 junior engineers through weekly architecture reviews and standardized TypeScript testing practices.

Software Engineer — FinFlow Labs (2020 - 2022)
- Built real-time analytics dashboards in React and Redux used by 450+ enterprise finance teams.
- Automated invoice reconciliation pipelines with Python and AWS Lambda, saving 18 hours of manual ops work per week.
- Integrated OAuth 2.0 and JWT role-based access control to pass SOC 2 Type II security audit.

PROJECTS
OpenPulse Monitor — github.com/arivera/openpulse
- Shipped an open-source distributed uptime monitor in Go and React with Prometheus metrics (1,400+ GitHub stars).

TECHNICAL SKILLS
Languages: TypeScript, JavaScript, Python, Go, SQL
Frameworks: React, Next.js, Node.js, Express, Redux
Cloud & Data: AWS, Docker, Kubernetes, PostgreSQL, Redis, Kafka, CI/CD, GitHub Actions, Prometheus
Security & Leadership: OAuth, JWT, SOC 2, System Design, Mentoring, Agile

EDUCATION
B.S. in Computer Science — University of California, Davis (2016 - 2020)`,

  student: `Priya Nair
priya.nair@university.edu | +1 (650) 555-0148 | github.com/priyanair | linkedin.com/in/priyanair

SUMMARY
Final-year Computer Science undergraduate passionate about full-stack web development, applied AI, and shipping fast user-facing products.

PROJECTS
CampusEats — Full-Stack Food Pre-Order App (2025)
- Built a full-stack web app using React, Next.js, Node.js, Express, and MongoDB for 300+ student beta testers.
- Implemented Stripe checkout and order status webhooks, reducing pickup wait time by 35%.

StudyBuddy RAG Assistant (2025)
- Developed a Generative AI PDF Q&A assistant using Python, FastAPI, LangChain, and OpenAI embeddings.
- Deployed containerized backend on Docker and AWS EC2 with GitHub Actions CI/CD.

EXPERIENCE
Software Engineering Intern — NovaHealth Tech (Summer 2024)
- Developed 8 accessible UI components in React and Tailwind CSS, improving Lighthouse accessibility score from 74 to 96.
- Wrote automated integration tests reducing regression bugs by 25%.

TECHNICAL SKILLS
Languages: Python, JavaScript, TypeScript, Java, SQL, HTML, CSS
Frameworks: React, Next.js, Node.js, Express, FastAPI, Tailwind
Tools & Cloud: Git, Docker, AWS, MongoDB, PostgreSQL, GitHub Actions, Figma, Agile

EDUCATION
B.S. in Computer Science (Expected May 2026) — San Jose State University`,

  business: `Maya Lin
maya.lin@email.com | +1 (312) 555-0174 | linkedin.com/in/mayalin

SUMMARY
Growth & Digital Marketing Specialist with 3+ years of experience driving B2B lead generation, SEO/SEM campaigns, and lifecycle email marketing.

EXPERIENCE
Digital Marketing Specialist — BrightPath Solutions (2023 - Present)
- Grew organic search traffic by 68% and increased qualified B2B leads by 42% through SEO content marketing and HubSpot automation.
- Managed $45,000/month paid search (SEM) and social media campaigns, lowering cost-per-acquisition by 24%.
- Collaborated with sales and account management teams using Salesforce CRM and Google Analytics KPIs.

Marketing Coordinator — Horizon Retail Group (2021 - 2023)
- Executed email marketing and A/B testing campaigns for 120,000+ subscribers, lifting click-through rates by 19%.
- Built monthly executive dashboards in Excel and Tableau to track go-to-market ROI.

SKILLS
Digital Marketing, SEO, SEM, Google Analytics, Content Marketing, Email Marketing, HubSpot, Salesforce, CRM, A/B Testing, Copywriting, Excel, Tableau, KPI, Stakeholder Management

EDUCATION
B.B.A. in Marketing — University of Illinois Chicago (2017 - 2021)`,

  weak: `John Doe
johndoe@mail.com

Objective
I am a hardworking and detail-oriented team player looking for a good job in a reputed company where I can use my skills and grow my career.

Work History
Junior Developer at ABC Solutions (2023 - 2024)
Responsible for working on website pages and fixing bugs. Helped with database updates and assisted with testing. Worked on various tasks assigned by my manager.

Education
Bachelor of Technology in Information Technology (2023)`,
};

const els = {
  // Navigation & Home
  navAuthBtn: document.getElementById('navAuthBtn'),
  userBadgeWrap: document.getElementById('userBadgeWrap'),
  userBadgeText: document.getElementById('userBadgeText'),
  logoutBtn: document.getElementById('logoutBtn'),
  homeWelcomeTitle: document.getElementById('homeWelcomeTitle'),
  homeStartBtn: document.getElementById('homeStartBtn'),
  aboutCtaBtn: document.getElementById('aboutCtaBtn'),
  homeStatScans: document.getElementById('homeStatScans'),
  homeStatBestScore: document.getElementById('homeStatBestScore'),
  homeStatBestAts: document.getElementById('homeStatBestAts'),
  homeStatTopCompany: document.getElementById('homeStatTopCompany'),

  // Auth Gate
  authTabLogin: document.getElementById('authTabLogin'),
  authTabRegister: document.getElementById('authTabRegister'),
  authTabVerify: document.getElementById('authTabVerify'),
  authErrorBanner: document.getElementById('authErrorBanner'),
  authInfoBanner: document.getElementById('authInfoBanner'),
  loginForm: document.getElementById('loginForm'),
  loginIdentifier: document.getElementById('loginIdentifier'),
  loginPassword: document.getElementById('loginPassword'),
  registerForm: document.getElementById('registerForm'),
  registerUsername: document.getElementById('registerUsername'),
  registerName: document.getElementById('registerName'),
  registerEmail: document.getElementById('registerEmail'),
  registerPassword: document.getElementById('registerPassword'),
  verifyForm: document.getElementById('verifyForm'),
  verifyIdentifier: document.getElementById('verifyIdentifier'),
  verifyCode: document.getElementById('verifyCode'),
  resendCodeBtn: document.getElementById('resendCodeBtn'),

  // Input & Scan
  tabUpload: document.getElementById('tabUpload'),
  tabPaste: document.getElementById('tabPaste'),
  uploadPanel: document.getElementById('uploadPanel'),
  pastePanel: document.getElementById('pastePanel'),
  dropZone: document.getElementById('dropZone'),
  resumeFile: document.getElementById('resumeFile'),
  dropText: document.getElementById('dropText'),
  fileInfo: document.getElementById('fileInfo'),
  resumeText: document.getElementById('resumeText'),
  resumeTitle: document.getElementById('resumeTitle'),
  targetRole: document.getElementById('targetRole'),
  jobDescription: document.getElementById('jobDescription'),
  analyzeForm: document.getElementById('analyzeForm'),
  analyzeBtn: document.getElementById('analyzeBtn'),
  btnLabel: document.getElementById('btnLabel'),
  clearBtn: document.getElementById('clearBtn'),
  errorBanner: document.getElementById('errorBanner'),
  autoSaveHint: document.getElementById('autoSaveHint'),

  // History & Comparison
  refreshHistoryBtn: document.getElementById('refreshHistoryBtn'),
  historyEmpty: document.getElementById('historyEmpty'),
  historyTableWrap: document.getElementById('historyTableWrap'),
  historyTableBody: document.getElementById('historyTableBody'),
  compareNeedTwoNotice: document.getElementById('compareNeedTwoNotice'),
  compareControlsBar: document.getElementById('compareControlsBar'),
  compareBaseSelect: document.getElementById('compareBaseSelect'),
  compareTargetSelect: document.getElementById('compareTargetSelect'),
  compareBtn: document.getElementById('compareBtn'),
  compareErrorBanner: document.getElementById('compareErrorBanner'),
  compareResultsSection: document.getElementById('compareResultsSection'),
  closeCompareBtn: document.getElementById('closeCompareBtn'),
  compareVerdictTitle: document.getElementById('compareVerdictTitle'),
  compareVerdictSummary: document.getElementById('compareVerdictSummary'),
  compareVerdictBanner: document.getElementById('compareVerdictBanner'),
  compareHeadlineGrid: document.getElementById('compareHeadlineGrid'),
  compareDimensionsList: document.getElementById('compareDimensionsList'),
  compareCompanyList: document.getElementById('compareCompanyList'),
  compareSkillsDiff: document.getElementById('compareSkillsDiff'),
  compareIssuesDiff: document.getElementById('compareIssuesDiff'),

  // Results Dashboard
  resultsSection: document.getElementById('resultsSection'),
  sourceMeta: document.getElementById('sourceMeta'),
  scoreArc: document.getElementById('scoreArc'),
  overallScoreValue: document.getElementById('overallScoreValue'),
  gradeBadge: document.getElementById('gradeBadge'),
  atsScoreHeroValue: document.getElementById('atsScoreHeroValue'),
  atsStatusBadge: document.getElementById('atsStatusBadge'),
  atsChecksSummary: document.getElementById('atsChecksSummary'),
  readinessLabel: document.getElementById('readinessLabel'),
  profileMetaGrid: document.getElementById('profileMetaGrid'),
  contactPills: document.getElementById('contactPills'),
  dimensionsList: document.getElementById('dimensionsList'),
  atsAuditGrid: document.getElementById('atsAuditGrid'),
  topCompanyCards: document.getElementById('topCompanyCards'),
  allCompanyList: document.getElementById('allCompanyList'),
  applySubtitle: document.getElementById('applySubtitle'),
  liveJobsStatus: document.getElementById('liveJobsStatus'),
  refreshLiveJobsBtn: document.getElementById('refreshLiveJobsBtn'),
  liveJobsSearch: document.getElementById('liveJobsSearch'),
  liveJobsList: document.getElementById('liveJobsList'),
  suggestedCompaniesGrid: document.getElementById('suggestedCompaniesGrid'),
  jobBoardLinksGrid: document.getElementById('jobBoardLinksGrid'),
  rolesList: document.getElementById('rolesList'),
  skillsCountText: document.getElementById('skillsCountText'),
  skillsCategories: document.getElementById('skillsCategories'),
  jdMatchCard: document.getElementById('jdMatchCard'),
  jdMatchPercent: document.getElementById('jdMatchPercent'),
  jdMatchedList: document.getElementById('jdMatchedList'),
  jdMissingList: document.getElementById('jdMissingList'),
  recommendationsList: document.getElementById('recommendationsList'),
  diagnosticsBox: document.getElementById('diagnosticsBox'),
  downloadReportBtn: document.getElementById('downloadReportBtn'),
  printReportBtn: document.getElementById('printReportBtn'),
  toastContainer: document.getElementById('toastContainer'),
};

let activeMode = 'upload';
let selectedFile = null;
let lastResult = null;
let currentUser = null;
let savedResumes = [];
let currentView = 'auth';
let currentLiveJobType = 'all';

const PUBLIC_VIEWS = new Set(['auth', 'home', 'about']);
const AUTHED_VIEWS = new Set(['home', 'scanner', 'history', 'compare', 'about']);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function scoreColor(score) {
  if (score >= 78) return '#34d399';
  if (score >= 60) return '#67e8f9';
  if (score >= 45) return '#fbbf24';
  return '#fb7185';
}

function readinessStyle(score) {
  if (score >= 78) return { bg: 'rgba(16, 185, 129, 0.16)', color: '#6ee7b7' };
  if (score >= 60) return { bg: 'rgba(6, 182, 212, 0.16)', color: '#67e8f9' };
  if (score >= 45) return { bg: 'rgba(245, 158, 11, 0.16)', color: '#fcd34d' };
  return { bg: 'rgba(244, 63, 94, 0.16)', color: '#fda4af' };
}

function deltaLabel(delta) {
  if (delta > 0) return `+${delta}%`;
  if (delta < 0) return `${delta}%`;
  return '0%';
}

function deltaClass(delta) {
  if (delta > 0) return 'delta-pos';
  if (delta < 0) return 'delta-neg';
  return 'delta-zero';
}

function showToast(message) {
  if (!els.toastContainer) return;
  const toast = el('div', 'toast', message);
  els.toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// --- Multi-Page View Router ---

function navigateTo(viewName, updateHash = true) {
  const isSignedIn = Boolean(currentUser && currentUser.verified);
  let target = viewName || (isSignedIn ? 'home' : 'auth');

  if (!isSignedIn && !PUBLIC_VIEWS.has(target)) {
    target = 'auth';
    showToast('Please sign in & verify first to open that page.');
  }
  if (isSignedIn && !AUTHED_VIEWS.has(target)) {
    target = 'home';
  }

  currentView = target;
  document.querySelectorAll('.page-view').forEach((sec) => {
    sec.classList.toggle('hidden', sec.getAttribute('data-view') !== target);
  });

  document.querySelectorAll('.nav-link').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-nav') === target);
  });

  if (updateHash && window.location.hash !== `#${target}`) {
    window.location.hash = target;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function syncRouteFromHash() {
  const hash = window.location.hash.replace(/^#/, '').trim();
  const isSignedIn = Boolean(currentUser && currentUser.verified);
  if (hash) {
    navigateTo(hash, false);
  } else {
    navigateTo(isSignedIn ? 'home' : 'auth', false);
  }
}

function setResultTab(tabName) {
  document.querySelectorAll('.result-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-rtab') === tabName);
  });
  document.querySelectorAll('.result-panel').forEach((panel) => {
    const key = panel.getAttribute('data-rpanel');
    panel.classList.toggle('hidden', tabName !== 'all' && key !== tabName);
  });
}

function setMode(mode) {
  activeMode = mode;
  const isUpload = mode === 'upload';
  els.tabUpload.classList.toggle('active', isUpload);
  els.tabPaste.classList.toggle('active', !isUpload);
  els.tabUpload.setAttribute('aria-selected', String(isUpload));
  els.tabPaste.setAttribute('aria-selected', String(!isUpload));
  els.uploadPanel.classList.toggle('hidden', !isUpload);
  els.pastePanel.classList.toggle('hidden', isUpload);
}

function showError(msg) {
  els.errorBanner.textContent = msg;
  els.errorBanner.classList.remove('hidden');
}

function clearError() {
  els.errorBanner.textContent = '';
  els.errorBanner.classList.add('hidden');
}

function updateSelectedFile(file) {
  selectedFile = file || null;
  if (selectedFile) {
    const kb = Math.max(1, Math.round(selectedFile.size / 1024));
    els.dropText.textContent = selectedFile.name;
    els.fileInfo.textContent = `${kb} KB — ready to scan`;
  } else {
    els.dropText.innerHTML = 'Drop your resume here, or <span class="link-accent">choose a file</span>';
    els.fileInfo.textContent = 'Supports PDF, DOCX, TXT, MD (max 8 MB)';
  }
}

// --- Auth UI & API ---

function setAuthTab(tab) {
  els.authTabLogin.classList.toggle('active', tab === 'login');
  els.authTabRegister.classList.toggle('active', tab === 'register');
  els.authTabVerify.classList.toggle('active', tab === 'verify');
  els.loginForm.classList.toggle('hidden', tab !== 'login');
  els.registerForm.classList.toggle('hidden', tab !== 'register');
  els.verifyForm.classList.toggle('hidden', tab !== 'verify');
}

function showAuthBanner(type, message) {
  els.authErrorBanner.classList.add('hidden');
  els.authInfoBanner.classList.add('hidden');
  if (!message) return;
  if (type === 'error') {
    els.authErrorBanner.textContent = message;
    els.authErrorBanner.classList.remove('hidden');
  } else {
    els.authInfoBanner.textContent = message;
    els.authInfoBanner.classList.remove('hidden');
  }
}

function updateHomeSummary() {
  if (currentUser && currentUser.verified) {
    const handle = currentUser.username ? `@${currentUser.username}` : currentUser.name;
    els.homeWelcomeTitle.textContent = `Welcome back, ${handle}`;
    els.homeStartBtn.textContent = '🚀 Scan a Resume';
  } else {
    els.homeWelcomeTitle.textContent = 'Welcome to ResumePulse';
    els.homeStartBtn.textContent = '🔐 Sign In & Get Started';
  }

  els.homeStatScans.textContent = String(savedResumes.length);
  if (savedResumes.length > 0) {
    const bestOverall = Math.max(...savedResumes.map((r) => r.overallScore));
    const bestAts = Math.max(...savedResumes.map((r) => r.atsScore));
    els.homeStatBestScore.textContent = `${bestOverall}%`;
    els.homeStatBestAts.textContent = `${bestAts}%`;
    els.homeStatTopCompany.textContent = savedResumes[0].topCompanyName || '—';
  } else {
    els.homeStatBestScore.textContent = '—';
    els.homeStatBestAts.textContent = '—';
    els.homeStatTopCompany.textContent = '—';
  }
}

function updateAuthState(user, preferredView = null) {
  currentUser = user;
  const isSignedIn = Boolean(user && user.verified);

  document.querySelectorAll('.authed-only').forEach((node) => {
    node.classList.toggle('hidden', !isSignedIn);
  });
  document.querySelectorAll('.guest-only').forEach((node) => {
    node.classList.toggle('hidden', isSignedIn);
  });

  els.userBadgeWrap.classList.toggle('hidden', !isSignedIn);
  els.autoSaveHint.classList.toggle('hidden', !isSignedIn);

  if (isSignedIn) {
    const handle = user.username ? `@${user.username}` : user.name;
    els.userBadgeText.textContent = `${handle} (Verified ✓)`;
    loadResumeHistory();
    navigateTo(preferredView || (currentView === 'auth' ? 'home' : currentView));
  } else {
    savedResumes = [];
    els.resultsSection.classList.add('hidden');
    els.compareResultsSection.classList.add('hidden');
    showAuthBanner(null, '');
    setAuthTab('login');
    updateHomeSummary();
    navigateTo(preferredView || 'auth');
  }
}

async function fetchSession() {
  try {
    const res = await fetch('/api/auth/me');
    const data = await res.json();
    const user = data.user || null;
    const hash = window.location.hash.replace(/^#/, '').trim();
    const initialView = hash || (user && user.verified ? 'home' : 'auth');
    updateAuthState(user, initialView);
  } catch {
    updateAuthState(null, 'auth');
  }
}

// --- Saved Resumes History & Compare ---

async function loadResumeHistory() {
  if (!currentUser) return;
  try {
    const res = await fetch('/api/resumes');
    if (!res.ok) return;
    const data = await res.json();
    savedResumes = data.resumes || [];
    renderHistory();
    updateHomeSummary();
  } catch {
    // ignore transient error
  }
}

function renderHistory() {
  const hasAny = savedResumes.length > 0;
  els.historyEmpty.classList.toggle('hidden', hasAny);
  els.historyTableWrap.classList.toggle('hidden', !hasAny);

  const canCompare = savedResumes.length >= 2;
  els.compareNeedTwoNotice.classList.toggle('hidden', canCompare);
  els.compareControlsBar.classList.toggle('hidden', !canCompare);
  els.compareErrorBanner.classList.add('hidden');

  els.historyTableBody.innerHTML = '';
  for (const item of savedResumes) {
    const tr = el('tr');

    const titleTd = el('td');
    titleTd.appendChild(el('strong', '', item.title));
    titleTd.appendChild(
      el('div', 'muted', `${item.sourceFormat}${item.targetRole ? ` • ${item.targetRole}` : ''}`)
    );

    const overallTd = el('td');
    const overallSpan = el('strong', '', `${item.overallScore}% (${item.grade})`);
    overallSpan.style.color = scoreColor(item.overallScore);
    overallTd.appendChild(overallSpan);

    const atsTd = el('td');
    const atsSpan = el('strong', '', `${item.atsScore}%`);
    atsSpan.style.color = scoreColor(item.atsScore);
    atsTd.appendChild(atsSpan);

    const companyTd = el(
      'td',
      '',
      item.topCompanyName ? `${item.topCompanyName} (${item.topCompanyFit}%)` : '-'
    );

    const dateTd = el('td', '', new Date(`${item.createdAt}Z`).toLocaleString());

    const actionsTd = el('td');
    const actionWrap = el('div', 'history-actions');

    const viewBtn = el('button', 'btn btn-glow btn-sm', 'View Report');
    viewBtn.type = 'button';
    viewBtn.addEventListener('click', () => loadSavedResume(item.id));

    const delBtn = el('button', 'btn btn-danger-ghost btn-sm', 'Delete');
    delBtn.type = 'button';
    delBtn.addEventListener('click', () => deleteSavedResume(item.id));

    actionWrap.append(viewBtn, delBtn);
    actionsTd.appendChild(actionWrap);

    tr.append(titleTd, overallTd, atsTd, companyTd, dateTd, actionsTd);
    els.historyTableBody.appendChild(tr);
  }

  if (canCompare) {
    els.compareBaseSelect.innerHTML = '';
    els.compareTargetSelect.innerHTML = '';
    for (const r of savedResumes) {
      const label = `${r.title} (${r.overallScore}% Overall / ${r.atsScore}% ATS)`;
      els.compareBaseSelect.add(new Option(label, String(r.id)));
      els.compareTargetSelect.add(new Option(label, String(r.id)));
    }
    els.compareBaseSelect.selectedIndex = 1;
    els.compareTargetSelect.selectedIndex = 0;
  }
}

async function loadSavedResume(id) {
  try {
    const res = await fetch(`/api/resumes/${id}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to load resume.');
    navigateTo('scanner');
    renderResults({
      source: data.source,
      analysis: data.analysis,
      savedResume: { id: data.id, title: data.title },
    });
    showToast(`Loaded "${data.title}"`);
  } catch (err) {
    showError(err.message);
  }
}

async function deleteSavedResume(id) {
  try {
    const res = await fetch(`/api/resumes/${id}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Deleted saved resume.');
      await loadResumeHistory();
    }
  } catch {
    // ignore
  }
}

async function runComparison() {
  els.compareErrorBanner.classList.add('hidden');
  const baseId = Number(els.compareBaseSelect.value);
  const targetId = Number(els.compareTargetSelect.value);

  try {
    const res = await fetch('/api/resumes/compare', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ baseId, targetId }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Comparison failed.');
    renderComparison(data);
  } catch (err) {
    els.compareErrorBanner.textContent = err.message;
    els.compareErrorBanner.classList.remove('hidden');
  }
}

function renderComparison({ base, target, comparison }) {
  els.compareResultsSection.classList.remove('hidden');
  els.compareVerdictTitle.textContent = `Comparison: "${base.title}" → "${target.title}"`;
  els.compareVerdictSummary.textContent = comparison.verdictSummary;

  els.compareVerdictBanner.className = `compare-verdict-banner ${comparison.verdict}`;
  els.compareVerdictBanner.textContent = `${comparison.verdictTitle}: ${comparison.verdictSummary}`;

  const m = comparison.metrics;
  els.compareHeadlineGrid.innerHTML = '';
  const stats = [
    ['Overall Score', `${m.baseOverall}% → ${m.targetOverall}%`, m.overallDelta],
    ['ATS Score', `${m.baseAts}% → ${m.targetAts}%`, m.atsDelta],
    ['Quantified Bullets', `${m.quantifiedDelta >= 0 ? `+${m.quantifiedDelta}` : m.quantifiedDelta}% change`, m.quantifiedDelta],
    ['Word Count', `${m.wordCountDelta >= 0 ? `+${m.wordCountDelta}` : m.wordCountDelta} words`, m.wordCountDelta, true],
  ];

  for (const [label, valText, delta, neutral] of stats) {
    const card = el('div', 'compare-stat-card');
    card.appendChild(el('div', 'compare-stat-label', label));
    const row = el('div', 'compare-stat-values');
    row.appendChild(el('span', '', valText));
    if (!neutral) {
      row.appendChild(el('span', `delta-pill ${deltaClass(delta)}`, deltaLabel(delta)));
    }
    card.appendChild(row);
    els.compareHeadlineGrid.appendChild(card);
  }

  els.compareDimensionsList.innerHTML = '';
  for (const d of comparison.dimensionDeltas) {
    const row = el('div', 'compare-delta-row');
    row.appendChild(el('span', '', `${d.label} (${d.base}% → ${d.target}%)`));
    row.appendChild(el('span', `delta-pill ${deltaClass(d.delta)}`, deltaLabel(d.delta)));
    els.compareDimensionsList.appendChild(row);
  }

  els.compareCompanyList.innerHTML = '';
  for (const c of comparison.companyDeltas) {
    const row = el('div', 'compare-delta-row');
    row.appendChild(el('span', '', `${c.name} (${c.baseFit}% → ${c.targetFit}%)`));
    row.appendChild(el('span', `delta-pill ${deltaClass(c.delta)}`, deltaLabel(c.delta)));
    els.compareCompanyList.appendChild(row);
  }

  els.compareSkillsDiff.innerHTML = '';
  const addedWrap = el('div', 'pill-wrap');
  if (comparison.skillsDiff.added.length === 0) {
    addedWrap.appendChild(el('span', 'muted', 'No new skills added.'));
  } else {
    for (const s of comparison.skillsDiff.added) addedWrap.appendChild(el('span', 'pill good', `+ ${s}`));
  }
  const removedWrap = el('div', 'pill-wrap');
  removedWrap.style.marginTop = '8px';
  for (const s of comparison.skillsDiff.removed) removedWrap.appendChild(el('span', 'pill bad', `- ${s}`));
  els.compareSkillsDiff.append(addedWrap, removedWrap);

  els.compareIssuesDiff.innerHTML = '';
  const recDiff = comparison.recommendationsDiff;
  if (recDiff.resolved.length > 0) {
    const p = el('div', 'pill-wrap');
    for (const t of recDiff.resolved) p.appendChild(el('span', 'pill good', `✓ Fixed: ${t}`));
    els.compareIssuesDiff.appendChild(p);
  } else {
    els.compareIssuesDiff.appendChild(el('p', 'muted', 'No prior recommendations resolved yet.'));
  }

  if (recDiff.remaining.length > 0 || recDiff.newlyIntroduced.length > 0) {
    const p2 = el('div', 'pill-wrap');
    p2.style.marginTop = '8px';
    for (const t of recDiff.newlyIntroduced) p2.appendChild(el('span', 'pill bad', `New: ${t}`));
    for (const t of recDiff.remaining) p2.appendChild(el('span', 'pill warn', `Open: ${t}`));
    els.compareIssuesDiff.appendChild(p2);
  }

  els.compareResultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// --- Render Scan Results ---

function renderResults(payload) {
  lastResult = payload;
  const { source, analysis, savedResume } = payload;

  els.resultsSection.classList.remove('hidden');

  const sourceParts = [`Source: ${source.fileName ? `${source.fileName} (${source.format})` : 'Pasted Text'}`];
  if (source.pageCount) sourceParts.push(`${source.pageCount} page(s)`);
  if (analysis.targetRoleInput) sourceParts.push(`Target Role: ${analysis.targetRoleInput}`);
  if (savedResume) sourceParts.push(`Saved as "${savedResume.title}"`);
  els.sourceMeta.textContent = sourceParts.join(' • ');

  const circumference = 2 * Math.PI * 66;
  const offset = circumference * (1 - analysis.overallScore / 100);
  const color = scoreColor(analysis.overallScore);
  els.scoreArc.style.stroke = color;
  els.scoreArc.style.strokeDashoffset = String(offset);
  els.overallScoreValue.textContent = `${analysis.overallScore}%`;
  els.overallScoreValue.style.color = color;
  els.gradeBadge.textContent = `Grade ${analysis.grade}`;

  const atsScore = analysis.atsScore ?? analysis.dimensions.atsCompatibility;
  const atsColor = scoreColor(atsScore);
  const atsStyle = readinessStyle(atsScore);
  els.atsScoreHeroValue.textContent = `${atsScore}%`;
  els.atsScoreHeroValue.style.color = atsColor;
  els.atsStatusBadge.textContent = analysis.atsAudit?.atsStatus || 'ATS Evaluated';
  els.atsStatusBadge.style.background = atsStyle.bg;
  els.atsStatusBadge.style.color = atsStyle.color;
  if (analysis.atsAudit) {
    els.atsChecksSummary.textContent = `${analysis.atsAudit.passedCount}/${analysis.atsAudit.totalChecks} ATS checks passed`;
  }

  const rStyle = readinessStyle(analysis.overallScore);
  els.readinessLabel.textContent = analysis.readinessLabel;
  els.readinessLabel.style.background = rStyle.bg;
  els.readinessLabel.style.color = rStyle.color;

  els.profileMetaGrid.innerHTML = '';
  const metaPairs = [
    ['Seniority', analysis.profile.seniority],
    ['Est. Experience', `${analysis.profile.yearsOfExperience} yrs`],
    ['Word Count', `${analysis.profile.wordCount} words`],
    ['Quantified Bullets', `${analysis.profile.quantifiedBullets}/${analysis.profile.totalBullets} (${analysis.profile.quantifiedPercentage}%)`],
  ];
  for (const [label, val] of metaPairs) {
    const item = el('div', 'meta-item');
    item.appendChild(el('span', '', label));
    item.appendChild(el('strong', '', val));
    els.profileMetaGrid.appendChild(item);
  }

  els.contactPills.innerHTML = '';
  const contacts = analysis.profile.contacts;
  const contactChecks = [
    ['Email', Boolean(contacts.email)],
    ['Phone', Boolean(contacts.phone)],
    ['LinkedIn', Boolean(contacts.linkedin)],
    ['GitHub / Portfolio', Boolean(contacts.github || contacts.portfolio)],
  ];
  for (const [label, present] of contactChecks) {
    els.contactPills.appendChild(
      el('span', `pill ${present ? 'good' : 'warn'}`, `${present ? '✓' : '✕'} ${label}`)
    );
  }

  els.dimensionsList.innerHTML = '';
  const dimItems = [
    ['ATS & Formatting Compatibility', analysis.dimensions.atsCompatibility],
    ['Impact & Quantification', analysis.dimensions.impactAndMetrics],
    ['Skills & Technical Depth', analysis.dimensions.skillsAndDepth],
    ['Structure & Completeness', analysis.dimensions.structureAndCompleteness],
  ];
  for (const [label, val] of dimItems) {
    const row = el('div', 'dim-row');
    const top = el('div', 'dim-row-top');
    top.appendChild(el('span', '', label));
    top.appendChild(el('span', '', `${val}%`));
    const track = el('div', 'progress-track');
    const fill = el('div', 'progress-fill');
    fill.style.width = `${val}%`;
    fill.style.background = scoreColor(val);
    track.appendChild(fill);
    row.append(top, track);
    els.dimensionsList.appendChild(row);
  }

  els.atsAuditGrid.innerHTML = '';
  if (analysis.atsAudit?.checks) {
    for (const check of analysis.atsAudit.checks) {
      const card = el('div', 'ats-check-card');
      const head = el('div', 'ats-check-head');
      head.appendChild(el('span', '', check.label));
      head.appendChild(el('span', `ats-badge ${check.status}`, check.status.toUpperCase()));
      card.append(head, el('div', 'muted', check.detail));
      els.atsAuditGrid.appendChild(card);
    }
  }

  els.topCompanyCards.innerHTML = '';
  const topTwo = [
    { label: '#1 Best-Fit Company Type', item: analysis.companyRecommendations.topPick, cls: 'company-highlight' },
    { label: '#2 Strong Runner-Up', item: analysis.companyRecommendations.runnerUp, cls: 'company-highlight runner' },
  ];

  for (const { label, item, cls } of topTwo) {
    const card = el('div', cls);
    const topRow = el('div', 'company-top-row');
    const left = el('div');
    left.appendChild(el('div', 'rank-tag', label));
    left.appendChild(el('h4', '', item.name));
    topRow.appendChild(left);

    const scoreBox = el('div', 'company-score-box');
    const num = el('div', 'company-score-num', `${item.fitPercentage}%`);
    num.style.color = scoreColor(item.fitPercentage);
    scoreBox.appendChild(num);
    scoreBox.appendChild(el('div', 'company-tier', item.tier));
    topRow.appendChild(scoreBox);

    card.appendChild(topRow);
    card.appendChild(el('div', 'company-examples', item.examples));

    if (item.whyItFits.length > 0) {
      card.appendChild(el('strong', '', 'Why it fits:'));
      const ul = el('ul', 'company-detail-list');
      for (const reason of item.whyItFits) ul.appendChild(el('li', '', reason));
      card.appendChild(ul);
    }

    if (item.gapsToClose.length > 0) {
      card.appendChild(el('strong', '', 'To boost your odds:'));
      const ul = el('ul', 'company-detail-list');
      for (const gap of item.gapsToClose) ul.appendChild(el('li', '', gap));
      card.appendChild(ul);
    }

    const strat = el('div', 'strategy-box');
    strat.appendChild(el('strong', '', 'How to apply: '));
    strat.appendChild(document.createTextNode(item.howToApply));
    card.appendChild(strat);

    els.topCompanyCards.appendChild(card);
  }

  els.allCompanyList.innerHTML = '';
  for (const comp of analysis.companyRecommendations.allCompanyTypes) {
    const item = el('div', 'company-rank-item');
    const head = el('div', 'company-rank-head');
    const titleWrap = el('div');
    titleWrap.appendChild(el('strong', '', comp.name));
    titleWrap.appendChild(el('div', 'muted', `${comp.tier} • ${comp.examples}`));
    head.appendChild(titleWrap);

    const pct = el('strong', '', `${comp.fitPercentage}%`);
    pct.style.color = scoreColor(comp.fitPercentage);
    pct.style.fontSize = '1.05rem';
    head.appendChild(pct);

    const track = el('div', 'progress-track');
    const fill = el('div', 'progress-fill');
    fill.style.width = `${comp.fitPercentage}%`;
    fill.style.background = scoreColor(comp.fitPercentage);
    track.appendChild(fill);

    item.append(head, track);
    els.allCompanyList.appendChild(item);
  }

  els.suggestedCompaniesGrid.innerHTML = '';
  els.jobBoardLinksGrid.innerHTML = '';
  if (analysis.applyResources) {
    // Auto-select Internships & Grad tab if candidate is student/entry-level
    const isEntry = /student|entry|intern/i.test(analysis.profile.seniority || '');
    setLiveJobTypeFilter(isEntry ? 'internship' : 'all', false);
    loadLiveJobs();

    els.applySubtitle.textContent = `Recommended companies and direct careers links tailored for "${analysis.applyResources.primaryRoleQuery}" (${analysis.profile.seniority}).`;

    for (const company of analysis.applyResources.topSuggestedCompanies || []) {
      const card = el('div', 'apply-company-card');
      const info = el('div', 'apply-company-info');
      const titleRow = el('div', 'apply-company-title');
      titleRow.appendChild(el('strong', '', company.name));
      titleRow.appendChild(
        el('span', 'apply-company-type', `${company.companyType} (${company.fitPercentage}%)`)
      );
      info.appendChild(titleRow);
      info.appendChild(el('div', 'muted', `${company.focus} — ${company.whyApply}`));

      const link = el('a', 'btn btn-glow btn-sm apply-btn', 'Apply ↗');
      link.href = company.careersUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      card.append(info, link);
      els.suggestedCompaniesGrid.appendChild(card);
    }

    for (const board of analysis.applyResources.jobBoardLinks || []) {
      const a = el('a', 'job-board-link');
      a.href = board.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.appendChild(el('span', 'job-board-name', `${board.platform} ↗`));
      a.appendChild(el('span', 'muted', board.description));
      els.jobBoardLinksGrid.appendChild(a);
    }
  }

  els.rolesList.innerHTML = '';
  for (const role of analysis.recommendedRoles) {
    const box = el('div', 'role-item');
    const head = el('div', 'role-head');
    head.appendChild(el('span', '', role.title));
    const pct = el('span', '', `${role.matchPercentage}%`);
    pct.style.color = scoreColor(role.matchPercentage);
    head.appendChild(pct);

    const track = el('div', 'progress-track');
    const fill = el('div', 'progress-fill');
    fill.style.width = `${role.matchPercentage}%`;
    fill.style.background = scoreColor(role.matchPercentage);
    track.appendChild(fill);

    box.append(head, track);
    if (role.missingCoreSkills.length > 0) {
      box.appendChild(
        el('div', 'role-missing', `Helpful additions if applicable: ${role.missingCoreSkills.join(', ')}`)
      );
    }
    els.rolesList.appendChild(box);
  }

  els.skillsCountText.textContent = `${analysis.skills.totalDetected} standardized skills recognized across ${Object.keys(analysis.skills.byCategory).length} categories.`;
  els.skillsCategories.innerHTML = '';
  const entries = Object.entries(analysis.skills.byCategory);
  if (entries.length === 0) {
    els.skillsCategories.appendChild(
      el('p', 'muted', 'No standardized technical/domain keywords detected. Add a clear Skills section.')
    );
  } else {
    for (const [cat, list] of entries) {
      const catWrap = el('div');
      catWrap.appendChild(el('div', 'skill-cat-title', cat));
      const pillWrap = el('div', 'pill-wrap');
      for (const s of list) pillWrap.appendChild(el('span', 'pill', s));
      catWrap.appendChild(pillWrap);
      els.skillsCategories.appendChild(catWrap);
    }
  }

  if (analysis.jdMatch) {
    els.jdMatchCard.classList.remove('hidden');
    els.jdMatchPercent.textContent = `${analysis.jdMatch.matchPercentage}%`;
    els.jdMatchedList.innerHTML = '';
    els.jdMissingList.innerHTML = '';

    if (analysis.jdMatch.matchedKeywords.length === 0) {
      els.jdMatchedList.appendChild(el('span', 'muted', 'None matched yet.'));
    } else {
      for (const kw of analysis.jdMatch.matchedKeywords) {
        els.jdMatchedList.appendChild(el('span', 'pill good', `✓ ${kw}`));
      }
    }

    if (analysis.jdMatch.missingKeywords.length === 0) {
      els.jdMissingList.appendChild(el('span', 'pill good', 'All tracked keywords covered!'));
    } else {
      for (const kw of analysis.jdMatch.missingKeywords) {
        els.jdMissingList.appendChild(el('span', 'pill warn', `+ ${kw}`));
      }
    }
  } else {
    els.jdMatchCard.classList.add('hidden');
  }

  els.recommendationsList.innerHTML = '';
  if (analysis.recommendations.length === 0) {
    els.recommendationsList.appendChild(
      el('div', 'rec-item', 'No major structural or impact issues detected. Focus on tailoring keywords to each target job!')
    );
  } else {
    for (const rec of analysis.recommendations) {
      const item = el('div', 'rec-item');
      item.appendChild(el('span', `priority-badge priority-${rec.priority}`, rec.priority));
      const body = el('div');
      body.appendChild(el('div', 'rec-title', `${rec.title} (${rec.category})`));
      body.appendChild(el('div', 'rec-detail', rec.detail));
      item.appendChild(body);
      els.recommendationsList.appendChild(item);
    }
  }

  const { weakPhraseHits, unquantifiedSamples } = analysis.bulletDiagnostics;
  els.diagnosticsBox.innerHTML = '';
  if (weakPhraseHits.length > 0 || unquantifiedSamples.length > 0) {
    els.diagnosticsBox.classList.remove('hidden');
    els.diagnosticsBox.appendChild(el('h4', '', 'Line-Level Bullet Diagnostics'));

    if (weakPhraseHits.length > 0) {
      els.diagnosticsBox.appendChild(
        el('p', 'muted', 'Lines using passive phrasing — rewrite starting with an action verb and measurable outcome:')
      );
      for (const hit of weakPhraseHits) {
        els.diagnosticsBox.appendChild(el('div', 'diag-quote', `"${hit.line}"  [found: "${hit.phrase}"]`));
      }
    }

    if (unquantifiedSamples.length > 0) {
      els.diagnosticsBox.appendChild(
        el('p', 'muted', 'Sample bullets without numbers — try adding %, $, latency, scale, or time saved:')
      );
      for (const line of unquantifiedSamples) {
        els.diagnosticsBox.appendChild(el('div', 'diag-quote', `"${line}"`));
      }
    }
  } else {
    els.diagnosticsBox.classList.add('hidden');
  }

  els.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function runAnalysis(e) {
  if (e) e.preventDefault();
  clearError();

  const formData = new FormData();
  formData.append('title', els.resumeTitle.value.trim());
  formData.append('targetRole', els.targetRole.value.trim());
  formData.append('jobDescription', els.jobDescription.value.trim());

  if (activeMode === 'upload') {
    if (!selectedFile) {
      showError('Please choose a PDF, DOCX, TXT, or MD file, or switch to "Paste Resume Text".');
      return;
    }
    formData.append('resume', selectedFile);
  } else {
    const text = els.resumeText.value.trim();
    if (!text) {
      showError('Please paste your resume text before scanning.');
      return;
    }
    formData.append('resumeText', text);
  }

  els.analyzeBtn.disabled = true;
  els.btnLabel.textContent = 'Scanning Resume...';

  try {
    const res = await fetch('/api/analyze', { method: 'POST', body: formData });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to analyze resume.');
    renderResults(data);
    if (data.savedResume) {
      showToast(`Scanned (${data.analysis.overallScore}%) & saved as "${data.savedResume.title}"`);
    } else {
      showToast(`Scan complete — Overall ${data.analysis.overallScore}% • ATS ${data.analysis.atsScore}%`);
    }
    if (currentUser) {
      await loadResumeHistory();
    }
  } catch (err) {
    showError(err.message || 'Unable to analyze resume right now.');
  } finally {
    els.analyzeBtn.disabled = false;
    els.btnLabel.textContent = 'Scan & Score Resume';
  }
}

function buildMarkdownReport(payload) {
  const { analysis, source } = payload;
  const atsScore = analysis.atsScore ?? analysis.dimensions.atsCompatibility;
  const lines = [
    `# ResumePulse Analysis Report`,
    `- **Source**: ${source.fileName || 'Pasted Text'} (${source.format})`,
    `- **Overall Score**: **${analysis.overallScore}%** (Grade ${analysis.grade} — ${analysis.readinessLabel})`,
    `- **ATS Score**: **${atsScore}%** (${analysis.atsAudit?.atsStatus || ''})`,
    `- **Seniority / Experience**: ${analysis.profile.seniority} (~${analysis.profile.yearsOfExperience} yrs)`,
    '',
    `## Score Breakdown`,
    `- ATS & Formatting Compatibility: ${analysis.dimensions.atsCompatibility}%`,
    `- Impact & Quantification: ${analysis.dimensions.impactAndMetrics}%`,
    `- Skills & Technical Depth: ${analysis.dimensions.skillsAndDepth}%`,
    `- Structure & Completeness: ${analysis.dimensions.structureAndCompleteness}%`,
    '',
    `## Company Type Recommendations`,
    ...analysis.companyRecommendations.allCompanyTypes.map(
      (c, idx) => `${idx + 1}. **${c.name}** — **${c.fitPercentage}%** (${c.tier})\n   - How to apply: ${c.howToApply}`
    ),
    '',
    `## Recommended Companies & Apply Links`,
    ...(analysis.applyResources?.topSuggestedCompanies || []).map(
      (c) => `- **${c.name}** (${c.whyApply}): ${c.careersUrl}`
    ),
    '',
    `## Best-Fit Roles`,
    ...analysis.recommendedRoles.map((r) => `- ${r.title}: ${r.matchPercentage}%`),
    '',
    `## Priority Improvements`,
    ...analysis.recommendations.map((r) => `- **[${r.priority}] ${r.title}**: ${r.detail}`),
  ];
  return lines.join('\n');
}

// --- Event Wiring ---

document.querySelectorAll('[data-nav]').forEach((node) => {
  node.addEventListener('click', (e) => {
    e.preventDefault();
    const view = node.getAttribute('data-nav');
    if (view) navigateTo(view);
  });
});

window.addEventListener('hashchange', syncRouteFromHash);

els.homeStartBtn.addEventListener('click', () => {
  navigateTo(currentUser && currentUser.verified ? 'scanner' : 'auth');
});

els.aboutCtaBtn.addEventListener('click', () => {
  navigateTo(currentUser && currentUser.verified ? 'scanner' : 'auth');
});

els.tabUpload.addEventListener('click', () => setMode('upload'));
els.tabPaste.addEventListener('click', () => setMode('paste'));

els.resumeFile.addEventListener('change', (e) => {
  updateSelectedFile(e.target.files?.[0]);
});

els.dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  els.dropZone.classList.add('dragover');
});

els.dropZone.addEventListener('dragleave', () => {
  els.dropZone.classList.remove('dragover');
});

els.dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  els.dropZone.classList.remove('dragover');
  const file = e.dataTransfer?.files?.[0];
  if (file) updateSelectedFile(file);
});

els.analyzeForm.addEventListener('submit', runAnalysis);

els.clearBtn.addEventListener('click', () => {
  clearError();
  els.resumeFile.value = '';
  updateSelectedFile(null);
  els.resumeText.value = '';
  els.resumeTitle.value = '';
  els.targetRole.value = '';
  els.jobDescription.value = '';
  els.resultsSection.classList.add('hidden');
});

document.querySelectorAll('[data-sample]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-sample');
    if (!SAMPLES[key]) return;
    setMode('paste');
    els.resumeText.value = SAMPLES[key];
    els.resumeTitle.value = `${btn.textContent} Sample`;
    runAnalysis();
  });
});

els.downloadReportBtn.addEventListener('click', () => {
  if (!lastResult) return;
  const md = buildMarkdownReport(lastResult);
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'resume-analysis-report.md';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Downloaded resume-analysis-report.md');
});

els.printReportBtn.addEventListener('click', () => window.print());

document.querySelectorAll('.result-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    setResultTab(btn.getAttribute('data-rtab'));
  });
});

// Auth Events
els.authTabLogin.addEventListener('click', () => {
  showAuthBanner(null, '');
  setAuthTab('login');
});
els.authTabRegister.addEventListener('click', () => {
  showAuthBanner(null, '');
  setAuthTab('register');
});
els.authTabVerify.addEventListener('click', () => {
  showAuthBanner(null, '');
  setAuthTab('verify');
});

els.registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  showAuthBanner(null, '');
  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: els.registerUsername.value,
        name: els.registerName.value,
        email: els.registerEmail.value,
        password: els.registerPassword.value,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed.');

    els.verifyIdentifier.value = data.username || data.email;
    setAuthTab('verify');
    const codeHint = data.devVerificationCode
      ? ` Verification code (local inbox): ${data.devVerificationCode}`
      : '';
    showAuthBanner('info', `${data.message}${codeHint}`);
  } catch (err) {
    showAuthBanner('error', err.message);
  }
});

els.loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  showAuthBanner(null, '');
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: els.loginIdentifier.value,
        password: els.loginPassword.value,
      }),
    });
    const data = await res.json();
    if (res.status === 403 && data.requiresVerification) {
      els.verifyIdentifier.value = data.username || data.email;
      setAuthTab('verify');
      const codeHint = data.devVerificationCode
        ? ` Verification code (local inbox): ${data.devVerificationCode}`
        : '';
      showAuthBanner('error', `${data.error}${codeHint}`);
      return;
    }
    if (!res.ok) throw new Error(data.error || 'Sign in failed.');

    updateAuthState(data.user, 'home');
    showToast(`Welcome back, @${data.user.username || data.user.name}!`);
  } catch (err) {
    showAuthBanner('error', err.message);
  }
});

els.verifyForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  showAuthBanner(null, '');
  try {
    const res = await fetch('/api/auth/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: els.verifyIdentifier.value,
        code: els.verifyCode.value,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Verification failed.');

    updateAuthState(data.user, 'home');
    showToast(`Account verified! Welcome, @${data.user.username || data.user.name}`);
  } catch (err) {
    showAuthBanner('error', err.message);
  }
});

els.resendCodeBtn.addEventListener('click', async () => {
  showAuthBanner(null, '');
  try {
    const res = await fetch('/api/auth/resend-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: els.verifyIdentifier.value }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not resend code.');
    const codeHint = data.devVerificationCode
      ? ` New code (local inbox): ${data.devVerificationCode}`
      : '';
    showAuthBanner('info', `${data.message}${codeHint}`);
  } catch (err) {
    showAuthBanner('error', err.message);
  }
});

els.logoutBtn.addEventListener('click', async () => {
  await fetch('/api/auth/logout', { method: 'POST' });
  updateAuthState(null, 'auth');
  showToast('Signed out.');
});

els.refreshHistoryBtn.addEventListener('click', loadResumeHistory);
els.compareBtn.addEventListener('click', runComparison);
els.closeCompareBtn.addEventListener('click', () => {
  els.compareResultsSection.classList.add('hidden');
});

function setLiveJobTypeFilter(type, shouldFetch = true) {
  currentLiveJobType = type;
  document.querySelectorAll('.live-type-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-jtype') === type);
  });
  if (shouldFetch && lastResult) loadLiveJobs();
}

async function loadLiveJobs() {
  if (!lastResult || !currentUser) return;
  const { analysis } = lastResult;
  const role = analysis.applyResources?.primaryRoleQuery || '';
  const seniority = analysis.profile?.seniority || '';
  const skills = (analysis.skills?.all || []).slice(0, 10).join(',');
  const q = els.liveJobsSearch.value.trim();

  els.liveJobsStatus.textContent = 'Checking live active jobs & internships from company ATS boards...';
  els.liveJobsList.innerHTML = '';

  try {
    const params = new URLSearchParams({
      role,
      seniority,
      skills,
      type: currentLiveJobType,
      q,
      limit: '12',
    });
    const res = await fetch(`/api/jobs/live?${params.toString()}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not load live openings.');

    if (data.activeBoards === 0 || data.totalActiveOpenings === 0) {
      els.liveJobsStatus.textContent =
        'Live ATS boards are currently unreachable from this network; use the official company links below.';
      return;
    }

    els.liveJobsStatus.textContent = `Showing ${data.jobs.length} of ${data.totalMatching} matching active openings (${data.totalInternshipOpenings} active internships/grad roles across ${data.activeBoards} live company boards).`;

    if (data.jobs.length === 0) {
      els.liveJobsList.appendChild(
        el('div', 'muted', 'No active roles matched that filter. Try switching to "All Active" or clearing the search box.')
      );
      return;
    }

    for (const job of data.jobs) {
      const card = el('div', 'live-job-card');
      const info = el('div', 'apply-company-info');
      const meta = el('div', 'live-job-meta');
      meta.appendChild(el('span', 'job-badge-active', 'ACTIVE NOW'));
      if (job.isInternship) {
        meta.appendChild(el('span', 'job-badge-intern', 'INTERNSHIP / GRAD'));
      }
      meta.appendChild(el('span', 'apply-company-type', job.company));

      info.appendChild(meta);
      info.appendChild(el('strong', '', job.title));
      info.appendChild(el('div', 'muted', `${job.location} • ${job.source}`));

      const link = el('a', 'btn btn-glow btn-sm apply-btn', 'Apply Now ↗');
      link.href = job.applyUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      card.append(info, link);
      els.liveJobsList.appendChild(card);
    }
  } catch (err) {
    els.liveJobsStatus.textContent = err.message || 'Unable to load live jobs right now.';
  }
}

document.querySelectorAll('.live-type-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    setLiveJobTypeFilter(btn.getAttribute('data-jtype'));
  });
});

let liveSearchTimer = null;
els.liveJobsSearch.addEventListener('input', () => {
  clearTimeout(liveSearchTimer);
  liveSearchTimer = setTimeout(() => {
    if (lastResult) loadLiveJobs();
  }, 260);
});

els.refreshLiveJobsBtn.addEventListener('click', () => {
  if (lastResult) loadLiveJobs();
});

// Initialize session on load
fetchSession();
