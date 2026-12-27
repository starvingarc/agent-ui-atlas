// Static component studies share the active style's typography, material and
// control geometry. They contain no buttons, inputs or focusable descendants.
const glyphs = {
  check: 'M4 12l5 5L20 6',
  plus: 'M5 12h14M12 5v14',
  close: 'M5 5l14 14M19 5 5 19',
  chevron: 'm6 10 6 6 6-6',
  back: 'm14 6-6 6 6 6',
  next: 'm10 6 6 6-6 6',
  find: 'M18 10a8 8 0 1 0-16 0 8 8 0 1 0 16 0M16 16l6 6',
  repeat: 'M19 9a8 8 0 1 0 0 7M19 4v6h-6',
  copy: 'M8 8h12v13H8zM4 15V4h11',
  file: 'M5 2h10l5 5v15H5ZM14 3v5h5M9 12h7M9 16h6',
  folder: 'M2 5h8l3 3h9v12H2Z',
  clock: 'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0M12 7v6l4 1',
  doc: 'M4 4h16v16H4ZM8 9h8M8 14h5',
  upload: 'M12 16V2m-6 6 6-6 6 6M3 16v5h18v-5',
  terminal: 'm4 5 6 6-6 6m8 1h8',
  tool: 'M22 6l-5 4-3-3 4-5a6 6 0 0 0-8 8L2 18l4 4 8-8a6 6 0 0 0 8-8Z',
  chat: 'M3 3h18v14H9l-6 5zM8 9h8',
  link: 'M8 12h8M9 7H7a5 5 0 0 0 0 10h2M15 7h2a5 5 0 0 1 0 10h-2',
  star: 'M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2Z',
  mic: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10a7 7 0 0 0 14 0M12 17v5',
  sound: 'M3 10h4l6-6v16l-6-6H3zM16 9q3 3 0 6M19 6q6 6 0 12',
  play: 'M6 3l14 9-14 9Z',
  pause: 'M8 5v14M16 5v14',
  calendar: 'M3 5h18v16H3ZM3 10h18M8 3v4M16 3v4',
  down: 'M12 4v13l-4-4m4 4 4-4M4 20h16',
  window: 'M2 4h20v16H2ZM2 10h20M6 7h.3M9 7h.3',
  top: 'M12 20V4l-7 7m7-7 7 7',
  warn: 'M12 2 1 21h22zM12 9v5m0 3v.5',
  branch: 'M6 2v20M6 7q0 5 6 5t6-5V2m-3 4 3-4 3 4',
  code: 'm7 6-5 6 5 6m10-12 5 6-5 6M14 4l-4 16',
  layers: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  box: 'm3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10',
  camera: 'M2 6h13v12H2zM15 10l7-4v12l-7-4',
  clip: 'M12 9l-5 5a3 3 0 0 0 4 4l9-9a5 5 0 0 0-7-7L3 12a6 6 0 0 0 9 9l8-8',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  globe: 'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M2 12h20M12 2a17 17 0 0 0 0 20 17 17 0 0 0 0-20Z',
  pencil: 'M3 21l5-1L21 7q2-2-4-5L4 15ZM14 5l5 5',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.2M3 12h.2M3 18h.2',
  hang: 'M2 16v-4Q12 4 22 12v4h-5l-1-3H8l-1 3Z',
  muted: 'M3 3l18 18M9 5a3 3 0 0 1 6 0v5M9 10v1a3 3 0 0 0 4 3M5 10a7 7 0 0 0 11 6M12 17v5M19 10v2',
  upvote: 'M6 11l5-5 1-4q4 0 3 7h6l-2 11H6ZM2 11h4v9H2Z',
}
const icon = (k) =>
  `<svg class="part-icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${glyphs[k]}"/></svg>`
const container = (cls, ...fragments) => `<div class="part-${cls}">${fragments.join('')}</div>`
const line = (...v) => container('line', ...v)
const row = (...v) => container('split', ...v)
const stack = (...v) => container('stack', ...v)
const center = (...v) => container('center', ...v)
const cell = (...v) => container('cell', ...v)
const text = (s) => `<span>${s}</span>`
const title = (s) => `<b class="part-title">${s}</b>`
const strong = (s) => `<b>${s}</b>`
const mono = (s) => `<span class="part-mono">${s}</span>`
const hint = (s) => `<span class="part-note">${s}</span>`
const action = (s) => `<b class="cta">${s}</b>`
const avatar = (s) => container('avatar', s)
const items = (total, fn) => Array.from({ length: total }, (_, i) => fn(i)).join('')
const meter = (value, slider = false) =>
  `<div class="part-meter ${slider ? 'part-slider' : ''}"><i style="width:${value}%"></i></div>`
const art = (id = 'minimalism') =>
  `<div class="part-img" style="background-image:url(samples/art-${id}.webp)"></div>`
const wave = () =>
  container(
    'wave',
    items(
      43,
      (i) =>
        `<i style="height:${16 + Math.round(78 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.19)))}%"></i>`,
    ),
  )
const wire = (pending) =>
  `<svg class="part-link" viewBox="0 0 120 44" fill="currentColor">
    <circle cx="6" cy="36" r="5"/><circle cx="114" cy="8" r="5"/>
    <path d="M6 36C72 36 50 8 100 8m-8-6 8 6-8 6" stroke="currentColor" stroke-width="2.5"
       stroke-dasharray="${pending ? '5 3' : 'none'}" fill="none"/>
  </svg>`
const spinner = '<i class="part-spinner"></i>'
const hr = '<div class="part-rule"></div>'
const next = icon('next')
const ok = icon('check')
const close = icon('close')
const expand = icon('chevron')
const file = icon('file')
const star = icon('star')
const confirm = (s) => line(ok, text(s))
const dots = '<span class="part-dots">•••</span>'

