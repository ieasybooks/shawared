import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import patch

import review


class ReviewVersionsTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.content = Path(tmp.name)
        location = patch.object(review, "CONTENT", self.content)
        location.start()
        self.addCleanup(location.stop)
        self.poem = self.content / "poems" / "ode"
        self.poem.mkdir(parents=True)
        self.write(self.poem / "poem.json", {
            "title": "Ode", "abyat": [{"n": 1, "sadr": "أ", "ajuz": "ب"}, {"n": 2, "sadr": "ج", "ajuz": "د"}],
        })
        for lang in ("ar", "en"):
            self.write(self.poem / f"{lang}.json", {
                "lang": lang, "source": {"name": "Shawared"}, "intro": "Introduction",
                "abyat": {"1": {"sharh": "First"}, "2": {"sharh": "Second"}},
                "words": {"2.1.1": {"word": "ج", "meaning": "Letter"}},
            })
        (self.poem / "sources.md").write_text("Edition")
        self.write(self.content / "themes.json", {"praise": {"definition": {"en": "Praise", "ar": "مدح"}}})
        (self.content / "reviewed-ranges.tsv").write_text(
            "poem\tfrom_verse\tthrough_verse\tintro_and_title\treviewed_on\node\t1\t2\tyes\t2026-12-06\n"
        )
        (self.content / "reviewed-pages.tsv").write_text("kind\tid\treviewed_on\treferences\nthemes\tpraise\t2026-12-06\tbook\n")

    @staticmethod
    def write(path, value):
        path.write_text(json.dumps(value, ensure_ascii=False))

    def pending(self, pages=False):
        out = io.StringIO()
        with redirect_stdout(out):
            review.coverage(True, pages)
        return out.getvalue()

    def test_stale_translation_card_and_framing_are_reviewed_separately(self):
        self.assertEqual(self.pending(), "ode\t1-2\tyes\n")
        review.record_version("poems", "ode", (1, 2), True)
        en = self.poem / "en.json"
        value = review.read(en)
        en.write_text(json.dumps(value, sort_keys=True, indent=4))
        self.assertEqual(self.pending(), "")
        value["abyat"]["1"]["translation"] = ["One", "Two"]
        value["words"]["2.1.1"]["meaning"] = "A different sense"
        value["intro"] = "A revised introduction"
        self.write(en, value)
        self.assertEqual(self.pending(), "ode\t1-2\tyes\n")
        review.record_version("poems", "ode", (1, 1), False)
        self.assertEqual(self.pending(), "ode\t2-2\tyes\n")
        review.record_version("poems", "ode", None, True)
        self.assertEqual(self.pending(), "ode\t2-2\tno\n")
        with redirect_stdout(io.StringIO()):
            review.make_packet(self.content / "drafts", "ode", (2, 2), False)
            review.make_packet(self.content / "amendments", "ode", (2, 2), False, amendment=True)
        review.record_version("poems", "ode", (2, 2), False)
        self.assertEqual(self.pending(), "")

    def test_arabic_verse_and_public_citation_edits_reopen_their_own_parts(self):
        review.record_version("poems", "ode", (1, 2), True)
        path = self.poem / "poem.json"
        doc = review.read(path)
        doc["abyat"][1]["ajuz"] = "ذ"
        self.write(path, doc)
        self.assertEqual(self.pending(), "ode\t2-2\tno\n")
        doc["references"] = [{"citation": {"ar": "ديوان", "en": "Diwan"}}]
        self.write(path, doc)
        self.assertEqual(self.pending(), "ode\t2-2\tyes\n")

    def test_page_and_unrecorded_range(self):
        self.assertEqual(self.pending(pages=True), "themes\tpraise\n")
        review.record_version("themes", "praise", None, False)
        self.assertEqual(self.pending(pages=True), "")
        self.write(self.content / "themes.json", {"praise": {"definition": {"ar": "مديح", "en": "Praise"}}})
        self.assertEqual(self.pending(pages=True), "themes\tpraise\n")
        with self.assertRaises(ValueError):
            review.record_version("poems", "ode", (2, 3), False)
