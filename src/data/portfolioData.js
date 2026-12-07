import hubImg from '../assets/FreelancersHub.jpg'
import foodloopImg from '../assets/FoodLoop.jpg'
import naqlaImg from '../assets/Naqla.png'
import financeImg from '../assets/Finance.png'
import noorImg from '../assets/Noor.png'
import workshopImg from '../assets/Workshop.png'
import innovestImg from '../assets/Innovest.png'
import cliImg from '../assets/CLI.png'
import icedImg from '../assets/Iced.png'
import bakeryImg from '../assets/bakeryStore.png'

export const profile = {
  first: 'Marwa',
  last: 'Ashraf',
  role: 'Full Stack Software Engineer',
  city: 'Cairo, Egypt',
  email: 'marwaashrafabdullah@gmail.com',
  phone: '+20 103 263 2025',
  whatsapp: 'https://wa.me/201032632025',
  linkedin: 'https://www.linkedin.com/in/marwa-ashraf1/',
  github: 'https://github.com/MarwaAshraf1812',
  cv: 'Marwa_Ashraf_Abdullah_CV.pdf',
}

// Shown as browser tabs in the work section, in this order.
export const projects = [
  {
    id: 'hub',
    title: 'Freelancers Hub',
    tag: 'Live product at IBDL, 2026',
    url: 'freelancers-hub.ibdl.net',
    link: 'https://freelancers-hub.ibdl.net/',
    image: hubImg,
    summary: 'Accreditation, paid subscriptions and hiring for freelance trainers, built end to end from the PostgreSQL schema to the Next.js interface.',
    stack: ['Next.js', 'TypeScript', 'Express', 'PostgreSQL', 'Playwright'],
    metric: '1,190+',
    metricLabel: 'automated tests',
    dot: '#5B2EE8',
  },
  {
    id: 'naqla',
    title: 'Naqla AI',
    tag: 'AI recruitment, team project, 2026',
    url: 'naqla-recruiter.vercel.app',
    link: 'https://naqla-recruiter.vercel.app/',
    code: 'https://github.com/orgs/RecruitAIApp/repositories',
    image: naqlaImg,
    summary: 'Two LangGraph agents screen candidates through parsing, scoring, ranking and an HR report, with a Redis and BullMQ queue so the UI never waits.',
    stack: ['LangGraph.js', 'React', 'Node.js', 'Redis', 'BullMQ'],
    metric: '5',
    metricLabel: 'pipeline stages',
    dot: '#FF7A59',
  },
  {
    id: 'foodloop',
    title: 'FoodLoop',
    tag: 'Graduation project, 2026',
    url: 'web-nine-ivory-36.vercel.app',
    link: 'https://web-nine-ivory-36.vercel.app/',
    image: foodloopImg,
    summary: 'Turns surplus food into sales. Admin portal in Next.js, live SignalR notifications and two Python AI agents for inventory and pricing.',
    stack: ['Next.js', 'TypeScript', 'SignalR', 'Flask', 'LangGraph'],
    metric: '2',
    metricLabel: 'AI agents',
    dot: '#16A34A',
  },
  {
    id: 'innovest',
    title: 'InnoVest',
    tag: 'DEPI, led the team, 2024',
    url: 'innovest-theta.vercel.app',
    link: 'https://innovest-theta.vercel.app/',
    code: 'https://github.com/Innovest-org/server',
    image: innovestImg,
    summary: 'Investment platform for entrepreneurs, investors and mentors. I led a team of three and wrote the whole Node.js backend with real-time chat.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Jest'],
    metric: '90%+',
    metricLabel: 'test coverage',
    dot: '#E0A800',
  },
  {
    id: 'noor',
    title: 'Noor',
    tag: 'Full stack + UI/UX',
    url: 'noor-phi-azure.vercel.app',
    link: 'https://noor-phi-azure.vercel.app/',
    code: 'https://github.com/MarwaAshraf1812/Noor.git',
    image: noorImg,
    summary: 'Kids track their Quran memorization and earn streaks, gems and levels. I designed it in Figma and built it end to end.',
    stack: ['React', 'Node.js', 'Prisma', 'PostgreSQL', 'Figma'],
    metric: '3',
    metricLabel: 'reward systems',
    dot: '#0EA5E9',
  },
  {
    id: 'finance',
    title: 'Finance Tracker',
    tag: 'Multi-user app, team project',
    url: 'mohamedwael21.github.io/finance-tracker-pro',
    link: 'https://mohamedwael21.github.io/finance-tracker-pro/#/auth/login',
    code: 'https://github.com/MarwaAshraf1812/finance-tracker-pro.git',
    image: financeImg,
    summary: 'Budgets and reports for many users, with MongoDB aggregation pipelines doing the heavy lifting.',
    stack: ['Angular', 'Node.js', 'Express', 'MongoDB'],
    metric: '324 ms',
    metricLabel: 'report over 10k records',
    dot: '#14B8A6',
  },
  {
    id: 'workshop',
    title: 'Workshop Manager',
    tag: 'REST API',
    url: 'github.com/MarwaAshraf1812/workshop_management_server',
    link: 'https://github.com/MarwaAshraf1812/workshop_management_server',
    image: workshopImg,
    summary: 'Backend for running workshops: roles and permissions, scheduling and live updates for attendees, packaged with Docker.',
    stack: ['Express', 'Prisma', 'PostgreSQL', 'Socket.IO', 'Docker'],
    metric: 'RBAC',
    metricLabel: 'plus real-time updates',
    dot: '#64748B',
  },
]

