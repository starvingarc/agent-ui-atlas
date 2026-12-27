#!/usr/bin/env python3
"""Render the human-facing README files from catalog.yaml."""

from __future__ import annotations

import argparse
import base64
import json
import sys
from pathlib import Path

import yaml
from rjsmin import jsmin


ROOT = Path(__file__).resolve().parents[1]
CATALOG_PATH = ROOT / "catalog.yaml"

CATEGORIES = [
    ("brand", "brand-and-product-styles", "🔖 Brand and Product Styles", "🔖 品牌与产品风格"),
    ("general", "general-ui-design-languages", "🎨 General UI Design Languages", "🎨 通用 UI 设计语言"),
    ("game_ip_scene", "game-ip-and-scene-themes", "🎮 Game, IP, and Scene Themes", "🎮 游戏、IP 与场景主题"),
    ("reference", "reference-interfaces", "🧠 Reference Interfaces", "🧠 参考型界面"),
    ("image_layer", "image-layers", "🖼️ Image Layers", "🖼️ 图像素材层"),
    ("motion_layer", "motion-layers", "✨ Motion Layers", "✨ 动效层"),
]


def load_catalog() -> dict:
    with CATALOG_PATH.open(encoding="utf-8") as handle:
        return yaml.safe_load(handle)


def localized(value, lang: str):
    if isinstance(value, dict):
        return value[lang]
    return value


def cell(value: str) -> str:
    return str(value).replace("|", "\\|").replace("\n", " ").strip()


def prose_list(values: list[str], lang: str) -> str:
    separator = "、" if lang == "zh" else ", "
    return separator.join(cell(item) for item in values)


def resource_links(resources: list[dict], lang: str) -> str:
    links = []
    for resource in resources:
        label = localized(resource["label"], lang)
        links.append(f"[{cell(label)}]({resource['url']})")
    return " · ".join(links)


PREVIEW_KINDS = {
    "interactive_demo": {"en": "Interactive demo", "zh": "交互演示"},
    "showcase": {"en": "Showcase", "zh": "风格展示"},
    "live_site": {"en": "Live website", "zh": "真实网站"},
}


def preview_links(record: dict, lang: str) -> str:
    previews = record.get("previews", [])
    if not previews:
        return "暂未收录" if lang == "zh" else "Not yet listed"
    return " · ".join(
        f"[{cell(p['label'][lang])}]({p['url']}) ({PREVIEW_KINDS[p['kind']][lang]})"
        for p in previews
    )


def preview_hub_rows(catalog: dict, lang: str) -> list[str]:
    return [
        f"| {cell(hub['name'])} | {cell(hub['summary'][lang])} | {preview_links(hub, lang)} |"
        for hub in catalog.get("preview_hubs", [])
    ]


def style_rows(items: list[dict], lang: str) -> list[str]:
    rows = []
    styles = sorted(items, key=lambda style: style["sort_key"].casefold())
    for style in styles:
        name = cell(style["name"][lang])
        name = f"[{name}]({site_url(lang, view='library', style=style['id'])})"
        aliases = prose_list(style["aliases"][lang], lang)
        cues = prose_list(style["visual_cues"][lang], lang)
        best_for = prose_list(style["best_for"][lang], lang)
        resources = resource_links(style["resources"], lang)
        rows.append(f"| {name} | {aliases} | {cues} | {best_for} | {preview_links(style, lang)} | {resources} |")
    return rows


def quick_pick_rows(catalog: dict, lang: str, style_index: dict[str, dict]) -> list[str]:
    rows = []
    for group in catalog["quick_picks"]:
        links = []
        for style_id in group["style_ids"]:
            style = style_index[style_id]
            label = style["name"][lang]
            resource = next((r for r in style["resources"] if r.get("canonical")), style["resources"][0])
            if style.get("previews"):
                url = style["previews"][0]["url"]
                spec = "规范" if lang == "zh" else "spec"
                links.append(f"[{cell(label)}]({url}) ([{spec}]({resource['url']}))")
            else:
                links.append(f"[{cell(label)}]({resource['url']})")
        rows.append(f"| {cell(group['label'][lang])} | {' · '.join(links)} |")
    return rows


