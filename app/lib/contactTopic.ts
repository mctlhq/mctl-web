import { roomStories } from './day/stories.ts'

// A shared link can only set a known app. Never echo arbitrary query text in a message.
export function contactTopic(id: unknown) {
  const app = roomStories.find(story => story.id === id)
  if (!app) return
  return {
    id: app.id,
    name: app.name,
    label: `About ${app.name}`,
    href: `/contact/?app=${app.id}`,
  }
}

export type ContactTopic = ReturnType<typeof contactTopic>

export function contactPrefix(topic: ContactTopic) {
  return topic ? topic.label + '\n\n' : ''
}
