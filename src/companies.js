/**
 * Curated directory of companies by archetype with official careers URLs and
 * skill/role tags so recommendations adapt to the candidate's scanned resume.
 */
export const COMPANY_DIRECTORY = {
  high_growth_startup: [
    {
      name: 'Stripe',
      focus: 'Payments & Financial Infrastructure',
      tags: ['typescript', 'javascript', 'react', 'ruby', 'go', 'java', 'python', 'aws', 'distributed systems', 'rest api', 'product management'],
      careersUrl: 'https://stripe.com/jobs',
    },
    {
      name: 'Figma',
      focus: 'Collaborative Design & Web Graphics',
      tags: ['typescript', 'javascript', 'react', 'c++', 'rust', 'html', 'css', 'ui/ux', 'figma', 'product management'],
      careersUrl: 'https://www.figma.com/careers/',
    },
    {
      name: 'Vercel',
      focus: 'Frontend Cloud & Developer Experience',
      tags: ['typescript', 'javascript', 'react', 'next.js', 'nextjs', 'node.js', 'nodejs', 'tailwind', 'go', 'rust'],
      careersUrl: 'https://vercel.com/careers',
    },
    {
      name: 'Databricks',
      focus: 'Data Intelligence, Spark & AI Platform',
      tags: ['python', 'scala', 'sql', 'spark', 'machine learning', 'deep learning', 'llm', 'aws', 'azure', 'gcp', 'kubernetes'],
      careersUrl: 'https://www.databricks.com/company/careers',
    },
    {
      name: 'Cloudflare',
      focus: 'Edge Network, Security & Serverless',
      tags: ['go', 'golang', 'rust', 'typescript', 'javascript', 'linux', 'kubernetes', 'cybersecurity', 'distributed systems', 'serverless'],
      careersUrl: 'https://www.cloudflare.com/careers/',
    },
    {
      name: 'Postman',
      focus: 'API Platform & Developer Tools',
      tags: ['javascript', 'typescript', 'node.js', 'nodejs', 'react', 'rest api', 'graphql', 'aws', 'docker', 'product management'],
      careersUrl: 'https://www.postman.com/company/careers/',
    },
    {
      name: 'Razorpay',
      focus: 'FinTech Payments & Banking SaaS',
      tags: ['go', 'golang', 'java', 'php', 'python', 'react', 'typescript', 'aws', 'microservices', 'sql', 'product management'],
      careersUrl: 'https://razorpay.com/jobs/',
    },
  ],

  big_tech: [
    {
      name: 'Google',
      focus: 'Search, Cloud, Android & AI',
      tags: ['python', 'java', 'c++', 'go', 'golang', 'typescript', 'gcp', 'google cloud', 'kubernetes', 'machine learning', 'distributed systems'],
      careersUrl: 'https://www.google.com/about/careers/applications/jobs/results/',
    },
    {
      name: 'Microsoft',
      focus: 'Cloud (Azure), AI & Enterprise Productivity',
      tags: ['c#', '.net', 'asp.net', 'typescript', 'react', 'python', 'azure', 'kubernetes', 'sql', 'product management'],
      careersUrl: 'https://careers.microsoft.com/',
    },
    {
      name: 'Amazon / AWS',
      focus: 'Cloud Infrastructure, E-Commerce & Systems',
      tags: ['java', 'python', 'typescript', 'aws', 'distributed systems', 'microservices', 'docker', 'kubernetes', 'sql', 'linux'],
      careersUrl: 'https://www.amazon.jobs/',
    },
    {
      name: 'Meta',
      focus: 'Social Platforms, React & AI Infrastructure',
      tags: ['react', 'javascript', 'typescript', 'python', 'c++', 'php', 'pytorch', 'machine learning', 'graphql', 'distributed systems'],
      careersUrl: 'https://www.metacareers.com/jobs',
    },
    {
      name: 'Atlassian',
      focus: 'Developer & Team Collaboration SaaS',
      tags: ['java', 'spring boot', 'typescript', 'react', 'node.js', 'aws', 'microservices', 'jira', 'agile', 'product management'],
      careersUrl: 'https://www.atlassian.com/company/careers/jobs',
    },
    {
      name: 'Uber',
      focus: 'Global Mobility, Maps & Real-Time Logistics',
      tags: ['go', 'golang', 'java', 'python', 'react', 'kafka', 'microservices', 'distributed systems', 'sql', 'machine learning'],
      careersUrl: 'https://www.uber.com/us/en/careers/',
    },
  ],

  enterprise: [
    {
      name: 'Salesforce',
      focus: 'Enterprise CRM & Cloud Platform',
      tags: ['java', 'javascript', 'typescript', 'salesforce', 'crm', 'aws', 'kubernetes', 'sql', 'agile', 'product management'],
      careersUrl: 'https://careers.salesforce.com/',
    },
    {
      name: 'JPMorgan Chase',
      focus: 'Global Banking & FinTech Engineering',
      tags: ['java', 'spring boot', 'python', 'react', 'typescript', 'aws', 'kubernetes', 'sql', 'cybersecurity', 'financial modeling'],
      careersUrl: 'https://careers.jpmorgan.com/',
    },
    {
      name: 'Cisco',
      focus: 'Enterprise Networking, Cloud & Security',
      tags: ['python', 'c++', 'go', 'linux', 'kubernetes', 'docker', 'cybersecurity', 'aws', 'ci/cd', 'jenkins'],
      careersUrl: 'https://jobs.cisco.com/',
    },
    {
      name: 'Oracle',
      focus: 'Enterprise Database & Cloud Infrastructure',
      tags: ['java', 'sql', 'c++', 'python', 'kubernetes', 'linux', 'docker', 'oci', 'distributed systems', 'rest api'],
      careersUrl: 'https://careers.oracle.com/',
    },
    {
      name: 'SAP',
      focus: 'Enterprise ERP, Analytics & Business AI',
      tags: ['java', 'javascript', 'typescript', 'python', 'sql', 'sap', 'cloud', 'agile', 'scrum', 'power bi'],
      careersUrl: 'https://jobs.sap.com/',
    },
    {
      name: 'ServiceNow',
      focus: 'Enterprise Workflow & IT Automation',
      tags: ['javascript', 'java', 'react', 'sql', 'rest api', 'agile', 'scrum', 'stakeholder management', 'cloud'],
      careersUrl: 'https://careers.servicenow.com/',
    },
  ],

  consulting: [
    {
      name: 'ThoughtWorks',
      focus: 'Software Architecture & Agile Digital Delivery',
      tags: ['java', 'typescript', 'react', 'node.js', 'python', 'agile', 'scrum', 'ci/cd', 'aws', 'microservices'],
      careersUrl: 'https://www.thoughtworks.com/careers/jobs',
    },
    {
      name: 'Accenture',
      focus: 'Global Tech Consulting & Cloud Transformation',
      tags: ['java', 'python', 'sql', 'aws', 'azure', 'salesforce', 'agile', 'scrum', 'power bi', 'client management'],
      careersUrl: 'https://www.accenture.com/us-en/careers/jobsearch',
    },
    {
      name: 'Deloitte',
      focus: 'Strategy, Data Analytics & Tech Advisory',
      tags: ['sql', 'python', 'excel', 'tableau', 'power bi', 'aws', 'azure', 'stakeholder management', 'requirements gathering', 'cybersecurity'],
      careersUrl: 'https://apply.deloitte.com/',
    },
    {
      name: 'Capgemini',
      focus: 'Enterprise Engineering & Digital Services',
      tags: ['java', 'spring boot', 'angular', 'react', 'sql', 'aws', 'azure', 'docker', 'agile', 'jenkins'],
      careersUrl: 'https://www.capgemini.com/careers/',
    },
    {
      name: 'EPAM Systems',
      focus: 'Custom Product Engineering & Cloud Consulting',
      tags: ['java', 'typescript', 'react', 'angular', 'python', 'aws', 'gcp', 'kubernetes', 'ci/cd', 'qa'],
      careersUrl: 'https://www.epam.com/careers',
    },
  ],

  early_stage_grad: [
    {
      name: 'Y Combinator Startups (Work at a Startup)',
      focus: 'Curated Seed & Series A Startup Roles & Internships',
      tags: ['react', 'next.js', 'typescript', 'python', 'node.js', 'fastapi', 'llm', 'rag', 'postgresql', 'mongodb'],
      careersUrl: 'https://www.workatastartup.com/',
    },
    {
      name: 'Wellfound (formerly AngelList Talent)',
      focus: 'Startup Engineering, Design & Product Jobs',
      tags: ['javascript', 'typescript', 'react', 'python', 'node.js', 'figma', 'ui/ux', 'product management', 'aws'],
      careersUrl: 'https://wellfound.com/jobs',
    },
    {
      name: 'Zoho',
      focus: 'Product Suite — Strong Campus & Junior Hiring',
      tags: ['java', 'c++', 'javascript', 'python', 'sql', 'html', 'css', 'react', 'rest api'],
      careersUrl: 'https://www.zoho.com/careers/',
    },
    {
      name: 'GitHub',
      focus: 'Developer Platform, Remote-Friendly & Early Career',
      tags: ['ruby', 'go', 'typescript', 'react', 'git', 'github actions', 'ci/cd', 'sql', 'security'],
      careersUrl: 'https://www.github.careers/',
    },
    {
      name: 'Shopify',
      focus: 'Commerce Platform & Dev Degree / Internships',
      tags: ['ruby', 'typescript', 'react', 'graphql', 'mysql', 'kubernetes', 'docker', 'product management'],
      careersUrl: 'https://www.shopify.com/careers',
    },
  ],
};

