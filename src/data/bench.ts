/**
 * The homepage workbench (PORTFOLIO-008): the monitor shows several of Brian's systems, one flow each.
 * Every step restates src/data/cases.ts and src/data/flows.ts (founder-approved copy, 8 Dec 2026); nothing here adds a fact.
 * AC Shop reuses steps.ts and its sample chat. All flows are labelled illustrations.
 */
import { steps as acSteps, chat as acChat, type Step, type ChatMoment } from './steps';

export interface Bench {
  key: string;
  tab: string;
  rel: string;
  title: string;
  note: string;
  short: string[];
  steps: Step[];
  chat?: ChatMoment[];
  /** key in flows.ts: the "How it fits together" path shown beside the steps when there is no chat */
  flow?: string;
  href: string;
}

export const bench: Bench[] = [
  {
    key: 'ac-shop',
    tab: 'AC Shop of Flowers',
    rel: 'Client, live',
    title: 'One order through AC Shop of Flowers',
    note: 'Sole developer. Live and used daily by the owner and staff.',
    short: ['Message', 'Catalog', 'Order', 'Payment QR', 'Approval', 'Receipt'],
    steps: acSteps,
    chat: acChat,
    href: '/work/ac-shop/'
  },
  {
    key: 'maxin',
    tab: 'Maxin',
    rel: 'Internship, Machica Firm',
    title: 'One record through Maxin, Machica Firm',
    note: 'I led its two-person intern team. Still in use by three staff; the company owns the system.',
    short: ['Record', 'Saved', 'Trigger', 'Email, SMS', 'Reports'],
    steps: [
      { title: 'Staff add or update an insurance record', plain: 'Office staff enter the record in the data-management module.', tech: 'CRUD for insurance records; sign-in with Supabase Auth.' },
      { title: 'The record is checked and saved', plain: 'The system stores it in the shared database.', tech: 'Node.js REST API on the Supabase data model.' },
      { title: 'Saving it starts the next steps', plain: 'No one has to remember the follow-up: the record triggers it.', tech: 'Supabase Edge Functions triggered from the records.' },
      { title: 'Email and SMS go out', plain: 'Routine updates go out without anyone sending them by hand.', tech: 'Gmail SMTP for email, Semaphore for SMS.' },
      { title: 'Reports come from the same records', plain: 'Spreadsheets and documents are generated from the saved data.', tech: 'Excel reporting and document generation.' }
    ],
    flow: 'machica',
    href: '/work/machica/'
  },
  {
    key: 'apexed',
    tab: 'Apexed',
    rel: 'Contract, team project',
    title: 'One message through the Apexed platform',
    note: 'My part of a multi-developer team. Still in development; no private UI shown.',
    short: ['Message', 'Lookup', 'Reply', 'Order', 'Receipt'],
    steps: [
      { title: 'A customer messages the business', plain: "A question arrives on the business's Facebook Page.", tech: 'Signed Messenger webhook; OAuth page connection.' },
      { title: "The assistant looks up the business's own information", plain: 'It searches what the business registered before it answers.', tech: 'Retrieval-Augmented Generation with Qdrant.' },
      { title: 'A model writes the reply', plain: 'The answer is written from what was found.', tech: 'LLM APIs (OpenAI, DeepSeek) in a TypeScript and Express RAG engine.' },
      { title: 'It checks the catalog and takes the order', plain: 'Product questions and orders are handled in the same chat.', tech: 'Customer-chat worker calling business tools (catalog and orders).' },
      { title: 'A receipt goes back in Messenger', plain: 'The customer gets the order receipt in the chat.', tech: 'Order receipts in Messenger, with a plain-text fallback and resend from the orders page.' }
    ],
    flow: 'apexed',
    href: '/work/apexed/'
  },
  {
    key: 'towards-safety',
    tab: 'Towards Safety',
    rel: 'Client project',
    title: 'One report through Towards Safety',
    note: 'Built on my own as a client project. Shown as a flow only.',
    short: ['Report', 'Saved', 'Responders', 'Live status', 'Notify'],
    steps: [
      { title: 'Someone reports an emergency', plain: 'A report is sent from the mobile app.', tech: 'Expo app; Supabase Auth with role-based access.' },
      { title: 'The incident is saved with its location', plain: 'The report and its GPS location are stored.', tech: 'Supabase database with GPS location.' },
      { title: 'Responders see the incident', plain: 'Each person sees what their role allows.', tech: 'Roles decide what each user can see and do; the React web app and the Expo app share one backend.' },
      { title: 'The status updates live', plain: 'Every screen shows the same status as it changes.', tech: 'Supabase Realtime incident updates.' },
      { title: 'Notifications go out', plain: 'The app sends notifications about the incident.', tech: 'Notifications, alongside the real-time updates.' }
    ],
    flow: 'towards-safety',
    href: '/work/towards-safety/'
  }
];
