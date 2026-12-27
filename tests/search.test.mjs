import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, existsSync } from 'node:fs'
import test from 'node:test'
import {
  createSearch,
  facetKeys,
  facets,
  filterParams,
  readFilters,
  values,
} from '../docs/search.js'
import { specimen } from '../docs/samples.js'
import { studies } from '../docs/studies.js'

const docs = new URL('../docs/', import.meta.url)
const catalog = JSON.parse(readFileSync(new URL('atlas.json', docs)))
const byId = new Map(catalog.styles.map((s) => [s.id, s]))
const lookup = await createSearch(catalog)
const filters = (query) => readFilters(catalog, new URLSearchParams(query))
const find = (input = '', query = '', kind = '') => lookup.search(input, filters(query), kind)
const ids = (...args) => find(...args).matches.map((a) => a.id)
const sorted = (...args) => ids(...args).sort()

test('the streamed deck runs as a classic script without a blocking import', () => {
  const html = readFileSync(new URL('index.html', docs), 'utf8')
  const [, entry] = html.match(/<script id="boot">([\s\S]+?)<\/script>/)
  assert.doesNotMatch(entry, /^\s*import\s/m)
  assert.doesNotMatch(entry, /\{\{[\w.]+\}\}/)
  execFileSync(process.execPath, ['--input-type=commonjs', '--check'], { input: entry })
})

test('every term in both languages returns its representative and every style has a directory entry', () => {
  assert.equal(lookup.directory('').length, Object.keys(catalog.families).length)
  for (const [key, family] of Object.entries(catalog.families)) {
    const members = ids('', 'family=' + key)
    assert.equal(members.length, lookup.familyCounts[key])
    assert.equal(members[0], family.example)
    for (const input of [family.en, family.zh, ...family.aliases]) {
      assert.ok(
        lookup.directory(input).some(([id]) => id === key),
        input,
      )
      assert.ok(ids(input).includes(family.example), input)
    }
  }
})

test('filter dimensions only return matching samples, with no dead options', () => {
  for (const key of facetKeys) {
    for (const [id, item] of Object.entries(catalog[facets[key]])) {
      const matches = find('', key + '=' + id).matches
      assert.ok(matches.length, id)
      assert.ok(
        matches.every((a) => values(a, key).includes(id)),
        key + ' ' + id,
      )
      for (const title of [item.en, item.zh]) {
        const found = new Set(ids(title))
        assert.ok(
          matches.every((a) => found.has(a.id)),
          title,
        )
      }
    }
  }
})

test('union within a filter, intersection between filters and counts that permit adding alternatives', () => {
  const query = 'family=glass,soft&tone=dark'
  const { matches, counts } = find('', query)
  const expected = catalog.styles.filter(
    (s) => s.tone === 'dark' && s.families.some((id) => ['glass', 'soft'].includes(id)),
  )
  assert.deepEqual(matches.map((a) => a.id).sort(), expected.map((a) => a.id).sort())
  assert.equal(counts.family.minimal, ids('', 'tone=dark&family=minimal').length)
  assert.equal(counts.tone.light, ids('', 'family=glass,soft&tone=light').length)
  assert.deepEqual(ids('', query + '&component=composer'), ['aurora-glass'])
  assert.deepEqual(ids('no-such-style', query), [])
  assert.equal(ids('', 'family=glass', 'skills').length, 0)
  assert.ok(ids('glass', '', 'skills').every((id) => !byId.has(id)))
  assert.ok(ids('', '', 'agent').every((id) => byId.get(id).agent_ui))
})

test('multi-value URLs, old links, invalid keys and share link round trips', () => {
  const state = filters(
    'family=soft&family=glass,soft,x&tone=dark&component=tools&component=approval&layout=grid&trait=mono',
  )
  assert.deepEqual(state.family, ['soft', 'glass'])
  assert.deepEqual(state.component, ['tools', 'approval'])
  assert.deepEqual(filters(filterParams(state)), state)
  assert.deepEqual(filters('family=dark,grid,data'), filters('tone=dark&layout=grid,data'))
  assert.deepEqual(filters('family=__proto__&tone=constructor&trait=unknown'), filters(''))
})

test('keyword search distinguishes professional near-neighbours and joins Chinese labels', () => {
  for (const [input, representative] of [
    ['Brutalism', 'functional-brutalism'],
    ['Neubrutalism', 'neo-brutalism'],
    ['新拟物', 'neumorphism'],
    ['Swiss Style', 'swiss-international-style'],
    ['毛玻璃', 'liquid-glass'],
    ['AI Elements', 'ai-elements'],
    ['模型选择器', 'ai-elements'],
    ['Liquid Glass', 'liquid-glass'],
  ])
    assert.equal(ids(input)[0], representative, input)
  const bento = sorted('', 'family=glass&tone=dark&layout=bento')
  assert.deepEqual(bento, ['glass-agent-panel', 'glassmorphism-bento'])
  for (const input of ['深色玻璃Bento', 'dark glass Bento', '玻璃拟态 × 暗色 × Bento'])
    assert.deepEqual(sorted(input), bento, input)
  assert.deepEqual(sorted('暗色表格'), sorted('', 'tone=dark&component=tables'))
  assert.deepEqual(sorted('极简对话输入框'), sorted('', 'family=minimal&component=composer'))
  assert.ok(!ids('AI').includes('airbnb'))
})

