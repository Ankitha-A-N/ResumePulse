export const SKILL_CATALOG = {
  'Languages & Core': [
    'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'go', 'golang', 'rust',
    'ruby', 'php', 'swift', 'kotlin', 'scala', 'sql', 'r', 'bash', 'shell', 'html', 'css',
  ],
  'Frameworks & Libraries': [
    'react', 'next.js', 'nextjs', 'vue', 'angular', 'svelte', 'node.js', 'nodejs', 'express',
    'nestjs', 'django', 'flask', 'fastapi', 'spring', 'spring boot', '.net', 'asp.net',
    'graphql', 'tailwind', 'redux', 'pytorch', 'tensorflow', 'scikit-learn', 'pandas', 'numpy',
  ],
  'Cloud, DevOps & Data': [
    'aws', 'azure', 'gcp', 'google cloud', 'docker', 'kubernetes', 'k8s', 'terraform',
    'ci/cd', 'github actions', 'jenkins', 'linux', 'postgresql', 'postgres', 'mysql',
    'mongodb', 'redis', 'elasticsearch', 'kafka', 'spark', 'airflow', 'snowflake', 'bigquery',
    'microservices', 'distributed systems', 'rest api', 'serverless', 'prometheus', 'grafana',
  ],
  'Product, Design & Business': [
    'product management', 'roadmap', 'a/b testing', 'figma', 'ui/ux', 'user research',
    'wireframing', 'prototyping', 'adobe xd', 'photoshop', 'illustrator', 'canva',
    'agile', 'scrum', 'jira', 'stakeholder management', 'sql analytics',
    'tableau', 'power bi', 'excel', 'financial modeling', 'seo', 'sem', 'google analytics',
    'hubspot', 'crm', 'salesforce', 'go-to-market', 'kpi', 'okr',
    'requirements gathering', 'client management',
  ],
  'Marketing, Sales & Operations': [
    'digital marketing', 'content marketing', 'social media', 'email marketing', 'copywriting',
    'lead generation', 'b2b sales', 'account management', 'business development', 'negotiation',
    'customer success', 'customer support', 'operations', 'supply chain', 'logistics',
    'procurement', 'project management', 'budgeting', 'forecasting', 'accounting', 'gaap',
    'human resources', 'recruiting', 'talent acquisition', 'payroll', 'employee relations',
  ],
  'AI & Security': [
    'llm', 'generative ai', 'rag', 'langchain', 'machine learning', 'deep learning',
    'nlp', 'computer vision', 'prompt engineering', 'oauth', 'jwt', 'owasp', 'cybersecurity',
    'penetration testing', 'soc 2', 'iso 27001', 'gdpr', 'hipaa',
  ],
  'Leadership & Collaboration': [
    'mentoring', 'mentored', 'code review', 'cross-functional', 'architecture', 'system design',
    'technical leadership', 'team lead', 'hiring', 'onboarding', 'presentation', 'documentation',
  ],
};