def skill_rows(catalog: dict, lang: str) -> list[str]:
    rows = []
    for skill in catalog["skills"]:
        roles = prose_list(skill["roles"][lang], lang)
        summary = cell(skill["summary"][lang])
        rows.append(f"| {cell(skill['name'])} | {roles} | {summary} | {preview_links(skill, lang)} | [Skill]({skill['url']}) |")
    return rows


SITE = "https://starvingarc.github.io/agent-ui-atlas/"


def site_url(lang, **params):
    from urllib.parse import urlencode

    # The two home links declare their language. Existing English deep links default to English.
    if not params or lang == "zh":
        params["lang"] = lang
    return SITE + "?" + urlencode(params)


def render(catalog: dict, lang: str) -> str:
    zh = lang == "zh"

    def tr(en, cn):
        return cn if zh else en

    def browse(label, **params):
        return f"[{label}]({site_url(lang, **params)})"

    styles = catalog["styles"]
    families = catalog["families"]
    full = "docs/catalog.zh-CN.md" if zh else "docs/catalog.md"
    index = {a["id"]: a for a in styles}
    en_site = f'<a href="{site_url("en")}">{tr("Open website", "English site")}</a>'
    zh_site = f'<a href="{site_url("zh")}">打开中文站</a>'
    first, second = (zh_site, en_site) if zh else (en_site, zh_site)
    visual = sum(bool(s["families"]) for s in styles)
    intro = tr(
        f"Explore <strong>{len(families)} UI styles</strong> in <strong>{len(styles):,} examples</strong>.<br>"
        "Find a component, compare visual treatments and copy a design prompt for your coding agent.",
        f"从 <strong>{len(families)} 种界面风格</strong> 和 <strong>{len(styles):,} 个设计案例</strong> 中找灵感。<br>"
        "按标签找组件，试用不同的视觉风格，再把提示词复制给编程助手。",
    )
    cover = tr("Open Agent UI Atlas — Liquid Glass and the featured styles",
               "打开 Agent UI Atlas 中文站，浏览液态玻璃等精选风格")
    comparison = tr("A model selector across styles", "同一个模型选择器的多种视觉风格")
    component_count = len(catalog["components"])
    agent_count = sum(bool(a.get("agent_ui")) for a in styles)
    shortcuts = [
        (tr(f"{component_count} components", f"{component_count} 种组件"), site_url(lang, view="components")),
        (tr(f"{len(families)} styles", f"{len(families)} 种风格"), site_url(lang, view="styles")),
        (tr(f"{agent_count} agent interfaces", f"{agent_count} 个智能体界面"), site_url(lang, type="agent")),
    ]
    links = " · ".join(f'<a href="{url}">{label}</a>' for label, url in shortcuts)
    lines = [
        "<!-- Generated from catalog.yaml. Do not edit this file directly. -->",
        "",
        '<h1 align="center">Agent UI Atlas</h1>',
        "",
        f'<h3 align="center">{first} · {second}</h3>',
        "",
        f'<p align="center">{intro}</p>',
        "",
        f'<p align="center">{links}</p>',
        "",
        f"[![{cover}](docs/atlas.jpg)]({site_url(lang)})",
        "",
        " · ".join([
            browse(tr("**Component index**", "**看图找组件**"), view="components"),
            browse(tr("Style index", "风格目录"), view="styles"),
            browse(tr("Filter examples", "筛选全部案例"), view="library"),
            browse(tr(f"{len(catalog['skills'])} skills & resources", f"{len(catalog['skills'])} 项技能与资源"), type="skills"),
            tr("[中文说明](README.zh-CN.md)", "[English README](README.md)"),
        ]),
        "",
        "## " + tr("Find a design", "找设计"),
        "",
        tr("Press `/` to search in English or Chinese. Try a name like **Swiss Style** or **毛玻璃**. "
           "Choose several options in a filter to match any of them. Each additional filter narrows the results.",
           "按 `/` 搜中英文名称或别名，例如 **Swiss Style**、**毛玻璃**。同一栏多选，符合任一项就会显示。跨栏筛选时，结果需同时符合各栏条件。"),
        "",
        " · ".join([
            browse(tr("Glassmorphism × Dark × Bento", "玻璃拟态 × 暗色 × Bento"), family="glass", tone="dark", layout="bento"),
            browse(tr("Minimalism × Prompt input", "极简主义 × 对话输入框"), family="minimal", component="composer"),
            browse(tr("Dark × Data table", "暗色 × 数据表格"), tone="dark", component="tables"),
            browse(tr("Japanese minimalism × Forms", "日式极简 × 表单"), family="quiet", component="forms"),
        ]),
        "",
        tr("Turn recognized keywords into tags, then use **Copy link** to share your filters. **Copy prompt** includes the component in view and any image or motion layer you add.",
           "识别出的关键词可以转成可移除的筛选标签。「复制链接」分享当前筛选，「复制提示词」带上当前组件和选配的图像、动效。"),
        "",
        "## " + tr("Explore agent interfaces", "智能体界面"),
        "",
        f"[![{tr('Six agent interface studies', '六种智能体任务界面')}]"
        f"(docs/agent-{lang}.jpg)]({site_url(lang, type='agent')})",
        "",
        " · ".join([
            browse(tr("Voice session", "语音会话"), view="library", style="agents-starter"),
            browse(tr("Code review", "代码审查"), view="library", style="codex-workspace"),
            browse(tr("Research brief", "研究简报"), view="library", style="gpt-researcher"),
            browse(tr("Review inbox", "人工审核"), view="library", style="langchain-inbox"),
            browse(tr("Agent handoff", "智能体交接"), view="library", style="voice-agent-openai"),
            browse(tr(f"All {agent_count} interfaces ↗", f"全部 {agent_count} 个智能体界面 ↗"), type="agent"),
        ]),
        "",
        "## " + tr("Find a component by sight", "看图找组件"),
        "",
        f"[![{tr('Component index', '组件目录')}](docs/components-{lang}.jpg)]({site_url(lang, view='components')})",
        "",
        tr("Pick a group or search for a term such as **tool call**. Choose a style to preview the whole group in it. "
           "Open a tile for design notes or follow **Sources** to the documentation, code or example.",
           "按用途分组浏览，或直接搜「工具调用」。选定风格后，整组组件会一起换装。点开卡片查看设计要点，点「组件来源」直达文档、代码或样本。"),
        "",
        " · ".join(browse(title[lang], view="components", group=key)
                   for key, title in catalog["component_groups"].items()),
        "",
        " · ".join([
            browse(tr("Agent tools in a terminal", "终端美学 × 智能体工具"), view="components", group="agent", family="terminal"),
            browse(tr("Blueprint workflows", "工程蓝图 × 工作流画布"), view="components", group="workflow", family="blueprint"),
            browse(tr("Swiss charts", "瑞士风格 × 数据可视化"), view="components", group="charts", family="swiss"),
        ]),
        "",
        "## " + tr("Compare the same component across styles", "同一个组件，不同的风格"),
        "",
        f"[![{comparison}](docs/compare-{lang}.png)]({site_url(lang, view='styles', demo='model')})",
        "",
        " · ".join([
            browse(tr("Model selector", "模型选择器"), view="styles", demo="model"),
            browse(tr("Prompt input", "对话输入框"), view="styles", demo="composer"),
            browse(tr("Action approval", "操作审批"), view="styles", demo="approval"),
            browse(tr("Workflow canvas", "工作流画布"), view="styles", demo="workflow"),
            browse(tr("Data table", "数据表格"), view="styles", demo="tables"),
        ]),
        "",
        tr(f"Compare {component_count} component patterns in {len(families)} styles. The previews are independent visual studies. "
           "To find code or documentation, choose a component in the library and enable **With source links**. ",
           f"{component_count} 种组件可以在 {len(families)} 种风格间切换。预览由本站演绎。要找具体代码或文档，在图库选择组件后开启「仅含组件来源」，点击带 ↗ 的组件链接。") +
        browse(tr("See model selector sources ↗", "查看模型选择器来源 ↗"), component="model", linked=1),
        "",
        "<details>",
        "<summary>" + tr("All filters", "全部筛选标签") + "</summary>",
        "",
    ]
    for param, field, en, cn in [
        ("component", "components", "Components", "组件"),
        ("layout", "layouts", "Layouts", "布局"),
        ("trait", "traits", "Visual traits", "视觉特征"),
        ("tone", "tones", "Tone", "明暗"),
    ]:
        items = catalog[field]
        lines.extend([f"**{tr(en, cn)} ({len(items)})**", ""])
        if field in {"components", "traits"}:
            lines.extend([tr(f"| Group | {en} |", f"| 分组 | {cn} |"), "|---|---|"])
            for group, title in catalog[f"{param}_groups"].items():
                links = [browse(a[lang], **{param: key}) for key, a in items.items() if a["group"] == group]
                lines.append(f"| {title[lang]} | {' · '.join(links)} |")
        else:
            lines.append(" · ".join(browse(a[lang], **{param: key}) for key, a in items.items()))
        lines.append("")
    lines.extend([
        "</details>",
        "",
        "## " + tr("Style index", "风格目录"),
        "",
        tr(f"{visual:,} interface examples have one primary style. Style filters include secondary matches too. "
           "Image and motion references are listed separately.",
           f"{visual:,} 个界面案例各有一个主风格，筛选时也会匹配次级风格。图像和动效单独收录。"),
        "",
        tr("| Group | Styles |", "| 风格组 | 风格 |"),
        "|---|---|",
    ])
    for key, group in catalog["style_groups"].items():
        label = browse(group[lang], view="styles", group=key)
        terms = [browse(item[lang], family=k) for k, item in families.items() if item["group"] == key]
        lines.append(f"| {label} | {' · '.join(terms)} |")
    lines.extend([
        "",
        tr("[Visual language field guide](docs/visual-languages.md) · [Classification and coverage](docs/coverage.md)",
           "[界面风格手册](docs/visual-languages.md) · [术语规则与来源覆盖表](docs/coverage.md)"),
        "",
        '<a id="quick-picks"></a>',
        "",
        "## " + tr("Quick picks", "按意图选择"),
        "",
        tr("| Intent | Try a style |", "| 意图 | 查看样本 |"),
        "|---|---|",
    ])
    for group in catalog["quick_picks"]:
        picks = [browse(index[k]["name"][lang], view="library", style=k) for k in group["style_ids"]]
        lines.append(f"| {group['label'][lang]} | {' · '.join(picks)} |")
    lines.extend([
        "",
        '<a id="try-before-building"></a>',
        "",
        "## " + tr("Catalog & provenance", "目录与来源"),
        "",
        f"[{tr('Full Markdown index', '完整 Markdown 目录')}]({full}) · [catalog.yaml](catalog.yaml) · [AGENTS.md](AGENTS.md) · "
        f"[{tr('Release notes & attribution', '更新说明与署名')}](docs/updates/{catalog['last_reviewed']}.md)",
        "",
    ])
    for category, anchor, en, cn in CATEGORIES:
        lines.append(f'<a id="{anchor}"></a>')
        lines.append(f'- [{tr(en, cn)}]({site_url(lang, type=category)})')
    lines.extend([
        "",
        '<a id="agent-design-skills"></a>',
        "",
        f"[{tr('Agent design skills', 'Agent 设计技能')}]({full}#agent-design-skills)",
        "",
        '<a id="license-and-disclaimer"></a>',
        "",
        tr("Original curation and prose are [CC BY 4.0](LICENSE). Third-party works retain their own licenses. This is an independent reference project. Names and visual examples imply no endorsement or permission to reuse brand assets.",
           "原创整理和文字采用 [CC BY 4.0](LICENSE)。第三方内容沿用各自许可。本项目独立整理，名称和示例不代表官方背书或品牌素材授权。"),
    ])
    return "\n".join(lines) + "\n"


