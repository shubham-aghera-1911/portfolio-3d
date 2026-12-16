// EDIT ME: all personal content lives here.
export const profile = {
  name: 'Shubham Aghera',
  role: 'Full-Stack Developer | Computer Science Student',
  email: 'shubhamaghera99@gmail.com',
  github: 'https://github.com/shubham-aghera-1911',
  linkedin: 'https://www.linkedin.com/in/shubham-aghera-a734a7388',
  status: 'Available for opportunities', // EDIT
  photo: '/images/shubham.webp' as string | null, // set to null to show the 3D visual instead
  resume: '/resume.pdf' as string | null, // file lives in /public
  githubUser: 'shubham-aghera-1911',
}
export interface Project { name: string; glyph: string; description: string; stack: string[]; repo: string | null; demo: string | null; from: string; to: string }
export const projects: Project[] = [
  { name: 'HeritageLens', glyph: 'HL', description: 'A heritage-focused web application built to explore and present cultural heritage sites, using an interactive frontend and a database-backed backend. Developed as a team project for HACKCULT ’26.', stack: ['React', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL'], repo: 'https://github.com/shubham-aghera-1911/heritagelens', demo: null, from: '#4f6bff', to: '#8b5cf6' },
  // Stack below is provisional: verify against the real project. Add repo/demo URLs when ready.
  { name: 'Expense Tracker Pro', glyph: 'ET', description: 'A web application for tracking and managing personal expenses.', stack: ['React', 'JavaScript', 'CSS'], repo: null, demo: null, from: '#06b6d4', to: '#4f6bff' },
  { name: 'SVNIT MovieBook', glyph: 'MB', description: 'A movie database project with database-backed movie search, including a paginated search stored procedure.', stack: ['MySQL', 'MariaDB'], repo: null, demo: null, from: '#8b5cf6', to: '#ec4899' },
]
export const skillGroups: { label: string; items: { name: string; used?: string }[] }[] = [
  { label: 'Languages', items: [{ name: 'C++' }, { name: 'Python' }, { name: 'JavaScript' }, { name: 'TypeScript', used: 'HeritageLens' }] },
  { label: 'Frontend', items: [{ name: 'HTML' }, { name: 'CSS' }, { name: 'React', used: 'HeritageLens' }] },
  { label: 'Backend', items: [{ name: 'Node.js', used: 'HeritageLens' }, { name: 'Express.js' }] },
  { label: 'Database', items: [{ name: 'PostgreSQL', used: 'HeritageLens' }, { name: 'MySQL', used: 'SVNIT MovieBook' }, { name: 'MariaDB', used: 'SVNIT MovieBook' }] },
  { label: 'Tools', items: [{ name: 'Git' }, { name: 'GitHub' }, { name: 'Prisma', used: 'HeritageLens' }] },
]
export const journey = [
  { title: 'B.Tech CSE at SVNIT Surat', text: '2025 – 2029 (expected graduation). Computer Science and Engineering.' },
  { title: 'Building fundamentals', text: 'Practising data structures and algorithms in C++, and strengthening DBMS, object-oriented programming and web application development.' },
  { title: 'Building personal projects', text: 'Expense Tracker Pro and SVNIT MovieBook.' },
  { title: 'HACKCULT ’26', text: 'Worked in a team on HeritageLens, a heritage-focused web app; the demo work included Adalaj Stepwell.' },
]
export const stats: { label: string; value: number | null; note: string }[] = [
  { label: 'Projects built', value: projects.length, note: 'Listed in this portfolio' },
  { label: 'Technologies explored', value: skillGroups.reduce((n, g) => n + g.items.length, 0), note: 'Listed under Skills' },
  { label: 'Coding journey', value: null, note: 'Add your start year' },
  { label: 'Hackathons', value: 1, note: 'HACKCULT ’26 (team project)' },
]
