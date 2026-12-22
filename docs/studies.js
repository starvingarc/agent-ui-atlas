// Small, original UI studies. A shared 900 × 500 artboard keeps lettering,
// keylines and material detail in proportion at card and dialog sizes.
const serif = 'Georgia, Songti SC, serif'
const mono = 'ui-monospace, Menlo, monospace'
const sans = 'Inter, Arial, sans-serif'
const times = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const rect = (x, y, w, h, fill, r = 0, attr = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}" ${attr}/>`
const disk = (x, y, r, fill, attr = '') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${attr}/>`
const stroke = (color, width = 1) => `stroke="${color}" stroke-width="${width}"`
const path = (d, fill, attr = '') => `<path d="${d}" fill="${fill}" ${attr}/>`
const line = (d, color, width = 2) => path(d, 'none', stroke(color, width))
const text = (x, y, label, size = 24, color = '#151719', weight = 500, face = sans, attrs = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" font-family="${face}" ${attrs}>${label}</text>`
const center = (x, y, label, size, color, weight, face, attrs = '') =>
  text(x, y, label, size, color, weight, face, 'text-anchor="middle" ' + attrs)
const art = (key, x = 0, y = 0, w = 900, h = 500, attrs = '') =>
  `<image href="samples/art-${key}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" ${attrs}/>`
const background = (color) => rect(0, 0, 900, 500, color)
const gradient = (id, colors, angle = 0) =>
  `<defs><linearGradient id="${id}" gradientTransform="rotate(${angle} .5 .5)">${colors.map((color, i) => `<stop stop-color="${color}" offset="${i / (colors.length - 1)}"/>`).join('')}</linearGradient></defs>`
const glow = (id, x, y, r, color) =>
  `<defs><radialGradient id="${id}"><stop stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>` +
  disk(x, y, r, 'url(#' + id + ')')
const grain = (opacity = 0.18) =>
  `<defs><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="3" stitchTiles="stitch"/></filter></defs><rect width="100%" height="100%" opacity="${opacity}" filter="url(#grain)"/>`
const pill = (x, y, w, h, s, bg, fg, size = 22, r = h / 2) =>
  rect(x, y, w, h, bg, r) + center(x + w / 2, y + h / 2 + size * 0.35, s, size, fg, 630)
const wave = (x, y, n, color, step = 8) =>
  times(n, (i) => {
    const h =
      8 +
      Math.pow(Math.sin((i / n) * Math.PI), 1.6) *
        (18 + Math.abs(Math.sin(i * 2.78) + Math.cos(i * 0.57)) * 37)
    return rect(x + i * step, y - h / 2, step * 0.56, h, color, 5)
  })
const ink = '#141414',
  paper = '#f6f3eb',
  white = '#fff'
