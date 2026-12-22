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
    case 'messages':
      kind = 'bare'
      content = stack(
        container('me', action(t('What changed?', '这次改了什么？'))),
        line(
          avatar(star),
          container('reply', t('I simplified the checkout.', '我简化了结账流程。')),
        ),
        hint('09:42'),
      )
      break
    case 'thread':
      content = stack(
        row(strong(t('Project chat', '项目对话')), icon('plus')),
        hr,
        line(avatar('JL'), text(t('Ready for review?', '可以审核了吗？'))),
        line(avatar(star), text(t('Yes, here is the latest draft.', '可以，这是最新的草稿。'))),
      )
      break
    case 'suggestions':
      content = stack(
        title(t('Try a prompt', '试试这些提示词')),
        lineItem('star', t('Summarize this brief', '概括这份简报')),
        lineItem('doc', t('Draft a proposal', '起草提案')),
        lineItem('code', t('Review my code', '帮我审核代码')),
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
      content = stack(
        row(strong(t('Attachments', '附件')), hint('2 / 5')),
        cell(row(line(file, text('Brief.pdf'), hint('1.2 MB')), close)),
        line(art('watercolor'), text('Ocean.webp'), hint('380 KB'), close),
      )
      break
    case 'branches':
      content = stack(
        line(icon('branch'), title(t('New direction', '新方案'))),
        text(t('Try a warmer color palette.', '试一组更暖的配色。')),
        hr,
        row(line(icon('back'), mono('2 / 3'), next), action(t('Branch here', '从此处分支'))),
      )
      break
    case 'citations':
      content = stack(
        title(t('Field notes', '实地笔记')),
        line(text(t('The route opens in May.', '这条路线五月开通。')), action('[1]')),
        line(text(t('Allow four hours.', '建议预留四小时。')), action('[2]')),
        hr,
        line(icon('link'), hint(t('2 citations', '2 条引用'))),
      )
      break
    case 'sources':
      content = stack(
        row(title(t('Sources', '引用来源')), hint('02')),
        hr,
        lineItem('link', t('City design guide', '城市设计指南')),
        lineItem('file', t('Site report', '场地报告'), hint('PDF')),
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
    default:
      throw Error('Unrecognized study: ' + mode)
  }
  return `<div class="part-stage"><div class="control part-body part-${kind || 'base'}">${content}</div></div>`
}
