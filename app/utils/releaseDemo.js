// Local AG-UI 1.0 example. No network transport, live MCP client or authorization.
/** @param {HTMLElement} demo */
export function mountReleaseDemo(demo) {
  const $ = (selector) => demo.querySelector(selector)
  const all = (selector) => Array.from(demo.querySelectorAll(selector))
  const press = (button, active) => button.setAttribute('aria-pressed', String(active))
  const samples = all('[data-preset]'),
    journey = all('[data-jump]'),
    log = $('#log'),
    eventLog = $('#event-log')
  const steps = journey.map((b) => b.lastElementChild.textContent)
  const fixtures = [
    {
      branch: 'fix/empty-search',
      commit: '7f3ac12',
      preview: 'a72bc4',
      deploy: 'f19d22',
      unit: '18 of 18 tests passed',
      request: '/search?q=zz-none',
      normal: '/search?q=design',
      expected: '200 · Empty list []',
      control: '200 · 3 results',
      failure: 'IndexError at hits[0]',
      patch: 'search.py\n+ if not hits:\n+     return []\n  top_score = hits[0].score',
      finding:
        'The code reads the first match even when there are none. I’ll add an empty-list check and test both cases.',
    },
    {
      branch: 'fix/profile-not-found',
      commit: 'c4227ad',
      preview: 'd638a1',
      deploy: 'd348bb',
      unit: '23 of 23 tests passed',
      request: '/profiles/missing',
      normal: '/profiles/42',
      expected: '404 · Not found',
      control: '200 · Profile 42',
      failure: 'AttributeError at profile.name',
      patch: 'profiles.py\n+ if profile is None:\n+     return not_found()\n  name = profile.name',
      finding:
        'The handler reads a name before checking that the profile exists. I’ll add a 404 response and test an existing profile too.',
    },
  ]
  const speeds = [1, 2, 4, 0.75]
  let selected = 0,
    threadId,
    task,
    events = [],
    queue = [],
    timer,
    delay,
    follow = true,
    speed = speeds[0],
    seq = 0,
    step = -1
  const phase = () => demo.dataset.state
  const select = (i) => {
    selected = i
    samples.forEach((b, n) => press(b, i === n))
    all('#prompts p').forEach((p, n) => p.setAttribute('aria-hidden', String(i !== n)))
    $('#service').textContent = samples[i].dataset.service
  }
  const prompt = () => all('#prompts p')[selected].textContent
  const item = (tag, cls, txt = '') => {
    const node = document.createElement(tag)
    node.className = cls
    node.textContent = txt
    return node
  }
  const bottom = () => {
    follow = true
    log.scrollTop = log.scrollHeight
    $('#latest').hidden = true
  }
  const distance = () => log.scrollHeight - log.clientHeight - log.scrollTop
  log.onscroll = () => {
    follow = distance() < 22
    $('#latest').hidden = follow
  }
  $('#latest').onclick = () => {
    bottom()
    log.focus({ preventScroll: true })
  }
  function paintPhase(value) {
    const focusIn = !!document.activeElement?.closest('#playback,#approval,#composer,#finish')
    demo.dataset.state = value
    $('#run-status').textContent = {
      idle: 'Ready',
      running: 'Running',
      paused: 'Paused',
      review: 'Needs approval',
      held: 'Held',
      done: 'Verified',
    }[value]
    $('#reset').disabled = value === 'idle'
    $('#stream').hidden = value === 'idle'
    $('#composer').hidden = value !== 'idle'
    $('#playback').hidden = !['running', 'paused'].includes(value)
    $('#approval').hidden = value !== 'review'
    $('#finish').hidden = !['done', 'held'].includes(value)
    $('#pause span').textContent = value === 'paused' ? 'Resume' : 'Pause'
    if (
      focusIn &&
      !document.activeElement?.closest(
        '#playback:not([hidden]),#approval:not([hidden]),#composer:not([hidden]),#finish:not([hidden])',
      )
    ) {
      const next = {
        review: '#open-preview',
        idle: '#send-prompt',
        running: '#pause',
        held: '#again',
        done: '#again',
      }[value]
      if (next) $(next).focus({ preventScroll: true })
    }
  }
  function moveTo(n) {
    follow = false
    const section = log.querySelector('[data-phase="' + n + '"]')
    if (section)
      log.scrollTop += section.getBoundingClientRect().top - log.getBoundingClientRect().top - 14
    $('#latest').hidden = distance() < 22
  }
  function mark(n, done = false) {
    step = n
    journey.forEach((button, i) => {
      button.disabled = i > step
      button.classList.toggle('passed', i < step || (i === step && done))
      if (i === step && !done) button.setAttribute('aria-current', 'step')
      else button.removeAttribute('aria-current')
    })
    $('#step-name').textContent = n < 0 ? 'Choose a sample prompt' : n + 1 + ' / 6 · ' + steps[n]
    $('#progress').value = n + 1
  }
  function entry(label, text, kind = '') {
    const row = item('div', 'run-entry ' + kind)
    row.append(item('strong', 'entry-label', label), item('span', 'entry-text', text))
    log.append(row)
    return row
  }
  const nodes = new Map()
  // Only delivered events are rendered. Future responses are absent until their turn.
  function deliver(e) {
    events.push(e)
    $('#event-count').textContent = String(events.length)
    eventLog.textContent = JSON.stringify(events, null, 2)
    if ($('#events').open) eventLog.scrollTop = eventLog.scrollHeight
    switch (e.type) {
      case 'RUN_STARTED': {
        if (e.input.resume) {
          const approved = e.input.resume[0].payload.approved
          entry(
            'You',
            approved
              ? 'Approve 2.4.0 at ' + task.commit + ' for ' + task.service + '.'
              : 'Hold the release.',
            'human',
          )
        } else entry('You', e.input.messages[0].content, 'human')
        break
      }
      case 'STEP_STARTED': {
        const n = steps.indexOf(e.stepName)
        mark(n)
        const heading = item('h3', 'event-title', n + 1 + ' · ' + e.stepName)
        heading.dataset.phase = String(n)
        log.append(heading)
        break
      }
      case 'STEP_FINISHED':
        mark(steps.indexOf(e.stepName), true)
        break
      case 'TEXT_MESSAGE_CONTENT':
        entry('Agent', e.delta)
        break
      case 'TOOL_CALL_START': {
        const card = item('div', 'run-tool')
        card.dataset.tool = e.toolCallName
        const heading = item('div', 'tool-name')
        heading.append(item('span', 'tool-kind', 'MCP'), item('strong', '', e.toolCallName))
        card.append(heading, item('code', 'tool-input'), item('div', 'tool-answer', 'Calling…'))
        nodes.set(e.toolCallId, card)
        log.append(card)
        break
      }
      case 'TOOL_CALL_ARGS': {
        const input = nodes.get(e.toolCallId).querySelector('code')
        input.textContent += e.delta
        break
      }
      case 'TOOL_CALL_RESULT': {
        const card = nodes.get(e.toolCallId)
        card.dataset.complete = 'true'
        const output = card.querySelector('.tool-answer')
        output.textContent = e.content
        if (card.dataset.tool === 'mctl_get_service_status') {
          const version = e.content.match(/ (\d+\.\d+\.\d+) ·/)
          if (version) $('#live-version').textContent = 'Demo · v' + version[1]
        }
        if (e.content.includes('→ 500')) output.classList.add('bug')
        break
      }
      case 'CUSTOM': {
        if (e.name === 'patch') log.append(item('pre', 'demo-diff', e.value))
        if (e.name === 'check') entry(e.value.label, e.value.result, 'test-result')
        break
      }
      case 'RUN_FINISHED': {
        if (e.outcome.type === 'interrupt') {
          const gate = entry('Simulated release', e.outcome.interrupts[0].message, 'decision-card')
          gate.append(item('span', 'approval-meta', 'Production 2.3.1 → 2.4.0 · Commit ' + task.commit))
          gate.append(item('span', 'approval-summary', 'Preview healthy · Both HTTP checks passed'))
          mountPreview(gate)
          follow = true
          mark(3)
          paintPhase('review')
        } else {
          const ok = e.result.approved
          entry('Agent', e.result.summary, ok ? 'demo-success' : '')
          $('#run-result').textContent = ok ? '2.4.0 verified' : '2.3.1 unchanged'
          if (!ok) journey[3].classList.replace('passed', 'held')
          paintPhase(ok ? 'done' : 'held')
        }
        break
      }
    }
    if (follow) bottom()
    else $('#latest').hidden = distance() < 22
    demo.dispatchEvent(new CustomEvent('ag-ui-event', { detail: e }))
  }
  // A miniature app using only the fixtures for this reviewed build. Testing it never
  // resolves the AG-UI interrupt or adds a tool result to the agent transcript.
  const preview = $('#preview-dialog'),
    previewInput = $('#preview-input')
  const articles = [
    ['Design tokens', 'Foundations'],
    ['Designing forms', 'Components'],
    ['Design review', 'Guides'],
    ['Keyboard navigation', 'Accessibility'],
    ['API reference', 'Developers'],
  ]
  const sampleProfiles = new Map([
    ['42', ['Alex Morgan', 'Product designer']],
    ['7', ['Sam Rivera', 'Engineer']],
  ])
  function inspect(value) {
    const query = value.trim()
    if (!query) return
    const profile = selected === 1
    const route = profile ? '/profiles/' : '/search?q='
    const results = profile
      ? []
      : articles.filter(([title]) => title.toLowerCase().includes(query.toLowerCase()))
    const user = profile && sampleProfiles.get(query)
    const missing = profile ? !user : !results.length
    const view = $('#preview-display')
    view.replaceChildren()
    if (missing) {
      const empty = item('div', 'preview-empty')
      empty.append(
        item('strong', '', profile ? 'Profile not found' : 'No results for “' + query + '”'),
        item(
          'span',
          '',
          profile ? 'Check the profile ID or try 42.' : 'Try a different search, such as “design”.',
        ),
      )
      view.append(empty)
    } else if (profile) {
      const person = item('div', 'preview-person')
      const info = item('div', '')
      info.append(item('strong', '', user[0]), item('span', '', user[1] + ' · Profile ' + query))
      person.append(
        item(
          'span',
          'avatar',
          user[0]
            .split(' ')
            .map((n) => n[0])
            .join(''),
        ),
        info,
      )
      view.append(person)
    } else {
      const list = item('ul', 'preview-list')
      for (const [title, category] of results) {
        const row = item('li', '')
        row.append(item('strong', '', title), item('span', '', category))
        list.append(row)
      }
      view.append(list)
    }
    const live = $('#live-http')
    live.textContent = missing ? '500 · Server error' : '200 · OK'
    live.classList.toggle('failed', missing)
    $('#preview-http').textContent = profile
      ? missing
        ? '404 · Not found'
        : '200 · OK'
      : missing
        ? '200 · Empty list'
        : '200 · ' + results.length + (results.length === 1 ? ' result' : ' results')
    $('#preview-route').textContent =
      'GET ' + route + encodeURIComponent(query.toWellFormed?.() ?? query)
    for (const b of all('[data-example]')) press(b, b.textContent === query)
  }
  function mountPreview(gate) {
    const profile = selected === 1
    const trigger = $('#preview-trigger').firstElementChild.cloneNode(true)
    trigger.id = 'open-preview'
    gate.append(trigger)
    $('#preview-title').textContent = task.service + ' preview'
    $('#preview-build').textContent = task.preview + ' · Commit ' + task.commit
    $('#preview-label').textContent = profile ? 'Find a profile by ID' : 'Search the library'
    $('#preview-action').textContent = profile ? 'Find' : 'Search'
    $('[data-example=bug]').textContent = profile ? 'missing' : 'zz-none'
    $('[data-example=control]').textContent = profile ? '42' : 'design'
    trigger.onclick = () => {
      if (phase() !== 'review' || preview.open) return
      if (!previewInput.value.trim()) previewInput.value = $('[data-example=bug]').textContent
      inspect(previewInput.value)
      preview.showModal()
      preview.scrollTop = 0
    }
  }
  $('#preview-form').onsubmit = (e) => {
    e.preventDefault()
    inspect(previewInput.value)
  }
  for (const b of all('[data-example]'))
    b.onclick = () => {
      previewInput.value = b.textContent
      inspect(b.textContent)
    }
  previewInput.oninput = () => {
    for (const b of all('[data-example]')) press(b, false)
  }
  $('#preview-close').onclick = $('#preview-return').onclick = () => preview.close()
  preview.onclose = () => {
    const trigger = $('#open-preview')
    if (phase() === 'review' && trigger) {
      trigger.querySelector('span').textContent = 'Reopen preview'
      trigger.focus({ preventScroll: true })
    }
  }
  const stop = () => {
    clearTimeout(timer)
    timer = undefined
  }
  function play() {
    stop()
    if (phase() === 'running' && queue.length) timer = setTimeout(tick, delay / speed)
  }
  function tick() {
    stop()
    if (!['paused', 'running'].includes(phase()) || !queue.length) return
    const frame = queue.shift()
    delay = frame.delay
    for (const e of frame.events) deliver({ ...e, timestamp: Date.now() })
    play()
  }
  const frame = (delay, ...events) => queue.push({ delay, events })
  const event = (type, fields = {}) => ({ type, ...fields })
  const start = (n) => event('STEP_STARTED', { stepName: steps[n] })
  const end = (n) => event('STEP_FINISHED', { stepName: steps[n] })
  function note(text) {
    const messageId = 'msg-' + ++seq
    frame(
      1220,
      event('TEXT_MESSAGE_START', { messageId, role: 'assistant' }),
      event('TEXT_MESSAGE_CONTENT', { messageId, delta: text }),
      event('TEXT_MESSAGE_END', { messageId }),
    )
  }
  const check = (label, result) =>
    frame(850, event('CUSTOM', { name: 'check', value: { label, result } }))
  const call = (name, args, content) => {
    const toolCallId = 'tool-' + ++seq
    frame(
      850,
      event('TOOL_CALL_START', { toolCallId, toolCallName: 'mctl_' + name }),
      event('TOOL_CALL_ARGS', { toolCallId, delta: JSON.stringify(args, null, 2) }),
      event('TOOL_CALL_END', { toolCallId }),
    )
    frame(
      980,
      event('TOOL_CALL_RESULT', { toolCallId, messageId: 'result-' + seq, role: 'tool', content }),
    )
  }
  const runStart = (id, resume) => {
    const input = {
      threadId,
      runId: id,
      protocolVersion: '1.0',
      messages: [{ id: 'user-1', role: 'user', content: prompt() }],
      state: {},
      tools: [],
      context: [],
      forwardedProps: {},
    }
    if (resume) input.resume = resume
    return event('RUN_STARTED', { threadId, runId: id, input })
  }
  const finish = (approved, summary) =>
    event('RUN_FINISHED', {
      threadId,
      runId: 'decision',
      outcome: { type: 'success' },
      result: { approved, summary },
    })
  function send() {
    if (phase() !== 'idle') return
    threadId = 'sample-' + Date.now()
    task = { ...fixtures[selected], service: samples[selected].dataset.service }
    task.target = { team: 'demo', service: task.service }
    task.source = {
      team_name: 'demo',
      component_name: task.service,
      dockerfile_repo: 'demo/' + task.service,
    }
    const workflow = 'preview-deploy-' + task.preview
    frame(550, runStart('investigate'), start(0))
    note('I’ll check the workspace and service logs before changing anything.')
    call('whoami', {}, 'Signed in · Member of demo')
    call('get_service_status', task.target, task.service + ' 2.3.1 · Synced · Healthy')
    call(
      'get_service_logs',
      { ...task.target, since: '15m' },
      'GET ' + task.request + ' → 500 · ' + task.failure,
    )
    frame(350, end(0), start(1))
    note(task.finding)
    frame(1100, event('CUSTOM', { name: 'patch', value: task.patch }))
    check('Local tests', task.unit + ' · Commit ' + task.commit)
    frame(350, end(1), start(2))
    note('I’ll build an isolated preview of this commit. Production stays on 2.3.1.')
    call(
      'create_preview',
      { ...task.source, git_ref: task.branch },
      'Workflow ' + workflow + ' · Preview ' + task.preview,
    )
    call('get_workflow_status', { workflow_name: workflow }, 'Running → Succeeded')
    call('list_previews', task.target, task.preview + ' · Synced · Healthy')
    check('GET ' + task.request, task.expected)
    check('GET ' + task.normal, task.control)
    frame(600, end(2), start(3))
    frame(
      0,
      event('RUN_FINISHED', {
        threadId,
        runId: 'investigate',
        outcome: {
          type: 'interrupt',
          interrupts: [
            {
              id: 'release-' + task.commit,
              reason: 'approval',
              message: 'Release ' + task.service + ' to production?',
              metadata: {
                service: task.service,
                commit: task.commit,
                version: '2.4.0',
                environment: 'production',
                simulated: true,
              },
              responseSchema: {
                type: 'object',
                properties: { approved: { type: 'boolean' } },
                required: ['approved'],
                additionalProperties: false,
              },
            },
          ],
        },
      }),
    )
    paintPhase('running')
    tick()
    const box = $('.agent-demo').getBoundingClientRect()
    if (box.bottom > innerHeight - 10 || box.top < 80)
      $('.agent-demo').scrollIntoView({ block: 'start' })
  }
  // A resumed run is constructed only in response to a local decision. The negative
  // branch has no release calls. No automatic step, timer or speed control can resume it.
  function decide(approved) {
    if (phase() !== 'review' || preview.open) return
    $('#open-preview').remove()
    follow = true
    const resume = [{ interruptId: 'release-' + task.commit, status: 'resolved', payload: { approved } }]
    const resumed = runStart('decision', resume)
    if (!approved) {
      frame(0, resumed, end(3), finish(false, 'Release held. Production is unchanged.'))
    } else {
      frame(550, resumed, end(3), start(4))
      check('Git tag 2.4.0', 'Matches reviewed commit ' + task.commit)
      const workflow = 'deploy-' + task.service + '-' + task.deploy
      call(
        'deploy_service',
        { action: 'deploy', ...task.source, git_tag: '2.4.0' },
        'Submitted · Workflow ' + workflow,
      )
      call('get_workflow_status', { workflow_name: workflow }, 'Running → Succeeded')
      frame(480, end(4), start(5))
      call('get_service_status', task.target, task.service + ' 2.4.0 · Synced · Healthy')
      check('GET /version', '200 · 2.4.0')
      check('GET ' + task.request, task.expected)
      check('GET ' + task.normal, task.control)
      frame(
        0,
        end(5),
        finish(
          true,
          'Release 2.4.0 is healthy. The version and both test requests passed verification.',
        ),
      )
    }
    paintPhase('running')
    tick()
  }
  function reset() {
    stop()
    if (preview.open) preview.close()
    previewInput.value = ''
    $('#preview-display').replaceChildren()
    queue = []
    events = []
    nodes.clear()
    seq = 0
    follow = true
    speed = speeds[0]
    log.replaceChildren()
    $('#latest').hidden = true
    $('#event-count').textContent = '0'
    eventLog.textContent = 'Run the demo to see events here.'
    showSpeed()
    $('#live-version').textContent = 'Demo · v2.3.1'
    $('#run-result').textContent = ''
    journey[3].classList.remove('held')
    mark(-1)
    paintPhase('idle')
    $('#send-prompt').focus({ preventScroll: true })
  }
  samples.forEach(
    (b, i) =>
      (b.onclick = () => {
        if (phase() === 'idle') select(i)
      }),
  )
  journey.forEach((b, n) => (b.onclick = () => moveTo(n)))
  $('#send-prompt').onclick = send
  $('#hold').onclick = () => decide(false)
  $('#accept').onclick = () => decide(true)
  $('#again').onclick = $('#reset').onclick = reset
  function showSpeed() {
    $('#speed').textContent = speed + '×'
    $('#speed').setAttribute('aria-label', 'Playback speed ' + speed + '×')
  }
  $('#speed').onclick = () => {
    speed = speeds[(speeds.indexOf(speed) + 1) % speeds.length]
    showSpeed()
    play()
  }
  $('#pause').onclick = () => {
    if (phase() === 'running') {
      stop()
      paintPhase('paused')
    } else if (phase() === 'paused') {
      paintPhase('running')
      bottom()
      play()
    }
  }
  $('#next').onclick = () => {
    if (!['running', 'paused'].includes(phase())) return
    paintPhase('paused')
    follow = true
    tick()
  }
  $('#events').ontoggle = () => {
    if ($('#events').open) eventLog.scrollTop = eventLog.scrollHeight
  }
  const restore = (e) => {
    if (e.persisted) play()
  }
  window.addEventListener('pagehide', stop)
  window.addEventListener('pageshow', restore)
  return () => {
    stop()
    window.removeEventListener('pagehide', stop)
    window.removeEventListener('pageshow', restore)
    preview.onclose = null
    if (preview.open) preview.close()
  }
}
