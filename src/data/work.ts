/**
 * Verified facts for the site. Source of truth for people facts: resume/make-resumes.py
 * and CLAUDE.md truth rules. Any new claim needs Brian's approval.
 */

export const person = {
  name: 'Brian Kyle Salor',
  role: 'Software Developer',
  location: 'Taguig City, Philippines',
  email: 'briankylesalor02@gmail.com',
  linkedin: 'https://www.linkedin.com/in/briankylesalor',
  onlinejobs: 'https://www.onlinejobs.ph/jobseekers/info/5529724',
  github: 'https://github.com/Brian-K05',
  repo: 'https://github.com/Brian-K05/Portfolio',
  cv: 'Brian-Kyle-Salor-Software-Developer-Resume.pdf',
  cvGeneral: 'Brian-Kyle-Salor-General-Resume.pdf'
};

export type Kind = 'contract' | 'internship' | 'client' | 'independent' | 'public-build';

export interface Work {
  slug: string;
  title: string;
  kind: Kind;
  kindLabel: string;
  period: string;
  status: string[];
  summary: string;
  stack: string[];
  featured?: boolean;
}

export const work: Work[] = [
  {
    slug: 'ac-shop',
    title: 'AC Shop of Flowers',
    kind: 'client',
    kindLabel: 'Client',
    period: 'Oct – Nov 2026',
    status: ['Live', 'Used daily', 'Sole developer'],
    summary: 'A live point-of-sale and Messenger automation system for a flower shop in Tacloban, used daily by the owner and staff.',
    stack: ['React', 'TypeScript', 'Supabase', 'Claude', 'Vercel'],
    featured: true
  },
  {
    slug: 'machica',
    title: 'Maxin',
    kind: 'internship',
    kindLabel: 'Internship at Machica Firm',
    period: 'Feb – May 2026',
    status: ['Still in use', 'No public URL'],
    summary: 'The Maxin insurance data management system at Machica Firm. I led its two-person intern team; three staff in the Maxin department still use it.',
    stack: ['Node.js', 'Supabase', 'Email', 'SMS'],
    featured: true
  },
  {
    slug: 'apexed',
    title: 'Apexed',
    kind: 'contract',
    kindLabel: 'Contract',
    period: 'Feb – Aug 2026',
    status: ['In development', 'Private source'],
    summary: 'Messenger and RAG for a retail point of sale. A part-time contract on a multi-developer team.',
    stack: ['Laravel', 'Next.js', 'TypeScript', 'Supabase', 'Qdrant'],
    featured: true
  },
  {
    slug: 'towards-safety',
    title: 'Towards Safety',
    kind: 'client',
    kindLabel: 'Client',
    period: 'Feb – Oct 2026',
    status: ['Independent'],
    summary: 'Emergency reporting and response apps for web and mobile.',
    stack: ['React', 'Expo', 'Supabase']
  },
  {
    slug: 'sign2text',
    title: 'Sign2Text',
    kind: 'independent',
    kindLabel: 'Independent',
    period: '2026',
    status: ['Independent'],
    summary: 'An Android app that recognises the ASL alphabet on-device.',
    stack: ['Kotlin', 'MediaPipe', 'TensorFlow Lite']
  },
  {
    slug: 'csjs',
    title: 'CSJS Learning Platform',
    kind: 'client',
    kindLabel: 'Client',
    period: 'Apr – Jul 2026',
    status: ['Independent'],
    summary: 'A Grade 7–10 learning platform for Colegio de San Juan Samar.',
    stack: ['React', 'Vite', 'Supabase']
  },
  {
    slug: 'public-builds',
    title: 'Public builds',
    kind: 'public-build',
    kindLabel: 'Public',
    period: '2026',
    status: ['1 live', 'Source'],
    summary: 'SlotBook, DeskFlow and PaperOut, with source on GitHub.',
    stack: ['Laravel', 'Node.js', 'Python']
  }
];

export const stack = ['Laravel', 'Node.js', 'TypeScript', 'React', 'Next.js', 'Supabase', 'PostgreSQL', 'Python', 'Kotlin', 'Meta Messenger API', 'LLM APIs: Claude, OpenAI, DeepSeek', 'RAG with Qdrant'];

export const path = [
  { when: '2022 – June 2026', title: 'BSIT, Leyte Normal University', note: 'Competence in Practicum Award' },
  { when: 'Feb – May 2026', title: 'IT Intern, Machica Firm', note: 'Led the two-person intern team behind the Maxin system, still in use; 486 hours' },
  { when: 'Feb – Aug 2026', title: 'Software Developer, Apexed', note: 'Part-time contract alongside the internship and final semester. Messenger and RAG.' },
  { when: 'Feb – Oct 2026', title: 'Independent projects', note: 'Sign2Text, Towards Safety, CSJS' },
  { when: 'Oct – Nov 2026', title: 'AC Shop of Flowers', note: 'Sole developer of a live point of sale and Messenger automation, in daily use' },
  { when: 'Now', title: 'Open to work', note: 'Full-time, hybrid, remote and project work', now: true }
];
