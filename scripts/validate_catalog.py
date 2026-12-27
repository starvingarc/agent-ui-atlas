#!/usr/bin/env python3
"""Validate catalog structure, language purity, references, and coverage."""

from __future__ import annotations

import re
import sys
from collections import Counter
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

import yaml


ROOT = Path(__file__).resolve().parents[1]
EXPECTED_COUNTS = {
    "brand": 905,
    "general": 304,
    "game_ip_scene": 24,
    "reference": 122,
    "image_layer": 36,
    "motion_layer": 18,
}
RESOURCE_TYPES = {
    "design_spec",
    "agent_skill",
    "component_library",
    "prompt_library",
    "reference_implementation",
    "visual_reference",
    "background_theme",
    "image_resource",
    "motion_resource",
}
EXPECTED_SKILL_IDS = {
    "openai-frontend",
    "web-design-skills",
    "apple-design",
    "ios-interface",
    "mobile-review",
    "ui-styles",
    "frontend-skills",
    "design-agent-skills",
    "swiftui-expert",
    "remotion",
    "vue-skills",
    "react-skills",
    "composition-patterns",
    "expo-skills",
    "frontend-slides",
    "design-taste",
    "awesome-design-md",
    "design-md-jp",
    "open-design",
    "stylekit",
    "ui-ux-pro-max",
    "emil-design-engineering",
    "ux-ui-agent-skills",
    "shadcn-ui",
    "daisyui",
    "userinterface-wiki",
    "memi-design-skills",
    "agentation",
    "anthropic-frontend-design",
    "dembrandt",
    "designer-skills",
    "github-premium-frontend",
    "google-design-md",
    "gpt-image-2-skill",
    "hallmark",
    "impeccable",
    "interface-design",
    "interfaces",
    "lottiefiles-motion-design",
    "stitch-skills",
    "taste-skill",
    "ui-skills",
    "vercel-web-design-guidelines",
}
EXPECTED_DEFAULT_SKILLS = {
    "ui_generation": ["anthropic-frontend-design"],
    "visual_polish": ["impeccable"],
    "ui_audit": ["hallmark", "vercel-web-design-guidelines", "interfaces"],
    "design_extraction": ["ui-skills", "dembrandt"],
    "image_layer": ["gpt-image-2-skill"],
    "motion_layer": ["lottiefiles-motion-design"],
}
EXPECTED_QUICK_PICK_IDS = {
    "premium-minimal",
    "warm-editorial",
    "playful-friendly",
    "dark-technical",
    "retro-game",
    "commerce-lifestyle",
    "agent-productivity",
    "spatial-immersive",
}
NEW_STYLE_IDS = {
    "9h-nine-hours",
    "comic-book-ui",
    "corporate-clean",
    "creative-studio",
    "developer-terminal",
    "editorial-magazine",
    "fresh-market",
    "gungendo",
    "hakkaisan",
    "impressionist-oil-ui",
    "kaminashi",
    "light-marketplace",
    "maximalism",
    "neon-tokyo",
    "neo-brutalist-playful",
    "neo-brutalist-soft",
    "particle-network-ui",
    "pola-museum-of-art",
    "tokyo-metropolitan-teien-art-museum",
    "warm-dashboard",
}
MERGED_SOURCE_URLS = {
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/apple-style.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/brutalist-web.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/dark-mode.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/fluent-design.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/geometric-bold.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/github-style.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/ink-wash.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/linear-style.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/luxury-retail.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/material-design.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/minimalist-flat.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/natural-organic.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/neon-gradient.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/notion-style.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/oversized-typography.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/parallax-sections.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/pixel-art.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/retro-vintage.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/shopify-clean.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/sketch-style.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/stripe-style.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/warm-organic.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/watercolor-art.ts",
    "https://github.com/AnxForever/stylekit/blob/main/lib/styles/watercolor-style.ts",
    "https://github.com/marvkr/better-design/tree/175e7ba49bcf83857abc32933686b5aa3abb197e/components/beam-custom",
    "https://github.com/marvkr/better-design/tree/main/components/linear-quality",
    "https://github.com/marvkr/better-design/tree/main/components/pillow-light",
}
JP_RE = re.compile(r"[\u3040-\u30ff]")
CJK_RE = re.compile(r"[\u3040-\u30ff\u3400-\u9fff]")
ID_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
BANNED_ZH = (
    "Japanese brand reference",
    "Measured Japanese web specification",
    "Distinctive design detail",
    "Distinctive brand-specific design detail",
)