export const ROLE_PROFILES = [
  {
    id: 'fullstack',
    title: 'Full-Stack Software Engineer',
    keywords: ['javascript', 'typescript', 'react', 'node.js', 'nodejs', 'express', 'next.js', 'sql', 'postgresql', 'mongodb', 'rest api', 'docker', 'git'],
  },
  {
    id: 'frontend',
    title: 'Frontend / UI Engineer',
    keywords: ['javascript', 'typescript', 'react', 'vue', 'angular', 'next.js', 'html', 'css', 'tailwind', 'redux', 'figma', 'accessibility', 'ui/ux'],
  },
  {
    id: 'backend',
    title: 'Backend / Systems Engineer',
    keywords: ['java', 'spring boot', 'go', 'golang', 'python', 'node.js', 'postgresql', 'redis', 'kafka', 'microservices', 'distributed systems', 'docker', 'kubernetes', 'aws', 'rest api', 'graphql'],
  },
  {
    id: 'data_ai',
    title: 'Data Scientist / ML & AI Engineer',
    keywords: ['python', 'sql', 'pandas', 'numpy', 'scikit-learn', 'pytorch', 'tensorflow', 'machine learning', 'deep learning', 'llm', 'rag', 'nlp', 'spark', 'airflow', 'bigquery'],
  },
  {
    id: 'devops_cloud',
    title: 'Cloud / DevOps / SRE Engineer',
    keywords: ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'k8s', 'terraform', 'ci/cd', 'github actions', 'jenkins', 'linux', 'prometheus', 'grafana', 'bash', 'serverless'],
  },
  {
    id: 'data_analyst',
    title: 'Data / Business Analyst',
    keywords: ['sql', 'python', 'excel', 'tableau', 'power bi', 'a/b testing', 'kpi', 'okr', 'financial modeling', 'snowflake', 'bigquery', 'stakeholder management'],
  },
  {
    id: 'product_manager',
    title: 'Product Manager / Product Analyst',
    keywords: ['product management', 'roadmap', 'a/b testing', 'user research', 'agile', 'scrum', 'jira', 'stakeholder management', 'kpi', 'okr', 'go-to-market', 'sql'],
  },
  {
    id: 'consulting_ba',
    title: 'Business / Technology Consultant',
    keywords: ['client management', 'stakeholder management', 'requirements gathering', 'agile', 'scrum', 'jira', 'excel', 'power bi', 'presentation', 'crm', 'salesforce', 'documentation'],
  },
  {
    id: 'ui_ux_designer',
    title: 'UI/UX & Product Designer',
    keywords: ['figma', 'ui/ux', 'user research', 'wireframing', 'prototyping', 'adobe xd', 'photoshop', 'illustrator', 'canva', 'a/b testing', 'html', 'css'],
  },
  {
    id: 'marketing_growth',
    title: 'Digital Marketing & Growth Specialist',
    keywords: ['digital marketing', 'content marketing', 'seo', 'sem', 'google analytics', 'social media', 'email marketing', 'copywriting', 'hubspot', 'go-to-market', 'a/b testing', 'kpi'],
  },
  {
    id: 'sales_cs',
    title: 'Sales / Account & Customer Success',
    keywords: ['b2b sales', 'account management', 'business development', 'lead generation', 'salesforce', 'crm', 'negotiation', 'customer success', 'customer support', 'client management', 'presentation', 'kpi'],
  },
  {
    id: 'finance_ops',
    title: 'Finance, Operations & HR Specialist',
    keywords: ['excel', 'financial modeling', 'budgeting', 'forecasting', 'accounting', 'gaap', 'operations', 'supply chain', 'project management', 'human resources', 'recruiting', 'talent acquisition'],
  },
];

export const STRONG_ACTION_VERBS = [
  'accelerated', 'architected', 'automated', 'built', 'championed', 'consolidated',
  'created', 'decreased', 'delivered', 'designed', 'developed', 'devised', 'directed',
  'drove', 'eliminated', 'engineered', 'established', 'exceeded', 'executed', 'expanded',
  'generated', 'grew', 'implemented', 'improved', 'increased', 'initiated', 'integrated',
  'launched', 'led', 'migrated', 'modernized', 'negotiated', 'optimized', 'orchestrated',
  'outperformed', 'owned', 'pioneered', 'reduced', 'reengineered', 'refactored', 'resolved',
  'scaled', 'shipped', 'simplified', 'spearheaded', 'standardized', 'streamlined',
  'strengthened', 'transformed', 'upgraded',
];

export const WEAK_PHRASES = [
  'responsible for',
  'worked on',
  'helped with',
  'assisted with',
  'duties included',
  'tasked with',
  'involved in',
  'participated in',
  'handled',
  'various tasks',
  'team player',
  'hardworking',
  'self-starter',
  'go-getter',
  'synergy',
  'detail-oriented',
];

export const SECTION_PATTERNS = {
  summary: /^(professional\s+summary|summary|profile|about\s+me|career\s+objective|objective)\b/i,
  experience: /^(work\s+experience|professional\s+experience|experience|employment(\s+history)?|internships?)\b/i,
  projects: /^(projects?|personal\s+projects|key\s+projects|selected\s+projects)\b/i,
  skills: /^(technical\s+skills|skills|core\s+competencies|technologies|tech\s+stack|tools)\b/i,
  education: /^(education|academic\s+background|qualifications?)\b/i,
  certifications: /^(certifications?|licenses?|awards?|honors?|publications?)\b/i,
};
