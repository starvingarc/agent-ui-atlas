# How the style index works · 风格目录与收录范围

[Browse styles](https://starvingarc.github.io/agent-ui-atlas/?view=styles) · [中文风格目录](https://starvingarc.github.io/agent-ui-atlas/?view=styles&lang=zh) · [Compare a model selector](https://starvingarc.github.io/agent-ui-atlas/?view=styles&demo=model) · [组件来源](https://starvingarc.github.io/agent-ui-atlas/?component=model&linked=1&lang=zh)

**145 styles in 9 groups.** Each of the 1,355 interface examples has a primary style, a lightness tag and at least one further layout, visual trait or component tag. 36 image and 18 motion studies have separate indexes. [See the complete index](catalog.md).

**9 组，145 种界面风格。** 1,355 个界面案例各有一个主风格、一个明暗标签，并至少补充一项布局、视觉特征或组件标签。36 个图像样本和 18 个动效样本单独编目。[查看完整目录](catalog.zh-CN.md)。

[Visual language field guide · 界面风格手册](visual-languages.md) · [Component index](https://starvingarc.github.io/agent-ui-atlas/?view=components) · [中文组件目录](https://starvingarc.github.io/agent-ui-atlas/?view=components&lang=zh)

## Choosing a term · 如何定名

The atlas uses one preferred label per language and searchable alternatives, following the [preferred and alternative label distinction in the W3C SKOS Primer](https://www.w3.org/TR/skos-primer/#seclabel). The groupings and crosswalk are editorial judgments. A historical movement, a platform design language and a current aesthetic can each describe how an interface looks. The index keeps their names and explains which visual cues to look for.

每个概念有中英文规范名、检索别名和稳定标识。风格目录按可辨认的视觉语言分组。历史流派、平台设计语言、当代数字审美分别保留自己的名称。这里的分组是图鉴的编辑选择，方便查找，没有统一的全球风格总表。

| Question · 问题 | Field · 字段 | How it works · 判断依据 |
|---|---|---|
| Which design language? 哪种风格？ | `families` | The first tag owns the entry in the written index. Additional styles need visible evidence. 以最能解释界面视觉规则的风格为主类。兼具其他风格特征时再加副标签。 |
| How light or dark? 界面明暗？ | `tone` | Light, dark or mixed, based on the local sample. 按本站样本判断。品牌的不同页面或其他主题可能不同。 |
| How is space divided? 怎样布局？ | `layouts` | Grids, split views and reading paths. Bento 是布局，可与玻璃拟态等多种风格搭配。 |
| Which visual details? 有什么特征？ | `traits` | Type, color, form, materials, lighting and imagery. 留白、等宽字体、背景模糊、高对比度都可跨风格检索。高对比标签仅描述外观。 |
| Which control? 找什么组件？ | `components` | A visible example or a documented control. 包含界面中可见的控件和有资料的组件。 |
| Where is the source? 有没有原件？ | `component_links` | A particular document or example section. 开启「仅含组件来源」可排除没有该组件直达链接的案例。 |
| What does the resource do? 资源做什么？ | `category`, `agent_ui` | Agent interfaces, base UI, imagery and motion keep their own routing. 智能体界面是跨风格专题，品牌和资源类型不参与主风格命名。 |

In the [dark glass Bento search](https://starvingarc.github.io/agent-ui-atlas/?family=glass&tone=dark&layout=bento), Glassmorphism is the style, dark is the tone and Bento is the layout. The same result can be found with [暗色玻璃拟态Bento](https://starvingarc.github.io/agent-ui-atlas/?lang=zh&q=暗色玻璃拟态Bento). Select multiple alternatives in a single filter to broaden the search. Combine filters to narrow it. Keyword terms must all match. A recognized query can be turned into individual tags when that preserves the selection.

同一栏勾选「玻璃拟态」和「新拟物主义」，命中任意一个即可。再勾选「暗色」，只保留其中的暗色样本。检索「瑞士风格」能找到国际主义平面设计。「网页粗野主义」与「新粗野主义」分开收录，前者常见原生控件和直白的排版，后者强调粗描边和硬边投影。

**Compare before choosing.** The [comparison view](https://starvingarc.github.io/agent-ui-atlas/?view=styles&demo=approval) renders one local control across every style. Pairings are illustrative. [Source links for approval controls](https://starvingarc.github.io/agent-ui-atlas/?component=approval&linked=1) list only cases with a specific upstream reference. [AI Elements](https://ui.shadcn.com/docs/ai-elements), [Fluent 2](https://fluent2.microsoft.design/) and [Material 3](https://m3.material.io/) maintain their own documentation.

The [component index](https://starvingarc.github.io/agent-ui-atlas/?view=components) groups 258 patterns by task in 11 sections. Choose a single language such as [Blueprint](https://starvingarc.github.io/agent-ui-atlas/?view=components&family=blueprint&group=workflow) to compare several patterns. Each source count includes only records with a direct mapping for that component.

在[组件对比](https://starvingarc.github.io/agent-ui-atlas/?view=styles&demo=approval&lang=zh)中，同一组件的内容和结构保持一致，便于观察风格如何改变字形、边缘、阴影和材质。[组件目录](https://starvingarc.github.io/agent-ui-atlas/?view=components&lang=zh)按任务分成 11 组，也可以固定风格看多种组件，例如[工程蓝图下的工作流画布](https://starvingarc.github.io/agent-ui-atlas/?view=components&family=blueprint&group=workflow&lang=zh)。145 × 258 种搭配是本站的视觉演绎。产品是否提供该组件及其行为，以[具体组件来源](https://starvingarc.github.io/agent-ui-atlas/?component=approval&linked=1&lang=zh)为准。

## Source crosswalk · 来源对照

**2026-12-27** · [Catalog sources and credits](updates/2026-12-27.md). This comparison checks four additional public indexes at pinned versions. The unit is a source ID. Repeated concepts, aliases and platform variants each keep their own row.

| Outcome · 归类结果 | Rows · 条数 | Meaning · 含义 |
|---|---:|---|
| Mapped · 有对应入口 | 217 | A style, example, collection, layout, trait, tone, component or motion reference describes the concept. 可直接查看对应概念，同一概念可能有多个来源名称。 |
| Related · 近似 | 41 | The link shares visual cues or a broader purpose. A mobile variant may link to the general style. 有相近的参考，未验证完整等价或平台适配。 |
| Outside · 未归类 | 16 | Includes methods, accessibility goals, use cases and patterns outside the index. 方法、无障碍目标、特定用途及未单列的界面模式，不计入已覆盖风格。 |
| Retired · 已弃用 | 9 | Marked deprecated in the source. 来源已弃用，保留记录方便复查。 |
| **Total · 合计** | **283** | Public index rows across four snapshots. 四个来源的原始条目数，存在重叠。 |

| Snapshot · 版本 | Rows · 总数 | Mapped · 对应 | Related · 近似 | Outside · 未归类 | Retired · 已弃用 |
|---|---:|---:|---:|---:|---:|
| [UI Styles Skill](https://github.com/chrzamz/ui-styles-skill/blob/672f50d1fcfb90fb0365ef04eed23024da68b27e/catalog.json) | 79 | 74 | 3 | 2 | 0 |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/6232af2d96dd32274d7fbbac67c3ae3f3fffc71d/src/ui-ux-pro-max/data/styles.csv) | 89 | 49 | 27 | 4 | 9 |
| [UI Design Gallery](https://github.com/MdSagorMunshi/UIDesignGallery/blob/37d6feb41d8e15f4e7576b2f21a721534a5095de/index.html) | 90 | 71 | 9 | 10 | 0 |
| [UI Promptly](https://github.com/dotHP-harshu/ui-promptly/tree/8fa8fe0418a7a7710c3b8e53cdeab1f006748718/designs) | 25 | 23 | 2 | 0 | 0 |

### UI Styles Skill

[catalog.json](https://github.com/chrzamz/ui-styles-skill/blob/672f50d1fcfb90fb0365ef04eed23024da68b27e/catalog.json) · 79 entries / 条

| Source ID · 来源标识 | Classification · 归类 | Atlas entry · 图鉴入口 |
|---|---|---|
| `core-brutalism` | Style · 风格 | [Web Brutalism · 网页粗野主义](https://starvingarc.github.io/agent-ui-atlas/?family=raw) |
| `core-flatDesign` | Style · 风格 | [Flat Design · 扁平化设计](https://starvingarc.github.io/agent-ui-atlas/?family=flat) |
| `core-fluent2` | Style · 风格 | [Fluent Design · 流畅设计](https://starvingarc.github.io/agent-ui-atlas/?family=fluent) |
| `core-materialDesign` | Style · 风格 | [Material Design · 质感设计](https://starvingarc.github.io/agent-ui-atlas/?family=material) |
| `core-memphis` | Style · 风格 | [Memphis Design · 孟菲斯设计](https://starvingarc.github.io/agent-ui-atlas/?family=memphis) |
| `core-minimalism` | Style · 风格 | [Minimalism · 极简主义](https://starvingarc.github.io/agent-ui-atlas/?family=minimal) |
| `core-scrollNarrative` | Motion · 动效 | [Scrollytelling · 滚动叙事动效](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=scrollytelling) |
| `core-skeuomorphism` | Style · 风格 | [Skeuomorphism · 拟物化设计](https://starvingarc.github.io/agent-ui-atlas/?family=skeuo) |
| `core-typography` | Style · 风格 | [Typographic Design · 字体主导设计](https://starvingarc.github.io/agent-ui-atlas/?family=type) |
| `interaction-mouseTracking` | Related · 近似 | [Interactive Cursor Motion · 交互光标动效](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=interactive-cursor-motion) |
| `layout-magazine` | Style · 风格 | [Editorial Design · 编辑设计](https://starvingarc.github.io/agent-ui-atlas/?family=editorial) |
| `retro-arcadeCRT` | Example · 案例 | [Arcade CRT · 街机 CRT 风格](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=arcade-crt) |
| `retro-artDeco` | Style · 风格 | [Art Deco · 装饰艺术](https://starvingarc.github.io/agent-ui-atlas/?family=deco) |
| `retro-bauhaus` | Style · 风格 | [Bauhaus · 包豪斯](https://starvingarc.github.io/agent-ui-atlas/?family=bauhaus) |
| `retro-darkAcademia` | Style · 风格 | [Dark Academia · 暗黑学院风](https://starvingarc.github.io/agent-ui-atlas/?family=academia) |
| `retro-digitalRetro` | Style · 风格 | [Retro Computing · 复古计算机风格](https://starvingarc.github.io/agent-ui-atlas/?family=retro) |
| `retro-filmNoir` | Style · 风格 | [Film Noir · 黑色电影风格](https://starvingarc.github.io/agent-ui-atlas/?family=noir) |
| `retro-frutigerAero` | Style · 风格 | [Frutiger Aero · Frutiger Aero 美学](https://starvingarc.github.io/agent-ui-atlas/?family=aero) |
| `retro-midCenturyModern` | Style · 风格 | [Mid-century Modern · 世纪中期现代主义](https://starvingarc.github.io/agent-ui-atlas/?family=mid-century) |
| `retro-newspaper` | Style · 风格 | [Newspaper Design · 报刊排版风格](https://starvingarc.github.io/agent-ui-atlas/?family=press) |
| `retro-retroFuturism` | Style · 风格 | [Retrofuturism · 复古未来主义](https://starvingarc.github.io/agent-ui-atlas/?family=future) |
| `retro-retroOS` | Style · 风格 | [Retro Computing · 复古计算机风格](https://starvingarc.github.io/agent-ui-atlas/?family=retro) |
| `retro-steampunk` | Style · 风格 | [Steampunk · 蒸汽朋克](https://starvingarc.github.io/agent-ui-atlas/?family=steam) |
| `retro-swissDesign` | Style · 风格 | [International Typographic Style · 国际主义平面设计](https://starvingarc.github.io/agent-ui-atlas/?family=swiss) |
| `retro-synthwave` | Style · 风格 | [Synthwave · 合成器浪潮](https://starvingarc.github.io/agent-ui-atlas/?family=synth) |
| `retro-vhsAesthetic` | Style · 风格 | [Analog Video Art · 模拟录像风格](https://starvingarc.github.io/agent-ui-atlas/?family=analog) |
| `visual-3dElements` | Trait · 特征 | [3D rendering · 三维渲染](https://starvingarc.github.io/agent-ui-atlas/?trait=rendering) |
| `visual-accessibility` | Outside · 未归类 | — |
| `visual-ambient` | Trait · 特征 | [Ambient glow · 环境光晕](https://starvingarc.github.io/agent-ui-atlas/?trait=glow) |
| `visual-antiDesign` | Style · 风格 | [Anti-design · 反设计](https://starvingarc.github.io/agent-ui-atlas/?family=anti) |
| `visual-auroraGlass` | Example · 案例 | [Aurora Glass · 极光玻璃](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=aurora-glass) |
| `visual-bentoGrids` | Layout · 布局 | [Bento grid · Bento 网格](https://starvingarc.github.io/agent-ui-atlas/?layout=bento) |
| `visual-biophilic` | Example · 案例 | [Organic Biophilic · 有机亲自然风格](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=organic-biophilic) |
| `visual-blueprint` | Style · 风格 | [Blueprint · 工程蓝图风格](https://starvingarc.github.io/agent-ui-atlas/?family=blueprint) |
| `visual-claymorphism` | Style · 风格 | [Claymorphism · 黏土拟态](https://starvingarc.github.io/agent-ui-atlas/?family=clay) |
| `visual-comicBook` | Style · 风格 | [Comic Art · 漫画风格](https://starvingarc.github.io/agent-ui-atlas/?family=comic) |
| `visual-cube3d` | Related · 近似 | [Isometric UI · 等轴测界面](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=isometric-ui) |
| `visual-darkMode` | Tone · 明暗 | [Dark · 暗色](https://starvingarc.github.io/agent-ui-atlas/?tone=dark) |
| `visual-duotone` | Trait · 特征 | [Duotone · 双色调](https://starvingarc.github.io/agent-ui-atlas/?trait=duotone) |
| `visual-fabric` | Example · 案例 | [Woven Fabric · 织物拟物](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=woven-fabric) |
| `visual-generativeArt` | Style · 风格 | [Generative Art · 生成艺术](https://starvingarc.github.io/agent-ui-atlas/?family=generative) |
| `visual-glassmorphism` | Style · 风格 | [Glassmorphism · 玻璃拟态](https://starvingarc.github.io/agent-ui-atlas/?family=glass) |
| `visual-glow` | Trait · 特征 | [Ambient glow · 环境光晕](https://starvingarc.github.io/agent-ui-atlas/?trait=glow) / [Neon glow · 霓虹辉光](https://starvingarc.github.io/agent-ui-atlas/?trait=neon) |
| `visual-gradients` | Style · 风格 | [Gradient Design · 渐变风格](https://starvingarc.github.io/agent-ui-atlas/?family=gradient) |
| `visual-grain` | Trait · 特征 | [Film grain · 颗粒肌理](https://starvingarc.github.io/agent-ui-atlas/?trait=grain) |
| `visual-handDrawnSketch` | Style · 风格 | [Doodle Art · 涂鸦手绘](https://starvingarc.github.io/agent-ui-atlas/?family=doodle) |
| `visual-holographic` | Style · 风格 | [Holographic Design · 全息风格](https://starvingarc.github.io/agent-ui-atlas/?family=holo) |
| `visual-holographicFoil` | Trait · 特征 | [Iridescence · 虹彩光泽](https://starvingarc.github.io/agent-ui-atlas/?trait=iridescent) |
| `visual-industrial` | Style · 风格 | [Industrial Design · 工业设计风格](https://starvingarc.github.io/agent-ui-atlas/?family=industrial) |
| `visual-inkWash` | Style · 风格 | [Ink Wash Painting · 水墨风格](https://starvingarc.github.io/agent-ui-atlas/?family=ink) |
| `visual-kawaiiMinimal` | Example · 案例 | [Kawaii Minimal · 可爱极简风格](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=kawaii-minimal) |
| `visual-texture-leather` | Example · 案例 | [Leather Planner · 皮革手账](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=leather-planner) |
| `visual-light` | Trait · 特征 | [Ambient glow · 环境光晕](https://starvingarc.github.io/agent-ui-atlas/?trait=glow) / [Spot lighting · 聚光照明](https://starvingarc.github.io/agent-ui-atlas/?trait=spotlight) |
| `visual-liminalSpace` | Style · 风格 | [Liminal Space · 阈限空间美学](https://starvingarc.github.io/agent-ui-atlas/?family=liminal) |
| `visual-liquid` | Style · 风格 | [Fluid Design · 流体风格](https://starvingarc.github.io/agent-ui-atlas/?family=fluid) |
| `visual-memphis` | Style · 风格 | [Memphis Design · 孟菲斯设计](https://starvingarc.github.io/agent-ui-atlas/?family=memphis) |
| `visual-monochrome` | Trait · 特征 | [Monochrome · 单色系](https://starvingarc.github.io/agent-ui-atlas/?trait=monochrome) |
| `visual-natural` | Style · 风格 | [Organic Modernism · 有机现代主义](https://starvingarc.github.io/agent-ui-atlas/?family=organic) |
| `visual-nature` | Related · 近似 | [Fluid Design · 流体风格](https://starvingarc.github.io/agent-ui-atlas/?family=fluid) |
| `visual-neoBrutalism` | Style · 风格 | [Neo-Brutalism · 新粗野主义](https://starvingarc.github.io/agent-ui-atlas/?family=brutal) |
| `visual-neon` | Trait · 特征 | [Neon glow · 霓虹辉光](https://starvingarc.github.io/agent-ui-atlas/?trait=neon) |
| `visual-neonCyberpunk` | Example · 案例 | [Cyberpunk Neon · 霓虹赛博朋克](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=cyberpunk-neon) |
| `visual-neonNoir` | Example · 案例 | [Neon Noir · 霓虹黑色电影](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=neon-noir) |
| `visual-organic` | Style · 风格 | [Organic Modernism · 有机现代主义](https://starvingarc.github.io/agent-ui-atlas/?family=organic) |
| `visual-outlineStyle` | Style · 风格 | [Outline Design · 线框风格](https://starvingarc.github.io/agent-ui-atlas/?family=outline) |
| `visual-paperCutout` | Style · 风格 | [Papercut Art · 剪纸风格](https://starvingarc.github.io/agent-ui-atlas/?family=papercut) |
| `visual-particle` | Example · 案例 | [Particle Network UI · 粒子网络 UI](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=particle-network-ui) |
| `visual-popArt` | Style · 风格 | [Pop Art · 波普艺术](https://starvingarc.github.io/agent-ui-atlas/?family=pop) |
| `visual-scandi` | Style · 风格 | [Scandinavian Design · 北欧设计](https://starvingarc.github.io/agent-ui-atlas/?family=scandi) |
| `visual-sciFiHud` | Style · 风格 | [Futuristic UI · 科幻界面风格](https://starvingarc.github.io/agent-ui-atlas/?family=hud) |
| `visual-smoke` | Example · 案例 | [Atmospheric Haze · 烟雾光效](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=smoke-ui) |
| `visual-soft-ui` | Style · 风格 | [Neumorphism · 新拟物主义](https://starvingarc.github.io/agent-ui-atlas/?family=soft) |
| `visual-softUI` | Style · 风格 | [Neumorphism · 新拟物主义](https://starvingarc.github.io/agent-ui-atlas/?family=soft) |
| `visual-solarpunk` | Style · 风格 | [Solarpunk · 太阳朋克](https://starvingarc.github.io/agent-ui-atlas/?family=solar) |
| `visual-spotlight` | Example · 案例 | [Spotlight UI · 聚光灯界面](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=spotlight-ui) |
| `visual-utilityFirst` | Outside · 未归类 | — |
| `visual-vaporwave` | Style · 风格 | [Vaporwave · 蒸汽波](https://starvingarc.github.io/agent-ui-atlas/?family=vapor) |
| `visual-wabiSabi` | Style · 风格 | [Wabi-sabi · 侘寂美学](https://starvingarc.github.io/agent-ui-atlas/?family=wabi) |
| `visual-y2k` | Style · 风格 | [Y2K Aesthetic · 千禧年美学](https://starvingarc.github.io/agent-ui-atlas/?family=y2k) |

### UI UX Pro Max

[src/ui-ux-pro-max/data/styles.csv](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/6232af2d96dd32274d7fbbac67c3ae3f3fffc71d/src/ui-ux-pro-max/data/styles.csv) · 89 entries / 条

| Source ID · 来源标识 | Classification · 归类 | Atlas entry · 图鉴入口 |
|---|---|---|
| `minimalism-and-swiss-style` | Style · 风格 | [Minimalism · 极简主义](https://starvingarc.github.io/agent-ui-atlas/?family=minimal) / [International Typographic Style · 国际主义平面设计](https://starvingarc.github.io/agent-ui-atlas/?family=swiss) |
| `neumorphism` | Style · 风格 | [Neumorphism · 新拟物主义](https://starvingarc.github.io/agent-ui-atlas/?family=soft) |
| `glassmorphism` | Style · 风格 | [Glassmorphism · 玻璃拟态](https://starvingarc.github.io/agent-ui-atlas/?family=glass) |
| `brutalism` | Style · 风格 | [Web Brutalism · 网页粗野主义](https://starvingarc.github.io/agent-ui-atlas/?family=raw) |
| `3d-and-hyperrealism` | Style · 风格 | [Hyperrealism · 超写实主义](https://starvingarc.github.io/agent-ui-atlas/?family=realism) |
| `vibrant-and-block-based` | Trait · 特征 | [Color blocking · 撞色拼接](https://starvingarc.github.io/agent-ui-atlas/?trait=color-block) |
| `dark-mode-oled` | Example · 案例 | [OLED Dark UI · OLED 纯黑界面](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=oled-dark-ui) |
| `accessible-and-ethical` | Outside · 未归类 | — |
| `claymorphism` | Style · 风格 | [Claymorphism · 黏土拟态](https://starvingarc.github.io/agent-ui-atlas/?family=clay) |
| `aurora-ui` | Style · 风格 | [Aurora UI · 极光风格](https://starvingarc.github.io/agent-ui-atlas/?family=aurora) |
| `retro-futurism` | Style · 风格 | [Retrofuturism · 复古未来主义](https://starvingarc.github.io/agent-ui-atlas/?family=future) |
| `flat-design` | Style · 风格 | [Flat Design · 扁平化设计](https://starvingarc.github.io/agent-ui-atlas/?family=flat) |
| `skeuomorphism` | Style · 风格 | [Skeuomorphism · 拟物化设计](https://starvingarc.github.io/agent-ui-atlas/?family=skeuo) |
| `liquid-glass` | Example · 案例 | [Liquid Glass · 液态玻璃风格](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=liquid-glass) |
| `motion-driven` | Collection · 专题 | [Motion · 动效](https://starvingarc.github.io/agent-ui-atlas/?type=motion_layer) |
| `micro-interactions` | Related · 近似 | [Motion Primitives · Motion Primitives 动效](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=motion-primitives) |
| `inclusive-design` | Outside · 未归类 | — |
| `zero-interface` | Outside · 未归类 | — |
| `soft-ui-evolution` | Style · 风格 | [Neumorphism · 新拟物主义](https://starvingarc.github.io/agent-ui-atlas/?family=soft) |
| `hero-centric-design` | Retired · 已弃用 | — |
| `conversion-optimized` | Retired · 已弃用 | — |
| `feature-rich-showcase` | Retired · 已弃用 | — |
| `minimal-and-direct` | Retired · 已弃用 | — |
| `social-proof-focused` | Retired · 已弃用 | — |
| `interactive-product-demo` | Retired · 已弃用 | — |
| `trust-and-authority` | Retired · 已弃用 | — |
| `storytelling-driven` | Retired · 已弃用 | — |
| `data-dense-dashboard` | Example · 案例 | [Dense Data UI · 密集数据界面](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=dense-data-ui) |
| `heat-map-and-heatmap-style` | Component · 组件 | [Heatmap · 热力图](https://starvingarc.github.io/agent-ui-atlas/?component=heatmap) |
| `executive-dashboard` | Related · 近似 | [Dashboard · 仪表盘布局](https://starvingarc.github.io/agent-ui-atlas/?layout=data) |
| `real-time-monitoring` | Related · 近似 | [Mission Control Telemetry · 任务控制遥测界面](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=mission-control-telemetry) |
| `drill-down-analytics` | Related · 近似 | [Dashboard · 仪表盘布局](https://starvingarc.github.io/agent-ui-atlas/?layout=data) |
| `comparative-analysis-dashboard` | Related · 近似 | [Dashboard · 仪表盘布局](https://starvingarc.github.io/agent-ui-atlas/?layout=data) |
| `predictive-analytics` | Related · 近似 | [Dashboard · 仪表盘布局](https://starvingarc.github.io/agent-ui-atlas/?layout=data) |
| `user-behavior-analytics` | Related · 近似 | [Dashboard · 仪表盘布局](https://starvingarc.github.io/agent-ui-atlas/?layout=data) |
| `financial-dashboard` | Related · 近似 | [Dashboard · 仪表盘布局](https://starvingarc.github.io/agent-ui-atlas/?layout=data) |
| `sales-intelligence-dashboard` | Related · 近似 | [Dashboard · 仪表盘布局](https://starvingarc.github.io/agent-ui-atlas/?layout=data) |
| `neubrutalism` | Style · 风格 | [Neo-Brutalism · 新粗野主义](https://starvingarc.github.io/agent-ui-atlas/?family=brutal) |
| `bento-box-grid` | Layout · 布局 | [Bento grid · Bento 网格](https://starvingarc.github.io/agent-ui-atlas/?layout=bento) |
| `y2k-aesthetic` | Style · 风格 | [Y2K Aesthetic · 千禧年美学](https://starvingarc.github.io/agent-ui-atlas/?family=y2k) |
| `cyberpunk-ui` | Style · 风格 | [Cyberpunk · 赛博朋克](https://starvingarc.github.io/agent-ui-atlas/?family=cyber) |
| `organic-biophilic` | Example · 案例 | [Organic Biophilic · 有机亲自然风格](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=organic-biophilic) |
| `ai-native-ui` | Collection · 专题 | [Agent UI · 智能体界面](https://starvingarc.github.io/agent-ui-atlas/?type=agent) |
| `memphis-design` | Style · 风格 | [Memphis Design · 孟菲斯设计](https://starvingarc.github.io/agent-ui-atlas/?family=memphis) |
| `vaporwave` | Style · 风格 | [Vaporwave · 蒸汽波](https://starvingarc.github.io/agent-ui-atlas/?family=vapor) |
| `dimensional-layering` | Trait · 特征 | [Layered depth · 景深层次](https://starvingarc.github.io/agent-ui-atlas/?trait=depth) |
| `exaggerated-minimalism` | Example · 案例 | [Bold Minimalism · 强对比极简](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=bold-minimal) |
| `kinetic-typography` | Motion · 动效 | [Kinetic Typography · 动态字体动效](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=kinetic-typography) |
| `parallax-storytelling` | Motion · 动效 | [Parallax Storytelling · 视差叙事动效](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=parallax-storytelling) |
| `swiss-modernism-2-0` | Style · 风格 | [International Typographic Style · 国际主义平面设计](https://starvingarc.github.io/agent-ui-atlas/?family=swiss) |
| `hud-sci-fi-fui` | Style · 风格 | [Futuristic UI · 科幻界面风格](https://starvingarc.github.io/agent-ui-atlas/?family=hud) |
| `pixel-art` | Style · 风格 | [Pixel Art · 像素艺术](https://starvingarc.github.io/agent-ui-atlas/?family=pixel) |
| `bento-grids` | Retired · 已弃用 | — |
| `spatial-ui-visionos` | Style · 风格 | [Spatial Design · 空间界面设计](https://starvingarc.github.io/agent-ui-atlas/?family=spatial) |
| `e-ink-paper` | Style · 风格 | [Electronic Paper · 电子纸风格](https://starvingarc.github.io/agent-ui-atlas/?family=eink) |
| `gen-z-chaos-maximalism` | Style · 风格 | [Maximalism · 极繁主义](https://starvingarc.github.io/agent-ui-atlas/?family=maximal) |
| `biomimetic-organic-2-0` | Example · 案例 | [Biomorphic Design · 生物形态设计](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=biomorphic-ui) |
| `anti-polish-raw-aesthetic` | Related · 近似 | [Web Brutalism · 网页粗野主义](https://starvingarc.github.io/agent-ui-atlas/?family=raw) |
| `tactile-digital-deformable-ui` | Example · 案例 | [Tactile Digital UI · 触感数字界面](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=tactile-digital-ui) |
| `nature-distilled` | Style · 风格 | [Organic Modernism · 有机现代主义](https://starvingarc.github.io/agent-ui-atlas/?family=organic) |
| `interactive-cursor-design` | Motion · 动效 | [Interactive Cursor Motion · 交互光标动效](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=interactive-cursor-motion) |
| `voice-first-multimodal` | Component · 组件 | [Voice controls · 语音控件](https://starvingarc.github.io/agent-ui-atlas/?component=voice) |
| `3d-product-preview` | Related · 近似 | [3D Hyperreal UI · 3D 超写实界面](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=3d-hyperreal-ui) |
| `gradient-mesh-aurora-evolved` | Example · 案例 | [Mesh Gradient · 网格渐变](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=mesh-gradient) |
| `editorial-grid-magazine` | Style · 风格 | [Editorial Design · 编辑设计](https://starvingarc.github.io/agent-ui-atlas/?family=editorial) |
| `chromatic-aberration-rgb-split` | Trait · 特征 | [Chromatic aberration · 色差效果](https://starvingarc.github.io/agent-ui-atlas/?trait=chromatic) |
| `vintage-analog-retro-film` | Related · 近似 | [Analog Video Art · 模拟录像风格](https://starvingarc.github.io/agent-ui-atlas/?family=analog) |
| `bauhaus` | Style · 风格 | [Bauhaus · 包豪斯](https://starvingarc.github.io/agent-ui-atlas/?family=bauhaus) |
| `minimalist-monochrome` | Trait · 特征 | [Monochrome · 单色系](https://starvingarc.github.io/agent-ui-atlas/?trait=monochrome) |
| `modern-dark-cinema-mobile` | Related · 近似 | [Modern Dark Cinema · 现代暗黑电影风格](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=modern-dark-cinema) |
| `saas-mobile-high-tech-boutique` | Related · 近似 | [Technical Minimalism · 技术极简主义](https://starvingarc.github.io/agent-ui-atlas/?family=tech) |
| `terminal-cli-mobile` | Related · 近似 | [Terminal Aesthetic · 终端美学](https://starvingarc.github.io/agent-ui-atlas/?family=terminal) |
| `kinetic-brutalism-mobile` | Related · 近似 | [Web Brutalism · 网页粗野主义](https://starvingarc.github.io/agent-ui-atlas/?family=raw) |
| `flat-design-mobile-touch-first` | Related · 近似 | [Flat Design · 扁平化设计](https://starvingarc.github.io/agent-ui-atlas/?family=flat) |
| `material-you-md3-mobile` | Related · 近似 | [Material Design · 质感设计](https://starvingarc.github.io/agent-ui-atlas/?family=material) |
| `neo-brutalism-mobile` | Related · 近似 | [Neo-Brutalism · 新粗野主义](https://starvingarc.github.io/agent-ui-atlas/?family=brutal) |
| `bold-typography-mobile-poster` | Related · 近似 | [Typographic Design · 字体主导设计](https://starvingarc.github.io/agent-ui-atlas/?family=type) |
| `academia-scholarly-mobile` | Related · 近似 | [Dark Academia · 暗黑学院风](https://starvingarc.github.io/agent-ui-atlas/?family=academia) |
| `cyberpunk-mobile-hud` | Related · 近似 | [Cyberpunk · 赛博朋克](https://starvingarc.github.io/agent-ui-atlas/?family=cyber) |
| `bitcoin-defi-mobile` | Outside · 未归类 | — |
| `claymorphism-mobile` | Related · 近似 | [Claymorphism · 黏土拟态](https://starvingarc.github.io/agent-ui-atlas/?family=clay) |
| `enterprise-saas-mobile` | Related · 近似 | [Corporate Modernism · 企业现代主义](https://starvingarc.github.io/agent-ui-atlas/?family=corporate) |
| `sketch-hand-drawn-mobile` | Related · 近似 | [Doodle Art · 涂鸦手绘](https://starvingarc.github.io/agent-ui-atlas/?family=doodle) |
| `neumorphism-mobile` | Related · 近似 | [Neumorphism · 新拟物主义](https://starvingarc.github.io/agent-ui-atlas/?family=soft) |
| `fluent-2` | Style · 风格 | [Fluent Design · 流畅设计](https://starvingarc.github.io/agent-ui-atlas/?family=fluent) |
| `shopify-polaris` | Example · 案例 | [Shopify Polaris · Shopify Polaris 商家后台](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=shopify-polaris) |
| `spectrum-design-system` | Example · 案例 | [Adobe Spectrum · Adobe Spectrum 风格](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=adobe-spectrum) |
| `spectrum-2` | Example · 案例 | [Adobe Spectrum 2 · Adobe Spectrum 2 设计系统](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=spectrum-two) |
| `apple-native-experience` | Related · 近似 | [Apple · 苹果风格](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=apple) |

### UI Design Gallery

[index.html](https://github.com/MdSagorMunshi/UIDesignGallery/blob/37d6feb41d8e15f4e7576b2f21a721534a5095de/index.html) · 90 entries / 条

| Source ID · 来源标识 | Classification · 归类 | Atlas entry · 图鉴入口 |
|---|---|---|
| `skeuomorphism` | Style · 风格 | [Skeuomorphism · 拟物化设计](https://starvingarc.github.io/agent-ui-atlas/?family=skeuo) |
| `flat-design` | Style · 风格 | [Flat Design · 扁平化设计](https://starvingarc.github.io/agent-ui-atlas/?family=flat) |
| `material-design` | Style · 风格 | [Material Design · 质感设计](https://starvingarc.github.io/agent-ui-atlas/?family=material) |
| `material-you` | Style · 风格 | [Material Design · 质感设计](https://starvingarc.github.io/agent-ui-atlas/?family=material) |
| `minimalism` | Style · 风格 | [Minimalism · 极简主义](https://starvingarc.github.io/agent-ui-atlas/?family=minimal) |
| `brutalism` | Style · 风格 | [Web Brutalism · 网页粗野主义](https://starvingarc.github.io/agent-ui-atlas/?family=raw) |
| `neo-brutalism` | Style · 风格 | [Neo-Brutalism · 新粗野主义](https://starvingarc.github.io/agent-ui-atlas/?family=brutal) |
| `swiss-design` | Style · 风格 | [International Typographic Style · 国际主义平面设计](https://starvingarc.github.io/agent-ui-atlas/?family=swiss) |
| `flat-20` | Style · 风格 | [Semi-flat Design · 半扁平化设计](https://starvingarc.github.io/agent-ui-atlas/?family=semi-flat) |
| `claymorphism` | Style · 风格 | [Claymorphism · 黏土拟态](https://starvingarc.github.io/agent-ui-atlas/?family=clay) |
| `organic-design` | Style · 风格 | [Organic Modernism · 有机现代主义](https://starvingarc.github.io/agent-ui-atlas/?family=organic) |
| `biomorphic-design` | Example · 案例 | [Biomorphic Design · 生物形态设计](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=biomorphic-ui) |
| `hyperrealistic-design` | Style · 风格 | [Hyperrealism · 超写实主义](https://starvingarc.github.io/agent-ui-atlas/?family=realism) |
| `industrial-ui` | Style · 风格 | [Industrial Design · 工业设计风格](https://starvingarc.github.io/agent-ui-atlas/?family=industrial) |
| `3d-ui` | Related · 近似 | [Spatial Design · 空间界面设计](https://starvingarc.github.io/agent-ui-atlas/?family=spatial) |
| `isometric-design` | Style · 风格 | [Isometric Design · 等轴测风格](https://starvingarc.github.io/agent-ui-atlas/?family=isometric) |
| `glassmorphism` | Style · 风格 | [Glassmorphism · 玻璃拟态](https://starvingarc.github.io/agent-ui-atlas/?family=glass) |
| `liquid-glass` | Example · 案例 | [Liquid Glass · 液态玻璃风格](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=liquid-glass) |
| `aurora-ui` | Style · 风格 | [Aurora UI · 极光风格](https://starvingarc.github.io/agent-ui-atlas/?family=aurora) |
| `holographic-design` | Style · 风格 | [Holographic Design · 全息风格](https://starvingarc.github.io/agent-ui-atlas/?family=holo) |
| `liquid-design` | Style · 风格 | [Fluid Design · 流体风格](https://starvingarc.github.io/agent-ui-atlas/?family=fluid) |
| `retro-design` | Style · 风格 | [Retro Computing · 复古计算机风格](https://starvingarc.github.io/agent-ui-atlas/?family=retro) |
| `y2k-design` | Style · 风格 | [Y2K Aesthetic · 千禧年美学](https://starvingarc.github.io/agent-ui-atlas/?family=y2k) |
| `vaporwave-design` | Style · 风格 | [Vaporwave · 蒸汽波](https://starvingarc.github.io/agent-ui-atlas/?family=vapor) |
| `memphis-design` | Style · 风格 | [Memphis Design · 孟菲斯设计](https://starvingarc.github.io/agent-ui-atlas/?family=memphis) |
| `pixel-art-design` | Style · 风格 | [Pixel Art · 像素艺术](https://starvingarc.github.io/agent-ui-atlas/?family=pixel) |
| `retro-futurism` | Style · 风格 | [Retrofuturism · 复古未来主义](https://starvingarc.github.io/agent-ui-atlas/?family=future) |
| `neo-futurism` | Style · 风格 | [Neo-futurism · 新未来主义](https://starvingarc.github.io/agent-ui-atlas/?family=neo-future) |
| `hand-drawn-design` | Style · 风格 | [Doodle Art · 涂鸦手绘](https://starvingarc.github.io/agent-ui-atlas/?family=doodle) |
| `comic-design` | Style · 风格 | [Comic Art · 漫画风格](https://starvingarc.github.io/agent-ui-atlas/?family=comic) |
| `cyberpunk-design` | Style · 风格 | [Cyberpunk · 赛博朋克](https://starvingarc.github.io/agent-ui-atlas/?family=cyber) |
| `futuristic-ui` | Style · 风格 | [Futuristic UI · 科幻界面风格](https://starvingarc.github.io/agent-ui-atlas/?family=hud) |
| `futurism` | Style · 风格 | [Futurism · 未来主义](https://starvingarc.github.io/agent-ui-atlas/?family=futurism) |
| `hud-interface` | Style · 风格 | [Futuristic UI · 科幻界面风格](https://starvingarc.github.io/agent-ui-atlas/?family=hud) |
| `terminal-cli` | Style · 风格 | [Terminal Aesthetic · 终端美学](https://starvingarc.github.io/agent-ui-atlas/?family=terminal) |
| `immersive-design` | Example · 案例 | [Immersive Exhibit UI · 沉浸展览界面](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=immersive-exhibit-ui) |
| `spatial-computing` | Style · 风格 | [Spatial Design · 空间界面设计](https://starvingarc.github.io/agent-ui-atlas/?family=spatial) |
| `editorial-design` | Style · 风格 | [Editorial Design · 编辑设计](https://starvingarc.github.io/agent-ui-atlas/?family=editorial) |
| `typography-first` | Style · 风格 | [Typographic Design · 字体主导设计](https://starvingarc.github.io/agent-ui-atlas/?family=type) |
| `postmodern-design` | Style · 风格 | [Postmodernism · 后现代主义](https://starvingarc.github.io/agent-ui-atlas/?family=postmodern) |
| `card-based-design` | Component · 组件 | [Cards · 卡片](https://starvingarc.github.io/agent-ui-atlas/?component=cards) |
| `bento-design` | Layout · 布局 | [Bento grid · Bento 网格](https://starvingarc.github.io/agent-ui-atlas/?layout=bento) |
| `modular-design` | Layout · 布局 | [Modular grid · 模块网格](https://starvingarc.github.io/agent-ui-atlas/?layout=grid) |
| `atomic-design` | Outside · 未归类 | — |
| `dashboard-design` | Layout · 布局 | [Dashboard · 仪表盘布局](https://starvingarc.github.io/agent-ui-atlas/?layout=data) |
| `data-viz-design` | Component · 组件 | [Charts · 图表](https://starvingarc.github.io/agent-ui-atlas/?component=charts) |
| `motion-design` | Collection · 专题 | [Motion · 动效](https://starvingarc.github.io/agent-ui-atlas/?type=motion_layer) |
| `microinteraction-design` | Related · 近似 | [Motion Primitives · Motion Primitives 动效](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=motion-primitives) |
| `parallax-design` | Motion · 动效 | [Parallax Storytelling · 视差叙事动效](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=parallax-storytelling) |
| `scroll-based-design` | Motion · 动效 | [Scrollytelling · 滚动叙事动效](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=scrollytelling) |
| `kinetic-design` | Related · 近似 | [Kinetic Typography · 动态字体动效](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=kinetic-typography) |
| `interactive-design` | Outside · 未归类 | — |
| `gamified-design` | Outside · 未归类 | — |
| `high-contrast-design` | Trait · 特征 | [High contrast · 高对比度](https://starvingarc.github.io/agent-ui-atlas/?trait=contrast) |
| `accessible-design` | Outside · 未归类 | — |
| `dark-mode-design` | Tone · 明暗 | [Dark · 暗色](https://starvingarc.github.io/agent-ui-atlas/?tone=dark) |
| `light-mode-design` | Tone · 明暗 | [Light · 浅色](https://starvingarc.github.io/agent-ui-atlas/?tone=light) |
| `monochrome-design` | Trait · 特征 | [Monochrome · 单色系](https://starvingarc.github.io/agent-ui-atlas/?trait=monochrome) |
| `corporate-ui` | Style · 风格 | [Corporate Modernism · 企业现代主义](https://starvingarc.github.io/agent-ui-atlas/?family=corporate) |
| `saas-ui` | Related · 近似 | [Technical Minimalism · 技术极简主义](https://starvingarc.github.io/agent-ui-atlas/?family=tech) |
| `ecommerce-ui` | Related · 近似 | [Shopify Polaris · Shopify Polaris 商家后台](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=shopify-polaris) |
| `apple-hig` | Related · 近似 | [Apple · 苹果风格](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=apple) |
| `fluent-ui` | Style · 风格 | [Fluent Design · 流畅设计](https://starvingarc.github.io/agent-ui-atlas/?family=fluent) |
| `mobile-first` | Outside · 未归类 | — |
| `app-like-design` | Outside · 未归类 | — |
| `dynamic-island` | Component · 组件 | [Dynamic Island · 灵动岛](https://starvingarc.github.io/agent-ui-atlas/?component=island) |
| `luxury-ui` | Style · 风格 | [Luxury Minimalism · 奢华极简主义](https://starvingarc.github.io/agent-ui-atlas/?family=luxury) |
| `dark-luxury` | Example · 案例 | [TypeUI Refined · TypeUI 精细排版](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=typeui-refined) |
| `ambient-design` | Trait · 特征 | [Ambient glow · 环境光晕](https://starvingarc.github.io/agent-ui-atlas/?trait=glow) |
| `experimental-design` | Related · 近似 | [Anti-design · 反设计](https://starvingarc.github.io/agent-ui-atlas/?family=anti) |
| `artistic-ui` | Outside · 未归类 | — |
| `generative-ai-design` | Related · 近似 | [Agent UI · 智能体界面](https://starvingarc.github.io/agent-ui-atlas/?type=agent) |
| `ai-native-ui` | Collection · 专题 | [Agent UI · 智能体界面](https://starvingarc.github.io/agent-ui-atlas/?type=agent) |
| `generative-design` | Style · 风格 | [Generative Art · 生成艺术](https://starvingarc.github.io/agent-ui-atlas/?family=generative) |
| `parametric-design` | Example · 案例 | [Quantized Line Field · 量化线场](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=quantized-line-field) |
| `abstract-design` | Style · 风格 | [Abstract Art · 抽象艺术](https://starvingarc.github.io/agent-ui-atlas/?family=abstract) |
| `geometric-design` | Style · 风格 | [Geometric Modernism · 几何现代主义](https://starvingarc.github.io/agent-ui-atlas/?family=geometric) |
| `kawaii-ui` | Style · 风格 | [Kawaii · 日系可爱风](https://starvingarc.github.io/agent-ui-atlas/?family=kawaii) |
| `biophilic-design` | Example · 案例 | [Organic Biophilic · 有机亲自然风格](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=organic-biophilic) |
| `maximalism` | Style · 风格 | [Maximalism · 极繁主义](https://starvingarc.github.io/agent-ui-atlas/?family=maximal) |
| `maximalist-digital` | Style · 风格 | [Maximalism · 极繁主义](https://starvingarc.github.io/agent-ui-atlas/?family=maximal) |
| `gradient-design` | Style · 风格 | [Gradient Design · 渐变风格](https://starvingarc.github.io/agent-ui-atlas/?family=gradient) |
| `soft-ui` | Style · 风格 | [Neumorphism · 新拟物主义](https://starvingarc.github.io/agent-ui-atlas/?family=soft) |
| `neumorphism` | Style · 风格 | [Neumorphism · 新拟物主义](https://starvingarc.github.io/agent-ui-atlas/?family=soft) |
| `human-centered` | Outside · 未归类 | — |
| `adaptive-design` | Outside · 未归类 | — |
| `responsive-design` | Outside · 未归类 | — |
| `illustration-based` | Style · 风格 | [Illustrative Design · 插画风格](https://starvingarc.github.io/agent-ui-atlas/?family=illustrated) |
| `cartoon-ui` | Related · 近似 | [Comic Art · 漫画风格](https://starvingarc.github.io/agent-ui-atlas/?family=comic) |
| `spatial-design` | Style · 风格 | [Spatial Design · 空间界面设计](https://starvingarc.github.io/agent-ui-atlas/?family=spatial) |

### UI Promptly

[designs](https://github.com/dotHP-harshu/ui-promptly/tree/8fa8fe0418a7a7710c3b8e53cdeab1f006748718/designs) · 25 entries / 条

| Source ID · 来源标识 | Classification · 归类 | Atlas entry · 图鉴入口 |
|---|---|---|
| `art-deco` | Style · 风格 | [Art Deco · 装饰艺术](https://starvingarc.github.io/agent-ui-atlas/?family=deco) |
| `bauhaus` | Style · 风格 | [Bauhaus · 包豪斯](https://starvingarc.github.io/agent-ui-atlas/?family=bauhaus) |
| `corporate-professional` | Style · 风格 | [Corporate Modernism · 企业现代主义](https://starvingarc.github.io/agent-ui-atlas/?family=corporate) |
| `dark-mode-first` | Tone · 明暗 | [Dark · 暗色](https://starvingarc.github.io/agent-ui-atlas/?tone=dark) |
| `editorial` | Style · 风格 | [Editorial Design · 编辑设计](https://starvingarc.github.io/agent-ui-atlas/?family=editorial) |
| `flat` | Style · 风格 | [Flat Design · 扁平化设计](https://starvingarc.github.io/agent-ui-atlas/?family=flat) |
| `glassmorphism` | Style · 风格 | [Glassmorphism · 玻璃拟态](https://starvingarc.github.io/agent-ui-atlas/?family=glass) |
| `gradient-modern` | Style · 风格 | [Gradient Design · 渐变风格](https://starvingarc.github.io/agent-ui-atlas/?family=gradient) |
| `japandi` | Style · 风格 | [Japandi · 日式北欧风](https://starvingarc.github.io/agent-ui-atlas/?family=japandi) |
| `kinetic` | Related · 近似 | [Kinetic Typography · 动态字体动效](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=kinetic-typography) |
| `luxury-minimal` | Style · 风格 | [Luxury Minimalism · 奢华极简主义](https://starvingarc.github.io/agent-ui-atlas/?family=luxury) |
| `material` | Style · 风格 | [Material Design · 质感设计](https://starvingarc.github.io/agent-ui-atlas/?family=material) |
| `metropolitan` | Example · 案例 | [Metropolitan · 都市现代风](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=metropolitan) |
| `minimal` | Style · 风格 | [Minimalism · 极简主义](https://starvingarc.github.io/agent-ui-atlas/?family=minimal) |
| `modernist` | Related · 近似 | [International Typographic Style · 国际主义平面设计](https://starvingarc.github.io/agent-ui-atlas/?family=swiss) |
| `monochromatic` | Trait · 特征 | [Monochrome · 单色系](https://starvingarc.github.io/agent-ui-atlas/?trait=monochrome) |
| `neo-geo` | Example · 案例 | [Neo-Geo · 新几何主义](https://starvingarc.github.io/agent-ui-atlas/?view=library&style=neo-geo) |
| `neobrutalist` | Style · 风格 | [Neo-Brutalism · 新粗野主义](https://starvingarc.github.io/agent-ui-atlas/?family=brutal) |
| `neumorphic` | Style · 风格 | [Neumorphism · 新拟物主义](https://starvingarc.github.io/agent-ui-atlas/?family=soft) |
| `organic-fluid` | Style · 风格 | [Organic Modernism · 有机现代主义](https://starvingarc.github.io/agent-ui-atlas/?family=organic) / [Fluid Design · 流体风格](https://starvingarc.github.io/agent-ui-atlas/?family=fluid) |
| `retro-futuristic` | Style · 风格 | [Retrofuturism · 复古未来主义](https://starvingarc.github.io/agent-ui-atlas/?family=future) |
| `scandinavian` | Style · 风格 | [Scandinavian Design · 北欧设计](https://starvingarc.github.io/agent-ui-atlas/?family=scandi) |
| `swiss` | Style · 风格 | [International Typographic Style · 国际主义平面设计](https://starvingarc.github.io/agent-ui-atlas/?family=swiss) |
| `tech-forward` | Style · 风格 | [Technical Minimalism · 技术极简主义](https://starvingarc.github.io/agent-ui-atlas/?family=tech) |
| `typography-first` | Style · 风格 | [Typographic Design · 字体主导设计](https://starvingarc.github.io/agent-ui-atlas/?family=type) |