export const moreProjects = [
  { title: 'Create Arch CLI', note: 'Scaffolds an Express backend in one command', image: cliImg, link: 'https://github.com/MarwaAshraf1812/create-arch-cli' },
  { title: "Milton's Choco Coffee", note: 'Drink customizer in React and MUI', image: icedImg, link: 'https://marwaashraf1812.github.io/IceCoffeeApp/' },
  { title: "L'Épi Doré", note: 'Bakery store and dashboard in Vue 3', image: bakeryImg, link: 'https://marwaashraf1812.github.io/bakry-store/' },
]

// From the latest CV. Star Union and GDSC live under leadership, not here.
export const experience = [
  {
    role: 'Full Stack Software Engineer',
    company: 'IBDL Learning Group',
    place: 'Remote',
    period: 'Nov 2026 — Present',
    intro: 'I build and maintain customer-facing products and internal software solutions for the company, owning features from database design to UI.',
    points: [
      'Build new products and internal tools end to end with Next.js, Node.js and PostgreSQL.',
      'Lead full stack code reviews and security assessments before production deploys.',
      'Work with stakeholders in Agile/Scrum sprints to turn business needs into technical specs.',
      'Keep quality high with automated tests and GitHub Actions CI/CD.',
    ],
  },
  {
    role: 'Full Stack Engineer (Contract)',
    company: 'IBDL Learning Group',
    place: '2-month contract',
    period: 'Sep 2026 — Oct 2026',
    intro: 'Built IBDL Freelancers Hub, the live platform for freelance trainers, end to end.',
    points: [
      'Next.js, Express and PostgreSQL in a strict TypeScript monorepo.',
      'Paymob subscriptions and LinkedIn OAuth 2.0 / OIDC sign-up with CSRF and SSRF protection.',
      'Trainer accreditation with PDF certificates, QR verification and dynamic OpenGraph images.',
      'Secure uploads to Cloudflare R2 with magic-bytes checks and atomic transactions.',
      '1,190+ unit and integration tests and 37 Playwright E2E tests, enforced in CI.',
      'Lighthouse 96 accessibility, 100 SEO, CLS 0 and 1.3s LCP.',
    ],
    link: 'https://freelancers-hub.ibdl.net/',
  },
  {
    role: 'Freelance E-commerce Developer',
    company: 'Fakhr Al Manazil',
    place: 'Saudi Arabia, remote',
    period: 'Jul 2026 — Aug 2026',
    intro: 'Online store for a Saudi home-appliance retailer.',
    points: [
      'Built and customized a Salla store, tailoring the UI and catalog to the business.',
      'Wrote a Python script with fuzzy matching that pulls product specs and images automatically.',
    ],
    link: 'https://fakhralmanazil.com/ar',
  },
  {
    role: 'React Developer Intern',
    company: 'Digital Egypt Pioneers (DEPI), Ministry of Communications and IT',
    place: 'Internship, Cairo',
    period: 'Apr 2024 — Oct 2024',
    intro: 'Delivered the InnoVest investment platform to production.',
    points: [
      'Led a 3-developer Agile team.',
      'Built the entire Node.js/Express backend alone: REST APIs, JWT auth, MongoDB and Socket.IO.',
      'Built the React admin dashboard with a Context API state layer.',
      'Reached 90%+ test coverage on core backend modules with Jest.',
    ],
    link: 'https://innovest-theta.vercel.app/',
  },
]

