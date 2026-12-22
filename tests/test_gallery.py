import copy
import unittest
from pathlib import Path

from scripts.render_readmes import load_catalog, render, render_index, site_url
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

    def test_navigation_is_bilingual_and_the_examples_are_not_empty(self):
        for lang in ("en", "zh"):
            readme = render(self.catalog, lang)
            for key in self.catalog["families"]:
                self.assertIn(site_url(lang, family=key), readme)
            for key in self.catalog["components"]:
                self.assertIn(site_url(lang, component=key), readme)
            self.assertIn(site_url(lang, view="styles"), readme)
            self.assertIn(site_url(lang, view="styles", demo="model"), readme)
            self.assertIn(site_url(lang, component="model", linked=1), readme)
            self.assertIn(f"(docs/compare-{lang}.png)", readme)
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
