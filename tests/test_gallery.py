import copy
import gzip
import json
import unittest
from pathlib import Path

from scripts.render_readmes import (
    featured_catalog, load_catalog, render, render_guides, render_home, render_index, site_url,
)
from scripts.validate_catalog import validate_gallery


class TestGallery(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalog = load_catalog()

    def test_every_record_has_a_local_sample_and_a_style(self):
        errors = []
        validate_gallery(errors, self.catalog)
        self.assertEqual(errors, [])
        assets = {s["sample"].get("asset") for s in self.catalog["styles"]} - {None}
        root = Path(__file__).parents[1] / "docs"
        self.assertEqual(assets, {p.stem for p in (root / "samples").glob("*.webp")})
        self.assertEqual(set(self.catalog["deck"]), {p.stem for p in (root / "deck").glob("*.webp")})

    def test_first_response_supports_deck_details_prompts_and_early_filters(self):
        data = featured_catalog(self.catalog)
        by_id = {a["id"]: a for a in data["styles"]}
        full = {a["id"]: a for a in self.catalog["styles"]}
        self.assertEqual(data["deck"], self.catalog["deck"])
        for key in data["deck"]:
            self.assertEqual(by_id[key], {
                k: v for k, v in full[key].items() if k not in ("aliases", "keywords", "sort_key")
            })
            family = by_id[key]["families"][0]
            self.assertEqual(data["families"][family]["guidance"],
                             self.catalog["families"][family]["guidance"])
        for key, item in full.items():
            if item["category"].endswith("_layer"):
                for field in ("category", "name", "visual_cues", "resources"):
                    self.assertEqual(by_id[key][field], item[field])
            elif key not in data["deck"]:
                self.assertNotIn(key, by_id)
        for entry in by_id.values():
            for skill in entry.get("skill_overrides", []):
                self.assertIn(skill, {s["id"] for s in data["skills"]})
        for key in ("families", "traits", "components", "layouts", "tones"):
            self.assertEqual(set(data[key]), set(self.catalog[key]))
            for tag, label in self.catalog[key].items():
                for field in ("en", "zh", "group", "aliases"):
                    self.assertEqual(data[key][tag].get(field), label.get(field))

    def test_home_is_self_contained_and_catalog_text_cannot_end_the_data_element(self):
        catalog = copy.deepcopy(self.catalog)
        card = next(s for s in catalog["styles"] if s["id"] == catalog["deck"][0])
        card["name"]["en"] = 'A </script><div> & "B" {{aliases}}'
        catalog["components"]["approval"]["aliases"].append("</script>{{featured}}")
        html = render_home(catalog)
        embedded = html.split('<script type="application/json" id="featured">')[1].split("</script>")[0]
        aliases = html.split('<script type="application/json" id="aliases">')[1].split("</script>")[0]
        self.assertNotIn("<", embedded + aliases)
        data = json.loads(embedded)
        for field, tags in json.loads(aliases).items():
            for key, terms in tags.items():
                self.assertNotIn("aliases", data[field][key])
                data[field][key]["aliases"] = terms
        self.assertEqual(data, featured_catalog(catalog))
        self.assertNotRegex(html, r"<script\b[^>]*\bsrc=")
        self.assertNotRegex(html, r'<link\b[^>]*rel="stylesheet"')
        self.assertNotIn("{{atlas.", html)
        # Leave headroom for small changes while catching accidental inclusion of all records.
        self.assertLess(len(gzip.compress(html.encode())), 64 * 1024)

    def test_deck_starts_before_aliases_arrive(self):
        html = render_home(self.catalog)
        before, after = html.split('<script id="boot">')
        startup, tail = after.split("</script>", 1)
        for control in ("next", "details", "query", "toast", "featured"):
            self.assertIn(f'id="{control}"', before)
        self.assertIn("start()", startup)
        self.assertIn('id="aliases"', tail)
        self.assertLess(len(gzip.compress((before + startup).encode())), 52 * 1024)

    def test_bad_gallery_entries_fail_validation(self):
        fixture = copy.deepcopy(self.catalog)
        first = fixture["styles"][0]
        first.update(families=["invalid"], components=["buttons"],
                     component_links={"buttons": "javascript:example"},
                     sample={"asset": "missing", "accent": "#000000"})
        errors = []
        validate_gallery(errors, fixture)
        for fragment in ("families", "component target", "asset"):
            self.assertTrue(any(fragment in e for e in errors))

    def test_component_studies_need_a_matching_tag_and_bilingual_instructions(self):
        fixture = copy.deepcopy(self.catalog)
        example = next(a for a in fixture["styles"] if "component" in a["sample"])
        example["sample"]["component"] = "missing"
        fixture["components"]["model"]["definition"].pop("zh")
        fixture["components"]["model"]["family"] = "unknown"
        fixture["families"]["glass"]["guidance"].pop("en")
        errors = []
        validate_gallery(errors, fixture)
        for fragment in ("sample component", "empty definition", "invalid component example style", "empty guidance"):
            self.assertTrue(any(fragment in e for e in errors), fragment)

    def test_every_style_has_a_bilingual_guide_and_a_source(self):
        guide = render_guides(self.catalog)
        by_id = {s["id"]: s for s in self.catalog["styles"]}
        for key, family in self.catalog["families"].items():
            anchor = f'<a id="{key}"></a>'
            self.assertEqual(guide.count(anchor), 1)
            section = guide.split(anchor, 1)[1].split('<a id="', 1)[0]
            item = by_id[family["example"]]
            for lang in ("en", "zh"):
                for field in ("definition", "guidance"):
                    self.assertIn(family[field][lang], section)
                self.assertIn(site_url(lang, view="components", family=key), section)
                self.assertIn(site_url(lang, view="library", style=item["id"]), section)
            self.assertTrue(any(r["url"] in section for r in item["resources"]))
            self.assertNotIn("visual-languages.md#", section)
            for resource in item["resources"]:
                if "visual-languages.md#" in resource["url"]:
                    self.assertTrue(resource["url"].endswith("#" + key))
                    self.assertTrue(any(r["type"] == "visual_reference" for r in item["resources"]))

    def test_navigation_is_bilingual_and_the_examples_are_not_empty(self):
        for lang in ("en", "zh"):
            readme = render(self.catalog, lang)
            for key in self.catalog["families"]:
                self.assertIn(site_url(lang, family=key), readme)
            for key in self.catalog["components"]:
                self.assertIn(site_url(lang, component=key), readme)
            self.assertIn(site_url(lang, view="styles"), readme)
            self.assertIn(site_url(lang, view="components"), readme)
            for group in self.catalog["component_groups"]:
                self.assertIn(site_url(lang, view="components", group=group), readme)
            self.assertIn(site_url(lang, view="styles", demo="model"), readme)
            self.assertIn(site_url(lang, component="model", linked=1), readme)
            self.assertIn(f"(docs/compare-{lang}.png)", readme)
            self.assertIn(f"(docs/components-{lang}.jpg)", readme)
            self.assertIn(f"(docs/agent-{lang}.jpg)", readme)
            for filename in (f"agent-{lang}.jpg", f"components-{lang}.jpg", f"compare-{lang}.png"):
                self.assertTrue((Path(__file__).parents[1] / "docs" / filename).is_file())
            self.assertIn("(docs/visual-languages.md)", readme)
            for field, param in [("layouts", "layout"), ("traits", "trait"), ("tones", "tone")]:
                for key in self.catalog[field]:
                    self.assertIn(site_url(lang, **{param: key}), readme)
        for family, component in [("minimal", "composer"), ("quiet", "forms")]:
            self.assertTrue(any(family in s["families"] and component in s.get("components", [])
                                for s in self.catalog["styles"]))
        self.assertTrue(any(s.get("tone") == "dark" and "tables" in s.get("components", [])
                            for s in self.catalog["styles"]))

    def test_directory_is_a_partition_of_interfaces(self):
        for lang in ("en", "zh"):
            index = render_index(self.catalog, lang)
            for key in self.catalog["families"]:
                section = index.split(f'<a id="style-{key}"></a>')[1].split('<a id="', 1)[0]
                ids = [s["id"] for s in self.catalog["styles"] if s["families"][:1] == [key]]
                self.assertEqual(section.count("?view=library&style="), len(ids))
                for sid in ids:
                    self.assertIn(site_url(lang, view="library", style=sid) + ")", section)
            self.assertEqual(index.count("?view=library&style="), len(self.catalog["styles"]))

    def test_taxonomy_rejects_a_misplaced_example_or_a_mixed_dimension(self):
        broken = copy.deepcopy(self.catalog)
        by_id = {s["id"]: s for s in broken["styles"]}
        broken["families"]["glass"]["example"] = "art-nouveau"
        broken["components"]["composer"]["group"] = "invalid"
        by_id["glassmorphism-bento"].update(tone="grid", layouts=["glass"], traits=["blur", "blur"])
        by_id["kinetic-typography"]["families"] = ["type"]
        errors = []
        validate_gallery(errors, broken)
        for message in ("primary family", "component group", "sample tone", "layouts", "traits", "supporting layers"):
            self.assertTrue(any(message in err for err in errors), message)

    def test_readmes_link_both_sites_before_the_cover(self):
        for lang, alternate in (("en", "zh"), ("zh", "en")):
            readme = render(self.catalog, lang)
            intro, cover = readme.split("(docs/atlas.jpg)", 1)
            first = f'href="{site_url(lang)}"'
            second = f'href="{site_url(alternate)}"'
            self.assertLess(intro.index(first), intro.index(second))
            for url in (site_url(lang, view="styles"), site_url(lang, view="components"), site_url(lang, type="agent")):
                self.assertIn(f'href="{url}"', intro)
            self.assertTrue(cover.startswith(f"]({site_url(lang)})"))
            self.assertIn(f"{len(self.catalog['styles']):,}", intro)
            self.assertIn(f"?lang={lang}", site_url(lang))

    def test_links_in_each_group_are_distinguishable(self):
        for item in self.catalog["styles"]:
            for group in ("previews", "resources"):
                for lang in ("en", "zh"):
                    labels = [link["label"][lang] for link in item.get(group, [])]
                    self.assertEqual(len(labels), len(set(labels)), (item["id"], group, lang))

    def test_component_sources_are_kept_separate_from_design_references(self):
        index = {s["id"]: s for s in self.catalog["styles"]}
        self.assertEqual(index["ai-elements"]["component_links"]["composer"],
                         "https://ui.shadcn.com/docs/ai-elements/base/prompt-input")
        self.assertTrue(index["ai-elements"]["component_links"]["model"].endswith("/model-selector"))
        self.assertIn("data-table", index["shadcn-ui-system"]["component_links"]["tables"])
        self.assertEqual(index["10x"]["component_links"]["forms"], "#forms")
        self.assertEqual(index["10x"]["component_links"]["input"], "#forms")
        self.assertEqual(index["line"]["component_links"]["messages"], "#chat")
        self.assertNotIn("menu", index["komeda"].get("component_links", {}))