export const studies = {
  'kenya-hara-white-gallery': () =>
    background('#fdfdfb') +
    text(46, 56, '余 白', 28, '#292924', 460, serif) +
    text(170, 55, 'YOHAKU', 15, '#292924', 500, sans, 'letter-spacing="5"') +
    text(614, 55, 'Collection', 17, '#363631') +
    text(752, 55, 'Bag  ( 0 )', 17, '#363631') +
    line('M46 81H852', '#c9c9c5', 1) +
    art('minimalism', 46, 116, 477, 302) +
    text(579, 147, '01    /    06', 17, '#696965', 400) +
    text(575, 241, '白 器', 56, '#33332f', 400, serif) +
    text(579, 286, 'Porcelain vessel', 23, '#464642', 400, serif) +
    text(579, 385, 'View object', 18, '#353532', 460) +
    line('M580 400H840M804 378h33l-9-7', '#686863', 1.3) +
    text(46, 461, 'Objects     /     Ceramics', 16, '#595956', 420) +
    line('M749 455h90m-90 0 8-7m82 7-8 7', '#6d6d66', 1.5),
  'spatial-ui-visionos': () => {
    const frost = (x, y, w, h, radius) =>
      rect(x, y + 12, w, h, '#06233a29', radius) +
      rect(x, y, w, h, 'url(#frost)', radius, stroke('#ffffffc9', 1.8))
    return (
      art('architecture-and-interior-visualization') +
      gradient('sky', ['#d4ecff36', '#fffee26e', '#c4e9ff53'], 90) +
      background('url(#sky)') +
      gradient('frost', ['#ffffffee', '#ebf3fdd6', '#cddff8b8'], 60) +
      frost(86, 161, 73, 175, 37) +
      disk(123, 202, 28, white) +
      line('M107 201l16-14 16 14m-28-3v16h24v-16', '#304365', 3) +
      disk(123, 251, 13, 'none', stroke('#364e68', 3)) +
      line('M103 251h40m-20-20v40M110 290h26m-26 8h26m-26 8h26', '#364e68', 2.6) +
      frost(181, 108, 412, 271, 41) +
      text(222, 165, 'Virtual tour', 22, '#394d65') +
      text(216, 232, 'Garden house', 47, '#122542', 630) +
      pill(221, 276, 209, 62, 'Enter scene', '#235abf', white, 22) +
      disk(490, 307, 29, '#fff9') +
      text(480, 316, '+', 26, '#14334a', 560) +
      glow('focus', 730, 224, 94, '#f8feffb0') +
      disk(730, 224, 43, '#ffffff22', stroke('#ffffff9e', 2)) +
      disk(730, 224, 12, white) +
      frost(618, 330, 240, 80, 40) +
      disk(664, 370, 26, white) +
      path('M657 358v24l20-12Z', '#263e57') +
      text(705, 379, '01  /  04', 24, '#153354', 610) +
      rect(329, 401, 112, 9, '#fff', 5)
    )
  },
  'glass-agent-panel': () => {
    const frost = (x, y, w, h) => rect(x, y, w, h, 'url(#glass)', 26, stroke('#ffffff75', 1.6))
    return (
      gradient('night', ['#111548', '#161962', '#071024'], 40) +
      background('url(#night)') +
      glow('a', 130, 480, 550, '#216dfd') +
      glow('b', 774, 102, 406, '#865fff') +
      glow('c', 908, 374, 210, '#39cce1') +
      gradient('glass', ['#ffffff35', '#e2ebff14', '#b3dfff44'], 72) +
      text(50, 73, 'Orbit', 42, white, 715) +
      text(183, 71, '/    Agent activity', 25, '#dedffc') +
      pill(702, 38, 148, 48, '●   Live', '#08174678', '#99ffe2', 21) +
      frost(48, 116, 487, 338) +
      frost(554, 116, 298, 159) +
      frost(554, 295, 298, 159) +
      text(83, 176, 'Tasks completed', 25, white) +
      text(80, 261, '1,284', 74, white, 620) +
      pill(313, 202, 132, 47, '↗  24%', '#aaffef33', '#a2fff6') +
      times(22, (i) => {
        const h = 22 + Math.round(i * 4.1 + Math.cos(1.14 * i) * 20 + Math.sin(i * 0.4) * 15)
        return rect(83 + 19 * i, 412 - h, 13, h, i > 16 ? '#8cf4ff' : '#effbffb8', 7)
      }) +
      text(583, 165, 'Tools online', 23, white) +
      text(581, 235, '12 / 12', 49, white, 600) +
      disk(787, 196, 35, 'none', stroke('#abfbe3', 9)) +
      line('M773 196l9 9 19-23', '#cefff4', 5) +
      text(585, 349, 'Next run', 23, white) +
      text(584, 414, '14:30', 49, white, 570) +
      disk(787, 376, 36, '#ffffff38') +
      path('M779 361v30l21-15Z', white)
    )
  },
  'swiss-agent': () =>
    background('#f8f7f4') +
    rect(32, 34, 835, 8, ink) +
    text(34, 88, 'Workflow', 32, ink, 730) +
    text(588, 85, 'Review queue     /     12', 23) +
    rect(32, 113, 280, 346, '#f23916') +
    text(43, 288, '03', 171, ink, 740, sans, 'letter-spacing="-10"') +
    text(57, 427, 'Pending', 32, ink, 650) +
    text(345, 168, 'Approve changes', 51, ink, 735, sans, 'letter-spacing="-2.5"') +
    ['Publish release notes', 'Update the index', 'Send the digest']
      .map(
        (s, i) =>
          line('M347 ' + (212 + i * 71) + 'H866', ink) +
          text(348, 257 + i * 71, '0' + (i + 1), 21, ink, 500, mono) +
          text(422, 258 + i * 71, s, 24) +
          text(832, 258 + i * 71, '↗', 28),
      )
      .join('') +
    rect(347, 438, 520, 21, '#f23916'),
  'brutalist-chat': () => {
    const brick = (x, y, w, h, bg) =>
      rect(x + 10, y + 10, w, h, ink) + rect(x, y, w, h, bg, 0, stroke(ink, 5))
    return (
      background('#efedf8') +
      path('M0 0H900L0 269Z', '#ccb9ff') +
      text(47, 78, 'ASK!', 53, ink, 890) +
      brick(423, 55, 418, 80, white) +
      text(451, 106, 'Give me a punchy headline.', 26, ink, 600) +
      brick(53, 172, 620, 115, '#ffed2a') +
      text(78, 246, 'Make some noise.', 54, ink, 850) +
      brick(53, 346, 788, 92, white) +
      text(85, 405, '+   Write a reply…', 27) +
      rect(684, 346, 157, 92, '#ff7ca6', 0, stroke(ink, 5)) +
      text(713, 405, 'Send ↗', 26, ink, 740)
    )
  },
  'paper-research': () =>
    background('#eeede5') +
    `<defs><pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse">${disk(2, 2, 1.4, ink)}</pattern></defs>` +
    rect(34, 33, 24, 434, 'url(#dots)') +
    text(90, 71, 'RESEARCH    /    03', 20, ink, 520, mono) +
    text(687, 71, '2 sources', 21, ink, 500, mono) +
    line('M90 97H858', ink) +
    text(88, 171, 'Why do leaves turn red?', 55, ink, 500, serif) +
    text(93, 232, 'Some trees make anthocyanins as the days', 34, ink, 400, serif) +
    text(93, 276, 'grow shorter. These pigments absorb light.', 34, ink, 400, serif) +
    text(91, 335, '[1]  Autumn pigments      [2]  Field notes', 23, ink, 500, mono) +
    rect(91, 381, 759, 76, 'none', 0, stroke(ink, 3)) +
    text(114, 429, 'Ask a follow-up…', 24) +
    text(796, 432, '↑', 33),
  'ink-terminal': () =>
    background('#0c130f') +
    rect(0, 0, 900, 70, '#1d2a22') +
    text(38, 45, '~/studio   ›   assistant', 24, '#d5e6db', 500, mono) +
    text(737, 45, '● ready', 22, '#b5fb6a', 500, mono) +
    text(42, 142, '$ git diff --stat', 32, '#b5ff81', 500, mono) +
    text(42, 202, '  page.tsx    |   12 ++++++++++--', 29, '#e3ecec', 400, mono) +
    text(42, 259, '  theme.css   |    4 ++++', 29, '#e3ecec', 400, mono) +
    rect(40, 311, 819, 145, 'none', 6, stroke('#91ba78', 2)) +
    text(68, 367, 'Allow the agent to run the tests?', 30, white, 550, mono) +
    text(70, 420, '▶  Allow once      Deny', 27, '#b5ff81', 550, mono) +
    rect(497, 397, 15, 30, '#b5ff81'),
  'aurora-glass': () =>
    background('#151135') +
    glow('a', 262, 402, 430, '#7868ff') +
    glow('b', 728, 273, 384, '#35cfae') +
    glow('c', 482, 488, 235, '#da96ff') +
    path('M0 240Q510 500 900 117V500H0Z', '#ffffff0c') +
    gradient('mist', ['#ffffff44', '#ffffff18', '#ffffff4a'], 25) +
    center(450, 156, 'What’s on your mind?', 52, white, 570, sans, 'letter-spacing="-2"') +
    rect(106, 210, 688, 175, 'url(#mist)', 35, stroke('#ffffff96', 2)) +
    text(147, 273, 'Ask anything…', 29, white) +
    text(149, 349, '＋   Attach', 22, white) +
    disk(732, 325, 35, white) +
    center(732, 337, '↑', 35, '#4f62a5', 650),
  'mesh-gradient': () =>
    background('#fbefd9') +
    glow('a', 76, 398, 482, '#ff622a') +
    glow('b', 753, 475, 470, '#8578ff') +
    glow('c', 508, 16, 416, '#ff5998') +
    glow('d', 900, 100, 242, '#f6e753') +
    center(450, 191, 'Explore an idea', 78, '#281431', 550, serif, 'font-style="italic"') +
    rect(115, 250, 670, 106, '#fffffff2', 53) +
    text(166, 316, 'Start a conversation', 29, '#694855') +
    disk(731, 303, 38, '#251a31') +
    center(731, 315, '↑', 36, white),
  'fluent-copilot': () =>
    gradient('f', ['#ebedff', '#b4daff', '#e2d3ff'], 35) +
    background('url(#f)') +
    rect(79, 50, 742, 407, '#3e3b7717', 24) +
    rect(79, 41, 742, 407, '#f8faffda', 24, stroke(white, 2)) +
    disk(143, 102, 22, '#4758c6') +
    text(184, 113, 'Assistant', 29, ink, 650) +
    text(616, 112, '＋ New chat', 22, '#3649bc') +
    rect(392, 154, 381, 64, '#e1ebff', 17) +
    text(419, 195, 'Recap this week’s work.', 24) +
    text(131, 273, 'Your team closed 16 tasks across 3 projects.', 25) +
    rect(122, 318, 656, 95, white, 16, stroke('#929ad1')) +
    rect(134, 410, 632, 4, '#484cb9') +
    text(155, 375, '＋    Ask a follow-up…', 23, '#545989') +
    pill(691, 332, 68, 64, '↑', '#4e57be', white, 29, 12),
  newsprint: () =>
    background('#f3efe2') +
    line('M42 32H858M42 142H858M42 150H858', ink, 3) +
    center(450, 114, 'The Daily Form', 87, ink, 770, serif, 'letter-spacing="-3"') +
    text(47, 188, 'VOL.  16', 20, ink, 600, mono) +
    center(450, 188, 'ARTS    /    CITIES    /    IDEAS', 19, ink, 600, mono) +
    text(784, 188, 'Nº 82', 20, ink, 600, mono) +
    line('M42 208H858 M498 216V462', ink) +
    text(37, 278, 'The city after', 64, ink, 600, serif) +
    text(37, 345, 'the last tram', 64, ink, 600, serif) +
    text(42, 397, 'A night walk through the old quarter.', 26, ink, 450, serif) +
    text(45, 452, 'READ THE STORY    →', 18, '#8e352a', 700, mono) +
    art('sketch-line-art', 520, 226, 334, 224, 'style="mix-blend-mode:multiply"') +
    grain(0.1),
  'ink-wash-interface': () =>
    art('ink-chinese-style') +
    gradient('fog', ['#fffdf7f2', '#f9f6f100']) +
    background('url(#fog)') +
    text(82, 78, 'MOUNTAIN   /   01', 17, '#32392d', 520, mono) +
    times(4, (i) => center(204, 149 + i * 77, '山水之间'[i], 68, '#1e261e', 500, serif)) +
    times(6, (i) => center(130, 137 + i * 34, '云深不知处。'[i], 25, '#3a372f', 400, serif)) +
    rect(107, 353, 46, 54, '#a83424') +
    center(130, 390, '山', 31, white, 500, serif) +
    text(80, 459, 'View the collection   →', 23, '#212921', 520, serif),
  'song-edition': () =>
    background('#efe4c7') +
    rect(77, 44, 746, 414, 'none', 0, stroke('#30291e', 6)) +
    rect(85, 52, 730, 398, 'none', 0, stroke('#30291e', 2)) +
    line('M439 50V449M476 50V449M505 52V450M598 52V450', ink, 2) +
    times(6, (i) => line(`M${126 + i * 51} 52V450`, '#4f4237', 1.2)) +
    times(4, (i) => center(703, 145 + 79 * i, '山居秋暝'[i], 69, '#271d13', 470, serif)) +
    times(4, (i) => center(554, 98 + 41 * i, '唐王維詩'[i], 33, '#221e19', 500, serif)) +
    ['明月松間照', '清泉石上流', '竹喧歸浣女', '蓮動下漁舟', '隨意春芳歇', '王孫自可留']
      .map((s, n) =>
        times(5, (i) => center(395 - n * 51, 112 + 55 * i, s[i], 35, '#2a241b', 460, serif)),
      )
      .join('') +
    rect(154, 376, 97, 53, '#ac3924', 1) +
    center(202, 413, '山居', 34, paper, 520, serif) +
    path('M439 92h37v42l-18-17-19 17ZM439 402h37v-39l-18 15-19-15Z', ink) +
    grain(0.23),
  'shanghai-deco': () => {
    const gold = '#dbb877'
    return (
      background('#083a36') +
      times(33, (i) => line('M450 570L' + (-773 + i * 77) + ' 0', '#236057', 2)) +
      rect(24, 24, 852, 452, 'none', 0, stroke(gold, 2)) +
      rect(33, 33, 834, 434, 'none', 0, stroke(gold, 1)) +
      path('M89 466V147H143V105H194V73H706V105H757V147H811V466Z', '#07302b', stroke(gold, 4)) +
      times(19, (i) =>
        line(
          `M450 173 L${450 + 80 * Math.cos((Math.PI * i) / 18)} ${170 - 72 * Math.sin((Math.PI * i) / 18)}`,
          gold,
          4,
        ),
      ) +
      center(450, 268, '海 上 摩 登', 80, gold, 500, serif) +
      line('M170 304H730', gold) +
      center(450, 355, 'S H A N G H A I    •    1 9 3 4', 24, gold, 530, serif) +
      center(450, 419, 'VIEW THE PROGRAMME     →', 18, gold, 560)
    )
  },
  metropolitan: () =>
    background('#faf8f0') +
    line('M30 34H870', ink, 7) +
    text(28, 124, 'Metropolitan', 90, ink, 860, sans, 'letter-spacing="-6"') +
    text(758, 115, 'Issue   08', 21, ink, 580, mono) +
    art('cinematic-film-still', 32, 155, 528, 312) +
    text(593, 191, 'URBAN LIFE', 21, ink, 590, mono) +
    text(591, 270, 'The city', 55, ink, 630, serif) +
    text(591, 326, 'at night', 55, ink, 630, serif) +
    line('M593 374H867', ink) +
    text(594, 434, 'Open story     ↗', 27, ink, 550),
  'neon-noir': () =>
    art('cyberpunk-sci-fi') +
    gradient('shade', ['#050619fa', '#08032194', '#21123124']) +
    background('url(#shade)') +
    glow('pink', 126, 230, 257, '#9217506e') +
    rect(51, 67, 53, 5, '#ff4596') +
    text(126, 78, 'AFTER DARK    /    03', 19, '#ffacc5', 620, mono) +
    text(50, 249, 'NIGHT', 98, '#ff5797', 850, sans, 'letter-spacing="-6"') +
    text(52, 339, 'SHIFT', 100, '#fff4ff', 850, sans, 'letter-spacing="-6"') +
    pill(55, 392, 225, 59, '▶   Play film', '#d61a63', white, 23, 5),
  'duotone-poster': () =>
    background('#ff7039') +
    `<defs><filter id="inks" color-interpolation-filters="sRGB">
    <feColorMatrix type="saturate" values="0"/><feComponentTransfer>
     <feFuncR type="table" tableValues=".11 1"/><feFuncG type="table" tableValues=".06 .44"/><feFuncB type="table" tableValues=".28 .22"/>
    </feComponentTransfer></filter></defs>` +
    art('fashion-editorial', 300, 0, 600, 500, 'filter="url(#inks)"') +
    text(38, 62, 'FORM  /  07', 20, '#1d1047', 660, mono) +
    text(32, 228, 'TURN', 111, '#1d1047', 870, sans, 'letter-spacing="-7"') +
    text(32, 323, 'UP.', 111, '#1d1047', 870, sans, 'letter-spacing="-7"') +
    text(40, 449, 'Explore the issue  ↗', 24, '#1d1047', 650),
  japandi: () =>
    background('#f1edde') +
    rect(465, 0, 435, 500, '#ded4bd') +
    disk(759, 133, 174, '#eee5d2') +
    path('M465 365L900 285V500H465Z', '#cec0a7') +
    path('M526 344L836 333L894 386L561 391Z', '#47311b22') +
    gradient('oak', ['#74543b', '#c1976a', '#805c40']) +
    rect(546, 319, 20, 70, 'url(#oak)', 5) +
    rect(807, 319, 20, 70, 'url(#oak)', 5) +
    rect(515, 282, 348, 52, 'url(#oak)', 12) +
    rect(514, 269, 349, 35, '#eae1ce', 15) +
    rect(546, 198, 79, 81, '#d7c5ac', 23) +
    rect(626, 189, 193, 90, '#e6d8bf', 24) +
    path('M715 279V199Q764 185 789 217V279Z', '#9c9879') +
    text(57, 80, 'oma.', 47, '#393529', 600, serif) +
    text(58, 185, '01   /   FURNITURE', 17, '#524b3a', 520, mono) +
    text(54, 263, 'Low Bench', 64, '#353227', 400, serif) +
    text(57, 311, 'Oiled oak    ·    natural linen', 23, '#584a3e') +
    line('M59 387H385', '#685538') +
    text(58, 435, 'View piece            ↗', 25, '#4c4334') +
    grain(0.16),
  'grain-gradient': () =>
    gradient('base', ['#ffd36f', '#ff552e', '#ce2d63', '#4f47df'], 30) +
    background('url(#base)') +
    glow('a', 583, 464, 416, '#ffbe46') +
    glow('b', 819, 282, 317, '#e693ff') +
    grain(0.6) +
    text(43, 62, 'SOUND    /    042', 21, ink, 640, mono) +
    text(40, 277, 'Soft Noise', 128, ink, 665, sans, 'letter-spacing="-8"') +
    line('M46 320H856', ink, 3) +
    text(47, 380, 'Ambient recordings', 32, ink, 530) +
    pill(640, 348, 210, 70, '▶   Listen', ink, paper, 26),
  'isometric-ui': () => {
    const cube = (x, y, fill, name, sub) => {
      const left = 'M0 0l-84-48V48L0 96Z'
      return (
        `<g transform="translate(${x},${y})">` +
        path('M0 0l-84-48L0-96 84-48Z', fill) +
        path(left, fill) +
        path(left, '#150e5c44') +
        path('M0 0l84-48V48L0 96Z', fill) +
        path('M0 0l84-48V48L0 96Z', '#1a164e77') +
        disk(0, -46, 12, white) +
        center(0, 146, name, 26, '#281d4b', 670) +
        center(0, 177, sub, 18, '#685f86') +
        '</g>'
      )
    }
    return (
      background('#f8f6ff') +
      times(17, (i) =>
        line(`M${i * 100 - 900} 500l900-520M${i * 100 - 900} 0l900 520`, '#e2def3', 1),
      ) +
      text(43, 63, 'Flow builder', 32, '#211644', 640) +
      pill(681, 26, 178, 56, '▷  Run flow', '#5b32dc', white, 23, 12) +
      line('M166 198L447 360 721 202M158 171L447 338 725 178', '#7265bb', 4) +
      cube(165, 171, '#9c8bff', 'Sources', '3 files') +
      cube(442, 264, '#6739fa', 'Agent', '2 tools') +
      cube(727, 166, '#4fcebd', 'Result', 'PDF')
    )
  },
  'liminal-space': () =>
    gradient('wall', ['#454937', '#b7ae82', '#585d47'], 87) +
    background('url(#wall)') +
    path('M0 500L450 262L900 500Z', '#5e5f46') +
    path('M0 0L450 262L900 0Z', '#5b614c') +
    times(8, (i) => {
      const scale = 0.44 * Math.pow(0.68, i)
      const w = 450 * scale,
        h = 468 * scale
      return (
        rect(450 - w, 270 - h, 2 * w, 2 * h, '#a5a57733', 0, stroke('#111d15', 15 * scale + 1)) +
        rect(450 - w * 0.51, 262 - h * 1.37, w * 1.02, h * 0.1, '#fffec4')
      )
    }) +
    glow('haze', 450, 263, 240, '#fffab5ba') +
    gradient('shade', ['#18241000', '#09120b99'], 90) +
    background('url(#shade)') +
    grain(0.28) +
    text(44, 65, 'FIELD RECORDINGS', 18, '#ffffdd', 500, mono, 'letter-spacing="4"') +
    text(40, 438, 'No visitors', 68, '#fffddb', 460, serif) +
    text(720, 439, '03  /  12', 24, '#fffddb', 500, mono),
  'neo-futurist': () =>
    gradient('sky', ['#f3f8fc', '#9ebee5', '#597393'], 78) +
    background('url(#sky)') +
    gradient('ribs', ['#e7edf6', '#ffffff', '#8592a9'], 24) +
    times(19, (i) =>
      path(
        `M${i * 44 + 35} 550 Q${i * 25 + 170} ${355 - i * 28} 961 ${280 - i * 32}L954 ${345 - i * 30} Q${i * 21 + 223} ${367 - i * 25} ${i * 44 + 78} 541Z`,
        'url(#ribs)',
        stroke('#89a0bc', 0.9),
      ),
    ) +
    rect(0, 405, 900, 95, '#ffffffda') +
    text(50, 101, 'ARC / 09', 54, '#111b31', 560, sans, 'letter-spacing="-3"') +
    text(53, 145, 'A new civic space', 24, '#25324b') +
    text(48, 465, 'Architecture index', 29, '#111b31', 580) +
    text(646, 464, 'See project    ↗', 24, '#263d71'),
  'futurist-poster': () => {
    const c = '#bc2111'
    return (
      background('#f6e7c8') +
      path('M900-52L120 426L900 103ZM0 80L790 361L0 146Z', c) +
      times(11, (i) =>
        line(`M810 426L${i * 106 - 330} -50`, i % 4 === 0 ? ink : c, i % 4 === 0 ? 14 : 3),
      ) +
      `<g transform="rotate(-15 450 250)">` +
      times(3, (i) =>
        text(
          265 - i * 23,
          321,
          'VELO',
          164,
          i === 2 ? ink : 'none',
          920,
          sans,
          stroke(i === 2 ? paper : ink, i === 2 ? 4 : 1.8) + ' letter-spacing="-8"',
        ),
      ) +
      '</g>' +
      rect(0, 431, 900, 69, ink) +
      text(42, 478, 'RACE CALENDAR', 24, paper, 730) +
      text(647, 476, 'MILANO      ↗', 24, paper, 670) +
      grain(0.25)
    )
  },
  'neo-geo': () =>
    background('#f6f5ec') +
    rect(450, 0, 450, 500, '#1654cd') +
    times(6, (i) => rect(470 + i * 69, 45, 42, 406, i % 2 ? '#ffed56' : '#70c3f2')) +
    disk(674, 248, 160, '#fb462d') +
    rect(581, 157, 182, 182, '#212430') +
    disk(672, 248, 63, '#ffed56') +
    text(38, 64, 'THE FORM SERIES', 19, ink, 660, mono) +
    text(30, 236, 'Neo', 110, ink, 720, sans, 'letter-spacing="-6"') +
    text(30, 328, 'Geo.', 110, ink, 720, sans, 'letter-spacing="-6"') +
    text(42, 450, 'No. 02     /     View work   ↗', 22),
  'abstract-composition': () =>
    background('#eae6d7') +
    path('M-50 429Q160 97 382 198Q536 249 491 489L0 550Z', '#1e42b2') +
    path('M403-40C525 28 769 97 638 290S359 40 280 156Q207 17 403-40Z', '#db9843') +
    path('M575 373Q751 362 952 86L881 530H470Z', '#182325') +
    disk(502, 333, 97, '#e1694d') +
    line('M125 491Q103 165 432 241T670 1', paper, 11) +
    grain(0.24) +
    text(39, 74, 'Form', 54, ink, 500, serif) +
    text(41, 116, 'STUDIES  06–14', 18, ink, 530, mono) +
    text(617, 451, 'View collection   ↗', 24, paper, 550),
  'postmodern-type': () =>
    background('#f5bdd7') +
    disk(163, 180, 234, '#f4e729') +
    path('M530-60 858 9 443 507 221 429Z', '#5927b9') +
    rect(510, 28, 350, 437, 'none', 0, stroke(ink, 3)) +
    `<g transform="rotate(-8 400 196)">` +
    text(83, 192, 'off', 158, ink, 420, serif, 'font-style="italic"') +
    text(220, 218, 'GRID', 142, '#fffdeb', 890, sans, 'letter-spacing="-9"') +
    '</g>' +
    `<g transform="rotate(10 540 328)">` +
    pill(354, 272, 442, 91, 'SAT   /   16   /   19:30', ink, white, 33, 0) +
    '</g>' +
    text(50, 440, 'Music &amp; Performance', 26, ink, 620) +
    text(656, 435, 'Tickets   ↗', 26, ink, 620) +
    grain(0.16),
  'bold-minimal': () =>
    background('#fdfdfb') +
    text(34, 61, 'STUDIO    /    06', 19, ink, 650, mono) +
    disk(807, 84, 44, '#f34826') +
    text(28, 329, 'Less.', 236, ink, 860, sans, 'letter-spacing="-17"') +
    line('M42 386H858', ink, 3) +
    text(42, 453, 'Objects for everyday use', 30, ink, 570) +
    text(720, 453, 'Shop  ↗', 30, ink, 570),
  'color-block': () =>
    background('#f9f6e5') +
    text(30, 68, 'Today', 46, ink, 750) +
    text(711, 60, 'Mon   /   12', 23, ink, 600, mono) +
    rect(31, 105, 422, 362, '#2456ff') +
    disk(238, 270, 123, '#eff662') +
    center(238, 287, '25:00', 61, ink, 700, mono) +
    text(57, 433, 'Start focus   →', 30, white, 670) +
    rect(465, 105, 402, 177, '#f85634') +
    text(493, 157, '01     Workshop', 29, ink, 640) +
    text(493, 244, '11:00', 49, ink, 700) +
    rect(465, 294, 402, 173, '#edbbff') +
    text(493, 347, '02     Read notes', 29, ink, 640) +
    text(493, 432, '14:30', 49, ink, 700),
  'flat-two': () =>
    background('#d9e9ff') +
    rect(0, 0, 900, 156, '#2760da') +
    rect(136, 80, 628, 364, '#1c3a7830', 18) +
    rect(136, 71, 628, 362, white, 18) +
    text(182, 146, 'Workspace settings', 37, ink, 680) +
    text(183, 208, 'Workspace name', 22, '#485675') +
    rect(180, 229, 540, 67, '#eff4fd', 9) +
    text(209, 273, 'North studio', 25, '#223450') +
    text(183, 375, 'Cancel', 22, '#2355c4') +
    rect(510, 337, 212, 65, '#092b7530', 9) +
    pill(510, 332, 212, 65, 'Save changes', '#245dda', white, 23, 9),
  'outline-interface': () => {
    const box = (x, y, w, h, r = 10) => rect(x, y, w, h, 'none', r, stroke(ink, 3))
    return (
      background('#fffef8') +
      box(61, 43, 778, 410, 23) +
      text(109, 122, 'Join the mailing list', 45, ink, 580) +
      line('M106 157H795', ink, 3) +
      text(109, 216, 'Email address', 24) +
      box(106, 243, 687, 75) +
      text(138, 292, 'reader@example.org', 26) +
      box(109, 373, 30, 30, 4) +
      text(167, 397, 'Monthly digest', 23) +
      box(573, 352, 220, 69, 35) +
      text(610, 396, 'Subscribe  →', 24)
    )
  },
  'woven-fabric': () => {
    return (
      background('#463b35') +
      `<defs><pattern id="weave" width="8" height="8" patternUnits="userSpaceOnUse">
      ${path('M0 0H4V4H0ZM4 4H8V8H4Z', '#77675d')}
      ${line('M0 6H8M2 0V8', '#2e2925', 1.6)}
    </pattern></defs>` +
      background('url(#weave)') +
      gradient('case', ['#fff7dc', '#baacab', '#d5c8b2'], 78) +
      gradient('dial', ['#55524c', '#fff9ed', '#797873', '#e9dfcd'], 45) +
      rect(93, 94, 714, 343, '#120f0c75', 36) +
      rect(93, 72, 714, 338, 'url(#case)', 36, stroke('#f3ece1', 3)) +
      rect(128, 111, 389, 199, '#312c25', 18, stroke('#fff1dc', 4)) +
      text(164, 185, 'ANALOG   /   FM', 24, '#ffd8ab', 540, mono) +
      text(157, 264, '88.7', 73, '#ffbc7b', 540, mono) +
      disk(660, 226, 111, '#524a46') +
      disk(660, 220, 104, 'url(#dial)') +
      disk(660, 220, 94, 'url(#case)') +
      line('M697 181L722 150', '#50463a', 6) +
      times(41, (i) => rect(147 + i * 15, 353, 4, i % 5 ? 18 : 27, '#625b53', 2))
    )
  },
  'leather-planner': () =>
    gradient('hide', ['#66311c', '#b36a3d', '#683520'], 24) +
    background('url(#hide)') +
    grain(0.42) +
    rect(19, 19, 862, 462, 'none', 19, stroke('#edc299', 3) + ' stroke-dasharray="10 8"') +
    rect(65, 64, 769, 383, '#3f201a77', 13) +
    rect(65, 54, 769, 379, '#fff4db', 13) +
    rect(95, 55, 7, 378, '#702d1a69') +
    text(154, 135, 'Today’s notes', 51, '#452e20', 500, serif, 'font-style="italic"') +
    ['Check the proofs', 'Choose paper stock', 'Visit the print shop']
      .map(
        (s, i) =>
          rect(157, 186 + i * 82, 28, 28, 'none', 3, stroke('#775443', 3)) +
          text(218, 210 + i * 82, s, 32, '#453228', 460, serif) +
          line(`M150 ${231 + i * 82}H776`, '#b59969'),
      )
      .join('') +
    line('M154 199l14 12 27-32', '#77401a', 5) +
    path('M701 53H765V170L733 150 701 170Z', '#903f25'),
  'spotlight-ui': () =>
    background('#0e0e0c') +
    glow('beam', 443, 269, 304, '#ffe89295') +
    gradient('pool', ['#fdecba00', '#fdecba40'], 90) +
    path('M319 -50H546L705 289H188Z', 'url(#pool)') +
    center(450, 153, 'Private screening', 43, white, 540, serif) +
    rect(206, 213, 488, 80, '#1b1914', 16, stroke('#e3c88f', 2)) +
    text(248, 265, 'Enter access code', 27, '#d5cdbb') +
    pill(349, 340, 203, 63, 'Enter    ↗', '#ffdfa6', ink, 24, 13),
  'biomorphic-ui': () =>
    background('#ecf1d4') +
    path('M0 43C109 66 192 13 230 114S141 392 7 371Z', '#bdd78c') +
    path('M900 68C716 28 676 214 793 266S911 469 608 507H900Z', '#87ba8d') +
    path('M438 85C599 11 722 151 654 309S251 398 235 249 342 114 438 85Z', '#d2e5b1') +
    path('M378 144C501 45 638 116 611 261S342 366 316 278 304 204 378 144Z', '#3b7855') +
    wave(351, 223, 29, '#e2f6cc', 7) +
    center(450, 417, 'Listening', 38, '#14422a', 620) +
    center(450, 456, '00:38', 20, '#14422a', 560, mono),
  'smoke-ui': () =>
    background('#080f18') +
    glow('halo', 403, 235, 335, '#217f986e') +
    times(44, (i) =>
      path(
        `M-10 ${182 + i * 3} Q231 ${81 + i * 12} 425 ${194 + i * 3} T912 ${208 + 137 * Math.sin(i / 17)}`,
        'none',
        stroke('#86ddff31', 2.4),
      ),
    ) +
    disk(450, 251, 115, '#061227a8', stroke('#96f1fd7d', 2)) +
    wave(370, 252, 24, '#b3f3ff', 7) +
    center(450, 82, 'VOICE MODE', 18, '#cee9f5', 560, mono, 'letter-spacing="5"') +
    center(450, 432, 'Listening…', 32, white, 510),
  'fluid-matter': () =>
    background('#0a2329') +
    gradient('drop', ['#c3ffcf', '#30ebc6', '#087e98', '#124045'], 71) +
    path(
      'M153 436C67 237 314 261 216 99S576-50 609 107 863 208 718 367 551 246 438 384 188 537 153 436Z',
      'url(#drop)',
    ) +
    disk(111, 169, 40, 'url(#drop)') +
    disk(752, 95, 69, 'url(#drop)') +
    disk(593, 416, 38, 'url(#drop)') +
    line('M257 134C196 19 484-65 574 74', '#d9fff9ad', 11) +
    rect(251, 187, 415, 133, '#001b24d6', 70) +
    wave(308, 254, 43, '#bbffe8', 7) +
    text(669, 452, 'REC    00:12', 23, '#baffdb', 560, mono),
  'dot-matrix': () =>
    background('#101110') +
    `<defs><pattern id="dot" width="12" height="12" patternUnits="userSpaceOnUse">
    ${disk(6, 6, 4, white)}
   </pattern></defs>` +
    text(48, 78, '( RADIO )', 24, white, 610, mono) +
    disk(806, 70, 22, '#fa4437') +
    text(39, 296, '98.4', 198, 'url(#dot)', 870, mono) +
    text(600, 284, 'FM', 74, white, 530, mono) +
    times(61, (i) => line(`M${53 + i * 13} 335v${i % 5 ? 17 : 43}`, white, 3)) +
    rect(408, 317, 6, 80, '#ff402a') +
    text(50, 453, 'PRESET   02', 22, white, 500, mono) +
    text(666, 453, '◀︎     Ⅱ     ▶︎', 25, white),
  'material-expressive': () =>
    background('#f6efff') +
    text(50, 86, 'My day', 54, '#2f1654', 635) +
    pill(683, 38, 167, 63, '＋  Add', '#f9c9ee', '#401044', 25, 22) +
    rect(46, 129, 433, 321, '#6741c5', 57) +
    times(12, (i) =>
      disk(
        260 + 92 * Math.sin((i * Math.PI) / 6),
        275 + 92 * Math.cos((i * Math.PI) / 6),
        35,
        '#d2f77d',
      ),
    ) +
    disk(260, 275, 92, '#d2f77d') +
    center(260, 295, '4 / 6', 57, '#20134a', 680) +
    [
      ['Morning walk', '#e3d5ff', '✓'],
      ['Read a chapter', '#e3d5ff', '✓'],
      ['Sketch ideas', '#f4beeb', '○'],
    ]
      .map(
        ([s, c, mark], i) =>
          rect(494, 129 + i * 109, 356, 102, c, i === 2 ? 49 : 22) +
          text(522, 193 + i * 109, mark, 32, '#461e63') +
          text(579, 191 + i * 109, s, 25, '#38154c', 580),
      )
      .join(''),
  'shopify-polaris': () =>
    background('#f1f1f1') +
    rect(0, 0, 900, 73, '#191919') +
    rect(52, 18, 37, 37, '#71c5a8', 9) +
    text(110, 47, 'Supply shop', 27, white, 645) +
    text(57, 152, 'Orders', 38, ink, 670) +
    pill(633, 104, 205, 60, 'Create order', '#282828', white, 23, 13) +
    rect(53, 193, 795, 255, white, 20, stroke('#dadada', 2)) +
    ['Lewis Park', 'Nina Cruz', 'Kai Lin']
      .map(
        (s, i) =>
          (i ? line('M54 ' + (193 + i * 85) + 'H847', '#eeeeee') : '') +
          text(85, 247 + i * 85, '#105' + (8 - i), 22, ink, 640) +
          text(237, 247 + i * 85, s, 23, ink, 500) +
          pill(
            466,
            217 + i * 85,
            163,
            39,
            i ? 'Fulfilled' : 'Unfulfilled',
            i ? '#c5efd8' : '#ffdf87',
            '#274235',
            19,
            11,
          ) +
          text(716, 247 + i * 85, ['$42.00', '$59.90', '$96.00'][i], 23),
      )
      .join(''),
  'spectrum-two': () =>
    background('#e3e3e6') +
    rect(137, 43, 626, 425, '#b2b4be', 24) +
    rect(137, 33, 626, 428, '#fafafa', 24) +
    text(182, 111, 'Export artwork', 39, ink, 650) +
    text(689, 103, '×', 30) +
    text(182, 176, 'Format', 21, ink, 630) +
    rect(182, 196, 540, 69, white, 12, stroke('#c1c1c1', 2)) +
    text(203, 242, 'PNG', 25) +
    text(670, 240, '⌄', 27) +
    rect(183, 296, 29, 29, '#1967db', 6) +
    text(188, 319, '✓', 21, white, 620) +
    text(236, 321, 'Transparent background', 23) +
    text(442, 412, 'Cancel', 23, ink, 620) +
    pill(560, 369, 163, 61, 'Export', '#2165cf', white, 23),
  'prompt-kit': () =>
    background(white) +
    text(66, 66, 'Research', 31, ink, 690) +
    text(735, 65, '+  Chat', 23) +
    rect(332, 99, 500, 76, '#f2f2f2', 28) +
    text(364, 147, 'Which route is better for cycling?', 25) +
    disk(87, 238, 21, ink) +
    center(87, 246, '✦', 23, white) +
    text(125, 249, 'Take the river path for a quieter ride.', 28, ink, 540) +
    pill(128, 271, 206, 46, '↗  Trail guide', '#eaecee', ink, 20) +
    pill(345, 271, 202, 46, '↗  City map', '#eaecee', ink, 20) +
    rect(69, 364, 762, 95, '#fcfcfc', 32, stroke('#cecece', 2)) +
    text(101, 424, '＋    Ask a follow-up', 26, '#5b5b5b') +
    pill(754, 381, 61, 61, '↑', ink, white, 31),
  'shadcn-io-ai': () =>
    background('#0e1014') +
    text(62, 65, 'Studio', 33, white, 660) +
    pill(634, 26, 205, 58, 'Model  /  A   ⌄', '#25282f', white, 21, 14) +
    text(64, 150, 'I found two files that need changes.', 32, white, 520) +
    rect(66, 195, 771, 136, '#1c2026', 18, stroke('#434c53', 2)) +
    text(102, 248, '✓  read_file', 27, '#83f4bf', 560, mono) +
    text(685, 248, '0.23 s', 22, '#aaaeba', 500, mono) +
    text(106, 295, 'src / app / navigation.tsx', 23, '#c5c6cf', 500, mono) +
    rect(65, 368, 770, 92, 'none', 20, stroke('#5c646e', 2)) +
    text(100, 426, 'Request a change…', 26, '#c4c8cc') +
    pill(763, 383, 58, 60, '↑', '#83f4bf', ink, 29, 13),
  'kibo-ui': () =>
    background('#f9f9fa') +
    text(40, 67, 'Launch board', 39, ink, 684) +
    pill(695, 26, 165, 57, '＋  Task', ink, white, 21, 14) +
    ['To do', 'In progress', 'Done']
      .map((title, i) => {
        const x = 35 + i * 280
        const color = ['#714ad4', '#eb8711', '#16836b'][i]
        return (
          rect(x, 111, 265, 353, '#edeef1', 18) +
          disk(x + 28, 153, 8, color) +
          text(x + 49, 161, title, 23, ink, 635) +
          times(
            2,
            (j) =>
              rect(x + 10, 186 + j * 133, 245, 122, white, 12, stroke('#e3e4e6')) +
              text(
                x + 30,
                229 + j * 133,
                [
                  'Write copy',
                  'Buy domain',
                  'Build layout',
                  'Check links',
                  'Pick a name',
                  'Set budget',
                ][i * 2 + j],
                23,
              ) +
              rect(x + 30, 260 + j * 133, 76, 16, color, 8) +
              disk(x + 221, 268 + j * 133, 14, ['#a7d0fd', '#d6c0f5', '#a7e0cb'][i]),
          )
        )
      })
      .join(''),
  'ibm-carbon': () =>
    background('#f4f4f4') +
    rect(0, 0, 900, 68, '#161616') +
    text(32, 44, 'Cloud   /   Compute', 25, white, 610) +
    text(42, 151, 'Virtual servers', 48, '#161616', 390) +
    pill(629, 91, 229, 75, 'Create server   +', '#0f62fe', white, 22, 0) +
    rect(42, 204, 816, 62, '#e0e0e0') +
    text(68, 243, 'Name', 22, ink, 660) +
    text(370, 243, 'Region', 22, ink, 660) +
    text(637, 243, 'Status', 22, ink, 660) +
    ['worker-01', 'worker-02', 'scheduler']
      .map(
        (s, i) =>
          text(67, 308 + 67 * i, s, 23, '#0043ce', 450, mono) +
          text(371, 308 + 67 * i, ['Dallas', 'London', 'Tokyo'][i], 23) +
          disk(648, 300 + 67 * i, 9, i !== 1 ? '#188447' : '#8e939a') +
          text(672, 308 + 67 * i, i !== 1 ? 'Running' : 'Stopped', 22) +
          line('M42 ' + (330 + i * 67) + 'H858', '#cbcbcb'),
      )
      .join(''),
  'material-ui': () =>
    background('#eef0f2') +
    rect(0, 0, 900, 91, '#1976d2') +
    text(47, 59, '☰     Calendar', 31, white, 600) +
    rect(143, 135, 616, 336, '#0000001f', 11) +
    rect(143, 128, 616, 336, white, 11) +
    text(183, 198, 'New event', 37, ink, 590) +
    rect(185, 246, 528, 88, 'none', 8, stroke('#1976d2', 4)) +
    rect(208, 227, 132, 29, white) +
    text(221, 254, 'Event title', 21, '#166ccc', 600) +
    text(216, 301, 'Design review', 26) +
    line('M412 273V308', '#1976d2', 3) +
    text(389, 412, 'CANCEL', 22, '#146ac4', 600) +
    pill(530, 371, 184, 62, 'CREATE', '#1976d2', white, 22, 7),
  mantine: () =>
    background('#f1f3f5') +
    rect(92, 44, 716, 412, white, 17, stroke('#d5dae0', 2)) +
    text(135, 120, 'Project checklist', 37, ink, 690) +
    pill(625, 79, 132, 53, '2 of 3', '#e7f5ff', '#1971c2', 21, 20) +
    rect(137, 157, 622, 13, '#e9ecef', 7) +
    rect(137, 157, 415, 13, '#228be6', 7) +
    ['Set up the workspace', 'Invite teammates', 'Publish the first page']
      .map(
        (s, i) =>
          rect(
            137,
            218 + i * 75,
            36,
            36,
            i === 2 ? white : '#228be6',
            8,
            stroke(i === 2 ? '#bbc4cc' : '#228be6', 2),
          ) +
          (i !== 2 ? text(144, 246 + i * 75, '✓', 26, white, 690) : '') +
          text(196, 246 + i * 75, s, 26, '#343a40') +
          (i < 2 ? line('M138 ' + (274 + i * 75) + 'H758', '#ededed') : ''),
      )
      .join(''),
  'chakra-ui': () =>
    background('#edf7f6') +
    rect(121, 46, 658, 409, white, 21, stroke('#cee2de', 2)) +
    text(168, 115, 'Notifications', 42, ink, 660) +
    ['Team mentions', 'Weekly digest', 'Product updates']
      .map(
        (s, i) =>
          text(168, 193 + i * 71, s, 26) +
          rect(658, 162 + i * 71, 71, 39, i !== 1 ? '#0d9488' : '#d1d6da', 23) +
          disk(678 + (i !== 1 ? 31 : 0), 181 + i * 71, 15, white),
      )
      .join('') +
    pill(545, 369, 185, 59, 'Save settings', '#0f796f', white, 21, 11),
  'radix-themes': () =>
    background('#f0eef8') +
    rect(134, 47, 632, 422, '#25125421', 22) +
    rect(134, 37, 632, 424, '#fefeff', 22, stroke('#d5d2e7')) +
    text(185, 112, 'Invite a teammate', 38, '#211e31', 650) +
    text(693, 110, '×', 32, '#645c73') +
    text(187, 178, 'Email address', 23, '#393246', 580) +
    rect(184, 202, 531, 76, '#fff', 10, stroke('#c5b4ff', 9)) +
    rect(184, 202, 531, 76, white, 10, stroke('#7657d5', 3)) +
    text(204, 251, 'alex@example.org', 25, ink) +
    text(191, 333, 'Access level', 23, '#47445b') +
    pill(543, 301, 169, 48, 'Editor    ⌄', '#eeebff', '#6040b5', 21, 8) +
    text(436, 412, 'Cancel', 22, '#5c566e') +
    pill(546, 374, 165, 58, 'Invite', '#6e56cf', white, 23, 10),
}

export function drawStudy(id, detail) {
  const scene = studies[id]
  if (!scene) return ''
  // A preview can also be open in a dialog. Keep SVG references local.
  const prefix = (detail ? 'detail-' : 'card-') + id + '-'
  const body = scene()
    .replaceAll('id="', 'id="' + prefix)
    .replaceAll('url(#', 'url(#' + prefix)
  return `<svg viewBox="0 0 900 500" class="scene" width="900" height="500">${body}</svg>`
}
