import { specimen, escapeHTML as esc } from './samples.js'

const $ = (s) => document.querySelector(s)
const paths = {
  deck: 'M2 7 12 2l10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  library: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  search: 'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 0 1 15 0ZM16 16l5 5',
  arrow: 'M5 19 19 5M6 5h13v13',
  prev: 'M20 12H4m7-7-7 7 7 7',
  next: 'M4 12h16m-7-7 7 7-7 7',
  copy: 'M10 8h10a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1ZM15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h2',
  shuffle: 'M2 6h3q3 0 5 4l4 6q1 2 4 2h4m-3-3 3 3-3 3M2 18h3q2 0 4-3M14 9q1-3 4-3h4m-3-3 3 3-3 3',
  close: 'm6 6 12 12M6 18 18 6',
  check: 'm4 12 5 5L20 6',
  star: 'M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1',
}
const icon = (k) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="${['next', 'prev', 'deck', 'library'].includes(k) ? 1.45 : 1.8}" stroke-linecap="round" stroke-linejoin="round" fill="${k === 'star' ? 'currentColor' : 'none'}"><path d="${paths[k]}"/></svg>`
const btn = (action, label, cls = '', attr = '') =>
  `<button data-action="${action}" class="${cls}" ${attr}>${label}</button>`
const link = (url, label) =>
  `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ${icon('arrow')}</a>`
const param = new URLSearchParams(location.search)
let lang = param.get('lang') === 'zh' ? 'zh' : 'en'
const t = (en, zh) => (lang === 'zh' ? zh : en)
const loc = (obj) => obj[lang]
const name = (a) => (typeof a.name === 'string' ? a.name : loc(a.name))
const list = (field) => loc(field).join(t(', ', '、'))
const fan = $('#fan'),
  modal = $('#details'),
  query = $('#query')
let catalog,
  byId,
  cards,
  active,
  matches,
  listView,
  showing = 0,
  selected = 0,
  theme
let family = '',
  component = '',
  kind = '',
  layers = {}
const types = {
  agent: ['Agent UI', '智能体界面'],
  general: ['General UI', '通用界面'],
  brand: ['Brands', '品牌'],
  reference: ['References', '参考界面'],
  game_ip_scene: ['Scenes', '场景'],
  image_layer: ['Image', '图像'],
  motion_layer: ['Motion', '动效'],
  skills: ['Skills', '技能与资源'],
}
const format = (n) => String(n).padStart(2, '0')
const wrap = (n) => (n + cards.length) % cards.length
const isBase = (a) => !a.category.endsWith('_layer')
const scheme = {
  'liquid-glass': ['#f8f7f5', '#0d0c0b', '#1237ff'],
  'swiss-poster': ['#ff492e', '#100c0a', '#100c0a', 'sans', '0', 890],
  'wabi-sabi': ['#eee6d8', '#352e23', '#ae422c', 'serif', '3px', 450],
  y2k: ['#ffdae9', '#471636', '#ec3878', 'sans', '99px', 850],
  'pixel-anime': ['#12295b', '#ffeacc', '#ffb2c8', 'mono', '0', 700],
  'bauhaus-geometric': ['#f1e2c6', '#141219', '#214bd2', 'sans', '0', 850],
  claymorphism: ['#eadeff', '#372247', '#c65323', 'sans', '22px', 780],
  'editorial-magazine': ['#f2f1ed', '#121211', '#e03417', 'serif', '0', 500],
  'neon-tokyo': ['#100f28', '#f9e1ff', '#19ecfc', 'mono', '5px', 700],
  'art-deco': ['#00352e', '#f5dfaa', '#dfa540', 'serif', '0', 510],
  risograph: ['#ffcece', '#9c141f', '#ad1925', 'serif', '10px', 720],
  'acid-graphics': ['#191a19', '#effd39', '#effd39', 'mono', '0', 800],
}
function applyTheme(a) {
  const root = document.documentElement
  const f = a.families,
    night = f.includes('dark') || f.includes('cyber')
  const tone = a.sample.accent || '#2548ce'
  const ink = night ? '#fafafa' : '#131315'
  const face = f.some((k) => ['quiet', 'editorial', 'classic', 'deco', 'print'].includes(k))
    ? 'serif'
    : f.some((k) => ['tech', 'retro', 'pixel'].includes(k))
      ? 'mono'
      : 'sans'
  const sharp = f.some((k) =>
    ['swiss', 'pixel', 'brutal', 'grid', 'geometric', 'retro', 'tech'].includes(k),
  )
  const [paper, color, accent, font = 'sans', curve = '99px', weight = 790] = scheme[a.id] || [
    `color-mix(in srgb,${tone} 15%,${night ? '#090a10' : '#fff'})`,
    ink,
    tone,
    face,
    sharp ? '2px' : face === 'serif' ? '8px' : '99px',
    face === 'serif' ? 500 : 760,
  ]
  const display = {
    sans: 'Inter, sans-serif',
    serif: 'Georgia,"Songti SC",serif',
    mono: 'ui-monospace,monospace',
  }
  const vars = { paper, ink: color, accent, curve, weight, display: display[font] }
  if (['swiss-poster', 'bauhaus-geometric', 'pixel-anime'].includes(a.id)) {
    vars.texture =
      'linear-gradient(#0000000a 1px, transparent 1px),linear-gradient(90deg,#0000000a 1px,transparent 1px)'
    vars['texture-size'] = a.id === 'pixel-anime' ? '12px 12px' : '6.25vw 6.25vw'
  } else if (a.id === 'neon-tokyo')
    vars.texture =
      'radial-gradient(ellipse at bottom left,#f6008c36, transparent 54%),radial-gradient(ellipse at right,#00fafa25,transparent 50%)'
  else if (a.id === 'y2k')
    vars.texture = 'linear-gradient(135deg,#fef2ff88,transparent 42%,#a5dbff7d)'
  else if (['acid-graphics', 'risograph', 'wabi-sabi'].includes(a.id)) {
    vars.texture = 'radial-gradient(currentColor .35px,transparent .6px)'
    vars['texture-size'] = '4px 4px'
  }
  for (const key of ['texture', 'texture-size']) root.style.removeProperty('--' + key)
  for (const [k, v] of Object.entries(vars)) root.style.setProperty('--' + k, v)
  root.toggleAttribute(
    'data-night',
    night || ['neon-tokyo', 'pixel-anime', 'acid-graphics', 'art-deco'].includes(a.id),
  )
  root.dataset.theme = a.id
}
function languageButton(button) {
  button.textContent = t('中文', 'English')
  button.lang = t('zh-CN', 'en')
  button.title = t('Switch to Chinese', '切换到英文')
}
function chrome() {
  document.documentElement.lang = t('en', 'zh-CN')
  $('nav').setAttribute('aria-label', t('Views', '浏览方式'))
  languageButton($('#language'))
  for (const [id, en, zh] of [
    ['deck', 'Deck', '精选'],
    ['library', 'Library', '图库'],
  ]) {
    const b = $('#' + id + 'Tab')
    b.innerHTML = icon(id) + t(en, zh)
    b.setAttribute('aria-pressed', String((id === 'library') === listView))
  }
  for (const [id, glyph, label] of [
    ['find', 'search', t('Search', '搜索')],
    ['prev', 'prev', t('Previous style', '上一张')],
    ['next', 'next', t('Next style', '下一张')],
  ]) {
    $('#' + id).innerHTML = icon(glyph)
    $('#' + id).setAttribute('aria-label', label)
  }
  $('#shuffle').innerHTML = icon('shuffle') + t('Shuffle', '随机')
  $('#position').setAttribute('aria-label', t('Card', '卡片位置'))
  $('#position').max = cards.length
  $('#library h1').textContent = t('Library', '图库')
  $('#credits').textContent = t('Sources & credits', '来源与署名')
}
function copyButton() {
  return btn('copy', icon('copy') + t('Copy prompt', '复制提示词'), 'pill primary')
}
function flip(i) {
  selected = wrap(i)
  const a = cards[selected]
  applyTheme(a)
  const num = format(selected + 1) + ' / ' + format(cards.length)
  for (let j = 0; j < cards.length; j++) {
    const el = fan.children[j]
    const delta = wrap(j - selected + 6) - 6,
      abs = Math.abs(delta)
    el.style.setProperty('--i', delta)
    el.style.setProperty('--scale', [1, 0.9, 0.815, 0.75, 0.7, 0.65, 0.6][abs])
    el.style.setProperty('--drop', [0, 2.35, 5.3, 10.4, 16, 22, 26][abs])
    el.style.zIndex = 10 - abs
    el.style.opacity = abs > 3 ? '0' : '1'
    el.style.pointerEvents = abs > 3 ? 'none' : 'auto'
    el.setAttribute('aria-current', String(!delta))
    el.setAttribute('aria-label', name(cards[j]))
    if (delta && el === document.activeElement) el.blur()
    el.setAttribute('aria-hidden', String(!!delta))
    el.tabIndex = delta ? -1 : 0
    el.querySelector('.label b').textContent = name(cards[j])
  }
  const heading = $('.title h1')
  heading.textContent = name(a)
  heading.classList.toggle('long', name(a).length > 14)
  $('#cue').textContent = list(a.visual_cues)
  $('#actions').innerHTML =
    copyButton() + btn('open', t('View details', '查看详情') + icon('arrow'), 'pill')
  $('#number').textContent = num
  $('#position').value = selected + 1
  $('#position').setAttribute('aria-valuetext', name(a))
  $('#ruler').style.setProperty('--progress', (100 * selected) / (cards.length - 1) + '%')
  syncURL()
}
function buildDeck() {
  fan.innerHTML = cards
    .map((a, i) => {
      const classes = ['print']
      if ([1, 4, 5, 9].includes(i)) classes.push('contrast')
      if ([3, 6, 7, 8, 10, 11].includes(i)) classes.push('busy')
      if ([1, 6, 10, 11].includes(i)) classes.push('type')
      return btn(
        'card',
        `<img draggable="false" decoding="async" fetchpriority="${i <= 3 || i >= 9 ? 'high' : 'low'}" src="deck/${a.id}.webp" alt=""><span class="folio">${format(i + 1)} / ${cards.length}${icon('star')}</span><span class="label"><b></b>${icon('arrow')}</span>`,
        classes.join(' '),
        `data-index="${i}" style="background-position:${((i % 4) * 100) / 3}% ${Math.floor(i / 4) * 50}%"`,
      )
    })
    .join('')
  $('#ruler').insertAdjacentHTML(
    'beforeend',
    Array.from({ length: 61 }, (_, i) => `<i class="${i % 5 ? '' : 'major'}"></i>`).join(''),
  )
}
function syncURL() {
  const title = active ? name(active) : listView ? t('Library', '图库') : name(cards[selected])
  document.title = title + t(' · Agent UI Atlas', ' · Agent UI Atlas 设计图鉴')
  const url = new URL(location.href)
  url.search = ''
  const state = {
    lang: lang === 'zh' || param.has('lang') ? lang : '',
    view: listView ? 'library' : active ? 'detail' : '',
    style: active?.id || (!listView && selected ? cards[selected].id : ''),
    theme: listView ? theme?.id : '',
    q: listView ? query.value : '',
    family: listView ? family : '',
    component: listView ? component : '',
    type: listView ? kind : '',
  }
  for (const [k, v] of Object.entries(state)) if (v) url.searchParams.set(k, v)
  history.replaceState(null, '', url)
}
function switchView(toLibrary) {
  listView = toLibrary
  $('#library').hidden = !listView
  $('#deck').hidden = listView
  chrome()
  if (listView) {
    applyTheme(theme || cards[0])
    filterBar()
    filter()
  } else {
    if (!fan.childElementCount) buildDeck()
    flip(selected)
  }
  window.scrollTo(0, 0)
}
function options(id, placeholder, values, value) {
  return (
    `<select id="${id}" aria-label="${placeholder}" class="${value ? 'active' : ''}"><option value="">${placeholder}</option>` +
    Object.entries(values)
      .map(
        ([key, label]) =>
          `<option value="${key}" ${key === value ? 'selected' : ''}>${esc(label)}</option>`,
      )
      .join('') +
    '</select>'
  )
}
const labels = (fields) =>
  Object.fromEntries(Object.entries(fields).map(([key, v]) => [key, loc(v)]))
function filterBar() {
  query.placeholder =
    kind === 'skills'
      ? t('Search skills and resources…', '搜索技能与资源…')
      : t('Search styles or components…', '搜索风格或组件…')
  query.setAttribute('aria-label', query.placeholder)
  const hot = ['minimal', 'editorial', 'glass', 'brutal', 'cyber']
  const chip = (key, label) =>
    btn(
      'family',
      label,
      '',
      `data-id="${key}" aria-pressed="${family === key && kind !== 'skills'}"`,
    )
  const families = labels(catalog.families)
  $('#filters').innerHTML =
    chip('', t('All', '全部')) +
    hot.map((key) => chip(key, families[key])).join('') +
    options('family', t('Style', '风格'), families, family) +
    options('component', t('Component', '组件'), labels(catalog.components), component) +
    options(
      'kind',
      t('Type', '类型'),
      Object.fromEntries(Object.entries(types).map(([k, v]) => [k, t(...v)])),
      kind,
    ) +
    (theme
      ? btn(
          'resetTheme',
          icon('close') + esc(name(theme)),
          'text',
          `aria-label="${t('Remove theme', '移除主题')} · ${esc(name(theme))}"`,
        )
      : '')
}
const norm = (str) =>
  str
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[-_./]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
function matchText(a) {
  const fields = [
    a.id,
    a.name,
    a.aliases,
    a.visual_cues,
    a.best_for,
    a.keywords,
    a.summary,
    a.roles,
    a.agent_ui ? 'agent ui 智能体界面' : '',
    ...(a.families?.map((k) => catalog.families[k]) || []),
    ...(a.components?.map((k) => catalog.components[k]) || []),
  ]
  return norm(
    fields
      .map((field) => (typeof field === 'object' ? Object.values(field).flat().join(' ') : field))
      .join(' '),
  )
}
const searchIndex = new Map()
function filter() {
  const term = norm(query.value),
    words = term.split(' ')
  matches = (kind === 'skills' ? catalog.skills : catalog.styles).filter(
    (a) =>
      (!kind || kind === 'skills' || (kind === 'agent' ? a.agent_ui : kind === a.category)) &&
      (!family || a.families?.includes(family)) &&
      (!component || a.components?.includes(component)) &&
      (!term || words.every((word) => searchIndex.get(a).includes(word))),
  )
  const priority = [
    'liquid-glass',
    'swiss-poster',
    'wabi-sabi',
    'ai-elements',
    'y2k',
    'developer-terminal',
    'claymorphism',
    'assistant-ui',
    'pixel-anime',
    'neon-tokyo',
    'shadcn-ui-system',
    'ant-design-x',
    'bauhaus-geometric',
    'figma',
    'risograph',
    'ai-chatbot',
    'tokyo-night',
    'nike',
    'editorial-magazine',
    'art-deco',
    'acid-graphics',
    'apple',
    'midnight-glass',
    'airbnb',
  ]
  function rank(a) {
    const names = [a.id, ...Object.values(typeof a.name === 'string' ? [a.name] : a.name)].map(norm)
    if (term && names.includes(term)) return -1000
    if (term && names.some((n) => n.startsWith(term))) return -500
    if (component && a.component_links?.[component]) return -200
    const p = priority.indexOf(a.id)
    if (p >= 0) return p
    return a.agent_ui ? 40 : a.category === 'brand' ? 80 : 60
  }
  matches.sort((a, b) => rank(a) - rank(b))
  const count = matches.length
  const noun = kind === 'skills' ? 'resource' : 'style'
  $('#count').textContent = t(
    `${count.toLocaleString('en-US')} ${noun}${count === 1 ? '' : 's'}`,
    count.toLocaleString('zh-CN') + (kind === 'skills' ? ' 项资源' : ' 种风格'),
  )
  $('#grid').classList.toggle('gallery-front', matches.length === catalog.styles.length)
  showing = 0
  $('#grid').replaceChildren()
  more()
  if (!matches.length)
    $('#grid').innerHTML =
      '<div class="empty">' +
      t(
        'No matches. Try a different search or clear the filters.',
        '没有匹配的结果，试试其他关键词或清除筛选。',
      ) +
      btn('reset', t('Clear filters', '清除筛选'), 'pill') +
      '</div>'
  syncURL()
}
function more() {
  const page = matches.slice(showing, showing + 30)
  $('#grid').insertAdjacentHTML(
    'beforeend',
    page
      .map((a) =>
        a.category
          ? btn(
              'detail',
              specimen(a) + `<strong><span>${esc(name(a))}</span>${icon('arrow')}</strong>`,
              'tile',
              `data-id="${a.id}"`,
            )
          : `<a class="skill" href="${esc(a.url)}" target="_blank" rel="noopener"><strong>${esc(a.name)} ${icon('arrow')}</strong><span>${esc(loc(a.summary))}</span></a>`,
      )
      .join(''),
  )
  showing += page.length
  $('#more').hidden = showing >= matches.length
  $('#more').textContent = t('Show more', '加载更多')
}
function clearFilters() {
  query.value = ''
  kind = family = component = ''
}
function setFacet(key, val) {
  if (key === 'kind') {
    kind = val
    if (val === 'skills') family = component = ''
  } else {
    if (kind === 'skills') kind = ''
    if (key === 'family') family = val
    if (key === 'component') component = val
  }
  filterBar()
  filter()
}
function describe(a) {
  const source = a.sample.asset || ''
  if (source.startsWith('jp-'))
    return 'Awesome Design MD JP · ' + t('Preview excerpt', '规范示例节选')
  if (source.startsWith('va-')) return 'VoltAgent · ' + t('Archived design study', '历史设计样本')
  if (source.startsWith('sk-')) return 'StyleKit · ' + t('Style illustration', '风格示意')
  if (source.startsWith('bs-')) return 'TypeUI · ' + t('Design example', '设计示例')
  return (
    'Atlas · ' +
    (a.sample.motion ? t('Motion study', '动效示例') : t('Original interpretation', '原创演绎'))
  )
}
function exampleBar(a) {
  if (!isBase(a)) return ''
  const modes = {
    '': t('Sample', '样本'),
    chat: t('Prompt input', '输入框'),
    tables: t('Table', '表格'),
    buttons: t('Dialog', '弹窗'),
  }
  return (
    '<div class="modes">' +
    Object.entries(modes)
      .map(([id, title]) =>
        btn('example', title, '', `aria-pressed="${id === modal.dataset.example}" data-id="${id}"`),
      )
      .join('') +
    '</div>'
  )
}
function componentURL(a, key) {
  const url = a.component_links?.[key]
  if (!url?.startsWith('#')) return url
  return a.previews.find((p) => p.url.includes('kzhrknt.github.io/')).url + url
}
function openRecord(a) {
  active = a
  layers = {}
  modal.dataset.example = ''
  renderRecord(a)
  modal.showModal()
  modal.scrollTop = 0
  syncURL()
}
function renderRecord(a) {
  const example = modal.dataset.example
  const facets = a.families.map((k) =>
    btn('related', loc(catalog.families[k]), '', `data-id="${k}"`),
  )
  for (const k of a.components || []) {
    const label = loc(catalog.components[k])
    const url = componentURL(a, k)
    facets.push(url ? link(url, label) : btn('similar', label, '', `data-id="${k}"`))
  }
  const previews = (a.previews || []).map((p) => link(p.url, loc(p.label)))
  const resources = a.resources.map((r) => link(r.url, loc(r.label)))
  const pick = (key, label) =>
    options(
      key,
      label,
      Object.fromEntries(
        catalog.styles.filter((b) => b.category === key).map((b) => [b.id, name(b)]),
      ),
      layers[key]?.id || '',
    )
  const mixer = isBase(a)
    ? `<div class="layers">${pick('image_layer', t('+ Image layer', '＋ 图像层'))}${pick('motion_layer', t('+ Motion layer', '＋ 动效层'))}</div>`
    : ''
  modal.innerHTML =
    btn('close', icon('close'), 'close', `aria-label="${t('Close', '关闭')}"`) +
    btn('language', '', 'record-language') +
    `<article class="record"><div class="visual">${exampleBar(a)}${specimen(a, true, example)}<small>${example ? t('Atlas · Component study', 'Atlas · 组件演绎') : describe(a)}</small>${a.sample.motion ? btn('replay', t('Replay', '重新播放'), 'pill') : ''}</div>
    <div class="info"><h2 id="record-title">${esc(name(a))}</h2>
    <p>${esc(list(a.visual_cues))}</p>
    <p><strong>${t('Best for', '适用场景')}</strong> · ${esc(list(a.best_for))}</p>
    <div class="tags">${facets.join('')}</div>
    <h3>${t('Design prompt', '设计提示词')}</h3>${mixer}
    <div class="actions">${copyButton()}${btn('apply', t('Apply to library', '应用到图库'), 'pill')}</div>
    ${previews.length ? '<h3>' + t('Original previews', '原始预览') + '</h3><div class="tags">' + previews.join('') + '</div>' : ''}
    <h3>${t('Design specs & resources', '规范与资源')}</h3>
    <div class="tags">${resources.join('')}</div></div></article>`
  languageButton($('.record-language'))
}
function brief(a) {
  const items = [a, ...Object.values(layers).filter(Boolean)]
  const lines = [
    t(
      'Use the following visual direction for my interface. Preserve the existing content and user flows.',
      '请按以下方向设计我的界面，保留现有任务流程与内容。',
    ),
  ]
  for (const entry of items) {
    const reference = entry.resources.find((r) => r.canonical)
    const role = isBase(entry) ? t('Base UI', '基础界面') : t(...types[entry.category])
    lines.push(
      '',
      role + ' · ' + name(entry),
      entry.families.map((k) => loc(catalog.families[k])).join(' / '),
      list(entry.visual_cues),
      loc(reference.label) + ' — ' + reference.url,
    )
    for (const r of entry.resources.filter((r) => r.type === 'agent_skill' && r !== reference))
      lines.push(loc(r.label) + ' — ' + r.url)
    for (const id of entry.skill_overrides || []) {
      const skill = catalog.skills.find((s) => s.id === id)
      lines.push(skill.name + ' — ' + skill.url)
    }
    if (!isBase(entry))
      lines.push(
        t(
          entry.category === 'image_layer'
            ? 'Apply this style only to the imagery. Keep the layout intact.'
            : 'Use this direction only for motion and transitions. Keep the layout intact.',
          '此层仅用于' + role + '，保留基础布局。',
        ),
      )
    if (reference.type === 'background_theme')
      lines.push(t('Use the reference for scenery only.', '该来源仅用于场景背景。'))
  }
  const chosen =
    active && { chat: 'composer', tables: 'tables', buttons: 'dialog' }[modal.dataset.example]
  const target = chosen || (listView && a.components?.includes(component) && component)
  if (target) {
    const label = loc(catalog.components[target])
    lines.push('', t('Component focus · ', '优先设计 · ') + label)
    if (a.component_links?.[target]) lines.push(componentURL(a, target))
  }
  lines.push(
    '',
    t(
      'Use original assets. Check color contrast, keyboard focus, small-screen layouts and reduced motion preferences.',
      '使用原创素材，检查对比度、键盘焦点、小屏幕布局与减少动态效果设置。',
    ),
  )
  return lines.join('\n')
}
async function copy(b) {
  if (b.dataset.copied) return
  const text = brief(active || cards[selected])
  try {
    await navigator.clipboard.writeText(text)
    const old = b.innerHTML
    b.dataset.copied = 'true'
    b.innerHTML = icon('check') + t('Copied', '已复制')
    setTimeout(() => {
      b.innerHTML = old
      delete b.dataset.copied
    }, 1500)
  } catch {
    if (!active) openRecord(cards[selected])
    let area = $('textarea')
    if (!area) {
      area = document.createElement('textarea')
      $('.info .actions').after(area)
    }
    area.value = text
    area.setAttribute('aria-label', t('Select and copy the design prompt', '选中并复制设计提示词'))
    area.select()
  }
}
function closeRecord() {
  modal.close()
  active = undefined
  layers = {}
  syncURL()
}
let drag,
  suppress = false
function pointerEnd(event) {
  if (!drag) return
  const dx = event.clientX - drag.x
  if (Math.abs(dx) > 24 && event.type === 'pointerup') {
    suppress = true
    setTimeout(() => (suppress = false), 300)
    flip(selected + (dx < 0 ? 1 : -1))
  }
  drag = null
  fan.classList.remove('drag')
  fan.style.removeProperty('--drag')
  fan.style.removeProperty('--tilt')
}
function bind() {
  $('#search-box').insertAdjacentHTML('afterbegin', icon('search'))
  query.addEventListener('input', filter)
  $('#filters').onchange = (e) => {
    setFacet(e.target.id, e.target.value)
    $('#' + e.target.id).focus()
  }
  modal.onchange = (e) => {
    layers[e.target.id] = byId.get(e.target.value)
  }
  modal.oncancel = (e) => {
    e.preventDefault()
    closeRecord()
  }
  modal.onclick = (e) => {
    if (e.target === modal) closeRecord()
  }
  $('#position').oninput = (e) => flip(Number(e.target.value) - 1)
  fan.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    suppress = false
    drag = { x: e.clientX }
    e.target.closest('button')?.setPointerCapture(e.pointerId)
  }
  fan.onpointermove = (e) => {
    if (!drag || !e.isPrimary) return
    const dx = e.clientX - drag.x
    if (Math.abs(dx) > 4) {
      fan.classList.add('drag')
      fan.style.setProperty('--drag', Math.max(-110, Math.min(110, dx * 0.52)) + 'px')
      fan.style.setProperty('--tilt', Math.max(-5, Math.min(5, dx / 40)) + 'deg')
    }
  }
  window.addEventListener('pointerup', pointerEnd)
  window.addEventListener('pointercancel', pointerEnd)
  let wheelTime = 0
  fan.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) < Math.max(Math.abs(e.deltaY), 6)) return
      e.preventDefault()
      if (Date.now() - wheelTime > 390) {
        flip(selected + Math.sign(e.deltaX))
        wheelTime = Date.now()
      }
    },
    { passive: false },
  )
  document.addEventListener('keydown', (e) => {
    if (active || e.defaultPrevented) return
    if (e.key === 'Escape' && listView) {
      switchView(false)
      return
    }
    if (e.target.matches('input,select')) return
    if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key === 'k')) {
      e.preventDefault()
      switchView(true)
      query.focus()
    }
    if (!listView && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault()
      flip(selected + (e.key === 'ArrowRight' ? 1 : -1))
      if (fan.contains(document.activeElement))
        fan.children[selected].focus({ preventScroll: true })
    }
  })
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-action]')
    if (!b) return
    const { action, id, index } = b.dataset
    if (action === 'home') {
      e.preventDefault()
      clearFilters()
      selected = 0
      theme = null
      switchView(false)
    }
    if (action === 'deck') switchView(false)
    if (action === 'library') switchView(true)
    if (action === 'search') {
      switchView(true)
      query.focus()
      query.select()
    }
    if (action === 'language') {
      lang = t('zh', 'en')
      chrome()
      if (listView) {
        const loaded = showing
        filterBar()
        filter()
        while (showing < loaded && showing < matches.length) more()
      } else flip(selected)
      if (active) {
        const offset = modal.scrollTop
        renderRecord(active)
        modal.scrollTop = offset
        $('.record-language').focus({ preventScroll: true })
      }
    }
    if (action === 'prev' || action === 'next') flip(selected + (action === 'next' ? 1 : -1))
    if (action === 'shuffle') flip(selected + 1 + Math.floor(Math.random() * (cards.length - 1)))
    if (action === 'card' && !suppress)
      Number(index) === selected ? openRecord(cards[selected]) : flip(Number(index))
    if (action === 'open') openRecord(cards[selected])
    if (action === 'detail') openRecord(byId.get(id))
    if (action === 'close') closeRecord()
    if (action === 'copy') copy(b)
    if (action === 'more') more()
    if (action === 'family') {
      if (!id) clearFilters()
      setFacet('family', id)
    }
    if (action === 'reset') {
      clearFilters()
      filterBar()
      filter()
    }
    if (action === 'resetTheme') {
      theme = null
      applyTheme(cards[0])
      filterBar()
      syncURL()
    }
    if (action === 'related' || action === 'similar') {
      closeRecord()
      clearFilters()
      if (action === 'related') family = id
      else component = id
      switchView(true)
    }
    if (action === 'apply') {
      const a = active
      closeRecord()
      theme = a
      if (!listView) switchView(true)
      else {
        applyTheme(a)
        filterBar()
        syncURL()
        window.scrollTo(0, 0)
      }
    }
    if (action === 'example') {
      modal.dataset.example = id
      for (const item of $('.modes').children) item.setAttribute('aria-pressed', String(item === b))
      $('.visual .frame').outerHTML = specimen(active, true, id)
      $('.visual > small').textContent = id
        ? t('Atlas · Component study', 'Atlas · 组件演绎')
        : describe(active)
    }
    if (action === 'replay') {
      const node = $('.visual .frame')
      node.classList.add('replaying')
      node.getAnimations({ subtree: true }).forEach((anim) => {
        anim.currentTime = 0
        anim.play()
      })
    }
  })
}
async function start() {
  const response = await fetch('atlas.json')
  catalog = await response.json()
  byId = new Map(catalog.styles.map((a) => [a.id, a]))
  for (const item of [...catalog.styles, ...catalog.skills]) searchIndex.set(item, matchText(item))
  cards = catalog.deck.map((id) => byId.get(id))
  bind()
  const record = byId.get(param.get('style'))
  theme = byId.get(param.get('theme'))
  selected = Math.max(0, cards.indexOf(record))
  query.value = param.get('q') || ''
  family = Object.hasOwn(catalog.families, param.get('family')) ? param.get('family') : ''
  component = Object.hasOwn(catalog.components, param.get('component'))
    ? param.get('component')
    : ''
  kind = Object.hasOwn(types, param.get('type')) ? param.get('type') : ''
  switchView(
    !!(
      param.get('view') === 'library' ||
      family ||
      component ||
      kind ||
      query.value ||
      theme ||
      (record && !cards.includes(record))
    ),
  )
  if (record && (listView || param.get('view') === 'detail')) openRecord(record)
}
start().catch((error) => {
  console.error(error)
  document.documentElement.lang = t('en', 'zh-CN')
  $('#library').hidden = true
  $('#deck').hidden = false
  $('.title h1').textContent = 'Agent UI Atlas'
  const file = t('catalog.md', 'catalog.zh-CN.md')
  $('#cue').innerHTML =
    t('The gallery could not load.', '图库未能加载。') +
    `<a href="https://github.com/starvingarc/agent-ui-atlas/blob/main/docs/${file}">${t('Browse the catalog on GitHub', '在 GitHub 浏览目录')} ↗</a>`
})
