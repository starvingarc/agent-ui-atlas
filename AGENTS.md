# Agent UI Atlas Guide

`catalog.yaml` is the source of truth. The README files are generated views for people and must not be edited directly.

## Retrieval

1. Match an explicit style name or alias first.
2. Otherwise search `keywords`, `visual_cues`, `best_for`, and `category`.
3. When confidence is low, offer three to five clearly different candidates and let the user choose.
4. Use one base style from `brand`, `general`, `game_ip_scene`, or `reference`.
5. Add no more than one `image_layer` and one `motion_layer` when they materially support the brief.

## Resource precedence

1. Use a style-specific `agent_skill` when one is available.
2. Read the canonical `design_spec`; use other specifications and component libraries as supporting evidence.
3. Treat a `reference_implementation` as visual evidence, not as a complete system.
4. Treat a `background_theme` as scene direction only, never as component or layout guidance.
5. If a linked skill cannot be installed or read, follow the available specification directly and do not claim that the skill ran.
6. Use a `visual_reference` to understand the historical, artistic or material context of a style. Follow `guidance` for the Atlas interpretation and consult the linked component source for behavior.

## Preview before implementation

For visual selection, show a record's `previews` URL alongside its canonical resource. Do not build a demo merely to show a style when an upstream preview exists. Use `preview_hubs` when the user wants to browse or compare directions.

- `interactive_demo`: an example with controls or a theme editor.
- `showcase`: a visual example or gallery; do not promise full product behavior.
- `live_site`: the current real website, which may differ from the recorded specification.
- `checked_on`: the date of link/content review, not proof that every interaction was tested.

Missing `previews` means no preview has been curated, not that none exists. Never substitute a code file or invent a demo URL. Preview links do not replace resource precedence, install a skill, or change default skill routing. `reviewed_on` records review of an individual new entry; top-level `last_reviewed` is the latest catalog update and does not certify every legacy entry.

## Visual library

The [style index](docs/coverage.md) uses one primary visual language per interface. The first entry in `families` determines its position. Add secondary families only when supported by the specification or the sample. Store each family's bilingual labels, definition, practical `guidance`, aliases, group and representative in the top-level dictionary. These generate the [visual language field guide](docs/visual-languages.md). Use `tone` for the lightness of the local sample, `layouts` for composition, `traits` for visual features and `components` for UI patterns. Match bilingual labels and aliases. Combine alternatives within a dimension and intersect different dimensions.

`category` determines base UI vs. image or motion layers. Supporting layers have `families: []` and no interface tags. `agent_ui` marks conversational, generation and agent-workspace references across categories.

A `sample` selects exactly one local image, component study or motion example. Samples and theme colors are visual interpretations. Prefer the original specification for implementation. A component tag can describe a local study. Prefer `component_links` for a particular upstream control. Resolve fragment-only links against that record's Awesome Design MD JP preview.

For a new component, include a bilingual study in `docs/patterns.js` or `docs/samples.js`. Give the component a group, a bilingual definition, aliases, a suggested `family` for the component index and at least one specific upstream link. A record using `sample.component` must list that control in `components`. Prefer stable documentation anchors or commit-pinned file links when available.

For a new visual style, include its treatment in `docs/components.css`. Use `?view=styles&demo=approval` to check one control in all styles and `?view=components&family=glass` to check one style across controls. Only a matching key in an example's `component_links` counts as an upstream source in the library.

## Default skills

Use `default_skills` only when the selected style has no `skill_overrides` or style-specific skill resource:

- `ui_generation`: produce the base interface.
- `visual_polish`: refine typography, spacing, hierarchy, and finish.
- `ui_audit`: check accessibility, responsiveness, interaction states, and generic AI-looking patterns.
- `design_extraction`: recover a design language from an existing site or codebase.
- `image_layer`: create supporting illustration or imagery after the base UI direction is fixed.
- `motion_layer`: define motion after the base UI direction is fixed.

Within `ui_audit`, use `interfaces` for evidence-based cross-discipline review of color, typography, layout, writing, accessibility, and component resilience. Its `variant` and `break` workflows are user-invoked and must not run implicitly.

Generic interface guidance never overrides domain-specific visualization, accessibility, scientific, legal, or safety requirements.

## Brand and IP boundaries

Brand and IP entries are reference directions. Do not copy protected assets, imply endorsement, or present an inspired result as official. Prefer the `-inspired` wording recorded in the catalog when the source is not an official design system.

## Maintenance

Install the pinned build dependencies with `python3 -m pip install -r requirements-dev.txt`. Edit `catalog.yaml`, then run:

```bash
python3 scripts/validate_catalog.py
python3 -m unittest discover -s tests
python3 scripts/render_readmes.py --site
python3 scripts/render_readmes.py --check --site
node --test tests/*.mjs
```

Keep IDs stable, keep English and Chinese records aligned, and add a canonical HTTPS resource for every new style.

Keep the generated Markdown indexes, field guide and READMEs in sync. The Pages workflow generates both `docs/index.html` and `docs/atlas.json` with `--site`. Edit the page template in `scripts/index.html` and the JS and CSS sources in `docs/`. Rebuild before serving locally. See [the build and attribution notes](docs/updates/2026-12-27.md).