def render_index(catalog: dict, lang: str) -> str:
    zh = lang == "zh"
    lines = [
        "<!-- Generated from catalog.yaml. Do not edit this file directly. -->",
        "",
        "# Agent UI Atlas",
        "",
        (f"[**打开中文站 ↗**]({site_url(lang)}) · [风格索引](../README.zh-CN.md)" if zh else
         f"[**Open website ↗**]({site_url(lang)}) · [Visual index](../README.md)"),
        "",
        "| 入口 | 可以看什么 | 上游预览 |" if zh else "| Resource | What to explore | Upstream previews |",
        "|---|---|---|",
        *preview_hub_rows(catalog, lang),
        "",
        "| 意图 | 上游预览与规范 |" if zh else "| Intent | Previews and sources |",
        "|---|---|",
        *quick_pick_rows(catalog, lang, {a["id"]: a for a in catalog["styles"]}),
    ]
    columns = (
        "| 案例 | 别名 | 视觉特征 | 适合场景 | 预览 / 体验 | Agent 可用资源 |"
        if zh else "| Example | Alias | Visual cues | Best for | Preview / Try | Agent resources |"
    )
    rule = "|---|---|---|---|---|---|"
    lines.extend([
        "",
        "## 风格目录" if zh else "## Style index",
        "",
        " · ".join(f"[{item[lang]}](#group-{key})" for key, item in catalog["style_groups"].items()),
        "",
        ("每个界面案例只在主风格下列出一次。[网站筛选](%s)也包含次级风格。" if zh else
         "Each interface appears once under its primary style. [Website filters](%s) also match secondary styles.")
        % site_url(lang, view="library"),
        "",
    ])
    # Keep previously shared section links useful after reorganizing by style.
    for category, anchor, en_title, zh_title in CATEGORIES:
        if not category.endswith("_layer"):
            lines.extend([
                f'<a id="{anchor}"></a>',
                f'- [{zh_title if zh else en_title}]({site_url(lang, type=category)})',
            ])
    grouped = {}
    for style in catalog["styles"]:
        key = style["families"][0] if style["families"] else style["category"]
        grouped.setdefault(key, []).append(style)
    for key, group in catalog["style_groups"].items():
        lines.extend(["", f'<a id="group-{key}"></a>', "", "## " + group[lang]])
        for code, item in catalog["families"].items():
            if item["group"] != key:
                continue
            name = f"{item['zh']} · {item['en']}" if zh else item["en"]
            url = site_url(lang, family=code)
            lines.extend([
                "",
                f'<a id="style-{code}"></a>',
                "",
                f"### [{name}]({url})",
                "",
                item["definition"][lang],
                "",
                columns, rule, *style_rows(grouped[code], lang),
            ])
    for category, anchor, en_title, zh_title in CATEGORIES:
        if category.endswith("_layer"):
            lines.extend([
                "", f'<a id="{anchor}"></a>', "", f"## {zh_title if zh else en_title}", "",
                columns, rule, *style_rows(grouped[category], lang),
            ])

    lines.extend([
        "",
        '<a id="agent-design-skills"></a>',
        "",
        "## Agent 设计技能" if zh else "## Agent Design Skills",
        "",
        "| 技能 | 角色 | 擅长 | 预览 | 来源 |" if zh else "| Skill | Role | Best at | Preview | Source |",
        "|---|---|---|---|---|",
        *skill_rows(catalog, lang),
    ])
    return "\n".join(lines) + "\n"


