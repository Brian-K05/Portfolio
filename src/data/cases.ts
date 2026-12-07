/**
 * Case-study content. Every statement is from the approved facts (resume/make-resumes.py,
 * CLAUDE.md, the Apexed code scan and candidate-confirmed earlier copy). No metrics are invented.
 * "Not claimed" lists what a reader might assume but should not.
 */
export interface Shot { src: string; alt: string; caption: string }
export interface Case {
  slug: string;
  role: string;
  team: string;
  stack: string[];
  statusLine: string;
  /** Executive summary: my contribution in one or two sentences, restating `built` (no new facts). */
  did: string;
  links?: { label: string; href: string }[];
  problem: string;
  built: string[];
  pieces: string[];
  reliability: string[];
  outcome: string[];
  notClaimed: string[];
  shots?: Shot[];
}

export const cases: Case[] = [
  {
    slug: 'ac-shop',
    role: 'Sole developer, client project',
    team: 'Built and maintained on my own',
    stack: ['React', 'Vite', 'TypeScript', 'Supabase', 'Edge Functions', 'Claude (Anthropic API)', 'Meta Messenger', 'Vercel', 'Playwright'],
    statusLine: 'Live, used daily by the owner and staff. Source is private.',
    did: 'I built and maintain the whole system on my own: the staff point-of-sale desk, payment review, receipts in Messenger, and a Messenger agent on Claude that searches the catalog and collects order details.',
    problem: 'The shop takes most orders on Facebook Messenger, and a chat is not a stock system. On busy days it is easy to miss or double-book orders, sell flowers that are out of stock, and lose pickup, delivery and card-message details.',
    built: [
      'A staff point-of-sale desk for orders from Messenger, walk-ins and calls, with pickup or delivery, date and location.',
      "Inventory for the shop's bouquet catalog, plus calendar, prep and pre-order views with supplier reminders.",
      "Payment review: staff approve or reject customer payment proofs, and the shop's payment accounts and QR codes are managed in the desk.",
      'A Messenger agent on Claude (Anthropic API), running in a Supabase Edge Function, that searches the catalog, collects order details and sends the right payment QR.',
      'An inbox for Messenger drafts, handoffs to staff and cash-pickup confirmation, and a dashboard with sales views and downloads.',
      'Order receipts sent to the customer in Messenger as an image, including the card message the agent saved on the order.'
    ],
    pieces: [
      'Vite, React and TypeScript for the desk, hosted on Vercel.',
      'Supabase for the database, authentication and the Messenger webhook Edge Function.',
      'Owner and staff roles stored in Supabase Auth metadata.'
    ],
    reliability: [
      'Playwright end-to-end tests cover staff sign-in, orders, payments, payment-QR routing and the Messenger agent flows.',
      "The Messenger webhook checks Meta's request signature (HMAC SHA-256) and rejects any message that is unsigned or does not match.",
      'Messaging credentials stay outside the repository; a written handover moved the system to fresh production projects.'
    ],
    outcome: ['Live since October 2026 and used daily by the shop owner and staff.'],
    notClaimed: ['Order volumes, revenue or time saved.', 'Screenshots: the live desk holds real customer data, so it is shown as a flow only.']
  },
  {
    slug: 'apexed',
    role: 'Software Developer, part-time contract',
    team: 'One developer on a multi-developer startup team; part-time, alongside my internship and final semester',
    stack: ['Laravel', 'Next.js', 'TypeScript', 'Node.js/Express', 'Supabase', 'PostgreSQL', 'Qdrant', 'OpenAI', 'DeepSeek', 'Meta Graph API', 'Render'],
    statusLine: 'Still in development. Source is private.',
    did: "On a multi-developer team, I built the Messenger and Facebook Page integration, replies drawn from each business's own information (RAG), the customer-chat worker and the Page post scheduler.",
    problem: 'Small retailers answer the same Messenger questions all day, then copy orders into their point of sale by hand. The platform connects the two: an assistant that answers from the shop\'s own information and turns conversations into orders.',
    built: [
      'Meta Messenger and Facebook Page integration: signed webhooks, OAuth page connection and reconnect links.',
      'Retrieval-Augmented Generation with Qdrant and LLM APIs (OpenAI, DeepSeek), so replies use each business\'s registered information.',
      'A customer-chat worker that calls business tools (catalog and orders) to answer product questions and take orders through Messenger.',
      'Order receipts in Messenger, owner handoff and a live conversations inbox with notifications.',
      'A Facebook Page post scheduler with scheduled publishing, retry for failed posts and status polling.',
      'Work across the Next.js/TypeScript frontend, the Laravel API and Supabase authentication.'
    ],
    pieces: [
      'Three services: a Laravel backend, a TypeScript RAG engine (Express + PostgreSQL) and a Next.js frontend.',
      'Webhook signature verification is switched on in the deployment configuration.',
      'Encrypted page tokens are decrypted in the Laravel API for the scheduler.'
    ],
    reliability: [
      'Receipts fall back to plain text and can be resent from the orders page.',
      'Failed scheduled posts can be retried; the scheduler shows live status.',
      'Supabase OAuth moved to SSR cookie-based PKCE callbacks to fix production sign-in.'
    ],
    outcome: ['The contract ran from February to August 2026. The platform was still in development when it ended.'],
    notClaimed: ['Customer numbers, revenue or production scale.', 'That I built the platform alone.', 'Screenshots: the UI is not mine to publish.']
  },
  {
    slug: 'machica',
    role: 'IT Intern, software development and technical support',
    team: 'Led research, development and implementation in a two-person intern team (me and one co-intern)',
    stack: ['Node.js', 'REST APIs', 'Supabase', 'Edge Functions', 'Gmail SMTP', 'Semaphore SMS', 'Excel reporting'],
    statusLine: 'Still in use by three staff in the Maxin department. No public URL; the company owns the system.',
    did: 'I led research, development and implementation in a two-person intern team, and built most of the backend: REST APIs, authentication, the Supabase data model, and the email, SMS and spreadsheet automation.',
    problem: 'The Maxin department of Machica Firm handled insurance records through slow, manual steps, and updates went out only when someone sent them.',
    built: [
      'Led research, development and implementation of the Maxin Insurance Data Management System, a data management and process automation system for the Maxin department of Machica Firm, in a two-person intern team.',
      'Built most of the backend: REST APIs, authentication, the Supabase data model, a data-management module with CRUD for insurance records, and Edge Functions.',
      'Email, SMS and spreadsheet automation (Gmail SMTP, Semaphore SMS, Excel reporting and document generation), so routine updates no longer depended on manual steps.',
      'Contributed to the frontend.'
    ],
    pieces: ['Supabase for authentication and data, with Edge Functions for server-side tasks.', 'Notifications and reports triggered from the records themselves.'],
    reliability: ['Deployed, tested and maintained the live system over the 486-hour internship.', 'Also provided office desktop and printer support.'],
    outcome: ['Leadership approved the deployment.', 'Still in use by three staff in the Maxin department (candidate-stated, December 2026).'],
    notClaimed: ['Time saved, error rates or other metrics.', 'Screenshots: the live system belongs to the company.']
  },
  {
    slug: 'towards-safety',
    role: 'Independent developer, client project',
    team: 'Built on my own',
    stack: ['React', 'Expo', 'React Native', 'Supabase'],
    statusLine: 'Client project, February – October 2026. No public URL.',
    did: 'I built a React web app and an Expo mobile app on one Supabase backend, with role-based access, real-time incident updates, GPS location and notifications.',
    problem: 'Emergency reports need to reach the people responding quickly, with a location and a clear status.',
    built: [
      'React web and Expo mobile applications for emergency reporting and response.',
      'Supabase authentication with role-based access for different users.',
      'Real-time incident updates, GPS location and notifications.'
    ],
    pieces: ['One Supabase backend shared by the web and mobile apps.', 'Roles decide what each user can see and do.'],
    reliability: ['Real-time updates keep every screen on the same incident status.'],
    outcome: ['Delivered as a client project.'],
    notClaimed: ['Adoption, response times or the names of the organisations using it.', 'Screenshots: client work, shown as a flow only.']
  },
  {
    slug: 'sign2text',
    role: 'Independent developer',
    team: 'Built on my own',
    stack: ['Kotlin', 'Android', 'MediaPipe', 'TensorFlow Lite'],
    statusLine: 'Finished in 2026.',
    did: 'I am building a Kotlin Android app that reads hand signs from the camera with MediaPipe and classifies them on the phone with a TensorFlow Lite model.',
    problem: 'The goal: read the ASL alphabet from a phone camera, with the model running on the device.',
    built: [
      'A Kotlin Android app that reads hand signs from the camera and shows the matching letters, A to Z.',
      'MediaPipe hand-landmark processing feeding an on-device TensorFlow Lite model.'
    ],
    pieces: ['MediaPipe hand landmarks are classified by a TensorFlow Lite model that runs on the phone.'],
    reliability: [],
    outcome: ['Finished in 2026. It reads single letters, A to Z.'],
    notClaimed: ['Accuracy figures, a public release or full sign-language translation (letters only).']
  },
  {
    slug: 'csjs',
    role: 'Independent developer, client project',
    team: 'Built on my own',
    stack: ['React', 'Vite', 'Supabase'],
    statusLine: 'Client project for Colegio de San Juan Samar, April – July 2026. No public URL.',
    did: 'I built the platform on my own: lessons, quizzes and rankings for students, and an administration area for teachers, with Supabase authentication.',
    problem: 'Grade 7–10 students needed lessons and quizzes in one place, and teachers needed a way to manage them.',
    built: [
      'A learning platform with lessons, quizzes and rankings for Grade 7–10 students.',
      'Authentication and a teacher administration area.'
    ],
    pieces: ['React and Vite on the front end, Supabase for authentication and data.'],
    reliability: ['Separate student and teacher access through authentication.'],
    outcome: ['Delivered as a client project.'],
    notClaimed: ['Student numbers or learning outcomes.', 'Screenshots: client work, shown as a flow only.']
  }
];

