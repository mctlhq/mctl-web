export const sceneDurationMs = 680

export const lampBrightness = 30
export const lampColors = [
  { name: 'Sunset', color: '#ffa68b' },
  { name: 'Lavender', color: '#bd9cff' },
  { name: 'Ice blue', color: '#84d7ff' },
] as const

export const stories = [
  {
    headline: ['What did I miss', 'in the family chat?'],
    id: 'telegram',
    name: 'Telegram',
    time: '08:00',
    result: 'Lunch moved to Sunday at 1 pm. Nina’s bringing dessert. Can you bring bread?',
    summary: 'Summarize chats and draft replies.',
    link: 'https://tg.mctl.ai/',
  },
  {
    headline: ['Find me a remote', 'Python job.'],
    id: 'job-feed',
    name: 'Job Feed',
    time: '11:30',
    result: 'Two roles match in the sample feed. The API team uses FastAPI. The data team uses SQL.',
    summary: 'Explore a sample of IT jobs.',
    link: 'https://jf.mctl.ai/',
  },
  {
    headline: ['How long is the', 'AI mock exam?'],
    id: 'academy',
    name: 'Academy',
    time: '16:00',
    result: 'The Agentic AI Builder mock exam gives you 60 minutes to answer 30 questions.',
    summary: 'Explore AI certification exams and track your practice.',
    link: 'https://academy.mctl.ai/',
  },
  {
    headline: ['Set the desk', `lamp to ${lampBrightness}%.`],
    id: 'alice',
    name: 'Alice',
    time: '20:30',
    result: `I dimmed the desk lamp to ${lampBrightness}%.`,
    summary: 'Control your Yandex Station and smart home.',
    link: 'https://alice.mctl.ai/en/',
  },
] as const

export type StoryId = (typeof stories)[number]['id']

// A preview can be explored in the room but has no setup route or MCP endpoint.
export const glovo = {
  id: 'glovo',
  name: 'Glovo',
  time: '21:15',
  headline: ['Get groceries', 'for breakfast.'],
  result: 'Bread, eggs, tomatoes and oranges. Would you like delivery tomorrow at 8 am?',
  summary: 'Grocery delivery',
  status: 'In development',
} as const

export const roomStories = [...stories, glovo] as const
