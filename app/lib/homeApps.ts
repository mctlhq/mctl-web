export const homeApps = [
  {
    id: 'tg',
    name: 'Telegram',
    href: 'https://tg.mctl.ai/',
    description: 'Search your chats, catch up on a thread or draft a reply.',
    action: 'Connect Telegram',
  },
  {
    id: 'alice',
    name: 'Alice',
    href: 'https://alice.mctl.ai/en/',
    description: 'Control your Yandex Station and run smart home routines.',
    action: 'Set up Alice',
  },
  {
    id: 'gm',
    name: 'Job Feed',
    href: 'https://jf.mctl.ai/',
    description: 'Compare IT jobs with your skills and location preferences.',
    action: 'Browse jobs',
  },
  {
    id: 'academy',
    name: 'Academy',
    href: 'https://academy.mctl.ai/',
    description: 'Practice for AI certifications with questions that cite their sources.',
    action: 'Start practicing',
  },
] as const

export type AppId = (typeof homeApps)[number]['id']