def render_guides(catalog: dict) -> str:
    """Give every style a stable target, including the canonical Atlas studies."""
    by_id = {a["id"]: a for a in catalog["styles"]}
    groups = catalog["style_groups"]
    lines = [
        "<!-- Generated from catalog.yaml. Do not edit this file directly. -->",
        "",
        "# Visual language field guide · 界面风格手册",
        "",
        "Choose a visual language, then try it on a component. Each entry gives a recognition cue and "
        "a practical design suggestion. The linked references provide context. The interface studies "
        "and recommendations are Atlas interpretations.",
        "",
        "从视觉特征辨认风格，再把设计要点用到组件上。外部资料提供视觉背景或设计参考，"
        "界面演绎和建议由图鉴整理。查具体实现时，打开组件目录中的「组件来源」。",
        "",
        f"[Component index]({site_url('en', view='components')}) · "
        f"[组件目录]({site_url('zh', view='components')}) · [Coverage · 术语与覆盖](coverage.md)",
        "",
    ]
    for key, group in groups.items():
        size = sum(f["group"] == key for f in catalog["families"].values())
        lines.append(f"- [{group['en']} · {group['zh']}](#group-{key}) ({size})")
    for key, group in groups.items():
        lines.extend(["", f'<a id="group-{key}"></a>', "", f"## {group['en']} · {group['zh']}"])
        for code, family in catalog["families"].items():
            if family["group"] != key:
                continue
            example = by_id[family["example"]]
            resources = example["resources"]
            source = next((r for r in resources if r["type"] == "visual_reference"), None)
            source = source or next(r for r in resources if r.get("canonical"))
            lines.extend(["", f'<a id="{code}"></a>', "", f"### {family['en']} · {family['zh']}", ""])
            for lang in ("en", "zh"):
                cue, tip = family["definition"][lang], family["guidance"][lang]
                lines.extend([cue + (" " if lang == "en" else "") + tip, ""])
            lines.append(" · ".join([
                f"[Example]({site_url('en', view='library', style=example['id'])})",
                f"[Try components]({site_url('en', view='components', family=code)})",
                f"[看样本]({site_url('zh', view='library', style=example['id'])})",
                f"[试用组件]({site_url('zh', view='components', family=code)})",
                f"[Reference · 参考资料](<{source['url']}>)",
            ]))
    return "\n".join(lines) + "\n"