test('all custom UI studies render, have local images and have distinct IDs in cards and dialogs', () => {
  const seen = new Set()
  for (const [id, render] of Object.entries(studies)) {
    const entry = byId.get(id)
    assert.ok(entry?.sample.layout, id)
    assert.equal(typeof render, 'function')
    for (const detail of [false, true]) {
      const html = specimen(entry, detail)
      assert.match(html, /class="scene"/)
      assert.doesNotMatch(html, /undefined|NaN/)
      for (const [, key] of html.matchAll(/ id="([^"]+)"/g)) {
        assert.ok(!seen.has(key), key)
        seen.add(key)
      }
      for (const [, key] of html.matchAll(/url\(#([^)]+)\)/g))
        assert.ok(html.includes('id="' + key + '"'), key)
      for (const [, src] of html.matchAll(/href="([^"]+)"/g))
        assert.ok(existsSync(new URL(src, docs)), src)
    }
  }
  for (const entry of catalog.styles) {
    assert.match(specimen(entry), /class="frame"/)
    if (entry.families.length)
      for (const control of ['chat', 'tables', 'buttons']) {
        assert.doesNotMatch(specimen(entry, true, control), /undefined|NaN/, entry.id)
      }
  }
})

test('recognized phrases convert to tags losslessly, preserving the difference between AND and OR', () => {
  for (const term of [
    '深色玻璃拟态Bento',
    '新拟态',
    '暗色模式',
    '高对比度',
    '深色极简风格',
    '模型选择器组件',
    '织物',
    'Agent UI',
    '智能体界面工具调用',
  ]) {
    const result = find(term)
    assert.ok(result.convertible, term)
    const selected = new URLSearchParams()
    let type = ''
    for (const { key, id } of result.keywordTags) {
      if (key === 'kind') type = id
      else selected.set(key, id)
    }
    assert.deepEqual(sorted(term), sorted('', selected, type), term)
  }
  assert.equal(find('留白 衬线字体').convertible, false)
  for (const term of ['', '极简主义 玻璃拟态', 'AI Elements', 'unknown', 'acme', 'airbnb'])
    assert.ok(!find(term).convertible, term)
  assert.deepEqual(sorted('智能体界面'), sorted('', '', 'agent'))
  assert.deepEqual(sorted('留白'), sorted('', 'trait=space'))
})

test('agent scenes keep their role in both languages and can show their linked controls', () => {
  const samples = {
    'agents-starter': 'orb',
    'browser-use-ui': 'browser',
    'claude-code': 'checkpoint',
    'codex-workspace': 'review',
    comfyui: 'skill',
    'genui-flutter': 'generated',
    'google-adk': 'trace',
    'gpt-researcher': 'sources',
    'langchain-inbox': 'inbox',
    'mcp-inspector': 'prompt-editor',
    'open-artifacts': 'artifacts',
    'open-notebook': 'citations',
    ragflow: 'conditions',
    'voice-agent-openai': 'handoff',
  }
  for (const [id, control] of Object.entries(samples)) {
    const entry = byId.get(id)
    assert.ok(entry.agent_ui && entry.component_links[control], id)
    const zh = specimen(entry, true, '', 'zh')
    const en = specimen(entry, true, '', 'en')
    assert.match(zh, /class="scene"/)
    assert.match(zh, /[\u3400-\u9fff]/)
    assert.doesNotMatch(en, /[\u3400-\u9fff]/)
    assert.ok(specimen(entry, true, control).includes('data-pattern="' + control + '"'), control)
  }
})

test('geometry and scrolling can be filtered independently', () => {
  assert.ok(ids('HStack').includes('metro-interface'))
  assert.ok(!ids('横向滚动').includes('metro-interface'))
  assert.ok(ids('横向滚动').includes('horizontal-gallery'))
  assert.ok(ids('直角').includes('stijl-interface'))
  assert.ok(!ids('硬边投影').includes('stijl-interface'))
  assert.ok(ids('硬边投影').includes('concrete-interface'))
})

test('each component can narrow results to records with its own upstream link', () => {
  for (const id of Object.keys(catalog.components)) {
    const { matches, counts } = lookup.search('', filters('component=' + id), '', true)
    const expected = catalog.styles.filter((a) => a.component_links?.[id])
    assert.ok(expected.length, id)
    assert.equal(lookup.sourceCounts[id], expected.length, id)
    assert.equal(counts.component[id], expected.length, id)
    assert.deepEqual(matches.map((a) => a.id).sort(), expected.map((a) => a.id).sort(), id)
  }
  const { matches } = lookup.search('', filters('component=model,workflow'), '', true)
  const expected = catalog.styles.filter(
    (a) => a.component_links?.model || a.component_links?.workflow,
  )
  const found = matches.map((a) => a.id)
  for (const id of ['ai-elements', 'shadcn-io-ai', 'chatkit', 'flowise'])
    assert.ok(found.includes(id), id)
  assert.deepEqual(found.sort(), expected.map((a) => a.id).sort())
})

test('component groups partition the index and bilingual aliases find their own study', () => {
  const all = Object.keys(catalog.components)
  const group = (q, key = '') => lookup.directory(q, key, 'component').map(([id]) => id)
  assert.deepEqual(group(''), all)
  const grouped = Object.keys(catalog.component_groups).flatMap((g) => group('', g))
  assert.deepEqual(grouped.sort(), [...all].sort())
  for (const [id, item] of Object.entries(catalog.components)) {
    for (const q of [item.en, item.zh, ...item.aliases]) {
      assert.ok(group(q, item.group).includes(id), q + ' → ' + id)
    }
    assert.ok(byId.has(catalog.families[item.family].example), id)
  }
  for (const [q, id] of [
    ['思考链', 'chain'],
    ['tool call', 'tools'],
    ['flow node', 'node'],
    ['MCP', 'connector'],
    ['分裂按钮', 'split-button'],
    ['动态岛', 'island'],
  ])
    assert.ok(group(q).includes(id), q)
  assert.deepEqual(group('分裂按钮', 'charts'), [])
  assert.deepEqual(sorted('深色终端'), sorted('', 'tone=dark&family=terminal'))
})

test('component studies cover both locales and all styles with local illustrations', () => {
  const css = readFileSync(new URL('components.css', docs), 'utf8')
  for (const [key, family] of Object.entries(catalog.families)) {
    assert.ok(css.includes(`[data-family='${key}']`), key)
    const style = byId.get(family.example)
    for (const lang of ['zh', 'en']) {
      const unique = new Set()
      for (const control of Object.keys(catalog.components)) {
        const html = specimen(style, false, control, lang)
        assert.ok(html.includes('data-family="' + key + '"'), key)
        assert.match(html, /class="control\b/)
        assert.doesNotMatch(html, /undefined|NaN|<(?:button|select|input|textarea|a)\b/, control)
        assert.ok(html.includes('data-pattern="' + control + '"'), control)
        const visual = html.replace(/data-pattern="[^"]+"/g, '')
        assert.ok(!unique.has(visual), control)
        unique.add(visual)
      }
    }
  }
  for (const [_, path] of css.matchAll(/url\((samples\/[^)]+)\)/g))
    assert.ok(existsSync(new URL(path, docs)), path)
  for (const control of Object.keys(catalog.components)) {
    for (const [_, path] of specimen(byId.get('liquid-glass'), false, control).matchAll(
      /url\((samples\/[^)]+)\)/g,
    ))
      assert.ok(existsSync(new URL(path, docs)), path)
  }
})

test('the published crosswalk accounts for each source ID and points to live catalog entries', () => {
  const notes = readFileSync(new URL('coverage.md', docs), 'utf8')
  const sections = notes.split(/^### /m).slice(1)
  assert.equal(sections.length, 4)
  let total = 0
  const totals = { Mapped: 0, Related: 0, Outside: 0, Retired: 0 }
  for (const section of sections) {
    const rows = [...section.matchAll(/^\| \x60([^\x60]+)\x60 \| (\w+) · [^|]+ \| (.+) \|$/gm)]
    const expected = Number(section.match(/(\d+) entries/)[1])
    assert.equal(rows.length, expected)
    assert.equal(new Set(rows.map((r) => r[1])).size, expected)
    for (const [, id, kind, links] of rows) {
      totals[Object.hasOwn(totals, kind) ? kind : 'Mapped']++
      if (['Retired', 'Outside'].includes(kind)) {
        assert.equal(links, '—')
        continue
      }
      const targets = [
        ...links.matchAll(/\]\((https:\/\/starvingarc\.github\.io\/agent-ui-atlas\/\?[^)]+)\)/g),
      ]
      assert.ok(targets.length, id)
      for (const [, url] of targets) {
        const params = new URL(url).searchParams
        if (params.has('style')) assert.ok(byId.has(params.get('style')), id)
        else {
          const selected = readFilters(catalog, params)
          const type = params.get('type') || ''
          assert.ok(type || facetKeys.some((k) => selected[k].length), id)
          assert.ok(lookup.search('', selected, type).matches.length, id)
        }
      }
    }
    total += rows.length
  }
  assert.equal(total, 283)
  for (const [key, count] of Object.entries(totals)) {
    const summary = notes.split('\n').find((line) => line.startsWith('| ' + key + ' ·'))
    assert.equal(Number(summary.split('|')[2].trim()), count, key)
  }
})
