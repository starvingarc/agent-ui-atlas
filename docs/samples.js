import { drawStudy } from './studies.js?v=4'
import { pattern } from './patterns.js?v=4'

export const escapeHTML = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

const covers = {
  '3d-hyperreal-ui': 0,
  'atelier-zero-editorial-collage': 19,
  'modern-dark-cinema': 8,
  'editorial-brutalism': 27,
  'gen-z-chaos': 14,
  'dark-editorial': 12,
  'acme-warm-editorial': 4,
  'light-marketplace': 22,
  xiaohongshu: 4,
  nike: 14,
  starbucks: 27,
  'the-verge': 10,
  wired: 29,
  dji: 3,
  ysl: 12,
  midjourney: 15,
  suno: 8,
  playstation: 15,
  'dell-1996': 5,
  hp: 5,
  'nintendo-com-2001': 25,
  'bmw-m': 24,
  bugatti: 24,
  oura: 0,
}
const art =
  '3d-render analog-sticker-diary anime-manga architecture-and-interior-visualization beauty-and-lifestyle-editorial brand-identity-board character-design-sheet chibi-q-style cinematic-film-still comic-graphic-novel cyberpunk-sci-fi data-visualization-illustration fashion-editorial field-guide-infographic fisheye-pop-poster game-concept-art illustration ink-chinese-style isometric kinetic-editorial-collage low-poly-illustration manga-blueprint-poster minimalism oil-painting photography pixel-art plush-3d-pop product-and-food-advertising ransom-zine-collage research-paper-figure retro-vintage risograph-scribble-print scientific-and-technical-diagram sketch-line-art watercolor y2k-streetwear-sticker-collage'.split(
    ' ',
  )