// Compose a meaningful state of each control at the same scale. Strings are
// local literals only. Every title and instruction has a Chinese counterpart.
export function pattern(mode, t) {
  const me = t('You', '你')
  const run = t('Run', '运行')
  const active = t('Active', '在线')
  const review = t('Review', '审核')
  const draft = t('Draft', '草稿')
  const saved = t('Saved', '已保存')
  const workspace = t('Workspace', '工作区')
  const activity = t('Activity', '动态')
  const overview = t('Overview', '概览')
  const search = t('Search', '搜索')
  const name = t('Name', '姓名')
  const add = t('Add', '添加')
  const edit = t('Edit', '编辑')
  const share = t('Share', '分享')
  const create = t('Create project', '新建项目')
  const cancel = t('Cancel', '取消')
  const save = t('Save', '保存')
  const nextPage = t('Next', '下一步')
  const email = t('Email', '电子邮箱')
  const day = t('Tue, 12 May', '5 月 12 日 周二')
  const wip = t('In progress', '进行中')
  const done = t('Done', '已完成')
  const lineItem = (k, label, right) => row(line(icon(k), text(label)), right || next)
  let content,
    kind = ''
  switch (mode) {
    // Conversation
    case 'composer':
      kind = 'wide'
      content = row(
        line(icon('clip'), text(t('Ask anything…', '今天想做点什么？'))),
        avatar(icon('arrow')),
      )
      break
    case 'messages':
      kind = 'bare'
      content = stack(
        line(avatar(star), container('reply', t('How can I help?', '你好！我可以帮你做什么？'))),
        container(
          'me',
          line(action(t('Summarize this article', '帮我总结这篇文章')), avatar(t('You', '你'))),
        ),
        line(avatar(star), container('reply', dots)),
      )
      break
    case 'thread':
      content = stack(
        row(strong(t('Project chat', '项目对话')), icon('plus')),
        hr,
        line(avatar('JL'), text(t('Ready for review?', '可以审核了吗？'))),
        line(avatar(star), text(t('Here’s the latest draft.', '可以，这是最新的草稿。'))),
      )
      break
    case 'suggestions':
      kind = 'bare'
      content = stack(
        line(star, title(t('Try a prompt', '你可以试试'))),
        container(
          'ideas',
          container('reply', line(file, t('Summarize', '总结文档'))),
          container('reply', line(icon('globe'), t('Translate', '翻译内容'))),
          container('reply', line(icon('list'), t('Outline', '生成大纲'))),
          container('reply', line(icon('pencil'), t('Rewrite', '润色改写'))),
        ),
      )
      break
    case 'welcome':
      content = center(
        avatar(star),
        title(t('Welcome back, Jo', '欢迎回来，乔')),
        text(t('Where should we begin?', '今天从哪里开始？')),
        action(t('Start a conversation', '开始新对话')),
      )
      break
    case 'attachments':
      kind = 'wide'
      content = row(
        icon('clip'),
        cell(line(file, t('Brief.pdf', '简报.pdf'), close)),
        cell(line(art('watercolor'), t('Art.jpg', '图.jpg'), close)),
        avatar(icon('arrow')),
      )
      break
    case 'branches':
      kind = 'bare'
      content = stack(
        line(container('reply', line(icon('branch'), strong(t('Main thread', '主对话'))))),
        container(
          'branch',
          stack(
            container('reply', row(t('A · Refine the plan', '分支 1 · 优化方案'), avatar(ok))),
            container(
              'reply',
              row(t('B · New direction', '分支 2 · 其他思路'), container('choice-off')),
            ),
          ),
        ),
      )
      break
    case 'citations':
      kind = 'bare'
      content = stack(
        container(
          'reply',
          stack(
            line(text(t('The trail opens in May.', '这条步道五月开放。')), action('[1]')),
            line(text(t('Allow four hours.', '建议预留四小时。')), action('[2]')),
          ),
        ),
        row(
          container('reply', line('[1]', t('Map', '地图'), '↗')),
          container('reply', line('[2]', t('Guide', '指南'), '↗')),
        ),
      )
      break
    case 'sources':
      kind = 'bare'
      content = stack(
        line(icon('layers'), title(t('Sources', '参考来源'))),
        cell(lineItem('file', t('Design guide.pdf', '设计指南.pdf'), '↗')),
        cell(lineItem('globe', t('Field notes', '实地笔记'), '↗')),
      )
      break
    case 'response-actions':
      content = stack(
        line(star, title(t('Draft ready', '草稿已完成'))),
        text(t('I updated the project brief.', '已更新项目简报。')),
        hr,
        row(line(icon('copy'), icon('upvote'), icon('repeat'), icon('down')), line(share, next)),
      )
      break
    case 'model':
      content = stack(
        row(title(t('Choose a model', '选择模型')), expand),
        hr,
        row(line(star, strong('Nova Pro')), action(ok)),
        row(line(icon('terminal'), text('Nova Code')), hint(t('Coding', '编程'))),
        row(line(icon('box'), text('Nova Mini')), hint(t('Fast', '快速'))),
      )
      break
    case 'context':
      content = stack(
        row(title(t('Context usage', '上下文用量')), mono('64%')),
        meter(64),
        row(hint(t('Tokens used', '已用词元')), mono('82k / 128k')),
        hr,
        lineItem('layers', t('Manage context', '管理上下文')),
      )
      break
    // Agent runs
    case 'reasoning':
      content = stack(
        row(line(star, title(t('Analysis steps', '分析步骤'))), hint('6s')),
        hr,
        confirm(t('Grouped 12 documents', '已归类 12 份文档')),
        confirm(t('Compared the findings', '已对比研究结果')),
        line(spinner, text(t('Preparing the summary', '正在整理摘要'))),
      )
      break
    case 'tools':
      content = stack(
        row(line(icon('tool'), strong(t('Tool call', '工具调用'))), action(t('Success', '成功'))),
        cell(mono('search("tokens.css")')),
        row(hint(t('3 matches', '3 个匹配项')), line(mono('0.2s'), expand)),
      )
      break
    case 'approval':
      content = stack(
        line(icon('tool'), title(t('Allow this action?', '允许此操作？'))),
        text(t('Save the draft to your workspace.', '将草稿保存到你的工作区。')),
        cell(line(file, mono('brief.md'))),
        row(text(t('Deny', '拒绝')), action(t('Allow once', '允许一次'))),
      )
      break
    case 'artifacts':
      content = stack(
        row(line(icon('doc'), strong(t('Project brief', '项目简报'))), dots),
        cell(
          stack(
            title(t('Design notes', '设计笔记')),
            hint(t('Version 3  ·  4 pages', '第 3 版  ·  4 页')),
          ),
        ),
        row(hint(saved), action(t('Open panel', '打开面板'))),
      )
      break
    case 'workflow':
      kind = 'wide'
      content = stack(
        row(title(t('Workflow', '工作流')), action(line(icon('play'), run))),
        hr,
        container(
          'flow',
          cell(line(file, t('Read', '读取'))),
          next,
          cell(line(star, t('Group', '归类'))),
          next,
          cell(line(ok, t('Save', '保存'))),
        ),
      )
      break
    case 'plan':
      content = stack(
        row(title(t('Task plan', '任务计划')), mono('1 / 3')),
        hr,
        confirm(t('Read the brief', '阅读简报')),
        line(spinner, t('Outline the report', '编写报告提纲')),
        line(text('○'), t('Check sources', '核对来源')),
      )
      break
    case 'queue':
      content = stack(
        row(title(t('Run queue', '任务队列')), icon('pause')),
        hr,
        row(line(spinner, text(t('Index notes', '索引笔记'))), mono('68%')),
        row(line(icon('clock'), text(t('Export files', '导出文件'))), hint(t('Queued', '等待中'))),
      )
      break
    case 'task':
      content = stack(
        row(line(spinner, strong(t('Organizing files', '正在整理文件'))), hint(wip)),
        meter(75),
        row(mono('18 / 24'), action(t('Pause', '暂停'))),
      )
      break
    case 'checkpoint':
      content = stack(
        line(icon('clock'), title(t('Checkpoint', '检查点'))),
        cell(row(line(file, 'theme.css'), hint('14:32'))),
        row(text(t('3 files changed', '已更改 3 个文件')), action(t('Restore', '恢复'))),
      )
      break
    case 'agent':
      content = stack(
        row(
          line(avatar(icon('code')), title(t('Code reviewer', '代码审核员'))),
          hint('●  ' + active),
        ),
        hr,
        text(t('Checks changes before merge.', '合并前检查代码变更。')),
        line(cell(t('Files', '文件')), cell(t('Tests', '测试')), action(run)),
      )
      break
    case 'subagent':
      content = stack(
        row(line(icon('branch'), strong(t('Lead agent', '主智能体'))), mono('2 / 2')),
        hr,
        row(line('└', avatar('R'), t('Researcher', '调研员')), ok),
        row(line('└', avatar('W'), t('Writer', '撰稿人')), spinner),
      )
      break
    case 'question':
      content = stack(
        row(title(t('Which audience?', '目标读者是谁？')), hint('1 / 3')),
        cell(row(t('Customers', '客户'), ok)),
        row(t('Internal team', '内部团队'), text('○')),
        row(hint(t('Skip', '跳过')), action(nextPage)),
      )
      break
    // Code and files
    case 'code':
      content = stack(
        row(line(icon('code'), mono('TypeScript')), icon('copy')),
        hr,
        mono('const tone = "dark"'),
        mono('export const theme = { tone }'),
      )
      break
    case 'terminal':
      content = stack(
        row(line(icon('terminal'), strong(t('Terminal', '终端'))), dots),
        hr,
        mono('$ npm run build'),
        mono('✓ ' + t('Built in 1.2s', '构建完成 · 1.2 秒')),
        mono('$ ▌'),
      )
      break
    case 'diff':
      content = stack(
        row(line(file, mono('theme.css')), mono('+1   −1')),
        hr,
        container('del', mono('−   gap: 8px')),
        container('ins', mono('+   gap: 16px')),
      )
      break
    case 'file-tree':
      content = stack(
        line(icon('folder'), strong('src'), expand),
        container(
          'indent',
          stack(
            line(file, mono('index.html')),
            line(star, mono('theme.css')),
            line(file, mono('app.js')),
          ),
        ),
      )
      break
    case 'sandbox':
      content = stack(
        row(line(icon('terminal'), mono('main.js')), action(line(icon('play'), run))),
        mono('console.log(6 * 7)'),
        hr,
        line(hint(t('Output', '输出')), mono('42')),
      )
      break
    case 'preview':
      content = stack(
        row(line(icon('window'), mono('localhost')), icon('repeat')),
        hr,
        line(art('minimalism'), stack(title('Studio 08'), hint(t('New collection', '新系列')))),
      )
      break
    case 'tests':
      content = stack(
        row(title(t('Test results', '测试结果')), action('24 / 24')),
        hr,
        row(confirm('search.test.js'), mono('56 ms')),
        row(confirm('ui.test.js'), mono('94 ms')),
      )
      break
    case 'markdown':
      content = stack(
        row(mono('notes.md'), hint(t('Preview', '预览'))),
        hr,
        title(t('Release notes', '版本说明')),
        line('•', strong(t('New', '新增')), text(t('Search by tag', '按标签搜索'))),
        line('•', text(t('Faster loading', '更快的加载速度'))),
      )
      break
    case 'diagram':
      content = center(
        cell(strong(t('Request', '请求'))),
        text('↙　　　↘'),
        line(action(t('Cache', '缓存')), cell(t('Fetch', '获取'))),
      )
      break
    // Voice and media
    case 'voice':
      content = center(
        avatar(icon('mic')),
        title(t('Listening…', '正在聆听…')),
        line(icon('sound'), action(t('End call', '结束通话')), icon('pause')),
      )
      break
    case 'waveform':
      content = stack(
        row(line(icon('mic'), strong(t('Voice memo', '语音备忘'))), mono('00:14')),
        wave(),
        meter(42),
      )
      break
    case 'transcript':
      content = stack(
        row(title(t('Transcript', '转写记录')), icon('copy')),
        hr,
        line(mono('0:03'), strong(me), t('Ready?', '准备好了吗？')),
        line(mono('0:05'), strong('Jo'), t('Let’s start.', '开始吧。')),
      )
      break
    case 'audio':
      content = stack(
        line(art('watercolor'), stack(title(t('Tidal shift', '潮汐')), text('Sora · 02:47'))),
        row(icon('back'), action(icon('pause')), meter(38), icon('next'), icon('sound')),
      )
      break
    case 'persona':
      content = stack(
        title(t('Choose a voice', '选择声音')),
        hr,
        row(line(avatar('A'), strong('Aya'), hint(t('Warm', '温暖'))), action(icon('play'))),
        row(line(avatar('L'), strong('Lou'), hint(t('Calm', '沉静'))), icon('play')),
      )
      break
    case 'image':
      content = stack(
        container('picture', art('architecture-and-interior-visualization')),
        row(strong('Studio.webp'), line(hint('1600 × 900'), icon('down'))),
      )
      break
    // Forms and controls
    case 'forms':
      content = stack(
        row(title(t('Join the studio', '加入工作室')), close),
        hr,
        row(hint(name), text('Jo Lin')),
        row(hint(email), mono('jo@example.org')),
        row(text(cancel), action(t('Join', '加入'))),
      )
      break
    case 'buttons':
      content = stack(
        title(t('Project actions', '项目操作')),
        hr,
        row(action(line(icon('plus'), create)), cell(line(icon('upload'), share)), dots),
      )
      break
    case 'input':
      content = stack(
        strong(email),
        cell(row(mono('jo@example.org'), ok)),
        hint(t('We’ll send a sign-in link.', '登录链接将发送到此地址。')),
      )
      break
    case 'textarea':
      content = stack(
        strong(t('Description', '项目简介')),
        cell(
          stack(
            text(t('An atlas of visual styles.', '一部视觉风格图鉴。')),
            row(hint(t('Markdown supported', '支持 Markdown')), mono('24 / 240')),
          ),
        ),
      )
      break
    case 'checkbox':
      content = stack(
        title(t('Include in export', '导出内容')),
        hr,
        line(action(ok), t('Images', '图片')),
        line(action(ok), t('Typography', '排版')),
        line(container('square'), t('Source files', '源文件')),
      )
      break
    case 'radio':
      content = stack(
        title(t('Canvas size', '画布尺寸')),
        hr,
        line(container('choice-on'), t('Landscape', '横版'), hint('16 : 9')),
        line(container('choice-off'), t('Portrait', '竖版'), hint('3 : 4')),
      )
      break
    case 'switch':
      content = stack(
        title(t('Notifications', '通知')),
        hr,
        row(t('Mentions', '提及我的消息'), container('switch-on')),
        row(t('Weekly digest', '每周摘要'), container('switch-off')),
      )
      break
    case 'select':
      content = stack(
        strong(t('Language', '语言')),
        cell(row('English', expand)),
        row('English', ok),
        text('简体中文'),
      )
      break
    case 'combobox':
      content = stack(
        cell(row(line(icon('find'), mono('to▏')), close)),
        hint(t('Cities', '城市')),
        row(strong('Tokyo'), hint('JP')),
        row(text('Toronto'), hint('CA')),
      )
      break
    case 'slider':
      content = stack(
        row(title(t('Opacity', '不透明度')), mono('68%')),
        meter(68, true),
        row(hint('0%'), hint('100%')),
      )
      break
    case 'date':
      content = stack(
        row(title(t('Date range', '日期范围')), icon('calendar')),
        cell(row(t('May 12', '5 月 12 日'), ' → ', t('May 15', '5 月 15 日'))),
        row(hint(t('4 days', '4 天')), action(t('Apply', '应用'))),
      )
      break
    case 'calendar':
      content = stack(
        row(icon('back'), title(t('May 2026', '2026 年 5 月')), next),
        container(
          'days',
          t('MTWTFSS', '一二三四五六日').split('').map(hint).join(''),
          items(14, (i) => (i === 8 ? action('12') : text(String(i + 4)))),
        ),
      )
      break
    case 'upload':
      content = stack(
        container('drop', center(icon('upload'), strong(t('Drop files here', '拖放文件至此')))),
        row(line(file, 'draft.pdf'), ok),
      )
      break
    case 'otp':
      content = center(
        title(t('Verification code', '验证码')),
        line(...'8234'.split('').map((i) => cell(mono(i))), cell(mono('│')), cell(mono('–'))),
        hint(t('Resend in 25s', '25 秒后重新发送')),
      )
      break
    case 'color':
      content = stack(
        row(title(t('Accent color', '强调色')), mono('#5058FF')),
        container('palette'),
        container('spectrum'),
      )
      break
    // Navigation and commands
    case 'navigation':
      kind = 'wide'
      content = row(
        line(star, strong('Forma')),
        text(overview),
        text(t('Work', '作品')),
        action(t('Contact', '联系')),
      )
      break
    case 'sidebar':
      kind = 'side'
      content = stack(
        row(line(icon('layers'), strong(workspace)), expand),
        hr,
        action(line(icon('box'), t('Projects', '项目'))),
        line(icon('clock'), activity),
      )
      break
    case 'command':
      content = stack(
        row(line(icon('find'), hint(t('Type a command…', '输入命令…'))), mono('esc')),
        hr,
        row(line(icon('plus'), create), mono('⌘ N')),
        row(line(icon('file'), t('Open file', '打开文件')), mono('⌘ O')),
      )
      break
    case 'tabs':
      content = stack(
        line(action(overview), text(activity), text(t('Files', '文件'))),
        hr,
        row(title(t('Projects', '项目')), strong('12')),
        meter(56),
      )
      break
    case 'breadcrumbs':
      kind = 'wide'
      content = stack(
        line(
          icon('folder'),
          workspace,
          next,
          t('Design', '设计'),
          next,
          strong(t('Logos', '标志')),
        ),
        hr,
        row(hint(t('8 items', '8 个项目')), dots),
      )
      break
    case 'pagination':
      content = stack(
        row(title(t('Results', '结果')), hint('11–20 / 80')),
        hr,
        row(icon('back'), text('1'), action('2'), text('3'), dots, text('8'), next),
      )
      break
    case 'menu':
      kind = 'narrow'
      content = stack(
        lineItem('doc', edit, mono('E')),
        lineItem('copy', t('Duplicate', '创建副本'), mono('D')),
        hr,
        lineItem('link', share),
      )
      break
    case 'steps':
      content = stack(
        row(
          line(avatar(ok), t('Details', '详情')),
          next,
          line(avatar('2'), review),
          next,
          text('3'),
        ),
        hr,
        row(hint(t('Step 2 of 3', '第 2 步，共 3 步')), action(nextPage)),
      )
      break
    // Information display
    case 'cards':
      content = row(
        container('thumb', art('minimalism')),
        stack(
          hint(t('Collection 01', '系列 01')),
          title(t('Porcelain', '白瓷')),
          action(t('View item', '查看物品')),
        ),
      )
      break
    case 'charts':
      content = stack(
        row(title('2,480'), action('↗ 18%')),
        container(
          'bars',
          [36, 44, 32, 52, 50, 72, 64, 91, 78, 100]
            .map((h) => `<i style="height:${h}%"></i>`)
            .join(''),
        ),
        row(hint('01'), hint(t('Daily visits', '每日访问量')), hint('10')),
      )
      break
    case 'typography':
      content = stack(
        row(title('Aa  123'), hint(t('Display', '展示字体'))),
        hr,
        strong(t('Design for reading', '为阅读而设计')),
        text(t('Give each line room to breathe.', '为每一行文字留出空间。')),
      )
      break
    case 'layout':
      content = container(
        'wire',
        items(5, (i) => cell(mono('0' + (i + 1)))),
      )
      break
    case 'list':
      content = stack(
        row(title(t('Recent files', '最近文件')), dots),
        hr,
        lineItem('file', 'Brief.pdf', hint(day)),
        lineItem('file', 'Notes.md', hint(t('Yesterday', '昨天'))),
      )
      break
    case 'tree':
      content = stack(
        line(expand, icon('folder'), strong(workspace)),
        container(
          'indent',
          stack(
            line(expand, icon('layers'), t('Pages', '页面')),
            line('└', icon('doc'), overview),
            line(next, icon('folder'), t('Assets', '素材')),
          ),
        ),
      )
      break
    case 'timeline':
      content = stack(
        row(title(activity), hint(day)),
        hr,
        line(mono('14:28'), avatar(ok), t('Published', '已发布')),
        line(mono('12:15'), avatar(file), t('Draft saved', '已保存草稿')),
      )
      break
    case 'accordion':
      content = stack(
        row(strong(t('Can I export?', '如何导出？')), text('−')),
        hint(t('Open the File menu and choose Export.', '打开文件菜单，选择导出。')),
        hr,
        row(strong(t('Which formats?', '支持哪些格式？')), icon('plus')),
      )
      break
    case 'carousel':
      content = stack(
        container('strip', art('minimalism'), art('watercolor'), art('cinematic-film-still')),
        row(icon('back'), mono('02 / 03'), next),
      )
      break
    case 'badge':
      content = row(
        line(icon('chat'), title(t('Inbox', '收件箱')), action('12')),
        hint(t('Unread', '未读')),
      )
      break
    case 'tag':
      content = stack(
        row(strong(t('Tags', '标签')), add + ' +'),
        line(cell(line('UI', close)), cell(line('Web', close)), cell(line('UX', close))),
      )
      break
    case 'avatar':
      content = stack(
        title(t('Collaborators', '协作者')),
        hr,
        row(line(...['JO', 'LI', 'AK', '+2'].map(avatar)), action(t('Invite', '邀请'))),
      )
      break
    case 'empty':
      content = center(
        icon('folder'),
        title(t('No projects yet', '暂无项目')),
        hint(t('Start with a blank canvas.', '从空白画布开始。')),
        action(line(icon('plus'), create)),
      )
      break
    case 'kanban':
      kind = 'wide'
      content = container(
        'board',
        ...[draft, review, done].map((status, i) =>
          stack(
            strong(status),
            cell(stack(text(['UI', 'API', 'UX'][i]), avatar(['JL', 'AK', 'JP'][i]))),
          ),
        ),
      )
      break
    case 'gantt':
      content = stack(
        row(title(t('Schedule', '项目排期')), hint(t('May', '5 月'))),
        hr,
        container(
          'schedule',
          ...[draft, review, t('Launch', '发布')].map((s, i) =>
            line(text(s), `<i style="margin-left:${i * 24}%"></i>`),
          ),
        ),
      )
      break
    // Overlays and feedback
    case 'drawer':
      kind = 'drawer'
      content = stack(
        row(title(t('Filters', '筛选')), close),
        hr,
        row(t('Owner', '所有者'), expand),
        row(t('Status', '状态'), expand),
        action(t('Apply', '应用')),
      )
      break
    case 'popover':
      kind = 'narrow'
      content = stack(
        line(avatar('JL'), strong('Jo Lin')),
        hint(t('Product designer', '产品设计师')),
        hr,
        action(line(icon('chat'), t('Message', '发送消息'))),
      )
      break
    case 'tooltip':
      kind = 'bare'
      content = center(
        action(line(t('Copy link', '复制链接'), mono('⌘ C'))),
        container('reply', icon('link')),
      )
      break
    case 'toast':
      content = row(
        line(ok, strong(t('Changes saved', '修改已保存'))),
        line(t('Undo', '撤销'), close),
      )
      break
    case 'alert':
      content = stack(
        row(line(icon('warn'), strong(t('Connection lost', '连接已断开'))), close),
        text(t('Your draft is saved on this device.', '草稿已保存在此设备。')),
        line(action(t('Retry', '重试'))),
      )
      break
    case 'progress':
      content = stack(
        row(line(icon('upload'), strong(t('Uploading', '正在上传'))), mono('72%')),
        meter(72),
        row(hint('18 MB / 25 MB'), close),
      )
      break
    case 'skeleton':
      content = stack(
        container('skeleton', '<i></i><i></i><i></i>'),
        hr,
        container('skeleton', '<i></i><i></i><i></i>'),
      )
      break
    case 'spinner':
      kind = 'narrow'
      content = center(spinner, strong(t('Loading results…', '正在加载结果…')))
      break
    // Conversation history and message-level actions
    case 'session-list':
      content = stack(
        row(strong(t('Recent chats', '最近对话')), icon('plus')),
        cell(lineItem('chat', t('Coastal routes', '沿海路线'), mono('09:41'))),
        lineItem('chat', t('Trip budget', '出行预算'), hint(t('Yesterday', '昨天'))),
        lineItem('chat', t('New ideas', '新想法'), avatar('2')),
      )
      break
    case 'chat-search':
      content = stack(
        cell(row(line(icon('find'), t('Itinerary', '行程')), close)),
        row(strong(t('Hokkaido trip', '北海道旅行')), hint('06/28')),
        line(
          t('Your', '这是你的'),
          strong(t('itinerary', '行程')),
          t('for day two…', '第二天安排…'),
        ),
        row(hint(t('Match 1 of 3', '第 1 / 3 处匹配')), line(icon('back'), next)),
      )
      break
    case 'edit':
      content = stack(
        cell(line(t('Summarize in three lines', '用三行概括全文'), mono('│'))),
        hint(t('Later replies will branch here.', '后续回复将从这里分支。')),
        container('me', line(cancel, action(t('Send edit', '发送修改')))),
      )
      break
    case 'regenerate':
      content = stack(
        line(icon('repeat'), title(t('Try again', '重新生成'))),
        hr,
        row(text(t('Keep the same model', '保留当前模型')), ok),
        row(text(t('Change the tone', '更换语气')), next),
      )
      break
    case 'stop':
      content = stack(
        line(star, strong(t('Drafting a response…', '正在起草回复…'))),
        meter(59),
        row(hint(t('Keep partial text', '保留已生成的文字')), action(line('■', t('Stop', '停止')))),
      )
      break
    case 'feedback':
      content = center(
        title(t('Was this helpful?', '回复有帮助吗？')),
        line(cell(icon('upvote')), action(t('Needs work', '需改进'))),
        line(hint(t('Missing detail', '缺少细节')), '·', hint(t('Incorrect', '内容有误'))),
      )
      break
    case 'share-chat':
      content = stack(
        row(title(t('Share this chat', '分享对话')), close),
        line(icon('link'), text(t('Anyone with the link', '持有链接者')), expand),
        hr,
        row(
          hint(t('Read only', '仅可阅读')),
          action(line(icon('copy'), t('Copy link', '复制链接'))),
        ),
      )
      break
    case 'mentions':
      content = stack(
        line(t('Ask', '询问'), strong('@jo'), mono('│')),
        hr,
        cell(row(line(avatar('JL'), 'Jo Lin'), hint(t('Person', '人员')))),
        lineItem('folder', 'Journal', hint(t('Folder', '文件夹'))),
      )
      break
    case 'slash':
      content = stack(
        mono('/re▏'),
        hr,
        row(action('/review'), hint(t('Review changes', '评审更改'))),
        row(mono('/reset'), hint(t('Clear context', '清空上下文'))),
      )
      break
    case 'selection':
      content = center(
        cell(line(star, strong(t('Rewrite', '改写')), icon('copy'), icon('link'), dots)),
        line(
          t('The', '这座'),
          container('mark', t('old lighthouse', '老灯塔')),
          t('still stands.', '依然矗立。'),
        ),
        hint(t('2 words selected', '已选中 3 个字')),
      )
      break
    case 'jump':
      kind = 'bare'
      content = center(
        container('reply', t('Let’s compare two routes.', '比较一下这两条路线吧。')),
        dots,
        action(line('↓', t('3 new replies', '3 条新回复'))),
      )
      break
    case 'message-scroll':
      content = container(
        'scroller',
        stack(
          center(hint(t('Load older messages', '加载更早的消息'))),
          line(star, t('The map is ready.', '地图已生成。')),
          container('me', action(t('Add the stations.', '加上车站。'))),
          line(spinner, hint(t('Updating…', '正在更新…'))),
        ),
      )
      break
    case 'open-chat':
      content = stack(
        row(title(t('Continue in…', '继续对话…')), close),
        hr,
        lineItem('chat', 'ChatGPT'),
        lineItem('star', 'Claude'),
        lineItem('copy', t('Copy prompt', '复制提示词')),
      )
      break
    case 'assistant-dialog':
      kind = 'drawer'
      content = stack(
        row(line(star, strong(t('Assistant', '助手'))), close),
        t('Need a hand?', '需要帮忙吗？'),
        cell(row(hint(t('Ask me…', '问我…')), icon('top'))),
      )
      break
    case 'assistant-sidebar':
      kind = 'wide'
      content = container(
        'columns',
        stack(title(t('Notes', '笔记')), hr, hint(t('Chapter 2', '第 2 章')), meter(66)),
        cell(
          stack(
            row(line(star, strong(t('Copilot', '助手'))), close),
            t('3 key points', '3 条要点'),
            action(t('Insert', '插入')),
          ),
        ),
      )
      break
    case 'typewriter':
      content = stack(
        line(star, strong(t('Storyteller', '讲故事的人'))),
        line(mono(t('Once upon a ti', '很久很久以前')), container('caret', '▋')),
        row(hint(t('Writing…', '书写中…')), icon('pause')),
      )
      break
    // Agent runs, tools and decisions
    case 'chain':
      content = stack(
        row(title(t('Activity log', '执行记录')), mono('02 / 03')),
        lineItem('check', t('Found 6 articles', '找到 6 篇文章'), icon('link')),
        lineItem('check', t('Checked dates', '核对日期'), icon('calendar')),
        line(spinner, t('Writing summary', '撰写摘要')),
      )
      break
    case 'generated':
      content = stack(
        line(star, strong(t('I found two trains.', '找到两趟列车。'))),
        row(cell(line(mono('08:20'), hint('¥98'))), action(line(mono('09:00'), '¥75'))),
        row(hint(t('Direct · 42 min', '直达 · 42 分钟')), line(t('Choose', '选择'), next)),
      )
      break
    case 'interrupt':
      content = stack(
        row(line(icon('pause'), strong(t('Waiting for you', '等待你的操作'))), mono('3 / 5')),
        t('Which folder should I use?', '要使用哪个文件夹？'),
        row(cell(line(icon('folder'), 'Atlas', expand)), action(t('Resume', '继续执行'))),
      )
      break
    case 'permissions':
      content = stack(
        line(icon('terminal'), strong(t('File access', '文件权限'))),
        hr,
        line(container('choice-off'), t('Read only', '只读')),
        line(container('choice-on'), t('Ask before edits', '修改前询问')),
        line(container('choice-off'), t('Allow in project', '项目内允许')),
      )
      break
    case 'rollback':
      content = stack(
        row(line(icon('repeat'), title(t('Restore v2?', '恢复到 v2？'))), mono('14:10')),
        line(file, 'index.css', hint('+18  −5')),
        row(t('2 files', '2 个文件'), line(cancel, action(t('Restore', '恢复')))),
      )
      break
    case 'connector':
      content = stack(
        row(title(t('Connections', '连接器')), icon('plus')),
        row(line(avatar('D'), 'Drive'), container('switch-on')),
        row(line(avatar('C'), 'Calendar'), action(t('Connect', '连接'))),
        hint(t('Read events only', '仅读取日程')),
      )
      break
    case 'memory':
      content = stack(
        row(line(icon('layers'), title(t('Memories', '记忆'))), container('switch-on')),
        hr,
        row(text(t('Use short answers', '偏好简短回答')), dots),
        row(hint(t('Saved today', '今天保存')), line(edit, '·', t('Forget', '忘记'))),
      )
      break
    case 'skill':
      content = stack(
        row(title(t('Choose a skill', '选择技能')), icon('find')),
        cell(lineItem('doc', t('Edit a report', '润色报告'), ok)),
        lineItem('code', t('Review a patch', '检查补丁')),
        lineItem('calendar', t('Plan a week', '安排一周')),
      )
      break
    case 'tool-picker':
      content = stack(
        row(line(icon('tool'), strong(t('Tools for this run', '本次运行的工具'))), mono('2 / 3')),
        lineItem('find', t('Web search', '网页搜索'), container('switch-on')),
        lineItem('code', t('Code runner', '代码运行'), container('switch-off')),
        lineItem('file', t('Read files', '读取文件'), container('switch-on')),
      )
      break
    case 'schedule':
      content = stack(
        row(title(t('Weekly report', '每周报告')), container('switch-on')),
        row(
          cell(line(icon('calendar'), t('Mon', '周一'), expand)),
          cell(line(icon('clock'), '09:00')),
        ),
        row(hint('UTC+8'), action(t('Schedule', '设定时间'))),
      )
      break
    case 'trace':
      kind = 'wide'
      content = stack(
        row(line(icon('branch'), strong(t('Trace', '追踪'))), mono('820 ms')),
        container(
          'spans',
          row(mono('run'), '<i></i>'),
          row(mono('└ search'), '<i></i>'),
          row(mono('└ model'), '<i></i>'),
        ),
      )
      break
    case 'evaluation':
      content = stack(
        row(title(t('Accuracy', '准确率')), mono('47 / 50')),
        meter(94),
        row(line(ok, t('47 passed', '47 通过')), line(icon('warn'), t('3 failed', '3 失败'))),
        hr,
        lineItem('doc', t('Inspect failures', '检查失败案例')),
      )
      break
    case 'retrieval':
      content = stack(
        row(title(t('Best matches', '最相关片段')), hint(t('Score', '得分'))),
        row(line(file, 'Guide.pdf', hint('p. 24')), mono('0.96')),
        container('indent', t('“The north trail opens…”', '“北线步道开放于…”')),
        row(line(file, 'Notes.md', hint('§ 7')), mono('0.83')),
      )
      break
    case 'handoff':
      content = stack(
        row(line(avatar('A'), t('Writer', '作者')), '→', line(avatar('B'), t('Editor', '编辑'))),
        hr,
        line(file, t('Draft + 6 notes', '草稿和 6 条笔记')),
        row(hint(t('Keep history', '保留历史')), action(t('Hand off', '移交'))),
      )
      break
    case 'browser':
      kind = 'wide'
      content = stack(
        row(line(dots, mono('atlas.test/map')), icon('pause')),
        container(
          'browser',
          line(
            art('watercolor'),
            stack(strong(t('Island guide', '岛屿指南')), hint(t('3 routes', '3 条路线'))),
          ),
        ),
        row(line(spinner, t('Scrolling…', '滚动中…')), action(t('Take over', '接管'))),
      )
      break
    case 'history':
      content = stack(
        row(title(t('Recent runs', '最近运行')), hint(t('Duration', '耗时'))),
        hr,
        row(line(ok, mono('#208'), hint('11:04')), mono('14.2 s')),
        row(line(icon('warn'), mono('#207'), hint('10:25')), mono('2.4 s')),
        row(line(ok, mono('#206'), hint('10:17')), mono('12.7 s')),
      )
      break
    case 'usage':
      content = stack(
        row(strong(t('Tokens used', '已用词元')), mono('6,400 / 8k')),
        meter(80),
        row(hint(t('Input', '输入')), mono('4,100')),
        row(hint(t('Output', '输出')), mono('2,300')),
      )
      break
    case 'effort':
      content = stack(
        row(line(star, strong(t('Reasoning effort', '推理强度'))), icon('clock')),
        row(t('Low', '低'), action(t('Medium', '中')), t('High', '高')),
        meter(50, true),
        hint(t('Balance time and depth', '平衡时间与深度')),
      )
      break
    case 'tool-result':
      content = stack(
        row(mono('weather.lookup'), line(ok, mono('32 ms'))),
        cell(row(line(t('Osaka', '大阪'), title('24°')), hint(t('Clear', '晴朗')))),
        row(hint(t('Raw output', '原始结果')), expand),
      )
      break
    case 'guardrail':
      content = stack(
        line(icon('warn'), title(t('Private data', '敏感信息'))),
        t('Remove the email to continue.', '移除电子邮箱后继续。'),
        row(mono('a•••@•••'), action(t('Redact', '隐去'))),
      )
      break
    case 'prompt-editor':
      content = stack(
        row(title(t('Instructions', '提示词')), mono('v.04')),
        cell(
          stack(
            t('Summarize the article in', '请用以下语言总结文章'),
            line(action('{{lang}}'), icon('plus')),
          ),
        ),
        row(hint(t('1 variable', '1 个变量')), line(save, next)),
      )
      break
    case 'inspector':
      content = stack(
        row(mono('EVENTS'), line(icon('find'), icon('pause'))),
        hr,
        row(mono('14:02:31'), hint('run.start')),
        cell(row(mono('14:02:32'), strong('tool.call'))),
        row(mono('14:02:33'), hint('tool.result')),
      )
      break
    case 'inbox':
      content = stack(
        row(title(t('Needs review', '待审核')), avatar('3')),
        row(line(icon('tool'), t('Edit 2 files', '修改两份文件')), action(review)),
        hr,
        lineItem('clock', t('Schedule a report', '安排定时报告')),
      )
      break
    // Workflow canvas
    case 'node':
      kind = 'narrow'
      content = container(
        'node',
        stack(
          row(line(icon('code'), strong(t('Extract', '提取'))), dots),
          row(hint(t('Text', '文本')), hint('JSON')),
          hr,
          row(confirm(done), mono('0.4 s')),
        ),
      )
      break
    case 'edge':
      kind = 'wide'
      content = row(cell(line(file, t('Read', '读取'))), wire(false), action(t('Parse', '解析')))
      break
    case 'connection':
      kind = 'wide'
      content = stack(
        row(cell(line(icon('box'), 'A')), wire(true), cell(line(star, 'B'))),
        center(hint(t('Connect text output → prompt', '连接文本输出 → 提示词'))),
      )
      break
    case 'controls':
      kind = 'bare'
      content = container(
        'reply',
        row(cell('−'), mono('120%'), cell(icon('plus')), icon('window'), hr, icon('repeat')),
      )
      break
    case 'minimap':
      kind = 'narrow'
      content = stack(
        row(hint(overview), mono('32%')),
        container('map', '<i></i><i></i><i></i><i></i><i></i><b></b>'),
      )
      break
    case 'panel':
      kind = 'drawer'
      content = stack(
        row(line(icon('layers'), strong(t('Layers', '图层'))), close),
        hr,
        row(t('Inputs', '输入'), mono('03')),
        row(t('Tools', '工具'), mono('11')),
        action(line(icon('plus'), t('Add node', '添加节点'))),
      )
      break
    case 'node-resizer':
      content = center(
        container(
          'resizer',
          '<i></i><i></i><i></i><i></i>',
          line(icon('box'), strong(t('Group', '分组'))),
        ),
        mono('480 × 240'),
      )
      break
    case 'conditions':
      kind = 'wide'
      content = row(
        cell(stack(strong(t('Score ≥ 80?', '分数 ≥ 80？')), hint(t('Condition', '条件')))),
        container('fork', '╭─→<br>╰─→'),
        stack(action(t('Publish', '发布')), cell(t('Else · Review', '否则 · 审核'))),
      )
      break
    case 'loop':
      content = stack(
        row(line(icon('repeat'), title(t('For each file', '遍历文件'))), mono('5 / 8')),
        meter(62.5),
        row(t('On error', '出错时'), cell(line(t('Skip file', '跳过文件'), expand))),
      )
      break
    // Developer interfaces
    case 'commit':
      content = stack(
        row(line(icon('branch'), mono('a4f981e')), icon('copy')),
        title(t('Fix tab order', '修正焦点顺序')),
        row(line(avatar('JL'), 'Jo Lin'), hint(t('2 files', '2 个文件')), mono('+17 −4')),
      )
      break
    case 'stack-trace':
      kind = 'wide'
      content = stack(
        line(icon('warn'), mono('TypeError'), hint('user.id')),
        hr,
        cell(row(mono('getUser()'), mono('api.ts:24'))),
        row(mono('└ render()'), hint('view.tsx:18')),
      )
      break
    case 'env':
      content = stack(
        row(strong(t('Variables', '环境变量')), line(icon('plus'), add)),
        hr,
        row(mono('API_TOKEN'), mono('••••••'), icon('copy')),
        row(mono('REGION'), mono('eu-1'), icon('copy')),
        hint(t('Local workspace', '本地工作区')),
      )
      break
    case 'package':
      content = stack(
        row(line(icon('box'), title('atlas-ui')), dots),
        row(cell(mono('v1.2.0')), '→', action('v1.3.0')),
        row(hint(t('Installed', '已安装')), hint(t('Available', '可更新'))),
      )
      break
    case 'schema':
      content = stack(
        row(line(expand, mono('user')), hint('object')),
        container(
          'indent',
          stack(
            row(mono('id *'), mono('number')),
            row(mono('name *'), mono('string')),
            row(mono('roles'), mono('string[]')),
          ),
        ),
        hint(t('* Required', '* 必填字段')),
      )
      break
    case 'jsx':
      content = stack(
        row(mono('Button.tsx'), icon('code')),
        cell(mono('&lt;Button&gt;OK&lt;/Button&gt;')),
        row(hint(t('Preview', '预览')), action('OK')),
      )
      break
    case 'snippet':
      content = stack(
        row(strong(t('Install', '安装')), line(action('npm'), 'pnpm')),
        hr,
        row(line(icon('terminal'), mono('npm i atlas-ui')), icon('copy')),
      )
      break
    case 'review':
      kind = 'wide'
      content = stack(
        row(mono('index.ts  +24'), hint(t('Open thread', '待解决'))),
        container('ins', mono('+ const max = 12')),
        line(avatar('JL'), t('Use a named constant?', '改成具名常量？')),
        row(hint(t('Reply', '回复')), action(t('Resolve', '标记已解决'))),
      )
      break
    case 'file-card':
      content = row(
        avatar(file),
        stack(strong('Travel.pdf'), hint('PDF · 2.8 MB')),
        action(icon('down')),
      )
      break
    case 'pdf':
      kind = 'wide'
      content = stack(
        row(line(icon('back'), mono('4 / 16'), next), mono('125%'), icon('down')),
        cell(
          row(
            art('field-guide-infographic'),
            stack(title(t('Field guide', '野外指南')), hint(t('04 — Wetlands', '04 — 湿地'))),
          ),
        ),
      )
      break
    // Multimodal inputs and media
    case 'mic':
      content = stack(
        row(line(icon('mic'), strong(t('Microphone', '麦克风'))), expand),
        cell(row(t('Built-in mic', '内置麦克风'), ok)),
        row(t('USB audio', 'USB 音频'), hint(t('External', '外接'))),
        meter(38),
      )
      break
    case 'voice-picker':
      content = stack(
        row(title(t('Choose a voice', '选择音色')), expand),
        row(avatar(icon('play')), strong('Mira'), hint(t('English', '英语')), ok),
        hr,
        row(avatar(icon('play')), strong(t('Yu', '小雨')), hint(t('Mandarin', '普通话')), dots),
      )
      break
    case 'level':
      content = stack(
        row(line(icon('mic'), strong(t('Input', '输入'))), mono('−9 dB')),
        container(
          'vu',
          items(24, () => '<i></i>'),
        ),
        row(mono('−48'), mono('−24'), mono('−12'), mono('0')),
      )
      break
    case 'video':
      content = stack(
        container('movie', art('cinematic-film-still'), avatar(icon('play'))),
        meter(39),
        row(line(icon('pause'), mono('0:43 / 1:50')), line(icon('sound'), icon('window'))),
      )
      break
    case 'camera':
      content = stack(
        row(line(icon('camera'), strong(t('Camera', '摄像头'))), hint(t('Preview only', '仅预览'))),
        row(
          container('lens', art('photography')),
          stack(cell(line('Studio', expand)), hint(t('Video off', '未开启视频'))),
        ),
      )
      break
    case 'call-controls':
      content = center(
        line(avatar('JL'), mono('01:38'), hint(t('Connected', '已接通'))),
        row(
          cell(icon('mic')),
          cell(icon('camera')),
          cell(icon('window')),
          action(line(icon('hang'), t('End', '挂断'))),
        ),
      )
      break
    case 'connection-quality':
      content = stack(
        row(
          line(container('signal', '<i></i><i></i><i></i><i></i>'), title(t('Good', '良好'))),
          mono('42 ms'),
        ),
        hr,
        row(hint(t('Packet loss', '丢包率')), mono('0.3%')),
      )
      break
    case 'prejoin':
      content = row(
        container('thumb', art('photography')),
        stack(
          strong('Jo Lin'),
          line(cell(icon('mic')), cell(icon('camera'))),
          action(t('Join room', '加入会话')),
        ),
      )
      break
    case 'mute':
      kind = 'narrow'
      content = center(
        avatar(icon('muted')),
        strong(t('You’re muted', '已静音')),
        action(t('Unmute', '解除静音')),
      )
      break
    case 'share-screen':
      content = stack(
        line(icon('window'), title(t('Sharing one tab', '正在共享一个标签页'))),
        cell(row(line(icon('doc'), 'Brief.pdf'), mono('02:16'))),
        container('me', action(t('Stop sharing', '停止共享'))),
      )
      break
    case 'orb':
      kind = 'bare'
      content = center(
        container('orb', '<i></i>'),
        strong(t('Listening…', '正在聆听…')),
        line(icon('muted'), dots, icon('hang')),
      )
      break
    case 'image-crop':
      content = stack(
        container('crop', art('photography'), '<i></i>'),
        row(cancel, cell(line('4 : 3', expand)), action(t('Crop', '裁剪'))),
      )
      break
    case 'image-zoom':
      content = stack(
        row(icon('back'), mono('180%'), icon('plus')),
        container('picture', art('watercolor')),
        center(hint('2 / 12')),
      )
      break
    // Form controls
    case 'autocomplete':
      content = stack(
        cell(row(line(icon('find'), 'Ky', hint('oto')), close)),
        row(strong(t('Kyoto', '京都')), hint(t('Japan', '日本'))),
        row(t('Kyiv', '基辅'), hint(t('Ukraine', '乌克兰'))),
      )
      break
    case 'number-input':
      kind = 'narrow'
      content = stack(
        strong(t('Quantity', '数量')),
        cell(row(cell('−'), title('04'), action(icon('plus')))),
        hint(t('1–12 items', '1 至 12 件')),
      )
      break
    case 'password':
      content = stack(
        strong(t('Password', '密码')),
        cell(row(mono('••••••••••'), t('Show', '显示'))),
        hint(t('At least 8 characters', '至少 8 个字符')),
      )
      break
    case 'time':
      kind = 'narrow'
      content = center(
        hint(t('24-hour clock', '24 小时制')),
        line(cell(title('16')), title(':'), action(title('30'))),
        line(icon('clock'), mono('UTC+8')),
      )
      break
    case 'datetime':
      content = stack(
        row(title(t('Starts', '开始时间')), hint('UTC+8')),
        cell(row(line(icon('calendar'), day), expand)),
        row(line(icon('clock'), t('Time', '时间')), action('13 : 30')),
      )
      break
    case 'date-range':
      content = stack(
        row(strong(t('Check-in', '入住')), strong(t('Check-out', '离店'))),
        row(cell(t('May 8', '5 月 8 日')), '→', cell(t('May 12', '5 月 12 日'))),
        container('days', '7', action('8'), cell('9'), cell('10'), cell('11'), action('12'), '13'),
        center(hint(t('4 nights', '4 晚'))),
      )
      break
    case 'rating':
      content = center(
        title(t('Rate your visit', '为本次体验评分')),
        container('stars', '★★★★☆'),
        line(mono('4 / 5'), hint(t('Change rating', '修改评分'))),
      )
      break
    case 'segmented':
      content = stack(
        row(strong(t('View by', '查看范围')), icon('calendar')),
        cell(row(t('Day', '日'), action(t('Week', '周')), t('Month', '月'))),
      )
      break
    case 'button-group':
      content = stack(
        row(line(file, 'guide.md'), dots),
        container('joined', cell(edit), cell(icon('copy')), action(share)),
      )
      break
    case 'split-button':
      kind = 'narrow'
      content = stack(
        container('joined', action(t('Publish', '发布')), cell(expand)),
        lineItem('clock', t('Schedule', '定时发布')),
        lineItem('file', t('Save draft', '保存草稿')),
      )
      break
    case 'icon-button':
      kind = 'bare'
      content = center(
        container('reply', t('Download', '下载')),
        container('big-icon', action(icon('down'))),
      )
      break
    case 'check-group':
      content = stack(
        row(strong(t('Notify me via', '通知渠道')), hint('2 / 3')),
        line(action(ok), email),
        line(action(ok), t('In-app inbox', '站内信')),
        line(container('square'), t('Text message', '短信')),
      )
      break
    case 'multi-select':
      content = stack(
        row(strong(t('Languages', '语言')), hint('02')),
        cell(row(line(action(line('EN', close)), action(line('ZH', close))), expand)),
        line(ok, t('English', '英语')),
        line(ok, t('Chinese', '中文')),
      )
      break
    case 'tag-input':
      content = stack(
        row(strong(t('Topics', '话题')), hint('2 / 6')),
        cell(line(action(line(t('Art', '艺术'), close)), cell(line('UI', close)), mono('│'))),
        hint(t('Press Enter to add', '按回车添加标签')),
      )
      break
    case 'searchbar':
      content = stack(
        cell(row(line(icon('find'), t('Glass', '玻璃')), close)),
        row(hint(t('12 results', '12 项结果')), line(t('Filters', '筛选'), expand)),
      )
      break
    case 'editor':
      content = stack(
        row(
          line(strong('B'), '<em>I</em>', '<u>U</u>', icon('link')),
          line(t('Text', '正文'), expand),
        ),
        hr,
        title(t('Travel notes', '旅途笔记')),
        line(t('Across the blue river', '穿过蓝色的河流'), mono('│')),
      )
      break
    case 'transfer':
      kind = 'wide'
      content = row(
        cell(stack(strong(t('Available', '可选')), line(ok, 'Nora'), 'Alex')),
        stack(action('→'), cell('←')),
        cell(stack(strong(t('Members', '已选')), 'Sam', 'Jo')),
      )
      break
    case 'cascader':
      content = stack(
        row(line(t('Japan', '日本'), next, t('Kansai', '关西')), expand),
        hr,
        container(
          'columns',
          stack(action(t('Kansai', '关西')), t('Kanto', '关东')),
          stack(t('Osaka', '大阪'), line(ok, t('Kyoto', '京都'))),
        ),
      )
      break
    case 'listbox':
      kind = 'narrow'
      content = stack(
        strong(t('Text size', '文字大小')),
        container('focus', t('Small', '小')),
        row(t('Medium', '中'), ok),
        t('Large', '大'),
      )
      break
    case 'toggle':
      kind = 'narrow'
      content = center(
        action(line(ok, t('Following', '已关注'))),
        hint(t('Press to unfollow', '再次按下取消关注')),
      )
      break
    case 'toggle-group':
      content = stack(
        row(strong(t('Text style', '文字样式')), hint(t('Multi-select', '可多选'))),
        line(action('B'), cell('<em>I</em>'), action('<u>U</u>'), cell('<s>S</s>')),
      )
      break
    case 'field':
      content = stack(
        row(strong(email), hint(t('Required', '必填'))),
        cell(row(mono('jo@'), close)),
        line(icon('warn'), hint(t('Enter a full address', '请填写完整邮箱地址'))),
      )
      break
    case 'fieldset':
      content = stack(
        title(t('Shipping address', '配送地址')),
        hr,
        row(line(icon('window'), t('City', '城市')), cell(t('Paris', '巴黎'))),
        row(t('Postal code', '邮政编码'), cell(mono('75005'))),
      )
      break
    // Navigation and context
    case 'link':
      content = stack(
        title(t('Further reading', '延伸阅读')),
        line(icon('link'), '<u>' + t('Field notes, Vol. 2', '实地笔记 第二卷') + '</u>', '↗'),
        hint(t('Opens in a new tab', '在新标签页打开')),
      )
      break
    case 'toolbar':
      kind = 'wide'
      content = row(
        line(icon('back'), next),
        line(icon('copy'), icon('down'), icon('link')),
        action(line(icon('upload'), share)),
      )
      break
    case 'menubar':
      content = stack(
        row(t('File', '文件'), action(edit), t('View', '视图'), t('Help', '帮助')),
        hr,
        row(t('Undo', '撤销'), mono('⌘ Z')),
        row(t('Redo', '重做'), mono('⇧ ⌘ Z')),
      )
      break
    case 'context-menu':
      kind = 'narrow'
      content = stack(
        hint('report.md'),
        hr,
        lineItem('window', t('Open with', '打开方式')),
        lineItem('copy', t('Copy', '复制'), mono('⌘C')),
        lineItem('down', t('Export', '导出')),
      )
      break
    case 'floating-nav':
      content = stack(
        container(
          'reply',
          row(line(icon('back'), strong(t('Chapter 3', '第三章'))), icon('layers')),
        ),
        container(
          'scroller',
          stack(title(t('The islands', '群岛')), hint(t('Above the clouds…', '云层之上…'))),
        ),
      )
      break
    case 'back-top':
      kind = 'bare'
      content = row(
        container('reply', stack(hint('08 / 08'), title(t('End of article', '文章末尾')))),
        avatar(icon('top')),
      )
      break
    case 'toc':
      content = stack(
        row(title(t('On this page', '本页目录')), icon('layers')),
        hint('01   ' + overview),
        container('indent', strong('02   ' + t('Methods', '方法'))),
        hint('03   ' + t('Findings', '发现')),
      )
      break
    case 'skip-link':
      content = stack(
        container('focus', line(icon('down'), t('Skip to content', '跳转至正文'))),
        hr,
        row(hint(t('Home', '首页')), hint(t('Index', '目录')), hint(t('About', '关于'))),
        title(t('Chapter one', '第一章')),
      )
      break
    // Data display, identity and reading
    case 'kbd':
      content = stack(
        row(t('Quick actions', '快捷操作'), line(cell(mono('⌘')), cell(mono('K')))),
        hr,
        row(search, line(cell(mono('⌘')), cell(mono('F')))),
      )
      break
    case 'qr':
      content = row(
        container('qr'),
        stack(
          strong('Agent UI Atlas'),
          hint(t('Scan to open', '扫码打开')),
          line(icon('link'), t('Open site', '打开网站')),
        ),
      )
      break
    case 'avatar-group':
      content = stack(
        row(title(t('Collaborators', '协作者')), icon('plus')),
        row(
          container('pile', avatar('JL'), avatar('RY'), avatar('AM'), avatar('+6')),
          action(t('Invite', '邀请')),
        ),
      )
      break
    case 'metrics':
      content = stack(
        row(strong(t('Active users', '活跃用户')), hint(t('7 days', '近 7 天'))),
        row(container('number', '8,412'), action('↗ 12%')),
        hint(t('Compared to last week', '与前一周对比')),
      )
      break
    case 'descriptions':
      content = stack(
        title(t('Object details', '藏品信息')),
        hr,
        row(hint(t('Medium', '材质')), t('Stoneware', '炻器')),
        row(hint(t('Origin', '产地')), t('Kyoto', '京都')),
        row(hint(t('Year', '年代')), mono('1932')),
      )
      break
    case 'divider':
      content = stack(
        center(t('End of chapter one', '第一章完')),
        container('divider', hr, star, hr),
        center(title(t('The return', '归途'))),
      )
      break
    case 'splitter':
      kind = 'wide'
      content = container(
        'splitter',
        stack(strong(t('Source', '源码')), mono('# Hello'), mono('···')),
        '<i>⋮</i>',
        stack(hint(t('Preview', '预览')), title('Hello'), hr),
      )
      break
    case 'scroll-area':
      kind = 'narrow'
      content = container(
        'scroller',
        stack(
          hint(t('Contents', '目录')),
          line('02', t('Color', '色彩')),
          line('03', t('Space', '间距')),
          line('04', t('Type', '字体')),
          line('05', t('Shape', '造型')),
        ),
      )
      break
    case 'blockquote':
      content = stack(
        container('quote', '“'),
        title(t('The sea remembers.', '海有记忆。')),
        hint(t('— Coast, field journal', '—《海岸》，田野日记')),
      )
      break
    case 'compare':
      content = stack(
        container('before', art('watercolor'), avatar('↔')),
        row(hint(t('Original', '原图')), hint(t('Color grade', '调色后'))),
      )
      break
    case 'theme-switcher':
      content = stack(
        row(title(t('Appearance', '外观')), expand),
        container('themes', '<i></i><i></i><i></i>'),
        row(t('Light', '浅色'), line(ok, strong(t('Dark', '深色'))), t('Auto', '自动')),
      )
      break
    case 'status':
      content = stack(
        line(container('dot'), title(t('Operational', '运行正常'))),
        hr,
        row(hint(t('Last checked', '上次检查')), mono('09:42 UTC')),
      )
      break
    case 'marquee':
      kind = 'wide'
      content = stack(
        container(
          'ticker',
          title(t('DESIGN　✳　TYPE　✳　DESIGN', '设计　✳　排版　✳　设计　✳　排版')),
        ),
        row(line(icon('pause'), t('Pause', '暂停')), hint(t('Read as text', '查看静态文本'))),
      )
      break
    case 'countdown':
      content = center(
        hint(t('Doors open in', '距离开场还有')),
        container('digits', '01:23:46'),
        line(hint(t('Hours', '时')), hint(t('Minutes', '分')), hint(t('Seconds', '秒'))),
      )
      break
    case 'relative-time':
      content = stack(
        line(avatar('JL'), strong('Jo Lin'), hint(t('5 min ago', '5 分钟前'))),
        t('I updated the draft.', '我更新了草稿。'),
        cell(line(icon('clock'), mono('2026-05-12 16:20 UTC'))),
      )
      break
    case 'collapsible':
      content = stack(
        row(strong(t('Build details', '构建详情')), expand),
        hr,
        row(hint(t('Duration', '用时')), mono('42 s')),
        row(hint(t('Output', '产物')), mono('12.4 MB')),
      )
      break
    // Feedback and confirmation
    case 'hover-card':
      kind = 'narrow'
      content = stack(
        line(avatar('JL'), strong('Jo Lin')),
        hint(t('Product designer', '产品设计师')),
        row(text('@jo'), action(t('Follow', '关注'))),
      )
      break
    case 'alert-dialog':
      content = stack(
        line(icon('warn'), title(t('Delete project?', '删除项目？'))),
        t('All 8 files will be lost.', '全部 8 个文件都将被删除。'),
        row(cancel, action(t('Delete forever', '永久删除'))),
      )
      break
    case 'progress-ring':
      content = row(
        container('ring', strong('72%')),
        stack(title(t('Importing', '导入中')), hint(t('18 of 25 files', '18 / 25 个文件'))),
        close,
      )
      break
    case 'banner':
      kind = 'wide'
      content = row(
        icon('clock'),
        stack(
          strong(t('Scheduled downtime', '计划维护')),
          hint(t('Friday · 10:00 UTC', '周五 · 10:00 UTC')),
        ),
        action(t('Details', '详情')),
        close,
      )
      break
    case 'notification':
      content = stack(
        row(line(avatar('JL'), strong(t('New mention', '有人提到你'))), hint(t('Now', '现在'))),
        t('Jo tagged you in “Launch”.', 'Jo 在“发布”中提到了你。'),
        row(line(icon('chat'), t('Reply', '回复')), hint(t('Mark as read', '标记已读'))),
      )
      break
    case 'confirm-popover':
      kind = 'bare'
      content = center(
        container(
          'reply',
          stack(
            strong(t('Remove this item?', '移除此项？')),
            row(cancel, action(t('Remove', '移除'))),
          ),
        ),
        '▼',
        line(file, t('Report', '报告'), close),
      )
      break
    case 'tour':
      content = stack(
        row(line(star, title(t('Quick search', '快捷搜索'))), close),
        t('Press / to find a style.', '按 / 查找风格。'),
        row(mono('02 / 04'), action(line(nextPage, next))),
      )
      break
    case 'result':
      content = center(
        avatar(ok),
        title(t('Order confirmed', '订单已确认')),
        hint(t('Your receipt is ready.', '收据已生成。')),
        action(t('View order', '查看订单')),
      )
      break
    case 'clipboard':
      content = stack(
        row(strong(t('Share link', '分享链接')), icon('copy')),
        cell(row(mono('atlas.test/r/42'), line(ok, t('Copied', '已复制')))),
      )
      break
    case 'error':
      content = stack(
        row(line(icon('warn'), title(t('Upload failed', '上传失败'))), mono('503')),
        hint(t('Your file is still here.', '已保留原始文件。')),
        row(line(file, 'Map.svg'), action(line(icon('repeat'), t('Retry', '重试')))),
      )
      break
    case 'shimmer':
      kind = 'bare'
      content = center(
        star,
        container('glint', title(t('Composing your reply…', '正在组织回复…'))),
        hint(t('Reading 4 notes', '读取 4 条笔记')),
      )
      break
    // Mobile interaction patterns
    case 'action-sheet':
      kind = 'narrow'
      content = stack(
        center(hint(t('Photo options', '照片选项'))),
        lineItem('upload', share),
        lineItem('down', save),
        hr,
        center(strong(cancel)),
      )
      break
    case 'bottom-sheet':
      content = stack(
        center(container('grip')),
        row(title(t('Route details', '路线详情')), close),
        row(line(icon('clock'), t('24 min', '24 分钟')), hint('1.8 km')),
        action(t('Start walking', '开始步行')),
      )
      break
    case 'swipe':
      content = stack(
        row(line(avatar('AM'), strong('Alex')), hint('10:20')),
        container('swipe', cell(line(avatar('JL'), 'Jo Lin')), action(t('Archive', '归档'))),
        hint(t('Swipe left for actions', '向左滑动查看操作')),
      )
      break
    case 'refresher':
      content = stack(
        center(icon('repeat'), hint(t('Release to refresh', '松开刷新'))),
        hr,
        row(line(avatar('AM'), t('New ideas', '新点子')), hint('09:20')),
      )
      break
    case 'infinite-scroll':
      content = stack(
        row(art('watercolor'), strong(t('After the rain', '雨后')), next),
        hr,
        row(art('photography'), strong(t('At sea', '海上')), next),
        center(line(spinner, hint(t('Loading more…', '加载更多…')))),
      )
      break
    case 'reorder':
      content = stack(
        row(strong(t('Arrange pages', '调整页面顺序')), done),
        line('⠿', t('Cover', '封面')),
        cell(row(line('⠿', t('Introduction', '引言')), '↕')),
        line('⠿', t('Contents', '目录')),
      )
      break
    case 'fab':
      content = stack(
        row(title(t('Notebook', '笔记本')), icon('find')),
        hr,
        line(file, t('Project brief', '项目简报')),
        row(line(file, t('Sketches', '草图')), container('fab', avatar(icon('plus')))),
      )
      break
    case 'wheel':
      kind = 'narrow'
      content = center(
        hint(t('Duration', '时长')),
        hint(t('24 minutes', '24 分钟')),
        container('wheel', title(t('25 minutes', '25 分钟'))),
        hint(t('26 minutes', '26 分钟')),
      )
      break
    case 'tabbar':
      content = row(
        center(icon('layers'), hint(t('Feed', '动态'))),
        center(avatar(icon('find')), strong(search)),
        center(icon('chat'), hint(t('Inbox', '收件箱'))),
      )
      break
    case 'dock':
      content = row(
        center(action(icon('folder')), strong(t('Files', '文件'))),
        center(icon('clock'), hint(t('Recent', '最近'))),
        center(icon('layers'), hint(t('Shared', '共享'))),
      )
      break
    case 'split-pane':
      kind = 'wide'
      content = container(
        'columns',
        stack(
          strong(t('Mailboxes', '邮箱')),
          action(t('Inbox', '收件箱')),
          hint(t('Sent', '已发送')),
        ),
        stack(
          row(strong('Jo Lin'), hint('10:40')),
          hr,
          t('June trip', '六月出行'),
          hint(t('Tickets attached…', '票据见附件…')),
        ),
      )
      break
    case 'live-activity':
      content = stack(
        row(strong(t('Train G18', 'G18 次列车')), line(icon('clock'), mono('12 min'))),
        meter(72),
        row(t('Central', '中央站'), strong(t('North', '北站'))),
        row(hint(t('Arrives 16:24', '16:24 抵达')), next),
      )
      break
    case 'island':
      kind = 'bare'
      content = container(
        'island',
        row(line(avatar(icon('clock')), mono('03:28')), line(icon('pause'), close)),
      )
      break
    default:
      kind = 'wide'
      content = plot(mode, t)
  }
  return `<div class="part-stage"><div class="control part-body part-${kind || 'base'}">${content}</div></div>`
}