def featured_catalog(catalog: dict) -> dict:
    """Everything needed to browse the deck and copy a complete brief before search loads."""
    by_id = {a["id"]: a for a in catalog["styles"]}
    # Search-only fields on individual cards already travel with the full index.
    cards = [
        {k: v for k, v in by_id[key].items() if k not in ("aliases", "keywords", "sort_key")}
        for key in catalog["deck"]
    ]
    layers = [a for a in catalog["styles"] if a["category"].endswith("_layer")]
    fields = ("id", "category", "name", "visual_cues", "resources", "skill_overrides")
    needed = {key for a in cards + layers for key in a.get("skill_overrides", [])}
    data = {
        "deck": catalog["deck"],
        "styles": cards + [{k: a[k] for k in fields if k in a} for a in layers],
        "skills": [s for s in catalog["skills"] if s["id"] in needed],
        "component_groups": catalog["component_groups"],
        "trait_groups": catalog["trait_groups"],
        "style_groups": catalog["style_groups"],
    }
    # Keep the URL vocabulary so shared filters survive a slow or failed download.
    for field in ("families", "tones", "layouts", "traits", "components"):
        data[field] = {
            key: {k: item[k] for k in ("en", "zh", "group", "aliases") if k in item}
            for key, item in catalog[field].items()
        }
    for card in cards:
        key = card["families"][0]
        data["families"][key]["guidance"] = catalog["families"][key]["guidance"]
    return data