const themes = {
  catppuccin: '#1e1e2e',
  dracula: '#282a36',
  gruvbox: '#282828',
  nord: '#2e3440',
  'rose-pine': '#191724',
  solarized: '#002b36',
  'tokyo-night': '#1a1b26',
  'atlas-amoled-agent-ui': '#000000',
  'astryx-butter': '#fff7cc',
  'astryx-matcha': '#ecf4df',
  'astryx-chocolate': '#28160f',
  'gov-uk': '#fff',
  nhs: '#e9f4ff',
  'midnight-glass': '#171530',
  'classic-mac-os': '#ccc',
}
const dialogs = {
  'assistant-ui': [
    'How do these options differ?',
    'Compare both drafts side by side.',
    '‹　2 / 3　›　　Copy　↻',
  ],
  'ant-design-x': [
    'Review the new collection',
    'Matching references…',
    '●　Check sources　 ─　 ○　Write brief',
  ],
  'element-plus-x': [
    'Show the shipping status',
    'Order #382 is on its way.',
    '●　Packed　 ━　 ●　Shipped　 ─　 ○',
  ],
  discord: ['# general', 'Welcome to the studio.', '＋　Message #general'],
  slack: ['# design-reviews', 'Take a look at the updated deck.', '　✓　 4　　　 3 replies'],
  'zendesk-garden': ['Support inbox', 'Where can I find my plan?', 'Open　 ·　 Assign to me'],
  'twilio-paste': ['Customer support', 'Your appointment is confirmed.', '✓ Delivered　 ·　 SMS'],
  character: ['Writer · Storyteller', 'Where should we begin?', '‹　　Try a different reply　　›'],
  lobehub: ['Research team', 'Analyst　 →　 Writer　 →　 Editor', '＋　Tag an assistant'],
  'chatbot-ui': ['Recent conversations', 'Plan a weekend in Tokyo', '＋　New conversation'],
}
const tasks = {
  'langgraph-chat': [
    'Agent run',
    'Read local files',
    'Request permission',
    'Write report',
    'Approve',
  ],
  'ag-ui-playground': [
    'Event stream',
    'RUN_STARTED',
    'TOOL_CALL_START',
    'TOOL_CALL_END',
    'Inspect',
  ],
  chainlit: ['Research steps', 'Search documents', 'Extract findings', 'Show sources', 'Expand'],
  goose: ['Extension activity', 'Inspect project', 'Run test suite', 'Open results', 'Show logs'],
  monday: ['Sprint board', 'Research', 'Visual direction', 'Build prototype', 'Assign'],
  jobright: ['Job matches', 'Product designer', 'Design engineer', 'UX researcher', 'Apply'],
  todoist: ['Today', 'Send agenda', 'Book studio', 'Print posters', 'Schedule'],
  basecamp: ['To-dos', 'Kickoff', 'Design signoff', 'QA checklist', 'Assign'],
}
function study(a) {
  const { accent = '#4561dc' } = a.sample,
    layout = a.sample.layout
  const k = a.id,
    name = escapeHTML(a.name.en)
  const num = [...k].reduce((n, ch) => n + ch.charCodeAt(0), 0)
  const cover = 'samples/art-' + art[covers[k] ?? num % art.length] + '.webp'
  const dark = a.tone === 'dark'
  const radius = a.families.some((f) => ['corporate', 'swiss', 'tech', 'terminal'].includes(f))
    ? 0.7
    : 2.5
  const mode = dark ? 'night' : 'day'
  const style = `--spot:${accent};--round:${radius}cqw;--photo:url(${cover});${themes[k] ? '--base:' + themes[k] : ''}`
  const header = `<div class="top"><b>${name}</b><span>Overview　 /　 ${String((num % 24) + 1).padStart(2, '0')}</span></div>`
  const bars = (n) =>
    Array.from(
      { length: n },
      (_, i) =>
        `<i style="height:${18 + Math.round(Math.abs(Math.sin(num + i * 1.3) * 76))}%"></i>`,
    ).join('')
  const action = (label) => `<strong>${label}</strong>`
  const [task, one, two, three, actionText] = tasks[k] || [
    'Project activity',
    'Review sources',
    'Prepare workspace',
    'Apply changes',
    'Review',
  ]
  const subject =
    {
      gemini: 'Hello, designer',
      deepseek: 'How can I help you today?',
      v0: 'What do you want to build?',
      anthropic: 'Explore ideas',
      perplexity: 'Where knowledge begins',
      loom: 'Ask about this video',
      'open-webui': 'Select a model',
      'hugging-face': 'Find a model',
      'ai-chatbot': 'How can I help?',
      'atlas-amoled-agent-ui': 'Start a new task',
      chatkit: 'Plan a trip',
    }[k] || 'What can I help with?'
  const content = {
    chat: `<h3>${subject}</h3><div class="message">Ask ${name}…<div>＋　 Attach <b>↑</b></div></div><small>Summarize　　 Write　　 Explore</small>`,
    voice: `<div class="wave">${bars(44)}</div><h3>Listening…</h3>${action('End session')}`,
    form: `<section><h3>Project settings</h3><small>Workspace name</small><div class="field">${name} Studio</div><div class="line">Team visibility ${action('Save changes')}</div></section>`,
    chart: `<h3>Overview</h3><div class="split"><div><small>Sessions · 7 days</small><b>${num * 12}</b><div class="bars">${bars(18)}</div></div><div class="rows"><b>Channel　Visits</b><span>Direct　　 ${num}</span><span>Search　  ${num - 50}</span><span>Social　　 ${num - 95}</span></div></div>`,
    task: `<h3>${task}</h3><div class="line">✓　 ${one} <small>Done</small></div><div class="line">✓　 ${two} <small>Done</small></div><div class="line">○　 ${three} ${action(actionText)}</div>`,
    flow: `<div class="nodes"><b>Input</b><i></i><b>Agent<br><small>Model · Tools</small></b><i></i><b>Output</b></div>${action('Run workflow')}`,
    code: `<pre><small>▣　index.ts　　 ＋</small>\n\n<span>01　 const</span> project = <em>'${name}'</em>\n<span>02　 await</span> build(project)\n<small>03　 // Ready</small></pre><div class="line">+　 1 file changed ${action('View diff')}</div>`,
    store: `<div class="spread"><div><small>Collection　 /　 01</small><h3>New arrivals</h3>${action('Explore　↗')}</div><aside></aside></div>`,
    editorial: `<div class="spread"><div><small>Vol. ${(num % 19) + 1}　/　Design</small><h3>${k === 'urdu-modern' ? 'نیا سفر' : 'Field<br>Notes'}</h3><small>Read more　 ↗</small></div><aside></aside></div>`,
    radio: `<section class="device"><h3>${k === 'tv-split-flap-ui' ? '12 : 48' : 'FM　94.5'}</h3><div class="scale"></div><div class="line">◀　　 Ⅱ　　▶ <i></i></div></section>`,
    os: `<section><b>${name}　　×</b><h3>Open a file?</h3><div class="line"><span>Cancel</span>${action('Open')}</div></section>`,
  }
  const talk = dialogs[k]
  if (talk)
    content.chat = `<div class="bubbles"><div>${talk[0]}</div><p>${talk[1]}</p><small>${talk[2]}</small></div><div class="message">＋　 Write a message…　　↑</div>`
  if (k === 'copilotkit' || k === 'ai-chatbot')
    content.chat = `<div class="copilot"><div><b>${k === 'copilotkit' ? 'Workspace' : 'Artifact'}</b><div class="bars">${bars(11)}</div></div><section>Assistant<p>Here is the weekly report.</p><div class="field">Follow up…</div></section></div>`
  if (k === 'chatkit')
    content.chat = `<h3>Plan a trip</h3><div class="message">Going to Kyoto?<div>${action('3 days')} ${action('5 days')} ${action('Other')}</div></div>`
  if (['tambo', 'a2ui', 'open-generative-ui'].includes(k)) {
    const [title, field, choice] =
      k === 'tambo'
        ? ['Book a table', '2 guests', 'Reserve']
        : k === 'a2ui'
          ? ['Trip planner', 'Tokyo　→　Kyoto', 'Next']
          : ['Weather', 'London　18 °C', 'Forecast']
    content.form = `<section><h3>${title}</h3><div class="field">${field}</div><div class="line">Today　 ▾ ${action(choice)}</div></section>`
  }
  if (layout === 'code' && a.agent_ui) {
    const approval = a.components.includes('approval')
    const cli = k.endsWith('cli') || k.endsWith('tui')
    content.code = `<pre><small>${cli ? '›  ' : ''}${name} · ${cli ? '~/project' : 'src/index.ts'}</small>

${cli ? '$ git diff --stat' : '- const theme = null'}
<span>+ ${cli ? 'src/index.ts | 3 +++' : 'const theme = "glass"'}</span>
<small>${cli ? '1 file changed' : 'Changes ready'}</small></pre><div class="line">${approval ? 'Allow this action?' : 'Review changes'} ${action(approval ? 'Allow once' : 'Open diff')}</div>`
  }
  if (k === 'elevenlabs-ui' || k === 'agents-kit')
    content.voice = `<div class="orb"></div>${action('Start conversation')}`
  if (k === 'agora-agent')
    content.voice = `<h3>Live transcript</h3><p>How can I help today?</p><div class="wave">${bars(55)}</div>`
  if (layout === 'flow' && k === 'dify-studio')
    content.flow = content.flow
      .replace('Input', 'Start')
      .replace('Agent', 'LLM')
      .replace('Output', 'Answer')
  if (layout === 'flow' && k === 'langflow')
    content.flow = content.flow.replace('Agent', 'Prompt').replace('Model · Tools', '{ context }')
  if (layout === 'chart') {
    const finance = ['chase', 'paypal', 'mercury', 'ramp', 'nerdwallet'].includes(k)
    content.chart = content.chart
      .replace(
        'Overview',
        finance
          ? 'Balance'
          : k === 'mission-control-telemetry'
            ? 'Telemetry'
            : k === 'weflow-personal-data-storytelling'
              ? 'Year in review'
              : k === 'mixpanel'
                ? 'Retention'
                : 'Overview',
      )
      .replace('Sessions · 7 days', finance ? 'Available · USD' : 'Sessions · 7 days')
      .replace('Channel　Visits', finance ? 'Accounts' : 'Channel　Visits')
      .replace('Direct', finance ? 'Card' : 'Direct')
      .replace('Search', finance ? 'Cash' : 'Search')
      .replace('Social', finance ? 'Wire' : 'Social')
  }
  if (layout === 'form') {
    const title = {
      algolia: 'Search products',
      'gov-uk': 'Your application',
      nhs: 'Book an appointment',
      'arc-browser': 'New space',
      mastercard: 'Payment details',
      toss: 'Send money',
      binance: 'Convert',
      squareup: 'Checkout',
    }[k]
    if (title)
      content.form = content.form
        .replace('Project settings', title)
        .replace('Workspace name', 'Name')
        .replace('Team visibility', 'More options')
        .replace('Save changes', 'Continue')
  }
  return `<div class="study ${layout} ${mode} ${k}" style="${style}">${header + content[layout]}</div>`
}
const motionNames = {
  'apple-fluid-motion': 'Fluid',
  'corporate-motion': 'Overview',
  'energetic-motion': 'GO!',
  'interactive-cursor-motion': 'Hover',
  'kinetic-typography': 'Kinetic',
  'lottie-vector-motion': 'Orbit',
  'magic-ui-animated-effects': 'Shimmer',
  'motion-primitives': 'Open',
  'parallax-storytelling': 'Depth',
  'playful-motion': 'Play',
  'precision-product-motion': 'Select',
  'premium-motion': 'Edition',
  scrollytelling: 'Chapter 01',
  'styleseed-float': 'Float',
  'styleseed-pulse': 'Pulse',
  'styleseed-silk': 'Silk',
  'styleseed-snap': 'Snap',
  'styleseed-spring': 'Spring',
}
// Every control uses the same content and dimensions across all styles.
// It is a comparison study, separate from the linked component libraries.
function componentStudy(a, mode, lang) {
  const t = (en, zh) => (lang === 'zh' ? zh : en)
  const title = escapeHTML(a.name[lang])
  const bar = `<div class="sample-head"><b>${title}</b><span>•••</span></div>`
  let body
  if (mode === 'composer' || mode === 'chat') {
    body = `<div class="prompt-box">
     <div class="sample-title">${t('What can I help with?', '今天想做点什么？')}</div>
     <div class="control"><div>${t('Ask anything…', '输入问题…')}</div>
       <div class="sample-row"><span>＋　${t('Attach', '添加附件')}</span><b class="cta">↑</b></div>
     </div></div>`
  } else if (mode === 'tables') {
    const row = (one, two, three) =>
      `<div class="sample-row"><span>${one}</span><span>${two}</span><span>${three}</span></div>`
    body = `<div class="table-box"><div class="sample-title">${t('Team', '团队成员')}</div><div class="control">
     ${row(t('Name', '姓名'), t('Role', '角色'), t('Status', '状态'))}
     ${row('Jo Lin', t('Design', '设计'), '<b class="cta">' + t('Active', '在线') + '</b>')}
     ${row('Alex Li', t('Engineering', '工程'), t('Away', '离开'))}</div></div>`
  } else if (mode === 'dialog') {
    body = `<div class="control dialog-box"><div class="sample-title">${t('Save changes?', '保存更改？')}</div>
     <div>${t('Your team will see the new version.', '团队成员将看到新版本。')}</div>
     <div class="sample-row"><span>${t('Cancel', '取消')}</span><b class="cta">${t('Save project', '保存项目')}</b></div></div>`
  } else body = pattern(mode, t)
  return `<div class="demo-ui" data-family="${a.families[0]}" data-tone="${a.tone}" style="--swatch:${a.sample.accent}">${bar}${body}</div>`
}

export function specimen(a, detail = false, example = '', lang = 'en') {
  const { asset, motion } = a.sample
  let inner
  if (example) inner = componentStudy(a, example, lang)
  else if (asset) {
    inner = `<img ${detail ? '' : 'loading="lazy"'} class="${asset.startsWith('atlas-') ? 'wide' : ''}" src="samples/${asset}.webp" alt="">`
  } else if (motion) {
    inner = `<div class="movement ${motion}"><b>${motionNames[motion]}</b></div>`
  } else inner = drawStudy(a.id, detail) || study(a)
  return `<div class="frame" aria-hidden="true">${inner}</div>`
}