def flatten_strings(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, list):
        for item in value:
            yield from flatten_strings(item)
    elif isinstance(value, dict):
        for item in value.values():
            yield from flatten_strings(item)


def fail(errors: list[str], message: str) -> None:
    errors.append(message)


def validate_display_language(errors: list[str], context: str, value: dict) -> None:
    if not isinstance(value, dict) or "en" not in value or "zh" not in value:
        fail(errors, f"{context} must contain en and zh")
        return
    for text in flatten_strings(value["en"]):
        if CJK_RE.search(text):
            fail(errors, f"{context} English text contains CJK: {text}")
    for text in flatten_strings(value["zh"]):
        if JP_RE.search(text):
            fail(errors, f"{context} Chinese text contains Japanese kana: {text}")


def valid_https(url) -> bool:
    if not isinstance(url, str) or any(ch.isspace() for ch in url):
        return False
    try:
        parsed = urlparse(url)
        return parsed.scheme == "https" and bool(parsed.hostname) and not parsed.username and not parsed.password
    except ValueError:
        return False


def valid_date(value) -> bool:
    try:
        return isinstance(value, str) and date.fromisoformat(value).isoformat() == value
    except ValueError:
        return False


def validate_previews(errors: list[str], context: str, record: dict) -> None:
    previews = record.get("previews", [])
    if not isinstance(previews, list):
        fail(errors, f"{context}: previews must be a list")
        return
    seen = set()
    for p in previews:
        if not isinstance(p, dict):
            fail(errors, f"{context}: preview must be an object")
            continue
        url = p.get("url")
        if not valid_https(url):
            fail(errors, f"{context}: invalid preview URL {url}")
        elif url in seen:
            fail(errors, f"{context}: duplicate preview URL {url}")
        else:
            seen.add(url)
        if p.get("kind") not in {"interactive_demo", "showcase", "live_site"}:
            fail(errors, f"{context}: invalid preview kind {p.get('kind')}")
        validate_display_language(errors, f"{context}: preview label", p.get("label"))
        if isinstance(p.get("label"), dict) and any(not p['label'].get(lang) for lang in ('en', 'zh')):
            fail(errors, f"{context}: preview labels may not be empty")
        if not valid_date(p.get("checked_on")):
            fail(errors, f"{context}: checked_on must be an ISO date")


SAMPLE_LAYOUTS = {
    "form", "chat", "chart", "task", "code", "store", "editorial", "radio", "os", "voice", "flow",
}

# Some preview sections show several controls, and upstream IDs can be
# singular, plural or abbreviated. Restrict alternate anchors by component.
PREVIEW_SECTIONS = {
    "input": {"#forms", "#search"},
    "textarea": {"#forms"},
    "select": {"#forms", "#search"},
    "checkbox": {"#forms"},
    "radio": {"#forms"},
    "typography": {"#type", "#font"},
    "badge": {"#badges", "#tags"},
    "tag": {"#tags"},
    "messages": {"#chat"},
    "tables": {"#table"},
}


