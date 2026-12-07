/**
 * PORTFOLIO-007 capabilities (Cinematic Noir). Verified technologies only (GATEA §C2): every tool is in
 * resume/make-resumes.py or a stack in src/data/cases.ts. `at` lists the project pages where the tool was used,
 * restating cases.ts stacks (public builds: cases.ts `builds`). A tool with no project is listed as "on my CV".
 * Excluded until the founder confirms: Tailwind, Firebase, WhatsApp, Llama/Ollama, Docker, AWS.
 * `icon` is a simple-icons export name (CC0); absent upstream = shown as text (OpenAI, Playwright, REST, RAG…).
 */
export type Slug = 'ac-shop' | 'machica' | 'apexed' | 'towards-safety' | 'sign2text' | 'csjs' | 'public-builds';

export const projectTitle: Record<Slug, string> = {
  'ac-shop': 'AC Shop of Flowers',
  machica: 'Maxin, Machica Firm',
  apexed: 'Apexed',
  'towards-safety': 'Towards Safety',
  sign2text: 'Sign2Text',
  csjs: 'CSJS Learning Platform',
  'public-builds': 'Public builds'
};

export interface Tool { name: string; icon?: string; at: Slug[] }
export interface Group { id: string; name: string; line: string; weight: 1 | 2 | 3 | 4 | 5 | 6; tools: Tool[] }

/** Ordered by importance to the positioning (weight 1 = largest panel). */
export const groups: Group[] = [
  {
    id: 'ai', name: 'AI and integrations', weight: 1,
    line: 'Agents and retrieval that answer from a business’s own data, wired into Messenger, email and SMS.',
    tools: [
      { name: 'Claude (Anthropic API)', icon: 'siClaude', at: ['ac-shop'] },
      { name: 'OpenAI', at: ['apexed'] },
      { name: 'DeepSeek', icon: 'siDeepseek', at: ['apexed'] },
      { name: 'RAG', at: ['apexed'] },
      { name: 'Meta Messenger and Graph API', icon: 'siMessenger', at: ['ac-shop', 'apexed'] },
      { name: 'Gmail SMTP', icon: 'siGmail', at: ['machica'] },
      { name: 'Semaphore SMS', at: ['machica'] },
      { name: 'Gemini', icon: 'siGooglegemini', at: [] }
    ]
  },
  {
    id: 'web', name: 'Web and backend', weight: 2,
    line: 'APIs, server functions and the web apps staff use every day.',
    tools: [
      { name: 'React', icon: 'siReact', at: ['ac-shop', 'towards-safety', 'csjs'] },
      { name: 'Node.js', icon: 'siNodedotjs', at: ['machica', 'apexed', 'public-builds'] },
      { name: 'Supabase Edge Functions', icon: 'siSupabase', at: ['ac-shop', 'machica'] },
      { name: 'Laravel', icon: 'siLaravel', at: ['apexed', 'public-builds'] },
      { name: 'Next.js', icon: 'siNextdotjs', at: ['apexed'] },
      { name: 'Express', icon: 'siExpress', at: ['apexed', 'public-builds'] },
      { name: 'Vite', icon: 'siVite', at: ['ac-shop', 'csjs'] },
      { name: 'REST APIs', at: ['machica'] },
      { name: 'Flask', icon: 'siFlask', at: ['public-builds'] }
    ]
  },
  {
    id: 'data', name: 'Data', weight: 3,
    line: 'Data models, auth and vector search behind the apps.',
    tools: [
      { name: 'Supabase', icon: 'siSupabase', at: ['ac-shop', 'machica', 'apexed', 'towards-safety', 'csjs'] },
      { name: 'PostgreSQL', icon: 'siPostgresql', at: ['apexed'] },
      { name: 'Qdrant', icon: 'siQdrant', at: ['apexed'] },
      { name: 'MySQL', icon: 'siMysql', at: ['public-builds'] },
      { name: 'SQLite', icon: 'siSqlite', at: ['public-builds'] }
    ]
  },
  {
    id: 'mobile', name: 'Mobile and on-device ML', weight: 4,
    line: 'Phone apps, including a model that runs on the device.',
    tools: [
      { name: 'Expo', icon: 'siExpo', at: ['towards-safety'] },
      { name: 'React Native', icon: 'siReact', at: ['towards-safety'] },
      { name: 'Android', icon: 'siAndroid', at: ['sign2text'] },
      { name: 'MediaPipe', icon: 'siMediapipe', at: ['sign2text'] },
      { name: 'TensorFlow Lite', icon: 'siTensorflow', at: ['sign2text'] }
    ]
  },
  {
    id: 'lang', name: 'Languages', weight: 5,
    line: 'What the code above is written in.',
    tools: [
      { name: 'TypeScript', icon: 'siTypescript', at: ['ac-shop', 'apexed'] },
      { name: 'PHP', icon: 'siPhp', at: ['public-builds'] },
      { name: 'Python', icon: 'siPython', at: ['public-builds'] },
      { name: 'Kotlin', icon: 'siKotlin', at: ['sign2text'] },
      { name: 'JavaScript', icon: 'siJavascript', at: [] }
    ]
  },
  {
    id: 'ship', name: 'Testing and delivery', weight: 6,
    line: 'Tests, source control and hosting.',
    tools: [
      { name: 'Playwright', at: ['ac-shop'] },
      { name: 'Vercel', icon: 'siVercel', at: ['ac-shop'] },
      { name: 'Render', icon: 'siRender', at: ['apexed', 'public-builds'] },
      { name: 'GitHub', icon: 'siGithub', at: ['public-builds'] },
      { name: 'Git', icon: 'siGit', at: [] },
      { name: 'Railway', icon: 'siRailway', at: [] }
    ]
  }
];
