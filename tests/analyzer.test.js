import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeResume } from '../src/analyzer.js';
import { compareResumes } from '../src/compare.js';
import { extractResumeText } from '../src/parser.js';
import { clearLiveJobsCache, findMatchingLiveJobs } from '../src/liveJobs.js';
import { createApp } from '../src/server.js';

const STRONG_RESUME = `
Alex Rivera
alex.rivera@email.com | +1 (415) 555-0192 | linkedin.com/in/alexrivera | github.com/arivera

SUMMARY
Senior Full-Stack Engineer with 5+ years of experience building distributed SaaS platforms and React applications.

EXPERIENCE
Senior Software Engineer — CloudScale Inc. (2022 - Present)
- Architected Node.js and TypeScript microservices serving 1.2M+ users at 99.98% uptime.
- Reduced p95 API latency by 42% using Redis caching and PostgreSQL indexing.
- Migrated CI/CD pipelines to Docker, Kubernetes, and GitHub Actions, cutting deploy times by 65%.

Software Engineer — FinFlow Labs (2020 - 2022)
- Built analytics dashboards in React and Redux for 450+ enterprise finance clients.
- Automated Python AWS Lambda pipelines, saving 18 hours weekly.

PROJECTS
OpenPulse Monitor
- Shipped an open-source Go and React uptime monitor with Prometheus metrics (1,400+ stars).

TECHNICAL SKILLS
TypeScript, JavaScript, Python, Go, SQL, React, Next.js, Node.js, Express, AWS, Docker, Kubernetes, PostgreSQL, Redis, System Design

EDUCATION
B.S. in Computer Science (2016 - 2020)
`;

const WEAK_RESUME = `
John Doe
johndoe@mail.com

Objective
I am a hardworking team player looking for a good job where I can use my skills.

Work History
Junior Developer (2023 - 2024)
Responsible for working on website pages and fixing bugs. Helped with database updates and assisted with testing.

Education
B.Tech IT (2023)
`;