def validate_gallery(errors: list[str], catalog: dict) -> None:
    styles = {s["id"]: s for s in catalog["styles"]}
    deck = catalog.get("deck", [])
    if len(deck) != 12 or len(set(deck)) != 12:
        fail(errors, "the featured deck needs 12 distinct styles")
    for key in deck:
        if key not in styles or not (ROOT / "docs/deck" / f"{key}.webp").is_file():
            fail(errors, f"unknown or missing cover: {key}")
    # Only the first family owns the entry in the index. Secondary families
    # stay searchable without repeating an entry under several headings.
    dimensions = ("families", "layouts", "traits", "components")
    groups = {"style_groups": "families", "component_groups": "components", "trait_groups": "traits"}
    for group in (*groups, *dimensions, "tones"):
        terms = catalog.get(group, {})
        if not terms:
            fail(errors, f"missing {group}")
        seen = {}
        for key, label in terms.items():
            validate_display_language(errors, key, label)
            if not isinstance(label, dict) or not all(label.get(lang) for lang in ("en", "zh")):
                fail(errors, f"{key}: empty {group} label")
                continue
            for lang in ("en", "zh"):
                title = label[lang].casefold()
                if title in seen and seen[title] != key:
                    fail(errors, f"{key}: ambiguous {group} label {title}")
                seen[title] = key
            if group in groups:
                used = any(a.get("group") == key for a in catalog.get(groups[group], {}).values())
            elif group == "tones":
                used = any(a.get("tone") == key for a in styles.values())
            else:
                used = any(key in a.get(group, []) for a in styles.values())
            if not ID_RE.fullmatch(key) or not used:
                fail(errors, f"invalid or unused {group}: {key}")
            if group == "components":
                if label.get("group") not in catalog.get("component_groups", {}):
                    fail(errors, f"{key}: missing component group")
                if label.get("family") not in catalog.get("families", {}):
                    fail(errors, f"{key}: invalid component example style")
                if not any(key in s.get("component_links", {}) for s in styles.values()):
                    fail(errors, f"{key}: missing component source")
            if group == "traits" and label.get("group") not in catalog.get("trait_groups", {}):
                fail(errors, f"{key}: missing trait group")
            if group not in groups:
                aliases = label.get("aliases")
                if not isinstance(aliases, list) or not aliases or not all(isinstance(v, str) and v.strip() for v in aliases):
                    fail(errors, f"{key}: invalid aliases")
            if group in ("families", "components"):
                definition = label.get("definition", {})
                validate_display_language(errors, f"{key} definition", definition)
                if not isinstance(definition, dict) or not all(definition.get(lang) for lang in ("en", "zh")):
                    fail(errors, f"{key}: empty definition")
            if group == "families":
                if label.get("group") not in catalog.get("style_groups", {}):
                    fail(errors, f"{key}: missing style group")
                guidance = label.get("guidance", {})
                validate_display_language(errors, f"{key} guidance", guidance)
                if not isinstance(guidance, dict) or not all(guidance.get(lang) for lang in ("en", "zh")):
                    fail(errors, f"{key}: empty guidance")
                example = styles.get(label.get("example"), {})
                if example.get("families", [])[:1] != [key]:
                    fail(errors, f"{key}: example must have this primary family")

    assets = set()
    for key, style in styles.items():
        if style["category"].endswith("_layer"):
            if any(style.get(k) for k in (*dimensions, "tone")):
                fail(errors, f"{key}: supporting layers must not be classified as interfaces")
        else:
            if not style.get("families"):
                fail(errors, f"{key}: missing style family")
            if style.get("tone") not in catalog.get("tones", {}):
                fail(errors, f"{key}: invalid sample tone")
        for group in dimensions:
            tags = style.get(group, [])
            if not isinstance(tags, list) or len(tags) != len(set(tags)) or set(tags) - catalog.get(group, {}).keys():
                fail(errors, f"{key}: unknown or duplicate {group}")
        for component, href in style.get("component_links", {}).items():
            named_section = href == "#" + component or href in PREVIEW_SECTIONS.get(component, ())
            anchor = named_section and any(
                p["url"].startswith("https://kzhrknt.github.io/awesome-design-md-jp/")
                for p in style.get("previews", [])
            )
            if component not in style.get("components", []) or not (anchor or valid_https(href)):
                fail(errors, f"{key}: invalid component target {component}")
        sample = style.get("sample", {})
        modes = {"asset", "layout", "motion", "component"} & sample.keys()
        if len(modes) != 1 or not re.fullmatch(r"#[0-9a-fA-F]{6}", sample.get("accent", "")):
            fail(errors, f"{key}: invalid visual sample")
        if "layout" in sample and sample["layout"] not in SAMPLE_LAYOUTS:
            fail(errors, f"{key}: unknown layout")
        if "component" in sample and sample["component"] not in style.get("components", []):
            fail(errors, f"{key}: example must include its sample component")
        if (style["category"] == "motion_layer") != ("motion" in modes) or sample.get("motion", key) != key:
            fail(errors, f"{key}: motion sample mismatch")
        if "asset" in sample:
            asset = sample["asset"]
            path = ROOT / "docs/samples" / f"{asset}.webp"
            if not ID_RE.fullmatch(asset) or asset in assets or not path.is_file():
                fail(errors, f"{key}: invalid, missing or duplicate asset {asset}")
            else:
                with path.open("rb") as f:
                    if f.read(12)[8:] != b"WEBP":
                        fail(errors, f"{key}: expected WebP image")
            assets.add(asset)


