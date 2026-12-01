/**
 * "How it fits together" flows, printed as slips on each case page. Each step restates a fact
 * already in src/data/cases.ts; nothing here adds a claim. Replaces the Signal box diagrams.
 */
export interface Flow { title: string; lines: [string, string][]; foot: string }

export const flows: Record<string, Flow> = {
  'ac-shop': {
    title: 'Order path',
    lines: [
      ['Messenger', 'customer message'],
      ['Edge Function', 'signature checked'],
      ['Claude agent', 'searches the catalog'],
      ['Order', 'drafted, payment QR sent'],
      ['Staff desk', 'payment approved'],
      ['Messenger', 'receipt image sent']
    ],
    foot: 'React and TypeScript on Vercel. Supabase database, auth and Edge Functions. Illustration; no customer data.'
  },
  apexed: {
    title: 'Message to point of sale',
    lines: [
      ['Messenger', 'signed webhook'],
      ['RAG engine', 'TypeScript, Express'],
      ['Qdrant', "the business's own info"],
      ['LLM APIs', 'OpenAI, DeepSeek'],
      ['Business tools', 'catalog and orders'],
      ['Messenger', 'order receipt']
    ],
    foot: 'Laravel API, Next.js frontend, Supabase auth. My part of a multi-developer team; no private UI shown.'
  },
  machica: {
    title: 'Record flow',
    lines: [
      ['Staff input', 'insurance records'],
      ['REST API', 'Node.js'],
      ['Supabase', 'records and auth'],
      ['Edge Functions', 'triggered by records'],
      ['Email and SMS', 'Gmail SMTP, Semaphore'],
      ['Reports', 'Excel and documents']
    ],
    foot: 'The company owns the system; shown as a flow only.'
  },
  'towards-safety': {
    title: 'Report to response',
    lines: [
      ['Citizen app', 'report from Expo'],
      ['Supabase', 'incident, GPS, roles'],
      ['Realtime', 'status updates'],
      ['Responders', 'see the incident'],
      ['Notifications', 'sent']
    ],
    foot: 'One Supabase backend for web and mobile. Client work; shown as a flow only.'
  },
  sign2text: {
    title: 'Camera to letter',
    lines: [
      ['Camera', 'phone'],
      ['MediaPipe', 'hand landmarks'],
      ['TensorFlow Lite', 'on the device'],
      ['Letter', 'A to Z']
    ],
    foot: 'Kotlin, Android. In progress.'
  },
  csjs: {
    title: 'Learning platform',
    lines: [
      ['Students', 'sign in'],
      ['Lessons and quizzes', 'Grade 7 to 10'],
      ['Rankings', 'for students'],
      ['Teachers', 'admin area'],
      ['Supabase', 'auth and data']
    ],
    foot: 'React and Vite. Client work; shown as a flow only.'
  }
};
