// Public URL key → catalog dictionary. The sample tone is single-valued.
export const facets = {
  family: 'families',
  tone: 'tones',
  layout: 'layouts',
  trait: 'traits',
  component: 'components',
}
export const facetKeys = Object.keys(facets)
export const values = (a, key) => (key === 'tone' ? (a.tone ? [a.tone] : []) : a[facets[key]] || [])

export function readFilters(catalog, params) {
  const selected = {}
  const families = params.getAll('family').flatMap((s) => s.split(','))
  for (const key of facetKeys) {
    const options = params.getAll(key).flatMap((s) => s.split(','))
    // Links shared before styles, layouts and tones were separated.
    if (key === 'tone' && families.includes('dark')) options.push('dark')
    if (key === 'layout') options.push(...families.filter((k) => ['data', 'grid'].includes(k)))
    selected[key] = [...new Set(options.filter((id) => Object.hasOwn(catalog[facets[key]], id)))]
  }
  return selected
}
export function filterParams(selected) {
  return Object.fromEntries(facetKeys.map((key) => [key, selected[key].join(',')]))
}

export const norm = (text) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[-_./,，、+×·]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const bilingual = (o) => (typeof o === 'string' ? [o] : [o?.en, o?.zh].flat().filter(Boolean))
export const labelTerms = (item) => [...bilingual(item), ...(item.aliases || [])]
// Keep a phrase such as "neo brutalism" together. Chinese queries can omit
// spaces between known tags. Only split a run if the entire run is recognized.
function tokens(term, glossary) {
  const splitChinese = (word) => {
    if (glossary.has(word) || word.length > 64) return word
    const parts = new Map([[word.length, []]])
    for (let i = word.length - 2; i >= 0; i--) {
      for (const [end, rest] of parts) {
        const candidate = word.slice(i, end)
        if (candidate.length >= 2 && glossary.has(candidate)) {
          parts.set(i, [candidate, ...rest])
          break
        }
      }
    }
    return parts.get(0)?.join(' ') || word
  }
  const words = term
    .replace(/[\u3400-\u9fff]+/g, (s) => ' ' + splitChinese(s) + ' ')
    .trim()
    .split(/\s+/)
  const result = []
  for (let i = 0; i < words.length; ) {
    let end = Math.min(words.length, i + 5)
    while (end > i + 1 && !glossary.has(words.slice(i, end).join(' '))) end--
    const word = words.slice(i, end).join(' ')
    // Avoid matching short acronyms such as AI inside unrelated names.
    const whole = /^[a-z0-9]{2,3}$/.test(word) ? new RegExp('\\b' + word + '\\b') : null
    result.push({ word, tags: glossary.get(word), whole })
    i = end
  }
  return result
}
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
// Open the agent collection with different tasks, not six similar chat screens.
const agentPicks = [
  'agents-starter',
  'codex-workspace',
  'ragflow',
  'gpt-researcher',
  'claude-code',
  'browser-use-ui',
  'google-adk',
  'ai-elements',
  'assistant-ui',
  'ant-design-x',
]
export async function createSearch(catalog) {
  let sliceStart = performance.now()
  const glossary = new Map()
  // The same query should reach the same Agent UI collection in either language.
  for (const term of ['agent ui', 'agentic ui', 'ai agent ui', '智能体界面', '智能体交互界面'])
    glossary.set(term, [{ key: 'kind', id: 'agent' }])
  const familyCounts = {}
  const sourceCounts = Object.fromEntries(Object.keys(catalog.components).map((key) => [key, 0]))
  const terms = {}
  for (const key of facetKeys) {
    terms[key] = {}
    for (const [id, item] of Object.entries(catalog[facets[key]])) {
      const names = [...new Set(labelTerms(item).map(norm))]
      terms[key][id] = names
      if (key === 'family') {
        familyCounts[id] = 0
        terms[key][id].push(...bilingual(catalog.style_groups[item.group]).map(norm))
      } else if (item.group) {
        terms[key][id].push(...bilingual(catalog[key + '_groups'][item.group]).map(norm))
      }
      for (const text of names) {
        if (!glossary.has(text)) glossary.set(text, [])
        glossary.get(text).push({ key, id })
      }
    }
  }
  // Common suffixes can follow a short Chinese name, even mid-query.
  // Never overwrite an explicit label, including a homonym in another facet.
  for (const [term, tags] of [...glossary]) {
    if (!/^[\u3400-\u9fff]{2,9}$/.test(term) || tags.length !== 1) continue
    const suffixes =
      tags[0].key === 'family' ? ['风格', '风'] : tags[0].key === 'component' ? ['组件'] : []
    for (const suffix of suffixes)
      if (!term.endsWith(suffix) && !glossary.has(term + suffix)) glossary.set(term + suffix, tags)
  }
  const index = new Map()
  for (const a of [...catalog.styles, ...catalog.skills]) {
    // Leave room for input and animation on slower phones while indexing.
    if (index.size % 32 === 0 && performance.now() - sliceStart >= 6) {
      if (globalThis.scheduler?.yield) await globalThis.scheduler.yield()
      else await new Promise((resume) => setTimeout(resume, 0))
      sliceStart = performance.now()
    }
    const names = [a.id, ...bilingual(a.name)].map(norm)
    const aliases = bilingual(a.aliases).map(norm)
    for (const key of Object.keys(a.component_links || {})) sourceCounts[key]++
    const fields = [
      ...names,
      ...aliases,
      ...bilingual(a.visual_cues),
      ...bilingual(a.best_for),
      ...(a.keywords || []),
      ...bilingual(a.summary),
      ...bilingual(a.roles),
      a.agent_ui ? 'agent ui 智能体界面' : '',
    ]
    for (const key of facetKeys) {
      for (const id of values(a, key)) {
        fields.push(...terms[key][id])
        if (key === 'family') familyCounts[id]++
      }
    }
    const p = priority.indexOf(a.id)
    const order = p >= 0 ? p : a.agent_ui ? 40 : a.category === 'brand' ? 80 : 60
    index.set(a, { names, aliases, text: norm(fields.join(' ')), order })
  }

  const directoryTerms = { family: new Map(), component: new Map() }
  const entries = new Map(catalog.styles.map((a) => [a.id, index.get(a)]))
  for (const key of Object.keys(directoryTerms))
    for (const [id, item] of Object.entries(catalog[facets[key]])) {
      const example = entries.get(item.example)
      const words = [...terms[key][id], ...bilingual(item.definition)]
      if (example) words.push(...example.names, ...example.aliases)
      directoryTerms[key].set(id, norm(words.join(' ')))
    }
  function search(input, selected, kind = '', linked = false) {
    const term = norm(input)
    const words = tokens(term, glossary)
    const exact = glossary.get(term)
    const agentCollection = kind === 'agent' || exact?.some(({ key }) => key === 'kind')
    const useTags = kind !== 'skills' && !kind.endsWith('_layer')
    const keywordTags = useTags ? words.flatMap(({ tags }) => (tags?.length === 1 ? tags : [])) : []
    const selectedKeys = facetKeys.filter((key) => selected[key].length)
    const counts = Object.fromEntries(facetKeys.map((key) => [key, {}]))
    const matches = []
    const representatives = new Set(selected.family.map((id) => catalog.families[id].example))
    for (const { key, id } of exact || []) {
      if (key === 'family') representatives.add(catalog.families[id].example)
    }
    const score = new Map()
    for (const a of kind === 'skills' ? catalog.skills : catalog.styles) {
      if (kind && kind !== 'skills' && !(kind === 'agent' ? a.agent_ui : a.category === kind))
        continue
      const { names, aliases, text, order } = index.get(a)
      const pick = agentCollection ? agentPicks.indexOf(a.id) : -1
      const named = term && (names.includes(term) || aliases.includes(term))
      if (
        term &&
        !named &&
        !words.every(({ word, tags, whole }) =>
          tags && useTags
            ? tags.some(({ key, id }) =>
                key === 'kind' ? a.agent_ui : values(a, key).includes(id),
              )
            : whole
              ? whole.test(text)
              : text.includes(word),
        )
      )
        continue
      // Ignore the option's own dimension in its count. This keeps other
      // choices available when the user adds a second style to an OR group.
      const matchesFacet = (key, id) =>
        linked && key === 'component' ? !!a.component_links?.[id] : values(a, key).includes(id)
      const missed = selectedKeys.filter(
        (key) => !selected[key].some((id) => matchesFacet(key, id)),
      )
      if (missed.length > 1) continue
      for (const key of missed.length ? missed : facetKeys) {
        for (const id of values(a, key)) {
          if (linked && key === 'component' && !a.component_links?.[id]) continue
          counts[key][id] = (counts[key][id] || 0) + 1
        }
      }
      if (missed.length) continue
      const focused =
        selected.component.some((id) => a.component_links?.[id]) ||
        keywordTags.some(({ key, id }) => key === 'component' && a.component_links?.[id])
      const rank =
        named && !exact
          ? -1400
          : representatives.has(a.id)
            ? -1200
            : named
              ? -1000
              : term && names.some((s) => s.startsWith(term))
                ? -500
                : focused
                  ? -200
                  : pick >= 0
                    ? pick - agentPicks.length
                    : order
      matches.push(a)
      score.set(a, rank)
    }
    matches.sort((a, b) => score.get(a) - score.get(b))
    // A multi-word search is AND. Turning two terms in one column into
    // multi-select would instead mean OR. Only offer lossless conversions.
    const convertible =
      matches.length > 0 &&
      keywordTags.length === words.length &&
      new Set(keywordTags.map(({ key }) => key)).size === keywordTags.length &&
      keywordTags.every(({ key, id }) =>
        key === 'kind'
          ? !kind && matches.every((a) => a.agent_ui)
          : !selected[key].length && matches.every((a) => values(a, key).includes(id)),
      )
    return { matches, counts, keywordTags, convertible }
  }

  function directory(input, group = '', facet = 'family') {
    const term = norm(input)
    const keys = glossary
      .get(term)
      ?.filter((r) => r.key === facet)
      .map((r) => r.id)
    const words = term.split(' ')
    return Object.entries(catalog[facets[facet]]).filter(([id, item]) => {
      if (group && item.group !== group) return false
      if (!term) return true
      if (keys?.length) return keys.includes(id)
      return words.every((word) => directoryTerms[facet].get(id).includes(word))
    })
  }
  return { search, directory, familyCounts, sourceCounts }
}