def main() -> int:
    catalog = yaml.safe_load((ROOT / "catalog.yaml").read_text(encoding="utf-8"))
    errors: list[str] = []
    if catalog.get("schema_version") != 1:
        fail(errors, "schema_version must be 1")
    if not valid_date(catalog.get("last_reviewed")):
        fail(errors, "last_reviewed must be an ISO date")

    styles = catalog.get("styles", [])
    skills = catalog.get("skills", [])
    counts = Counter(style.get("category") for style in styles)
    if dict(counts) != EXPECTED_COUNTS:
        fail(errors, f"category counts mismatch: {dict(counts)}")
    if len(styles) != sum(EXPECTED_COUNTS.values()):
        fail(errors, f"expected {sum(EXPECTED_COUNTS.values())} styles, found {len(styles)}")

    validate_gallery(errors, catalog)
    ids = [style.get("id") for style in styles]
    names = [style.get("name", {}).get("en") for style in styles]
    for label, values in (("id", ids), ("English name", names)):
        duplicates = [value for value, count in Counter(values).items() if count > 1]
        if duplicates:
            fail(errors, f"duplicate {label}: {duplicates[:10]}")
    style_ids = set(ids)
    if not NEW_STYLE_IDS.issubset(style_ids):
        fail(errors, f"missing planned styles: {sorted(NEW_STYLE_IDS - style_ids)}")

    sort_keys: dict[str, set[str]] = {key: set() for key in EXPECTED_COUNTS}
    all_urls: list[str] = []
    for style in styles:
        sid = style.get("id", "<missing>")
        validate_previews(errors, sid, style)
        if "reviewed_on" in style and not valid_date(style["reviewed_on"]):
            fail(errors, f"{sid}: invalid reviewed_on")
        if not ID_RE.fullmatch(sid):
            fail(errors, f"invalid style id: {sid}")
        category = style.get("category")
        if category not in EXPECTED_COUNTS:
            fail(errors, f"{sid}: invalid category {category}")
            continue
        sort_key = style.get("sort_key")
        if not sort_key:
            fail(errors, f"{sid}: missing sort_key")
        elif sort_key.casefold() in sort_keys[category]:
            fail(errors, f"{sid}: duplicate sort_key in {category}: {sort_key}")
        else:
            sort_keys[category].add(sort_key.casefold())

        for field in ("name", "aliases", "visual_cues", "best_for"):
            value = style.get(field)
            if not isinstance(value, dict) or "en" not in value or "zh" not in value:
                fail(errors, f"{sid}: {field} must contain en and zh")
                continue
            if field != "name" and (not value["en"] or not value["zh"]):
                fail(errors, f"{sid}: {field} may not be empty")
            for text in flatten_strings(value["en"]):
                if CJK_RE.search(text):
                    fail(errors, f"{sid}: English {field} contains CJK text: {text}")
            for text in flatten_strings(value["zh"]):
                if JP_RE.search(text):
                    fail(errors, f"{sid}: Chinese {field} contains Japanese kana: {text}")
                for phrase in BANNED_ZH:
                    if phrase in text:
                        fail(errors, f"{sid}: Chinese {field} contains legacy phrase: {phrase}")

        if not style.get("keywords"):
            fail(errors, f"{sid}: keywords may not be empty")
        resources = style.get("resources", [])
        if not resources:
            fail(errors, f"{sid}: must have at least one resource")
        if sum(bool(item.get("canonical")) for item in resources) != 1:
            fail(errors, f"{sid}: exactly one resource must be canonical")
        for resource in resources:
            if resource.get("type") not in RESOURCE_TYPES:
                fail(errors, f"{sid}: invalid resource type {resource.get('type')}")
            url = resource.get("url", "")
            if urlparse(url).scheme != "https" or not urlparse(url).netloc:
                fail(errors, f"{sid}: invalid resource URL {url}")
            else:
                all_urls.append(url)
            if not resource.get("label"):
                fail(errors, f"{sid}: resource label is required")
            else:
                validate_display_language(errors, f"{sid}: resource label", resource["label"])
        for key in ("skill_overrides", "related_styles"):
            for referenced in style.get(key, []):
                target = {skill["id"] for skill in skills} if key == "skill_overrides" else style_ids
                if referenced not in target:
                    fail(errors, f"{sid}: unknown {key} reference {referenced}")
        for layer_type, referenced_ids in style.get("recommended_layers", {}).items():
            expected = "image_layer" if layer_type == "image" else "motion_layer"
            for referenced in referenced_ids:
                target = next((item for item in styles if item["id"] == referenced), None)
                if not target or target["category"] != expected:
                    fail(errors, f"{sid}: invalid {layer_type} layer {referenced}")

    skill_ids = {skill["id"] for skill in skills}
    if len(skills) != len(EXPECTED_SKILL_IDS) or skill_ids != EXPECTED_SKILL_IDS:
        fail(errors, f"skill catalog mismatch: {sorted(skill_ids ^ EXPECTED_SKILL_IDS)}")
    for skill in skills:
        validate_previews(errors, skill['id'], skill)
        if not ID_RE.fullmatch(skill["id"]):
            fail(errors, f"invalid skill id: {skill['id']}")
        if urlparse(skill["url"]).scheme != "https":
            fail(errors, f"invalid skill URL: {skill['url']}")
        validate_display_language(errors, f"{skill['id']}: roles", skill.get("roles"))
        validate_display_language(errors, f"{skill['id']}: summary", skill.get("summary"))
        if 'reviewed_on' in skill and not valid_date(skill['reviewed_on']):
            fail(errors, f"{skill['id']}: invalid reviewed_on")
    hubs = catalog.get("preview_hubs", [])
    hub_ids = [hub.get("id") for hub in hubs]
    if len(hub_ids) != len(set(hub_ids)):
        fail(errors, "duplicate preview hub id")
    for hub in hubs:
        if not ID_RE.fullmatch(hub.get("id", "")) or not hub.get("name"):
            fail(errors, "preview hubs require an id and name")
        validate_display_language(errors, f"hub {hub.get('id')}: summary", hub.get("summary"))
        if not hub.get("previews"):
            fail(errors, f"hub {hub.get('id')}: at least one preview is required")
        validate_previews(errors, f"hub {hub.get('id')}", hub)
    if catalog.get("default_skills") != EXPECTED_DEFAULT_SKILLS:
        fail(errors, "default_skills do not match the approved routing contract")
    for role, configured in catalog.get("default_skills", {}).items():
        for skill_id in configured:
            if skill_id not in skill_ids:
                fail(errors, f"default role {role} references unknown skill {skill_id}")
    quick_picks = catalog.get("quick_picks", [])
    quick_pick_ids = {group.get("id") for group in quick_picks}
    if len(quick_picks) != 8 or quick_pick_ids != EXPECTED_QUICK_PICK_IDS:
        fail(errors, f"quick pick catalog mismatch: {sorted(quick_pick_ids ^ EXPECTED_QUICK_PICK_IDS)}")
    for group in quick_picks:
        validate_display_language(errors, f"quick pick {group.get('id')}: label", group.get("label"))
        if len(group.get("style_ids", [])) not in (3, 4):
            fail(errors, f"quick pick {group.get('id')} must contain 3 or 4 styles")
        for style_id in group.get("style_ids", []):
            if style_id not in style_ids:
                fail(errors, f"quick pick {group.get('id')} references unknown style {style_id}")

    jp_urls = {url for url in all_urls if "kzhrknt/awesome-design-md-jp" in url and "/design-md/" in url}
    if len(jp_urls) != 741:
        fail(errors, f"expected 741 Japanese DESIGN.md URLs, found {len(jp_urls)}")
    design_md_urls = {
        url
        for url in all_urls
        if re.search(r"getdesign\.md/[^/]+/design-md$", url)
        or "VoltAgent/awesome-design-md/blob/main/design-md/" in url
    }
    if len(design_md_urls) != 134:
        fail(errors, f"expected 134 awesome-design-md/GetDesign URLs, found {len(design_md_urls)}")
    missing_merges = MERGED_SOURCE_URLS - set(all_urls)
    if len(MERGED_SOURCE_URLS) != 27 or missing_merges:
        fail(errors, f"missing planned merged sources: {sorted(missing_merges)}")

    if errors:
        for error in errors:
            print(f"ERROR: {error}", file=sys.stderr)
        return 1
    print(f"Validated {len(styles)} examples, {len(catalog['families'])} styles, "
          f"{len(skills)} skills, and {len(set(all_urls))} unique resource URLs.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
