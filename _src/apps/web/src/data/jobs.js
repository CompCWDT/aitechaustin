
/**
 * AItechAustin.com AI Jobs Data
 * 
 * Structure for each job:
 * {
 *   slug: string (URL-friendly identifier)
 *   title: string (Job title)
 *   salaryRange: string (display text: BLS average for the closest occupation, Austin metro, May 2025)
 *   blsOccupation / blsMeanAnnual: the BLS occupation used and its mean annual wage (null if none fits)
 *   requiredSkills: string[] (Key skills required)
 *   hiringCompanies: string[] (Company slugs currently hiring)
 *   careerPath: string (Career progression description)
 *   featured: boolean (Show on featured lists)
 * }
 * 
 * To add new jobs: Copy the structure below and add to the array
 * Current count: 5 jobs (expandable to 50+)
 */

export const jobs = [
  {
    slug: 'ai-engineer-austin',
    title: 'AI Engineer',
    salaryRange: '$143,630 avg. (BLS: software developers)',
    blsOccupation: 'software developers',
    blsMeanAnnual: 143630,
    requiredSkills: [
      'Python',
      'TensorFlow or PyTorch',
      'Machine Learning Algorithms',
      'Model Deployment',
      'Cloud Platforms (AWS/GCP/Azure)',
      'Data Structures & Algorithms'
    ],
    hiringCompanies: [
      'google-ai-austin',
      'oracle-ai-austin',
      'cloudflare-ai-austin',
      'vercel-ai-austin',
      'sailpoint-ai-austin'
    ],
    careerPath: 'AI Engineers typically progress from Junior AI Engineer → AI Engineer → Senior AI Engineer → Lead AI Engineer → AI Architect or Engineering Manager. With 3-5 years of experience, many transition into specialized roles like ML Ops Engineer or AI Research Scientist.',
    featured: true
  },
  {
    slug: 'machine-learning-engineer-austin',
    title: 'Machine Learning Engineer',
    salaryRange: '$143,630 avg. (BLS: software developers)',
    blsOccupation: 'software developers',
    blsMeanAnnual: 143630,
    requiredSkills: [
      'Python/R',
      'Deep Learning Frameworks',
      'Feature Engineering',
      'Model Optimization',
      'MLOps & CI/CD',
      'Distributed Computing',
      'Statistics & Probability'
    ],
    hiringCompanies: [
      'google-ai-austin',
      'dell-ai-austin',
      'oracle-ai-austin',
      'metropolis-ai-austin',
      'cerebri-ai-austin'
    ],
    careerPath: 'Machine Learning Engineers advance from ML Engineer → Senior ML Engineer → Staff ML Engineer → Principal ML Engineer. Many specialize in areas like NLP, Computer Vision, or Recommendation Systems. Leadership paths include ML Team Lead or Director of ML Engineering.',
    featured: true
  },
  {
    slug: 'data-scientist-austin',
    title: 'Data Scientist',
    salaryRange: '$126,830 avg. (BLS: data scientists)',
    blsOccupation: 'data scientists',
    blsMeanAnnual: 126830,
    requiredSkills: [
      'Python/R/SQL',
      'Statistical Analysis',
      'Machine Learning',
      'Data Visualization',
      'A/B Testing',
      'Business Intelligence',
      'Communication Skills'
    ],
    hiringCompanies: [
      'oracle-ai-austin',
      'sailpoint-ai-austin',
      'alertmedia-ai-austin',
      'cerebri-ai-austin',
      'austin-ai-inc'
    ],
    careerPath: 'Data Scientists typically progress from Data Analyst → Data Scientist → Senior Data Scientist → Lead Data Scientist → Principal Data Scientist or Data Science Manager. Some transition into ML Engineering or Product Analytics roles.',
    featured: true
  },
  {
    slug: 'nlp-engineer-austin',
    title: 'NLP Engineer',
    salaryRange: '$144,400 avg. (BLS: computer and information research scientists)',
    blsOccupation: 'computer and information research scientists',
    blsMeanAnnual: 144400,
    requiredSkills: [
      'Natural Language Processing',
      'Transformers & LLMs',
      'Python',
      'Hugging Face',
      'Text Processing',
      'Deep Learning',
      'Linguistics Knowledge'
    ],
    hiringCompanies: [
      'google-ai-austin',
      'cloudflare-ai-austin',
      'boostlingo-ai-austin',
      'apptunix-ai-austin'
    ],
    careerPath: 'NLP Engineers advance from NLP Engineer → Senior NLP Engineer → Staff NLP Engineer → Principal NLP Engineer. Specializations include conversational AI, information extraction, or machine translation. Leadership roles include NLP Team Lead or Head of NLP.',
    featured: true
  },
  {
    slug: 'ai-product-manager-austin',
    title: 'AI Product Manager',
    salaryRange: 'No official Austin figure for this role',
    blsOccupation: null,
    blsMeanAnnual: null,
    requiredSkills: [
      'Product Strategy',
      'AI/ML Understanding',
      'User Research',
      'Roadmap Planning',
      'Stakeholder Management',
      'Data-Driven Decision Making',
      'Technical Communication'
    ],
    hiringCompanies: [
      'google-ai-austin',
      'vercel-ai-austin',
      'sailpoint-ai-austin',
      'alertmedia-ai-austin',
      'ignitetech-austin'
    ],
    careerPath: 'AI Product Managers progress from Associate PM → Product Manager → Senior PM → Group PM → Director of Product → VP of Product. Many come from technical backgrounds (engineering, data science) and transition into product leadership.',
    featured: true
  }
];

// Helper functions for filtering jobs
export const getFeaturedJobs = () => jobs.filter(j => j.featured);
export const getJobBySlug = (slug) => jobs.find(j => j.slug === slug);
export const getJobsByCompany = (companySlug) => 
  jobs.filter(j => j.hiringCompanies.includes(companySlug));
