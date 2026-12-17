import assert from 'node:assert/strict'
import { test } from 'node:test'
import { contactPrefix, contactTopic } from './contactTopic.ts'
import { roomStories } from './day/stories.ts'

test('each room app, including Glovo, has a shareable topic matching the visible label', () => {
  for (const story of roomStories) {
    const topic = contactTopic(story.id)
    assert.ok(topic)
    assert.equal(topic.href, '/contact/?app=' + story.id)
    assert.equal(topic.label, 'About ' + story.name)
    assert.equal(contactPrefix(topic), topic.label + '\n\n')
  }
})

test('missing, repeated or unrecognised parameters keep the generic contact form', () => {
  for (const id of [undefined, null, '', 'other', 'Telegram', 'alice\nspam', ['alice'], ['telegram', 'glovo']]) {
    assert.equal(contactTopic(id), undefined)
    assert.equal(contactPrefix(contactTopic(id)), '')
  }
})
