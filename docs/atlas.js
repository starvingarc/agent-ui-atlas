// Inlined with markup.js and search.js in one closure by scripts/index.html.
const esc = escapeHTML
const $ = (s) => document.querySelector(s)
const paths = {
  index: 'M3 5h3v3H3zM10 6.5h11M3 11h3v3H3zM10 12.5h11M3 17h3v3H3zM10 18.5h11',
  components: 'M12 2l5 5-5 5-5-5zM2 12l5-5 5 5-5 5zM12 12l5-5 5 5-5 5zM7 17l5-5 5 5-5 5z',
  down: 'm6 9 6 6 6-6',
  share: 'M9 15l6-6m-3-2 2-2a4 4 0 1 1 6 6l-3 3M7 10l-3 3a4 4 0 1 0 6 6l2-2',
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
let param = new URLSearchParams(location.search)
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
let filters,
  lookup,
  keywordTags = [],
  linked = false,
  directory = '',
  comparison = '',
  indexGroup = '',
  kind = '',
  layers = {}
let loading = false,
  loadFailed = false,
  pendingRecord = '',
  pendingTheme = '',
  pendingDemo = '',
  loadingPreviews = false,
  previewFailed = false,
  renderSample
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
    night = a.tone === 'dark'
  const tone = a.sample.accent || '#2548ce'
  const ink = night ? '#fafafa' : '#131315'
  const has = (trait) => a.traits?.includes(trait)
  const face =
    has('serif') ||
    f.some((k) =>
      ['quiet', 'editorial', 'classic', 'deco', 'press', 'wabi', 'ink', 'luxury'].includes(k),
    )
      ? 'serif'
      : has('mono') || f.some((k) => ['tech', 'retro', 'pixel', 'terminal'].includes(k))
        ? 'mono'
        : 'sans'
  const sharp =
    has('hard') ||
    f.some((k) => ['swiss', 'pixel', 'brutal', 'raw', 'geometric', 'retro', 'tech'].includes(k))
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
  // Reuse the same CSS material rather than downloading a second backdrop.
  const art = $('#theme-art')
  art.hidden = !(listView && f.length && (theme || (directory === 'components' && comparison)))
  if (!art.hidden) {
    art.dataset.family = f[0]
    art.dataset.tone = a.tone
    art.style.setProperty('--swatch', tone)
  }
}
function libraryTheme() {
  const current = directory === 'components' && comparison && catalog.families[comparison]
  applyTheme((current && byId.get(current.example)) || theme || cards[0])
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
  $('#credits').textContent = t('Sources & credits', '来源与署名')
  $('#retry-previews').textContent = t('Reload missing previews', '重新加载缺失的预览')
}
function copyButton() {
  return btn('copy', icon('copy') + t('Copy prompt', '复制提示词'), 'pill primary')
}
function shareButton() {
  const label = t('Copy link', '复制链接')
  return btn('share', icon('share') + `<span>${label}</span>`, 'share', `aria-label="${label}"`)
}
function upgradePoster(i) {
  const el = fan.children[i]
  if (el.querySelector('img')) return
  const img = new Image()
  img.alt = ''
  img.draggable = false
  img.decoding = 'async'
  img.fetchPriority = i === selected ? 'high' : 'low'
  img.onerror = () => img.remove()
  img.src = 'deck/' + cards[i].id + '.webp'
  el.prepend(img)
}
function upgradeNeighbors() {
  if (listView || navigator.connection?.saveData) return
  const limit = matchMedia('(max-width: 740px)').matches ? 1 : 3
  for (let i = 1; i <= limit; i++) {
    upgradePoster(wrap(selected - i))
    upgradePoster(wrap(selected + i))
  }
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
  // Use the contact sheet for the sides while the main poster and library load.
  upgradePoster(selected)
  if (lookup || loadFailed) upgradeNeighbors()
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
        `<span class="folio">${format(i + 1)} / ${cards.length}${icon('star')}</span><span class="label"><b></b>${icon('arrow')}</span>`,
        classes.join(' '),
        `data-index="${i}" style="background-color:${a.sample.accent};background-position:${((i % 4) * 100) / 3}% ${Math.floor(i / 4) * 50}%"`,
      )
    })
    .join('')
  $('#ruler').insertAdjacentHTML(
    'beforeend',
    Array.from({ length: 61 }, (_, i) => `<i class="${i % 5 ? '' : 'major'}"></i>`).join(''),
  )
}
function syncURL() {
  const title = active
    ? name(active)
    : listView
      ? $('#library h1').textContent
      : name(cards[selected])
  document.title = title + t(' · Agent UI Atlas', ' · Agent UI Atlas 设计图鉴')
  const url = new URL(location.href)
  url.search = ''
  const state = {
    lang: lang === 'zh' || param.has('lang') ? lang : '',
    view: listView ? directory || 'library' : active ? 'detail' : '',
    group: listView && directory ? indexGroup : '',
    family: listView && directory === 'components' ? comparison : '',
    demo: active
      ? modal.dataset.example
      : pendingDemo || (listView && directory === 'styles' ? comparison : ''),
    linked: listView && !directory && linked ? '1' : '',
    style: active?.id || pendingRecord || (!listView && selected ? cards[selected].id : ''),
    theme: listView ? theme?.id || pendingTheme : '',
    q: listView ? query.value : '',
    ...(listView && !directory ? filterParams(filters) : {}),
    type: listView ? kind : '',
  }
  for (const [k, v] of Object.entries(state)) if (v) url.searchParams.set(k, v)
  history.replaceState(null, '', url)
}
function switchView(toLibrary) {
  closeMenus()
  listView = toLibrary
  $('#library').hidden = !listView
  $('#deck').hidden = listView
  chrome()
  if (listView) {
    libraryTheme()
    loadLibrary()
    loadPreviews()
    filterBar()
    filter()
  } else {
    pendingRecord = pendingDemo = pendingTheme = ''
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
const facetLabels = {
  family: ['Style', '风格'],
  tone: ['Tone', '明暗'],
  layout: ['Layout', '布局'],
  trait: ['Visual traits', '视觉特征'],
  component: ['Component', '组件'],
}
function label(key, id) {
  return loc(catalog[facets[key]][id])
}
const groupsFor = (key) =>
  ({
    family: catalog.style_groups,
    trait: catalog.trait_groups,
    component: catalog.component_groups,
  })[key]
function filterMenu(key) {
  const dictionary = catalog[facets[key]]
  const title = t(...facetLabels[key])
  const option = ([id, item]) => `<label class="choice">
     <input type="checkbox" data-key="${key}" value="${id}" ${filters[key].includes(id) ? 'checked' : ''}/>
     <span>${esc(loc(item))}</span><small></small>
  </label>`
  let entries = Object.entries(dictionary).map(option).join('')
  if (groupsFor(key)) {
    entries = Object.entries(groupsFor(key))
      .map(
        ([group, item]) => `<section>
      <h3>${esc(loc(item))}</h3>
      ${Object.entries(dictionary)
        .filter(([, term]) => term.group === group)
        .map(option)
        .join('')}
    </section>`,
      )
      .join('')
  }
  const placeholder = t('Find ' + title.toLowerCase() + '…', '搜索' + title + '…')
  return `<details class="facet" id="${key}" name="facet">
     <summary>${title}<b></b>${icon('down')}</summary>
     <div class="choices" role="group" aria-label="${title}">
     ${Object.keys(dictionary).length > 8 ? `<input type="search" class="find-tag" aria-label="${placeholder}" placeholder="${placeholder}" autocomplete="off">` : ''}
     <div class="choice-list">${entries}</div>
     <p role="status" hidden></p>
     <div class="menu-foot">
       <button data-action="unselect" data-key="${key}">${t('Clear', '清除')}</button>
       <button data-action="done" class="done">${t('Done', '完成')}</button>
     </div>
     </div>
    </details>`
}
function closeMenus(focus = false) {
  const menu = $('.facet[open]')
  if (!menu) return
  menu.open = false
  if (focus) menu.querySelector('summary').focus({ preventScroll: true })
}
function placeMenu(menu) {
  const panel = menu.querySelector('.choices')
  const offset = menu.getBoundingClientRect()
  const margin = 12
  // On phones innerWidth can already include the overflowing, unplaced menu.
  const viewport = document.documentElement
  const left = Math.max(
    margin,
    Math.min(offset.left, viewport.clientWidth - panel.offsetWidth - margin),
  )
  panel.style.left = left - offset.left + 'px'
  const bottom = panel.getBoundingClientRect().bottom
  if (bottom > viewport.clientHeight - margin)
    window.scrollBy(
      0,
      Math.min(bottom - viewport.clientHeight + margin, Math.max(0, offset.top - margin)),
    )
}
function findTag(input) {
  const menu = input.closest('.facet')
  const key = menu.id
  const words = norm(input.value).split(' ')
  for (const row of menu.querySelectorAll('.choice')) {
    const item = catalog[facets[key]][row.querySelector('input').value]
    const group = item.group ? groupsFor(key)[item.group] : {}
    const text = norm([...labelTerms(item), group.en, group.zh].join(' '))
    row.hidden = !words.every((word) => text.includes(word))
  }
  for (const section of menu.querySelectorAll('section'))
    section.hidden = !section.querySelector('.choice:not([hidden])')
  const status = menu.querySelector('p')
  status.hidden = !!menu.querySelector('.choice:not([hidden])')
  if (!status.hidden)
    status.textContent =
      !lookup && document.readyState === 'loading'
        ? t('Searching aliases…', '正在查找别名…')
        : t('No matching tags', '找不到匹配的标签')
}

function finishFilters() {
  // Only the labels and groups are needed for the initial menus. Keep any
  // input entered while the end of the HTML response was still in flight.
  if (!lookup) {
    let aliases
    try {
      aliases = JSON.parse($('#aliases')?.textContent)
    } catch {
      // A truncated response can still start the deck. The full index also has aliases.
      return
    }
    for (const [field, tags] of Object.entries(aliases))
      for (const [id, terms] of Object.entries(tags)) catalog[field][id].aliases = terms
  }
  const input = $('.facet[open] .find-tag')
  if (input?.value) findTag(input)
}
const indexGroups = () =>
  directory === 'components' ? catalog.component_groups : catalog.style_groups
// Short filters leave room for the search and comparison controls on laptops.
// Section headings and the mobile picker keep the full group names.
const groupLabels = {
  conversation: 'Chat',
  agent: 'Agents',
  workflow: 'Workflow',
  dev: 'Code',
  media: 'Media',
  input: 'Forms',
  navigation: 'Navigation',
  display: 'Display',
  feedback: 'Feedback',
  charts: 'Charts',
  mobile: 'Mobile',
  screen: 'Interfaces',
  modern: 'Modernism',
  print: 'Typography',
  decorative: 'Decorative',
  expressive: 'Experimental',
  illustration: 'Illustration',
  retro: 'Retro',
  future: 'Sci-fi',
  atmosphere: 'Atmosphere',
}
function filterBar() {
  const components = directory === 'components'
  $('#library').classList.toggle('directory', !!directory)
  $('#library').classList.toggle('component-index', components)
  $('#compare').hidden = !directory
  $('#compare').innerHTML = directory
    ? modeBar('compare', comparison, components) + '<div id="study-sources"></div>' + shareButton()
    : ''
  query.placeholder = components
    ? t('Component or alias…', '搜索组件名称或别名…')
    : directory
      ? t('Search styles or aliases…', '搜索风格名称或别名…')
      : kind === 'skills'
        ? t('Search skills and resources…', '搜索技能与资源…')
        : t('Styles, tags, components…', '搜索风格、标签、组件…')
  query.setAttribute('aria-label', query.placeholder)
  const source = options(
    'kind',
    t('All content', '全部内容'),
    Object.fromEntries(Object.entries(types).map(([k, v]) => [k, t(...v)])),
    kind,
  )
  const clearTheme = theme
    ? btn(
        'resetTheme',
        icon('close') + esc(name(theme)),
        'text',
        `aria-label="${t('Remove theme', '移除主题')} · ${esc(name(theme))}"`,
      )
    : ''
  if (directory) {
    const all = components ? t('All components', '所有组件') : t('All styles', '所有风格')
    const groups = Object.entries(indexGroups())
    const groupButton = (key, title) =>
      btn(
        'group',
        esc(lang === 'en' ? groupLabels[key] || title : title),
        'group-link',
        `aria-pressed="${indexGroup === key}" data-id="${key}" title="${esc(title)}"`,
      )
    $('#filters').innerHTML =
      btn('examples', icon('prev') + t('All examples', '全部案例'), 'index-link') +
      options(
        'group',
        all,
        Object.fromEntries(groups.map(([key, title]) => [key, loc(title)])),
        indexGroup,
      ) +
      groupButton('', all) +
      groups.map(([key, item]) => groupButton(key, loc(item))).join('') +
      clearTheme
    $('#selection').replaceChildren()
    return
  }
  const extra = kind === 'skills' || kind.endsWith('_layer')
  $('#filters').innerHTML =
    btn('directory', icon('index') + t('Style index', '风格目录'), 'index-link') +
    btn('components', icon('components') + t('Component index', '组件目录'), 'index-link') +
    (extra ? '' : facetKeys.map(filterMenu).join('')) +
    source +
    clearTheme
  // Observe the native disclosure before paint. The toggle event can be a
  // frame too late to position a wide list on a small phone.
  for (const menu of document.querySelectorAll('.facet')) {
    new MutationObserver(() => {
      if (menu.open) {
        for (const other of document.querySelectorAll('.facet[open]'))
          if (other !== menu) other.open = false
        placeMenu(menu)
      } else {
        const input = menu.querySelector('.find-tag')
        if (input?.value) {
          input.value = ''
          findTag(input)
        }
      }
    }).observe(menu, { attributes: true, attributeFilter: ['open'] })
  }
}
function refreshTags(counts, convertible) {
  const remove = (key, id, text) =>
    btn(
      'remove',
      esc(text) + icon('close'),
      'remove',
      `data-key="${key}" data-id="${id}" aria-label="${t('Remove', '移除')} · ${esc(text)}"`,
    )
  const badges = []
  for (const key of facetKeys) {
    const menu = $('#' + key)
    if (!menu) continue
    menu.classList.toggle('has-choice', filters[key].length > 0)
    menu.querySelector('summary b').textContent = filters[key].length || ''
    for (const id of filters[key]) badges.push(remove(key, id, label(key, id)))
    for (const row of menu.querySelectorAll('.choice')) {
      const input = row.querySelector('input')
      const count = counts ? counts[key][input.value] || 0 : ''
      input.checked = filters[key].includes(input.value)
      input.disabled = !input.checked && count === 0
      row.querySelector('small').textContent = count
    }
    menu.querySelector('[data-action="unselect"]').disabled = !filters[key].length
  }
  if (kind) badges.push(remove('kind', kind, t(...types[kind])))
  if (filters.component.length) {
    badges.push(
      btn(
        'linked',
        (linked ? icon('check') : '') + t('With source links', '仅含组件来源'),
        'has-source',
        `aria-pressed="${linked}"`,
      ),
    )
  }
  const focused = filters.component[0] || keywordTags.find(({ key }) => key === 'component')?.id
  if (focused) {
    const title = t('Compare styles', '对比风格')
    const description = title + ' · ' + esc(label('component', focused))
    badges.push(
      btn(
        'compareStyles',
        title + icon('next'),
        'text',
        `data-id="${focused}" title="${description}" aria-label="${description}"`,
      ),
    )
  }
  if (convertible) {
    const labels = keywordTags.map(({ key, id }) =>
      key === 'kind' ? t(...types[id]) : label(key, id),
    )
    badges.push(
      btn(
        'tagSearch',
        t('Use filters', '转为筛选标签') + ' · ' + esc(labels.join(' × ')),
        'tag-search',
      ),
    )
  }
  const active = badges.length || query.value
  $('#selection').innerHTML = active
    ? badges.join('') + btn('reset', t('Clear all', '清空筛选'), 'text') + shareButton()
    : ''
}
function emptyState() {
  return (
    '<div class="empty">' +
    t('No matches for this selection.', '没有匹配这些条件的结果。') +
    btn('reset', t('Clear filters', '清除筛选'), 'pill') +
    '</div>'
  )
}
// Keep each control paired with the same style when the user searches or changes group.
function componentTile(id, item, alternate) {
  const family = comparison || item.family
  const example = byId.get(catalog.families[family].example)
  const attr = `data-id="${id}"`
  const title = esc(loc(item))
  const preview = btn(
    'chooseComponent',
    specimen(example, false, id, lang) +
      `<strong><span>${title}</span><em>${icon('arrow')}</em></strong>${alternate}`,
    'tile style-tile',
    `${attr} data-style="${example.id}" title="${esc(label('family', family))}" aria-label="${title} · ${esc(label('family', family))}"`,
  )
  const compare = t('Compare styles', '对比风格')
  const sources = t('Sources', '组件来源') + ' (' + lookup.sourceCounts[id] + ')'
  return (
    `<div class="component-tile">${preview}<div class="component-links">` +
    btn('compareStyles', compare, '', `${attr} aria-label="${compare} · ${title}"`) +
    btn('linkedList', sources + icon('next'), '', `${attr} aria-label="${sources} · ${title}"`) +
    '</div></div>'
  )
}
function renderDirectory() {
  const components = directory === 'components'
  const terms = lookup.directory(query.value, indexGroup, components ? 'component' : 'family')
  const n = terms.length
  $('#count').textContent = components
    ? t(`${n} component${n === 1 ? '' : 's'}`, `${n} 种组件`)
    : t(`${n} style${n === 1 ? '' : 's'}`, `${n} 种风格`)
  $('#more').hidden = true
  const other = query.value.trim() ? lookup.search(query.value, filters).matches.length : 0
  const sources = !components && lookup.sourceCounts[comparison]
  $('#study-sources').innerHTML = sources
    ? btn(
        'linkedList',
        t('Component sources', '组件来源') + ' (' + sources + ')' + icon('next'),
        'text',
        `data-id="${comparison}"`,
      )
    : ''
  $('#selection').innerHTML = other
    ? btn(
        'searchExamples',
        t('Search ' + other + ' matching examples', '查看匹配的 ' + other + ' 个案例') +
          icon('next'),
        'text',
      )
    : ''
  $('#grid').classList.remove('gallery-front')
  $('#grid').innerHTML =
    Object.entries(indexGroups())
      .map(([group, title], i) => {
        const members = terms.filter(([, a]) => a.group === group)
        if (!members.length) return ''
        const tiles = members
          .map(([id, item]) => {
            const alternate =
              lang === 'zh' && item.en !== item.zh ? `<small lang="en">${esc(item.en)}</small>` : ''
            if (components) return componentTile(id, item, alternate)
            const preview = byId.get(item.example)
            const count = comparison ? '' : lookup.familyCounts[id]
            return btn(
              'chooseFamily',
              specimen(preview, false, comparison, lang) +
                `<strong><span>${esc(loc(item))}</span><em>${count} ${icon('arrow')}</em></strong>${alternate}<p>${esc(loc(item.definition))}</p>`,
              'tile style-tile',
              `data-id="${id}"`,
            )
          })
          .join('')
        return `<section class="index-group"><h2><span>${format(i + 1)}</span>${esc(loc(title))}</h2><div class="style-grid">${tiles}</div></section>`
      })
      .join('') || emptyState()
  syncURL()
}
function filter() {
  if (!filters.component.length) linked = false
  $('#library h1').textContent =
    directory === 'components'
      ? t('Component index', '组件目录')
      : directory
        ? t('Style index', '风格目录')
        : linked
          ? t('Sources', '组件来源')
          : kind
            ? t(...types[kind])
            : t('Library', '图库')
  if (!lookup) {
    if (!directory) refreshTags(null, false)
    libraryStatus()
    syncURL()
    return
  }
  if (directory) return renderDirectory()
  const result = lookup.search(query.value, filters, kind, linked)
  matches = result.matches
  keywordTags = result.keywordTags
  const count = matches.length
  const noun = kind === 'skills' ? 'resource' : 'example'
  $('#count').textContent = t(
    `${count.toLocaleString('en-US')} ${noun}${count === 1 ? '' : 's'}`,
    count.toLocaleString('zh-CN') + (kind === 'skills' ? ' 项资源' : ' 个案例'),
  )
  refreshTags(result.counts, result.convertible)
  $('#grid').classList.toggle('gallery-front', matches.length === catalog.styles.length)
  showing = 0
  $('#grid').replaceChildren()
  more()
  if (!matches.length) $('#grid').innerHTML = emptyState()
  syncURL()
}

function selectedComponents(a) {
  if (!listView || directory) return []
  const terms = keywordTags.filter(({ key }) => key === 'component').map(({ id }) => id)
  return [...new Set([...filters.component, ...terms])].filter((id) =>
    linked ? !!a.component_links?.[id] : a.components?.includes(id),
  )
}
function tileMeta(a, component) {
  const caption = isBase(a) ? label('family', a.families[0]) : t(...types[a.category])
  const trait =
    a.layouts?.find((key) => filters.layout.includes(key)) ||
    a.layouts?.find((key) => key !== 'grid')
  const context = component ? label('component', component) : trait && label('layout', trait)
  const parts = [caption, context].filter((v) => v && v !== name(a))
  return parts.length ? `<small>${esc(parts.join(' · '))}</small>` : ''
}
function exampleTile(a) {
  if (!a.category)
    return `<a class="skill" href="${esc(a.url)}" target="_blank" rel="noopener"><strong>${esc(a.name)} ${icon('arrow')}</strong><span>${esc(loc(a.summary))}</span></a>`
  const components = selectedComponents(a)
  const preview = btn(
    'detail',
    specimen(a, false, a.sample.component ? components[0] : '', lang) +
      `<strong><span>${esc(name(a))}</span>${icon('arrow')}</strong>` +
      tileMeta(a, linked ? '' : components[0]),
    'tile',
    `data-id="${a.id}"`,
  )
  if (!linked || !components.length) return preview
  const sources = components.map((id) => {
    const href = componentURL(a, id)
    const kind = href.startsWith('https://github.com/')
      ? t('Code', '代码')
      : href.startsWith('https://kzhrknt.github.io/')
        ? t('Example', '示例')
        : t('Source', '来源')
    return link(href, kind + ' · ' + label('component', id))
  })
  return `<div class="source-tile">${preview}<div class="component-links">${sources.join('')}</div></div>`
}
function more() {
  const page = matches.slice(showing, showing + 30)
  $('#grid').insertAdjacentHTML('beforeend', page.map(exampleTile).join(''))
  showing += page.length
  $('#more').hidden = showing >= matches.length
  $('#more').textContent = t('Show more', '加载更多')
}
function clearFilters() {
  pendingRecord = pendingDemo = ''
  linked = false
  query.value = ''
  indexGroup = kind = ''
  filters = readFilters(catalog, new URLSearchParams())
}
function goToIndex(index, family = '', keyword = '', demo = '') {
  if (active) closeRecord()
  history.replaceState({ scroll: window.scrollY }, '', location.href)
  history.pushState(null, '', location.href)
  directory = index || ''
  comparison = index === 'components' ? family : index ? demo : ''
  clearFilters()
  if (!index && demo) {
    filters.component = [demo]
    linked = true
  }
  if (!index && family) filters.family = [family]
  query.value = keyword
  switchView(true)
}
function setFacet(key, value) {
  pendingRecord = pendingDemo = ''
  if (key === 'kind') {
    kind = value
    if (kind === 'skills' || kind.endsWith('_layer'))
      filters = readFilters(catalog, new URLSearchParams())
    filterBar()
    $('#kind').focus({ preventScroll: true })
  } else {
    const old = filters[key]
    filters[key] = !value
      ? []
      : old.includes(value)
        ? old.filter((id) => id !== value)
        : [...old, value]
  }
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
function modeBar(action, selectedMode, chooseStyle = false) {
  const modes = chooseStyle
    ? {
        '': t('Curated', '精选搭配'),
        glass: label('family', 'glass'),
        minimal: label('family', 'minimal'),
      }
    : {
        '': t('Sample', '样本'),
        composer: t('Prompt input', '输入框'),
        tables: t('Table', '表格'),
        dialog: t('Dialog', '弹窗'),
      }
  const prompt = chooseStyle ? t('More styles', '更多风格') : t('More components', '更多组件')
  const legend = chooseStyle ? t('Preview style', '预览风格') : t('Compare components', '组件对比')
  const terms = Object.entries(chooseStyle ? catalog.families : catalog.components)
  const groups = Object.entries(chooseStyle ? catalog.style_groups : catalog.component_groups).map(
    ([group, title]) => {
      const fields = terms.filter(([, item]) => item.group === group)
      return (
        `<optgroup label="${esc(loc(title))}">` +
        fields
          .map(
            ([id, item]) =>
              `<option value="${id}" ${selectedMode === id ? 'selected' : ''}>${esc(loc(item))}</option>`,
          )
          .join('') +
        '</optgroup>'
      )
    },
  )
  return (
    `<div class="modes" role="group" aria-label="${legend}">` +
    Object.entries(modes)
      .map(([id, title]) =>
        btn(action, title, '', `aria-pressed="${id === selectedMode}" data-id="${id}"`),
      )
      .join('') +
    `<label class="study-options"><span aria-hidden="true">${prompt} ${icon('down')}</span>
     <select class="study-picker ${selectedMode ? 'active' : ''}" aria-label="${prompt}">
      <option value="" disabled ${selectedMode ? '' : 'selected'}>${prompt}</option>${groups.join('')}</select></label></div>`
  )
}
function showStudy(bar, id) {
  for (const button of bar.querySelectorAll('button'))
    button.setAttribute('aria-pressed', String(button.dataset.id === id))
  const picker = bar.querySelector('select')
  picker.value = id
  picker.classList.toggle('active', !!id)
  if (bar.closest('#compare')) {
    comparison = id
    pendingRecord = pendingDemo = ''
    if (directory === 'components') libraryTheme()
    filter()
    return
  }
  modal.dataset.example = id
  $('.visual .frame').outerHTML = specimen(active, true, id, lang)
  $('.visual > small').textContent = id
    ? t('Atlas · Component study', 'Atlas · 组件演绎')
    : describe(active)
  showGuidance()
  syncURL()
}
function showGuidance() {
  const host = $('.info .guidance')
  const id = modal.dataset.example || active.sample.component
  const component = catalog.components[id]
  host.hidden = !component
  if (!component) return
  const attr = `data-id="${id}"`
  // A local study can use any component. Only a documented pairing gets a direct link.
  const source = componentURL(active, id)
  const lookupLink = source
    ? link(source, t('View source', '查看原件'))
    : btn('linkedList', t('Find sources', '查看组件来源') + icon('next'), '', attr)
  host.innerHTML =
    `<strong>${esc(loc(component))}</strong>` +
    (component.definition ? `<p>${esc(loc(component.definition))}</p>` : '') +
    `<div class="component-links">${btn('compareStyles', t('Compare styles', '对比风格'), '', attr)}${lookupLink}</div>`
}
function componentURL(a, key) {
  const url = a.component_links?.[key]
  if (!url?.startsWith('#')) return url
  return a.previews.find((p) => p.url.includes('kzhrknt.github.io/')).url + url
}
function openRecord(a, mode) {
  active = a
  layers = {}
  modal.dataset.example = isBase(a) ? (mode ?? selectedComponents(a)[0] ?? '') : ''
  renderRecord(a)
  modal.showModal()
  modal.scrollTop = 0
  syncURL()
}
function renderRecord(a) {
  const example = modal.dataset.example
  const guidance = catalog.families[a.families[0]]?.guidance
  const tags = []
  for (const key of facetKeys) {
    const items = values(a, key)
    if (!items.length) continue
    const renderTag = (id) => {
      const title = esc(label(key, id))
      const url = key === 'component' && componentURL(a, id)
      if (url) return link(url, label(key, id))
      return btn('related', title, '', `data-key="${key}" data-id="${id}"`)
    }
    let content = items.map(renderTag).join('')
    if (key === 'component' && items.length > 6) {
      // Put the user's selection first even if the system has dozens of controls.
      const first = [...new Set([...selectedComponents(a), ...items])].slice(0, 6)
      const remaining = items.filter((id) => !first.includes(id))
      const sections = Object.entries(catalog.component_groups)
        .map(([group, title]) => {
          const links = remaining
            .filter((id) => catalog.components[id].group === group)
            .map(renderTag)
          return links.length
            ? `<h4>${esc(loc(title))}</h4><div class="tags">${links.join('')}</div>`
            : ''
        })
        .join('')
      content =
        first.map(renderTag).join('') +
        `<details class="all-components"><summary>${t('More components', '更多组件')} (${remaining.length})</summary>${sections}</details>`
    }
    tags.push(
      `<div class="tag-row"><dt>${t(...facetLabels[key])}</dt><dd class="tags">${content}</dd></div>`,
    )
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
    `<article class="record"><div class="visual">${isBase(a) ? modeBar('example', example) : ''}${specimen(a, true, example, lang)}<small>${example ? t('Atlas · Component study', 'Atlas · 组件演绎') : describe(a)}</small>${a.sample.motion ? btn('replay', t('Replay', '重新播放'), 'pill') : ''}</div>
    <div class="info"><h2 id="record-title">${esc(name(a))}</h2>
    <section class="guidance" hidden></section>
    <p>${esc(list(a.visual_cues))}</p>
    ${
      guidance
        ? `<p><strong>${t('Style tip', '风格要点')}</strong> · ${esc(loc(guidance))}</p>
      ${btn('browseFamily', t('See all components in this style', '看这个风格的全部组件') + icon('next'), 'text browse-family')}`
        : ''
    }
    <p><strong>${t('Best for', '适用场景')}</strong> · ${esc(list(a.best_for))}</p>
    ${tags.length ? '<dl class="record-tags">' + tags.join('') + '</dl>' : ''}
    <h3>${t('Design prompt', '设计提示词')}</h3>${mixer}
    <div class="actions">${copyButton()}${btn('apply', t('Apply to library', '应用到图库'), 'pill')}</div>
    ${previews.length ? '<h3>' + t('Original previews', '原始预览') + '</h3><div class="tags">' + previews.join('') + '</div>' : ''}
    <h3>${t('Design specs & resources', '规范与资源')}</h3>
    <div class="tags">${resources.join('')}</div></div></article>`
  languageButton($('.record-language'))
  showGuidance()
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
      ...(isBase(entry)
        ? [
            facetKeys
              .filter((key) => key !== 'component')
              .flatMap((key) => values(entry, key).map((id) => label(key, id)))
              .join(' · '),
          ]
        : []),
      list(entry.visual_cues),
      ...(catalog.families[entry.families?.[0]]?.guidance
        ? [loc(catalog.families[entry.families[0]].guidance)]
        : []),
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
  const chosen = active && modal.dataset.example
  const target = chosen || a.sample.component || selectedComponents(a)[0]
  if (target) {
    const label = loc(catalog.components[target])
    lines.push('', t('Component focus · ', '优先设计 · ') + label)
    const guidance = catalog.components[target].definition
    if (guidance) lines.push(loc(guidance))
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
  const share = b.dataset.action === 'share'
  const text = share ? location.href : brief(active || cards[selected])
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
    if (share) {
      window.prompt(t('Copy this link', '复制此链接'), text)
      return
    }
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
  query.addEventListener('input', () => {
    pendingRecord = pendingDemo = ''
    filter()
  })
  $('#filters').onchange = (e) => {
    if (e.target.id === 'group') {
      pendingRecord = pendingDemo = ''
      indexGroup = e.target.value
      for (const group of document.querySelectorAll('.group-link'))
        group.setAttribute('aria-pressed', String(group.dataset.id === indexGroup))
      e.target.classList.toggle('active', !!indexGroup)
      filter()
      return
    }
    if (e.target.matches('select,input[type=checkbox]'))
      setFacet(e.target.dataset.key || e.target.id, e.target.value)
  }
  $('#filters').oninput = (e) => {
    if (e.target.classList.contains('find-tag')) findTag(e.target)
  }
  const reposition = () => {
    const menu = $('.facet[open]')
    if (menu) placeMenu(menu)
  }
  document.fonts?.addEventListener('loadingdone', reposition)
  window.addEventListener('resize', () => {
    if (lookup || loadFailed) upgradeNeighbors()
    reposition()
  })
  document.addEventListener('focusin', (e) => {
    if (!e.target.closest('.facet')) closeMenus()
  })
  $('#compare').onchange = (e) => showStudy(e.target.closest('.modes'), e.target.value)
  modal.onchange = (e) => {
    if (e.target.matches('.study-picker'))
      return showStudy(e.target.closest('.modes'), e.target.value)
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
      if ($('.facet[open]')) {
        e.preventDefault()
        closeMenus(true)
      } else if (e.target === query && query.value) {
        e.preventDefault()
        query.value = ''
        filter()
      } else switchView(false)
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
    if (!e.target.closest('.facet')) closeMenus()
    const b = e.target.closest('[data-action]')
    if (!b) return
    const { action, id, index } = b.dataset
    if (action === 'home') {
      e.preventDefault()
      clearFilters()
      directory = ''
      selected = 0
      theme = null
      switchView(false)
    }
    if (action === 'deck') switchView(false)
    if (action === 'library') {
      if (listView && directory) goToIndex(false)
      else switchView(true)
    }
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
        while (!directory && showing < loaded && showing < matches.length) more()
      } else flip(selected)
      if (active) {
        const offset = modal.scrollTop
        const expanded = $('.all-components')?.open
        renderRecord(active)
        if (expanded) $('.all-components').open = true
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
    if (action === 'retry') {
      loadLibrary()
      filter()
    }
    if (action === 'retryPreview') loadPreviews()
    if (action === 'share') copy(b)
    if (action === 'directory') goToIndex('styles')
    if (action === 'browseFamily') goToIndex('components', active.families[0])
    if (action === 'components') goToIndex('components', filters.family[0] || theme?.families[0])
    if (action === 'chooseComponent') openRecord(byId.get(b.dataset.style), id)
    if (action === 'compareStyles') goToIndex('styles', '', '', id)
    if (action === 'linkedList') goToIndex(false, '', '', id)
    if (action === 'linked') {
      linked = !linked
      filter()
      $('#selection .has-source').focus({ preventScroll: true })
    }
    if (action === 'examples') goToIndex(false)
    if (action === 'searchExamples') goToIndex(false, '', query.value)
    if (action === 'chooseFamily') {
      if (comparison) openRecord(byId.get(catalog.families[id].example), comparison)
      else goToIndex(false, id)
    }
    if (action === 'group') {
      pendingRecord = pendingDemo = ''
      indexGroup = id
      $('#group').value = id
      $('#group').classList.toggle('active', !!id)
      for (const group of document.querySelectorAll('.group-link'))
        group.setAttribute('aria-pressed', String(group === b))
      filter()
    }
    if (action === 'done') closeMenus(true)
    if (action === 'tagSearch') {
      for (const { key, id } of keywordTags) {
        if (key === 'kind') kind = id
        else filters[key] = [id]
      }
      query.value = ''
      filterBar()
      filter()
      $('#selection .remove')?.focus({ preventScroll: true })
    }
    if (action === 'remove' || action === 'unselect') {
      setFacet(b.dataset.key, b.dataset.key === 'kind' ? '' : id)
      if (action === 'unselect')
        b.closest('details').querySelector('summary').focus({ preventScroll: true })
      else query.focus({ preventScroll: true })
    }
    if (action === 'reset') {
      clearFilters()
      filterBar()
      filter()
    }
    if (action === 'resetTheme') {
      theme = null
      pendingTheme = ''
      if (directory === 'components') comparison = ''
      libraryTheme()
      filterBar()
      filter()
    }
    if (action === 'related') {
      closeRecord()
      if (!listView || directory) clearFilters()
      directory = ''
      filters[b.dataset.key] = [id]
      switchView(true)
    }
    if (action === 'apply') {
      const a = active
      closeRecord()
      theme = a
      if (!listView) switchView(true)
      else {
        if (directory === 'components') comparison = a.families[0] || ''
        libraryTheme()
        filterBar()
        filter()
        window.scrollTo(0, 0)
      }
    }
    if (action === 'example' || action === 'compare') showStudy(b.parentElement, id)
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
function restore() {
  if (active) {
    modal.close()
    active = undefined
    layers = {}
  }
  param = new URLSearchParams(location.search)
  lang = param.get('lang') === 'zh' ? 'zh' : 'en'
  const index = cards.findIndex((a) => a.id === param.get('style'))
  const record = lookup ? byId.get(param.get('style')) : cards[index]
  theme = lookup ? byId.get(param.get('theme')) : cards.find((a) => a.id === param.get('theme'))
  selected = Math.max(0, index)
  query.value = param.get('q') || ''
  const view = param.get('view')
  directory = ['styles', 'components'].includes(view) ? view : ''
  const requested = param.get('demo') === 'chat' ? 'composer' : param.get('demo')
  const demo = Object.hasOwn(catalog.components, requested) ? requested : ''
  pendingRecord = !lookup && !record ? param.get('style') || '' : ''
  pendingTheme = !lookup && !theme ? param.get('theme') || '' : ''
  pendingDemo = pendingRecord ? demo : ''
  comparison =
    directory === 'components'
      ? Object.hasOwn(catalog.families, param.get('family'))
        ? param.get('family')
        : ''
      : directory
        ? demo
        : ''
  indexGroup =
    directory && Object.hasOwn(indexGroups(), param.get('group')) ? param.get('group') : ''
  kind = !directory && Object.hasOwn(types, param.get('type')) ? param.get('type') : ''
  if (!kind && !directory && param.get('family') === 'kinetic') kind = 'motion_layer'
  filters = readFilters(
    catalog,
    directory || kind === 'skills' || kind.endsWith('_layer') ? new URLSearchParams() : param,
  )
  linked = filters.component.length > 0 && param.get('linked') === '1'
  switchView(
    !!(
      directory ||
      param.get('view') === 'library' ||
      facetKeys.some((k) => filters[k].length) ||
      kind ||
      query.value ||
      theme ||
      pendingTheme ||
      pendingRecord ||
      (record && index < 0)
    ),
  )
  if (record && (listView || param.get('view') === 'detail')) openRecord(record, demo || undefined)
}
function libraryStatus() {
  $('#more').hidden = true
  $('#count').textContent = loadFailed ? '' : t('Loading…', '正在加载…')
  const grid = $('#grid')
  grid.setAttribute('aria-busy', String(!loadFailed))
  const state = (loadFailed ? 'error-' : 'loading-') + lang
  if (grid.dataset.state === state) return
  grid.dataset.state = state
  const file = t('catalog.md', 'catalog.zh-CN.md')
  grid.innerHTML = loadFailed
    ? `<div class="empty" role="alert">${t("Couldn't load the library.", '图库加载失败。')}
        ${btn('retry', t('Try again', '重新加载'), 'pill primary')}
        ${link('https://github.com/starvingarc/agent-ui-atlas/blob/main/docs/' + file, t('Browse on GitHub', '在 GitHub 浏览目录'))}</div>`
    : '<div class="loading-tile" aria-hidden="true"></div>'.repeat(6)
}

// The featured records all use image samples. Component studies and the full
// gallery share a renderer, loaded separately so neither can block the deck.
function specimen(a, detail, example, language) {
  if (renderSample) return renderSample(a, detail, example, language)
  if (!example && a.sample.asset)
    return `<div class="frame" aria-hidden="true">${imageSample(a.sample.asset, detail)}</div>`
  if (!previewFailed) loadPreviews()
  const status = !previewFailed
    ? t('Loading preview…', '正在加载预览…')
    : detail
      ? btn('retryPreview', t('Reload preview', '重新加载预览'), 'pill')
      : t('Preview unavailable', '预览暂时无法加载')
  return `<div class="frame pending-sample" data-sample="${a.id}" data-example="${example || ''}" data-detail="${detail ? '1' : ''}">${status}</div>`
}
function refreshPreviews() {
  $('#retry-previews').hidden = !previewFailed
  // Replace only previews still on screen, leaving the query, menus and focus intact.
  for (const frame of document.querySelectorAll('.pending-sample')) {
    const { sample, detail, example } = frame.dataset
    frame.outerHTML = specimen(byId.get(sample), !!detail, example, lang)
  }
}
async function loadPreviews() {
  if (renderSample || loadingPreviews) return
  loadingPreviews = true
  const retry = previewFailed
  previewFailed = false
  if (retry) refreshPreviews()
  const sheets = []
  let timer
  try {
    const styles = ['samples.css?v=6', 'components.css?v=6'].map(
      (href) =>
        new Promise((resolve, reject) => {
          const sheet = document.createElement('link')
          Object.assign(sheet, { rel: 'stylesheet', href, onload: resolve, onerror: reject })
          sheets.push(sheet)
          document.head.append(sheet)
        }),
    )
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(reject, 30000)
    })
    const src = './samples.js?v=6' + (retry ? '&retry=' + Date.now() : '')
    const [module] = await Promise.race([Promise.all([import(src), ...styles]), timeout])
    renderSample = module.specimen
  } catch {
    for (const sheet of sheets) sheet.remove()
    previewFailed = true
  } finally {
    clearTimeout(timer)
    loadingPreviews = false
  }
  refreshPreviews()
}
async function loadLibrary() {
  if (loading || lookup) return
  loading = true
  const retry = loadFailed
  loadFailed = false
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 30000)
  try {
    const response = await fetch('atlas.json?v=6', {
      signal: controller.signal,
      priority: listView ? 'high' : 'low',
      cache: retry ? 'reload' : 'default',
    })
    if (!response.ok) throw new Error('Library HTTP ' + response.status)
    const full = await response.json()
    const search = await createSearch(full)
    byId = new Map(full.styles.map((a) => [a.id, a]))
    catalog = full
    lookup = search
  } catch {
    loadFailed = true
    if (listView) libraryStatus()
    return
  } finally {
    clearTimeout(timer)
    loading = false
    upgradeNeighbors()
  }
  // Do not restore the entry URL here. The user may have changed language,
  // cards, filters, or even views while the catalog was in flight.
  $('#grid').removeAttribute('aria-busy')
  delete $('#grid').dataset.state
  finishFilters()
  if (active) showGuidance()
  if (!listView) return
  if (pendingTheme) {
    theme = byId.get(pendingTheme)
    pendingTheme = ''
    filterBar()
  }
  libraryTheme()
  const record = byId.get(pendingRecord)
  const demo = pendingDemo
  pendingTheme = pendingRecord = pendingDemo = ''
  filter()
  if (record) openRecord(record, demo || undefined)
}

function start() {
  catalog = JSON.parse($('#featured').textContent)
  byId = new Map(catalog.styles.map((a) => [a.id, a]))
  cards = catalog.deck.map((id) => byId.get(id))
  document.addEventListener('DOMContentLoaded', finishFilters, { once: true })
  bind()
  $('#startup').hidden = true
  $('header').hidden = false
  restore()
  // Let the first frame paint. Opening the library starts the same request immediately.
  if (!listView)
    requestAnimationFrame(() =>
      setTimeout(() => {
        if (!loadFailed) loadLibrary()
      }, 0),
    )
  window.addEventListener('popstate', (event) => {
    restore()
    if (event.state?.scroll) window.scrollTo(0, event.state.scroll)
  })
}

start()