export const leadership = [
  { role: 'Head of Web Development & UI/UX Designer', org: 'Star Union', period: '2023 — 2025', note: 'Led a 10-member team and designed its internal platforms.' },
  { role: 'Frontend Instructor', org: 'GDSC MTI', period: '2023 — 2024', note: 'Taught HTML, CSS and JavaScript to 20 students, from zero to deployed apps.' },
]

export const education = [
  { title: 'Professional Diploma, Web & UI Development', org: 'ITI, Smart Village', period: '2025 — 2026' },
  { title: 'B.Sc. Business Information Systems, GPA 3.88', org: 'Modern Academy, Cairo', period: '2021 — 2025' },
  { title: 'Software Engineering Program, Backend', org: 'ALX, Holberton', period: '2023 — 2024' },
]

export const certifications = [
  { title: 'Computer Network Fundamentals, ITI Mahara-Tech', period: 'Nov 2025', link: 'https://drive.google.com/file/d/1-sZ2HZouKmeWldb4kXjudH0vjEwhl_Xi/view?usp=sharing' },
  { title: 'Digital Egypt Pioneers Program (DEPI), React Web Developer', period: 'Apr — Oct 2024', link: 'https://drive.google.com/file/d/1TBi3GDI02D7mx9WgmMCJzziSEq7KYAAV/view?usp=sharing' },
  { title: 'ALX Software Engineering, Back-end', period: 'Aug 2024', link: 'https://drive.google.com/file/d/1ABQnD9j1M9fAgt-M6hmPqMlrlEagvlkR/view?usp=sharing' },
  { title: 'ECPC Qualifications', period: 'Aug 2023', link: 'https://drive.google.com/file/d/1dOrDT60Mekl1hhDp5gr2rPLMYKh-wk-q/view?usp=sharing' },
]

export const services = [
  {
    title: 'Web products',
    line: 'Full platforms people actually use.',
    items: ['Next.js and React apps', 'Dashboards and admin portals', 'Subscriptions and payments', 'Fast, accessible, SEO-ready pages'],
  },
  {
    title: 'Backend & security',
    line: 'The part nobody sees, built not to break.',
    items: ['REST APIs in Node.js and Express', 'OAuth 2.0, JWT and role-based access', 'PostgreSQL and MongoDB design', 'OWASP reviews, tests and CI/CD'],
  },
  {
    title: 'AI agents & automation',
    line: 'LLM features that do real work.',
    items: ['LangGraph and LangChain agents', 'RAG over your documents', 'Job queues with Redis and BullMQ', 'Automations with n8n'],
  },
]

export const skills = [
  'Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Prisma', 'Redis', 'BullMQ',
  'LangGraph', 'LangChain', 'RAG', 'OAuth 2.0', 'OWASP', 'Playwright', 'Jest', 'Docker', 'GitHub Actions', 'Tailwind CSS',
]