/**
 * Picks top matching companies for an archetype based on the candidate's skills.
 */
export function selectCompaniesForArchetype(archetypeId, detectedSkills = [], targetRoleTitle = '') {
  const pool = COMPANY_DIRECTORY[archetypeId] || [];
  const skillSet = new Set(detectedSkills.map((s) => s.toLowerCase()));

  const scored = pool.map((company) => {
    const matchedTags = company.tags.filter((tag) => skillSet.has(tag));
    return {
      name: company.name,
      focus: company.focus,
      careersUrl: company.careersUrl,
      matchedSkills: matchedTags.slice(0, 4),
      matchScore: matchedTags.length,
      whyApply:
        matchedTags.length > 0
          ? `Matches your ${matchedTags.slice(0, 3).join(', ')} skills`
          : `Strong ${company.focus.toLowerCase()} option${targetRoleTitle ? ` for ${targetRoleTitle}` : ''}`,
    };
  });

  scored.sort((a, b) => b.matchScore - a.matchScore);
  return scored.slice(0, 4);
}

/**
 * Builds direct role-filtered job board search links based on target role & seniority.
 */
export function buildJobSearchLinks(roleTitle, seniority = '') {
  const role = (roleTitle || 'Software Engineer').trim();
  const isEntry = /student|entry|intern|junior/i.test(seniority);
  const query = isEntry && !/intern|junior|entry/i.test(role) ? `${role} junior` : role;
  const encodedQuery = encodeURIComponent(query);
  const slugQuery = query
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return [
    {
      platform: 'LinkedIn Jobs',
      description: `Live "${query}" openings & recruiter referrals`,
      url: `https://www.linkedin.com/jobs/search/?keywords=${encodedQuery}`,
    },
    {
      platform: 'Wellfound (Startups)',
      description: 'Direct startup & scale-up applications',
      url: `https://wellfound.com/jobs`,
    },
    {
      platform: 'YC Work at a Startup',
      description: 'Y Combinator funded startup jobs',
      url: `https://www.workatastartup.com/`,
    },
    {
      platform: 'Indeed',
      description: `Search "${query}" across enterprise & local employers`,
      url: `https://www.indeed.com/jobs?q=${encodedQuery}`,
    },
    {
      platform: 'Naukri',
      description: `Search "${query}" openings in India & IT services`,
      url: `https://www.naukri.com/${slugQuery}-jobs`,
    },
    {
      platform: 'Glassdoor',
      description: `Jobs + salary & interview reviews for "${query}"`,
      url: `https://www.glassdoor.com/Job/jobs.htm?sc.keyword=${encodedQuery}`,
    },
  ];
}
