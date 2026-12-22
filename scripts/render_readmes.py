#!/usr/bin/env python3
"""Render the human-facing README files from catalog.yaml."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

import yaml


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


def style_rows(catalog: dict, category: str, lang: str) -> list[str]:
    rows = []
    styles = sorted(
        (style for style in catalog["styles"] if style["category"] == category),
        key=lambda style: style["sort_key"].casefold(),
    )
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
    components = catalog["components"]
    full = "docs/catalog.zh-CN.md" if zh else "docs/catalog.md"
    index = {a["id"]: a for a in styles}
    en_site = f'<a href="{site_url("en")}">{tr("Open website", "English site")} ↗</a>'
    zh_site = f'<a href="{site_url("zh")}">打开中文站 ↗</a>'
    first, second = (zh_site, en_site) if zh else (en_site, zh_site)
    intro = tr(
        f"Explore <strong>{len(styles):,} design examples</strong> by style or component.<br>"
        "Try a style on a prompt input, table or dialog, then copy the prompt for your coding agent.",
        f"按风格和组件查找 <strong>{len(styles):,} 个设计案例</strong>。<br>"
        "在输入框、表格或弹窗上试试效果，再把提示词复制给编程助手。",
    )
    cover = tr("Open Agent UI Atlas — Liquid Glass and the featured styles",
               "打开 Agent UI Atlas 中文站，浏览液态玻璃等精选风格")
    lines = [
        "<!-- Generated from catalog.yaml. Do not edit this file directly. -->",
        "",
        '<h1 align="center">Agent UI Atlas</h1>',
        "",
        f'<h3 align="center">{first} &nbsp;·&nbsp; {second}</h3>',
        "",
        f'<p align="center">{intro}</p>',
        "",
        f"[![{cover}](docs/atlas.jpg)]({site_url(lang)})",
        "",
        " · ".join([
            browse(tr("**Browse the library**", "**浏览全部案例**"), view="library"),
            browse(tr("Agent UI", "智能体界面"), type="agent"),
            browse(tr("Motion", "动效"), type="motion_layer"),
            browse(tr(f"{len(catalog['skills'])} skills & resources", f"{len(catalog['skills'])} 项技能与资源"), type="skills"),
            tr("[中文说明](README.zh-CN.md)", "[English README](README.md)"),
        ]),
        "",
        "## " + tr("Find a component", "找组件"),
        "",
        tr(f"Press `/` to search, or choose one of {len(families)} style families and filter by component.",
           f"按 `/` 搜索，或从 {len(families)} 个风格分类中选一个，再按组件筛选。"),
        "",
        " · ".join(
            browse(f"{families[f][lang]} × {components[c][lang]}", family=f, component=c)
            for f, c in [("minimal", "composer"), ("dark", "tables"), ("quiet", "forms")]
        ),
        "",
        tr("Open a design, add an optional image style or motion effect, then select **Copy prompt**. Component links marked ↗ open the original resources.",
           "点开案例，按需添加图像风格和动效，再点「复制提示词」。带 ↗ 的组件链接可直达原始资料。"),
        "",
        "<details>",
        "<summary>" + tr(f"All {len(components)} component filters", f"全部 {len(components)} 个组件筛选项") + "</summary>",
        "",
        " · ".join(browse(c[lang], component=key) for key, c in components.items()),
        "",
        "</details>",
        "",
        "## " + tr("Visual styles", "视觉风格"),
        "",
        tr("| Style | Matches | Sample |", "| 风格 | 匹配数 | 示例 |"),
        "|---|---:|---|",
    ]
    for key, family in families.items():
        members = [a for a in styles if key in a["families"]]
        featured = next((index[x] for x in catalog["deck"] if index[x] in members), members[0])
        label = browse(family[lang], family=key)
        example = browse(featured["name"][lang], view="library", style=featured["id"])
        lines.append(f"| {label} | {len(members)} | {example} |")

    lines.extend([
        "",
        tr("Styles can belong to multiple families. Each has a local sample. Atlas interpretations, upstream studies and live websites are labeled separately.",
           "一条记录可以对应多种风格。每条都配有本地示例，详情区分本站演绎、上游设计样本和真实网站。"),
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
        lines.append(f'- [{tr(en, cn)}]({full}#{anchor})')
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
    for category, anchor, en_title, zh_title in CATEGORIES:
        lines.extend(
            [
                "",
                f'<a id="{anchor}"></a>',
                "",
                f"## {zh_title if zh else en_title}",
                "",
                (
                    "| 风格名 | 英文名 / 别名 | 视觉特征 | 适合场景 | 预览 / 体验 | Agent 可用资源 |"
                    if zh
                    else "| Style | Alias | Visual Cues | Best For | Preview / Try | Agent Resources |"
                ),
                "|---|---|---|---|---|---|",
                *style_rows(catalog, category, lang),
            ]
        )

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


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Fail when generated README files are stale")
    parser.add_argument("--site", action="store_true", help="Also build the GitHub Pages data file")
    args = parser.parse_args()
    catalog = load_catalog()
    if args.site:
        data = json.dumps(catalog, ensure_ascii=False, separators=(",", ":"))
        (ROOT / "docs/atlas.json").write_text(data, encoding="utf-8")
    outputs = {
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