test('strong resume scores significantly higher than weak resume and produces ATS audit', () => {
  const strong = analyzeResume(STRONG_RESUME);
  const weak = analyzeResume(WEAK_RESUME);

  assert.ok(strong.overallScore >= 75, `Expected strong resume >= 75, got ${strong.overallScore}`);
  assert.ok(weak.overallScore <= 55, `Expected weak resume <= 55, got ${weak.overallScore}`);
  assert.ok(strong.atsScore >= 75, `Expected strong ATS score >= 75, got ${strong.atsScore}`);
  assert.ok(strong.atsScore > weak.atsScore + 25);
  assert.equal(strong.atsAudit.checks.length, 6);

  assert.equal(strong.companyRecommendations.allCompanyTypes.length, 5);
  for (const company of strong.companyRecommendations.allCompanyTypes) {
    assert.ok(company.fitPercentage >= 0 && company.fitPercentage <= 100);
    assert.ok(company.howToApply.length > 20);
    assert.ok(company.suggestedCompanies.length >= 2);
  }

  assert.ok(strong.applyResources.topSuggestedCompanies.length >= 4);
  for (const c of strong.applyResources.topSuggestedCompanies) {
    assert.match(c.careersUrl, /^https:\/\//);
  }
  assert.ok(strong.applyResources.jobBoardLinks.length >= 4);

  assert.ok(weak.bulletDiagnostics.weakPhraseHits.length >= 1);
  assert.ok(weak.recommendations.some((r) => r.priority === 'High'));
});

test('compareResumes identifies improvement, positive deltas, and skills diff', () => {
  const weakAnalysis = analyzeResume(WEAK_RESUME);
  const strongAnalysis = analyzeResume(STRONG_RESUME);

  const comparison = compareResumes(
    { analysis: weakAnalysis },
    { analysis: strongAnalysis }
  );

  assert.equal(comparison.verdict, 'improved');
  assert.ok(comparison.metrics.overallDelta > 25);
  assert.ok(comparison.metrics.atsDelta > 25);
  assert.ok(comparison.skillsDiff.added.includes('typescript'));
  assert.ok(comparison.recommendationsDiff.resolved.length >= 1);
});

test('job description matching computes matched and missing keywords', () => {
  const result = analyzeResume(STRONG_RESUME, {
    jobDescription: 'Looking for a Senior Engineer with TypeScript, React, AWS, Docker, Terraform, and GraphQL experience.',
  });

  assert.ok(result.jdMatch !== null);
  assert.ok(result.jdMatch.matchedKeywords.includes('typescript'));
  assert.ok(result.jdMatch.matchedKeywords.includes('react'));
  assert.ok(result.jdMatch.missingKeywords.includes('terraform'));
  assert.ok(result.jdMatch.missingKeywords.includes('graphql'));
  assert.ok(result.jdMatch.matchPercentage > 40 && result.jdMatch.matchPercentage < 100);
});

test('extractResumeText parses TXT buffers and rejects unsupported extensions', async () => {
  const txtRes = await extractResumeText(Buffer.from(STRONG_RESUME, 'utf8'), 'resume.txt');
  assert.equal(txtRes.format, 'TXT');
  assert.ok(txtRes.text.includes('Alex Rivera'));

  await assert.rejects(
    () => extractResumeText(Buffer.from('hello'), 'resume.exe'),
    /Unsupported file type/
  );
});

test('Auth verification, resume history persistence, and 2-resume comparison API work end-to-end', async () => {
  const app = createApp({ dbPath: ':memory:' });
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });

  try {
    const { port } = server.address();
    const baseUrl = `http://127.0.0.1:${port}`;

    // 1. Unauthenticated /api/resumes and /api/analyze should reject
    const unauthRes = await fetch(`${baseUrl}/api/resumes`);
    assert.equal(unauthRes.status, 401);
    const unauthScan = await fetch(`${baseUrl}/api/analyze`, { method: 'POST' });
    assert.equal(unauthScan.status, 401);

    // 2. Register user with username + password -> requires verification
    const regRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'alex_dev',
        name: 'Alex Rivera',
        email: 'alex@example.com',
        password: 'password123',
      }),
    });
    assert.equal(regRes.status, 201);
    const regJson = await regRes.json();
    assert.equal(regJson.requiresVerification, true);
    assert.equal(regJson.username, 'alex_dev');
    assert.match(regJson.devVerificationCode, /^\d{6}$/);

    // 3. Login with username + password before verification must fail with 403
    const preVerifyLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: 'alex_dev',
        password: 'password123',
      }),
    });
    assert.equal(preVerifyLogin.status, 403);
    const preVerifyJson = await preVerifyLogin.json();
    assert.equal(preVerifyJson.requiresVerification, true);

    // 4. Verify with username + freshly issued 6-digit code -> sets session cookie
    const verifyRes = await fetch(`${baseUrl}/api/auth/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: 'alex_dev',
        code: preVerifyJson.devVerificationCode,
      }),
    });
    assert.equal(verifyRes.status, 200);
    const verifyJson = await verifyRes.json();
    assert.equal(verifyJson.user.username, 'alex_dev');
    const setCookie = verifyRes.headers.get('set-cookie');
    assert.ok(setCookie && setCookie.includes('resumepulse_session='));
    const sessionCookie = setCookie.split(';')[0];

    // 4b. Verify subsequent login via username + password succeeds
    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: 'alex_dev',
        password: 'password123',
      }),
    });
    assert.equal(loginRes.status, 200);

    // 5. Scan & auto-save Resume v1 (weak) and Resume v2 (strong)
    const form1 = new FormData();
    form1.append('title', 'Resume v1');
    form1.append('resumeText', WEAK_RESUME);
    const scan1 = await fetch(`${baseUrl}/api/analyze`, {
      method: 'POST',
      headers: { Cookie: sessionCookie },
      body: form1,
    });
    assert.equal(scan1.status, 200);
    const scan1Json = await scan1.json();
    assert.ok(scan1Json.savedResume?.id);

    const form2 = new FormData();
    form2.append('title', 'Resume v2');
    form2.append('resume', new Blob([STRONG_RESUME], { type: 'text/plain' }), 'alex-v2.txt');
    const scan2 = await fetch(`${baseUrl}/api/analyze`, {
      method: 'POST',
      headers: { Cookie: sessionCookie },
      body: form2,
    });
    assert.equal(scan2.status, 200);
    const scan2Json = await scan2.json();
    assert.ok(scan2Json.savedResume?.id);

    // 6. List saved resumes
    const listRes = await fetch(`${baseUrl}/api/resumes`, {
      headers: { Cookie: sessionCookie },
    });
    assert.equal(listRes.status, 200);
    const listJson = await listRes.json();
    assert.equal(listJson.resumes.length, 2);

    // 7. Compare Resume v1 -> Resume v2
    const compareRes = await fetch(`${baseUrl}/api/resumes/compare`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: sessionCookie,
      },
      body: JSON.stringify({
        baseId: scan1Json.savedResume.id,
        targetId: scan2Json.savedResume.id,
      }),
    });
    assert.equal(compareRes.status, 200);
    const compareJson = await compareRes.json();
    assert.equal(compareJson.comparison.verdict, 'improved');
    assert.ok(compareJson.comparison.metrics.overallDelta > 25);
    assert.ok(compareJson.comparison.metrics.atsDelta > 25);

    // 8. Delete one saved resume and verify list updates
    const delRes = await fetch(`${baseUrl}/api/resumes/${scan1Json.savedResume.id}`, {
      method: 'DELETE',
      headers: { Cookie: sessionCookie },
    });
    assert.equal(delRes.status, 200);

    const listAfter = await fetch(`${baseUrl}/api/resumes`, {
      headers: { Cookie: sessionCookie },
    });
    const listAfterJson = await listAfter.json();
    assert.equal(listAfterJson.resumes.length, 1);

    // 9. Unauthenticated vs authenticated /api/jobs/live
    const unauthLive = await fetch(`${baseUrl}/api/jobs/live`);
    assert.equal(unauthLive.status, 401);
  } finally {
    app.locals.db.close();
    await new Promise((resolve) => server.close(resolve));
  }
});

test('findMatchingLiveJobs classifies internships vs full-time and ranks by role/skills', async () => {
  clearLiveJobsCache();
  const mockFetch = async (url) => {
    if (url.includes('boards/stripe/jobs')) {
      return {
        ok: true,
        json: async () => ({
          jobs: [
            {
              id: 101,
              title: 'Software Engineer Intern (Summer)',
              location: { name: 'San Francisco, CA' },
              absolute_url: 'https://boards.greenhouse.io/stripe/jobs/101',
            },
            {
              id: 102,
              title: 'Staff Backend Engineer, Payments',
              location: { name: 'Remote' },
              absolute_url: 'https://boards.greenhouse.io/stripe/jobs/102',
            },
          ],
        }),
      };
    }
    return { ok: false, json: async () => ({}) };
  };

  const internRes = await findMatchingLiveJobs({
    role: 'Software Engineer',
    skills: ['typescript', 'react'],
    seniority: 'Entry-Level / Intern',
    jobType: 'internship',
    fetchImpl: mockFetch,
  });

  assert.equal(internRes.totalActiveOpenings, 2);
  assert.equal(internRes.totalInternshipOpenings, 1);
  assert.equal(internRes.jobs.length, 1);
  assert.equal(internRes.jobs[0].isInternship, true);
  assert.equal(internRes.jobs[0].company, 'Stripe');

  const fullTimeRes = await findMatchingLiveJobs({
    role: 'Backend Engineer',
    jobType: 'fulltime',
    fetchImpl: mockFetch,
  });
  assert.equal(fullTimeRes.jobs.length, 1);
  assert.equal(fullTimeRes.jobs[0].isInternship, false);
});

test('non-tech Business/Marketing resume scores cleanly and matches marketing role & multi-industry jobs', async () => {
  const bizResume = `
Maya Lin
maya.lin@email.com | +1 (312) 555-0174 | linkedin.com/in/mayalin

SUMMARY
Digital Marketing Specialist with 3+ years driving B2B lead generation and SEO growth.

EXPERIENCE
Digital Marketing Specialist — BrightPath (2023 - Present)
- Grew organic traffic by 68% and qualified B2B leads by 42% via SEO and content marketing.
- Managed $45,000/month SEM campaigns, reducing acquisition cost by 24%.

SKILLS
Digital Marketing, SEO, SEM, Google Analytics, Content Marketing, Email Marketing, HubSpot, Salesforce, A/B Testing, Excel

EDUCATION
B.B.A. in Marketing (2021)
`;

  const result = analyzeResume(bizResume);
  assert.ok(result.overallScore >= 70, `Expected marketing resume >= 70, got ${result.overallScore}`);
  assert.equal(result.recommendedRoles[0].id, 'marketing_growth');

  clearLiveJobsCache();
  const mockMultiFetch = async (url) => {
    if (url.includes('arbeitnow')) {
      return {
        ok: true,
        json: async () => ({
          data: [
            {
              slug: 'growth-mkt',
              company_name: 'BrightPath Global',
              title: 'Growth Marketing Manager',
              location: 'Berlin',
              remote: true,
              url: 'https://www.arbeitnow.com/jobs/growth-mkt',
              created_at: 1733000000,
            },
          ],
        }),
      };
    }
    return { ok: false, json: async () => ({}) };
  };

  const live = await findMatchingLiveJobs({
    role: result.recommendedRoles[0].title,
    skills: result.skills.all,
    fetchImpl: mockMultiFetch,
  });
  assert.equal(live.jobs.length, 1);
  assert.equal(live.jobs[0].company, 'BrightPath Global');
});