export interface Note { x: number; y: number; label: string }
export interface Build { name: string; what: string; stack: string[]; points: string[]; live?: string; source: string; shot?: Shot; notes?: Note[] }
export const builds: Build[] = [
  {
    name: 'DeskFlow',
    what: 'A request desk where staff see every ticket and each client sees only their own.',
    stack: ['Node.js', 'Express', 'SQLite'],
    points: ['Row-level visibility: staff see the full queue, clients see their own records.', 'Status workflow and staff CSV export.', 'Visibility tests.'],
    live: 'https://deskflow-w1n5.onrender.com',
    source: 'https://github.com/Brian-K05/Deskflow',
    shot: { src: '/work/deskflow.webp', alt: 'DeskFlow staff queue: a table of eight demo requests with type, client, status and an update control on each row.', caption: 'deskflow · staff queue' },
    notes: [{ x: 21, y: 6.4, label: 'Staff see every client (8 demo requests)' }, { x: 65, y: 16, label: 'Status workflow: New, In progress, Done' }, { x: 91.5, y: 16, label: 'Staff-only status update per request' }, { x: 6, y: 17.6, label: 'Staff CSV export' }]
  },
  {
    name: 'SlotBook',
    what: 'A booking calendar where each time slot can be taken only once.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Blade'],
    points: ['Unique time slots enforced in the booking workflow.', 'An admin path to confirm, cancel or mark paid (a status flag only).', 'Feature tests for the booking rules.'],
    source: 'https://github.com/Brian-K05/SlotBook',
    shot: { src: '/work/slotbook.webp', alt: 'SlotBook month calendar for December 2026 with open-slot counts per day and the time slots for the selected day below.', caption: 'slotbook · calendar' },
    notes: [{ x: 30.5, y: 32.8, label: 'Open slots counted per day' }, { x: 28.5, y: 92, label: 'A taken slot cannot be booked again' }, { x: 95, y: 3.6, label: 'Admin path: confirm, cancel or mark paid' }]
  },
  {
    name: 'PaperOut',
    what: 'Turns a CSV of names into a ZIP of Word certificates.',
    stack: ['Python', 'Flask', 'python-docx'],
    points: ['Validates CSV headers with a clear error.', 'Generates one Word certificate per row in a ZIP.', 'Shows an A4 proof of the first row.'],
    source: 'https://github.com/Brian-K05/PaperOut',
    shot: { src: '/work/paperout.webp', alt: 'PaperOut job ticket: a CSV drop zone on the left and an A4 certificate proof with placeholder fields on the right.', caption: 'paperout · job ticket' },
    notes: [{ x: 25, y: 31.7, label: 'CSV drop zone, or the sample file' }, { x: 20, y: 43, label: 'Required headers are checked first' }, { x: 75, y: 48, label: 'A4 proof of the first row' }]
  }
];