// Static charts use illustrative data. Geometry is shared across themes,
// while labels and shape contrast follow the current language and palette.
const rect = (x, y, w, h, opacity = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" opacity="${opacity}"/>`
const dot = (cx, cy, r, opacity = 1) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" opacity="${opacity}"/>`
const stroke = (d, width = 2, opacity = 1) =>
  `<path d="${d}" stroke="currentColor" fill="none" stroke-width="${width}" opacity="${opacity}"/>`
const region = (d, opacity = 1) => `<path d="${d}" opacity="${opacity}"/>`
const label = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`
const ring = (r, width, start, size, opacity = 1) =>
  `<circle cx="160" cy="52" r="${r}" pathLength="100" stroke-dasharray="${size} 100" stroke-dashoffset="${-start}" transform="rotate(-90 160 52)" stroke-width="${width}" opacity="${opacity}" stroke="currentColor" fill="none"/>`

function plot(mode, t) {
  const graphic = (name, value, marks) =>
    stack(
      row(strong(name), hint(value)),
      `<svg class="part-plot" viewBox="0 0 320 104" fill="currentColor">${marks}</svg>`,
    )
  const draw = (rows, fn) => rows.map(fn).join('')
  const ticks = stroke('M4 12H316M4 50H316M4 88H316', 1, 0.22)
  const trend = 'M5 74L33 60 62 65 90 40 118 50 146 21 174 44 202 56 230 31 258 37 287 14 315 20'
  const weeks = label(20, 103, 'W1') + label(300, 103, 'W12')
  switch (mode) {
    case 'line':
      return graphic(
        t('Weekly visits', '周访问量'),
        '4,200',
        ticks +
          stroke('M5 74L33 60 62 65 90 40 118 50M174 44L202 56 230 31 258 37 287 14 315 20', 3.5) +
          dot(118, 50, 4) +
          dot(174, 44, 4) +
          dot(315, 20, 4) +
          weeks,
      )
    case 'area':
      return graphic(
        t('Requests', '请求数'),
        t('Last 12 weeks', '过去 12 周'),
        ticks + region(trend + 'V88H5Z', 0.26) + stroke(trend, 3) + weeks + label(7, 87, 0),
      )
    case 'bar':
      return graphic(
        t('Orders', '订单'),
        t('By region', '分地区'),
        draw(
          [t('North', '北'), t('East', '东'), t('South', '南')],
          (s, i) =>
            label(29, 22 + 34 * i, s) +
            rect(64, 6 + 34 * i, [200, 154, 88][i], 21, 1 - i * 0.25) +
            label([283, 237, 171][i], 22 + 34 * i, [100, 77, 44][i]),
        ),
      )
    case 'pie':
    case 'donut': {
      const solid = mode === 'pie'
      const sections = draw(
        [
          [0, 50, 1],
          [50, 30, 0.58],
          [80, 20, 0.24],
        ],
        ([start, size, o]) => ring(solid ? 23 : 36, solid ? 46 : 19, start + 0.4, size - 0.8, o),
      )
      return graphic(
        t('Traffic mix', '流量构成'),
        t('By source', '按渠道'),
        sections +
          (solid ? '' : label(160, 57, '2k')) +
          label(252, 54, 'A 50%') +
          label(73, 86, 'B 30%') +
          label(79, 23, 'C 20%'),
      )
    }
    case 'heatmap':
      return graphic(
        t('Load · day × hour', '用量 · 日期 × 小时'),
        '0 → 100%',
        items(96, (i) =>
          rect(
            42 + (i % 16) * 17,
            5 + Math.floor(i / 16) * 16,
            15,
            14,
            0.08 + ((i * 27 + (i % 7) * 13) % 91) / 100,
          ),
        ) +
          label(17, 17, t('Mon', '周一')) +
          label(17, 94, t('Sat', '周六')),
      )
    case 'calendar-heat':
      return graphic(
        t('Activity', '活跃度'),
        t('16 weeks · × no data', '16 周 · × 无数据'),
        items(112, (i) =>
          i === 6
            ? label(54, 100, '×')
            : rect(
                48 + Math.floor(i / 7) * 14,
                4 + (i % 7) * 14,
                12,
                12,
                [0.08, 0.55, 0.24, 0.91, 0.08][(i % 13) % 5],
              ),
        ),
      )
    case 'scatter':
      return graphic(
        t('Size × latency', '大小 × 延迟'),
        'MB · ms',
        ticks +
          items(40, (i) =>
            dot(
              i * 7.55 + 11,
              75 - i * 1.6 + Math.sin(i * 1.7) * 13 + Math.cos(i * 9) * 6,
              4.4,
              0.65,
            ),
          ),
      )
    case 'bubble':
      return graphic(
        t('Cost × reach', '成本 × 触达'),
        t('Area = users', '面积为用户量'),
        ticks +
          draw(
            [
              [28, 70, 8],
              [63, 38, 19],
              [122, 62, 29],
              [182, 33, 22],
              [223, 74, 12],
              [250, 33, 9],
            ],
            ([x, y, r], i) => dot(x, y, r, i % 2 ? 0.38 : 0.8),
          ) +
          dot(293, 38, 12, 0.7) +
          label(293, 73, '1k'),
      )
    case 'histogram':
      return graphic(
        t('Frequency', '频数'),
        t('5 s bins', '组距 5 秒'),
        draw([7, 12, 23, 39, 58, 64, 79, 66, 42, 31, 21, 13, 4], (h, i) =>
          rect(i * 24 + 4, 88 - h, 23, h, 0.86),
        ) +
          label(8, 103, 0) +
          label(295, 103, '65 s'),
      )
    case 'box-plot':
      return graphic(
        t('Run time', '运行时间'),
        '1.5 × IQR · s',
        draw(
          [
            [35, 59, 119, 183, 242],
            [14, 99, 137, 251, 284],
          ],
          ([min, a, b, c, max], i) => {
            const y = i * 47 + 27
            return (
              stroke(`M${min} ${y}H${max}M${min} ${y - 9}v18M${max} ${y - 9}v18`) +
              rect(a, y - 14, c - a, 28, 0.24) +
              rect(b - 2, y - 14, 4, 28)
            )
          },
        ) +
          dot(285, 27, 4) +
          dot(307, 74, 4),
      )
    case 'radar':
      return graphic(
        t('Skills', '技能'),
        'A–F · 0–10',
        stroke('M160 6l54 23v46l-54 23-54-23V29ZM160 6V98M106 29l108 46M214 29L106 75', 1.5, 0.4) +
          stroke('M160 29l27 12v22l-27 12-27-12V41Z', 1.5, 0.4) +
          region('M160 13L183 42 208 72 160 74 121 68 139 44Z', 0.46) +
          label(74, 34, 'F') +
          label(74, 81, 'E') +
          label(244, 34, 'B') +
          label(244, 81, 'C') +
          label(176, 14, 'A') +
          label(176, 101, 'D'),
      )
    case 'matrix':
      return graphic(
        t('Teams × tasks', '团队 × 任务'),
        t('Area = hours', '面积为小时数'),
        items(8, (i) => label(58 + i * 33, 14, i + 1)) +
          items(3, (i) => label(21, i * 29 + 38, 'ABC'[i])) +
          items(24, (i) =>
            dot(58 + (i % 8) * 33, Math.floor(i / 8) * 29 + 33, ((i * 13) % 9) + 3, 0.8),
          ),
      )
    case 'treemap':
      return graphic(
        t('Storage', '存储空间'),
        t('By folder', '按文件夹'),
        rect(3, 4, 145, 96, 0.76) +
          rect(151, 4, 93, 58, 0.36) +
          rect(247, 4, 70, 58, 0.6) +
          rect(151, 65, 44, 35, 0.51) +
          rect(198, 65, 119, 35, 0.23) +
          label(197, 38, 'CSS') +
          label(257, 88, 'SVG'),
      )
    case 'sunburst':
      return graphic(
        t('All files', '全部文件'),
        t('Folder → type', '文件夹 → 类型'),
        dot(160, 52, 11) +
          ring(22, 16, 0, 59, 0.68) +
          ring(22, 16, 60, 39, 0.36) +
          draw(
            [
              [0, 34],
              [35, 13],
              [49, 10],
              [60, 24],
              [85, 14],
            ],
            ([s, n], i) => ring(41, 18, s, n, 0.38 + (i % 3) * 0.27),
          ) +
          label(72, 56, '1,024') +
          label(248, 56, '2,048'),
      )
    case 'chord':
      return graphic(
        t('City pairs', '城市间'),
        t('Width = trips', '带宽为出行量'),
        ring(46, 8, 0, 31) +
          ring(46, 8, 33, 37, 0.65) +
          ring(46, 8, 72, 26, 0.42) +
          region('M120 44Q160 62 194 28L202 55Q167 46 146 13Z', 0.35) +
          region('M171 12Q150 53 140 89L172 92Q152 50 191 24Z', 0.58) +
          region('M200 62Q168 57 186 85L177 91Q162 46 201 47Z', 0.8) +
          label(73, 42, 'A') +
          label(245, 45, 'B') +
          label(83, 91, 'C'),
      )
    case 'sankey':
      return graphic(
        t('Visitors', '访问者'),
        '500 → 420 + 80',
        rect(7, 14, 12, 75) +
          rect(301, 4, 12, 63, 0.84) +
          rect(301, 84, 12, 12, 0.42) +
          stroke('M19 45.5 C155 45.5 168 35.5 301 35.5', 63, 0.33) +
          stroke('M19 83 C155 83 168 90 301 90', 12, 0.63),
      )
    case 'network':
      return graphic(
        t('Connections', '连接关系'),
        t('7 people', '7 人'),
        stroke(
          'M42 45L98 13 144 58 42 45 92 93 144 58 207 22 264 78 144 58M207 22L298 40 264 78',
          2.6,
          0.45,
        ) +
          draw(
            [
              [42, 45],
              [98, 13],
              [144, 58],
              [92, 93],
              [207, 22],
              [264, 78],
              [298, 40],
            ],
            ([x, y], i) => dot(x, y, i === 2 ? 16 : 9),
          ),
      )
    case 'spark':
      return graphic(
        t('Today', '今日'),
        t('Last 12 h', '近 12 小时'),
        '<g transform="translate(121 20) scale(.59 .78)">' +
          stroke(trend, 6) +
          dot(315, 20, 7) +
          '</g>' +
          '<text x="4" y="63" font-size="34" font-weight="bold">8,412</text>',
      )
    case 'candle':
      return graphic(
        t('Daily OHLC', '日开高低收'),
        t('Solid = down', '实心为下跌'),
        ticks +
          draw([52, -59, -66, 49, 38, 25, -42, 30, -40, 22], (v, i) => {
            const x = 12 + i * 31,
              y = Math.abs(v)
            return (
              stroke(`M${x + 8} ${y - 15}v48M${x} ${y}h16v20h-16Z`, 2.5) +
              (v < 0 ? rect(x, y, 16, 20) : '')
            )
          }),
      )
    case 'funnel':
      return graphic(
        t('Signup', '注册流程'),
        t('Base 1,000', '起始 1,000 人'),
        draw(
          [100, 72, 43, 28],
          (p, i) =>
            rect(115 - p, 4 + i * 25, p * 2, 21, 0.26 + i * 0.22) +
            label(269, 20 + i * 25, p * 10 + ' · ' + p + '%'),
        ),
      )
    case 'gauge':
      return graphic(
        t('Capacity', '容量'),
        t('Limit 90', '阈值 90'),
        stroke('M83 86a77 77 0 0 1 154 0', 14, 0.18) +
          stroke('M83 86a77 77 0 0 1 119-64.6', 14, 0.91) +
          stroke('M160 86L194 34M225 65l18-6', 3) +
          dot(160, 86, 6) +
          label(59, 96, 0) +
          label(271, 96, 100) +
          label(114, 78, '68%'),
      )
    case 'radial':
      return graphic(
        t('Goal progress', '目标进度'),
        '0–100%',
        draw(
          [82, 62, 41],
          (n, i) =>
            ring(44 - i * 13, 10, 0, 100, 0.1) +
            ring(44 - i * 13, 10, 0, n, 1 - i * 0.28) +
            label(242, 24 + i * 30, 'ABC'[i] + ' ' + n + '%'),
        ),
      )
    case 'waffle':
      return graphic(
        t('Complete', '完成度'),
        t('1 tile = 1%', '每格代表 1%'),
        items(100, (i) =>
          rect(14 + (i % 20) * 11, 9 + Math.floor(i / 20) * 18, 9, 15, i < 68 ? 0.9 : 0.17),
        ) + label(276, 57, '68%'),
      )
    case 'bullet':
      return graphic(
        t('Sales', '销售额'),
        t('Actual / target', '实际 / 目标'),
        rect(6, 22, 97, 50, 0.09) +
          rect(103, 22, 99, 50, 0.19) +
          rect(202, 22, 112, 50, 0.28) +
          rect(6, 38, 184, 18, 0.89) +
          rect(234, 16, 4, 62) +
          label(188, 96, '60k') +
          label(237, 96, '75k'),
      )
    case 'combo':
      return graphic(
        t('Weekly users', '每周用户'),
        t('Total · active', '总数 · 活跃'),
        ticks +
          draw([43, 58, 35, 63, 76, 49, 64, 82], (h, i) => rect(7 + i * 39, 88 - h, 30, h, 0.3)) +
          stroke('M22 65L61 51 100 75 139 47 178 32 217 60 256 43 295 26', 3.5),
      )
    case 'stream':
      return graphic(
        t('Listening time', '收听时长'),
        'A / B / C · h',
        region('M4 53C102 -14 190 108 316 21V44C190 135 102 20 4 91Z', 0.37) +
          region('M4 53C102 -14 190 108 316 21V8C190 54 102 -17 4 31Z', 0.77) +
          region('M4 91C102 20 190 135 316 44V82C190 134 102 59 4 101Z', 0.55),
      )
    case 'map':
      return graphic(
        t('District share', '分区占比'),
        t('× No data', '× 无数据'),
        draw(
          [
            'M35 37L72 9 123 15 106 46 58 58Z',
            'M126 15L182 24 165 62 109 46Z',
            'M185 25L237 39 209 70 168 62Z',
            'M59 61L106 49 126 89 81 82Z',
            'M110 50L164 65 161 96 129 89Z',
            'M167 65L206 73 188 93 164 96Z',
          ],
          (d, i) => region(d, [0.3, 0.8, 0.5, 0.62, 0.4, 0.12][i]),
        ) +
          label(182, 86, '×') +
          rect(252, 7, 14, 18, 0.8) +
          rect(252, 27, 14, 18, 0.5) +
          rect(252, 47, 14, 18, 0.3) +
          label(291, 22, '80%') +
          label(291, 65, '10%'),
      )
    case 'waterfall':
      return graphic(
        t('Balance', '余额'),
        '80 + 20 − 40 = 60',
        rect(7, 32, 48, 56) +
          rect(92, 18, 48, 14, 0.72) +
          rect(177, 18, 48, 28, 0.38) +
          rect(262, 46, 48, 42) +
          stroke('M55 32H92M140 18H177M225 46H262M3 88H317', 1.6, 0.5) +
          label(31, 26, 80) +
          label(116, 14, '+20') +
          label(201, 14, '−40') +
          label(286, 39, 60),
      )
    default:
      throw Error('Unrecognized study: ' + mode)
  }
}