def render_home(catalog: dict) -> str:
    template = (ROOT / "scripts/index.html").read_text(encoding="utf-8")
    # The deck needs no second round trip for CSS, JS, or a separate manifest.
    mark = base64.b64encode((ROOT / "docs/mark.svg").read_bytes()).decode("ascii")
    template = template.replace("{{mark}}", "data:image/svg+xml;base64," + mark)
    for asset in ("atlas.css", "markup.js", "search.js", "atlas.js"):
        source = (ROOT / "docs" / asset).read_text(encoding="utf-8")
        if asset.endswith(".js"):
            # The page shares the same declarations as the standalone ES modules.
            source = "\n".join(line.removeprefix("export ") for line in source.splitlines())
            source = jsmin(source)
        template = template.replace("{{" + asset + "}}", source)
    # Keep the filter aliases in this response, after the interactive deck.
    featured = featured_catalog(catalog)
    aliases = {
        field: {key: tag.pop("aliases") for key, tag in featured[field].items() if "aliases" in tag}
        for field in ("families", "tones", "layouts", "traits", "components")
    }

    def inline(value: dict) -> str:
        # Catalog text can contain literal HTML, closing script tags and template markers.
        return json.dumps(value, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")

    head, rest = template.split("{{featured}}")
    body, tail = rest.split("{{aliases}}")
    return head + inline(featured) + body + inline(aliases) + tail


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Fail when generated README files are stale")
    parser.add_argument("--site", action="store_true", help="Also build the GitHub Pages homepage and data")
    args = parser.parse_args()
    catalog = load_catalog()
    if args.site:
        data = json.dumps(catalog, ensure_ascii=False, separators=(",", ":"))
        (ROOT / "docs/atlas.json").write_text(data, encoding="utf-8")
        (ROOT / "docs/index.html").write_text(render_home(catalog), encoding="utf-8")
    outputs = {
        ROOT / "docs/visual-languages.md": render_guides(catalog),
        ROOT / "docs/catalog.md": render_index(catalog, "en"),
        ROOT / "docs/catalog.zh-CN.md": render_index(catalog, "zh"),
        ROOT / "README.md": render(catalog, "en"),
        ROOT / "README.zh-CN.md": render(catalog, "zh"),
    }
    stale = []
    for path, content in outputs.items():
        if args.check:
            if not path.exists() or path.read_text(encoding="utf-8") != content:
                stale.append(path.name)
        else:
            path.write_text(content, encoding="utf-8")
    if stale:
        print(f"Stale generated files: {', '.join(stale)}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
