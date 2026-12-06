"""Show outstanding editorial work and check a writer's draft against its assignment."""

import argparse
import csv
import hashlib
import json
import shutil
import tempfile
from datetime import date
from itertools import groupby
from pathlib import Path


CONTENT = Path(__file__).resolve().parents[1] / "content"
LAYERS = ("ar.json", "en.json", "sources.md")


def read(path):
    return json.loads(path.read_text())


def ranges(numbers):
    for _, group in groupby(enumerate(sorted(numbers)), key=lambda pair: pair[1] - pair[0]):
        block = [n for _, n in group]
        yield block[0], block[-1]


def review_record():
    poems = {
        path.parent.name: {v["n"] for v in read(path)["abyat"]}
        for path in sorted((CONTENT / "poems").glob("*/poem.json"))
    }
    reviewed = {poem: set() for poem in poems}
    framed = set()
    with (CONTENT / "reviewed-ranges.tsv").open() as file:
        for row in csv.DictReader(file, delimiter="\t"):
            poem = row["poem"]
            start, end = int(row["from_verse"]), int(row["through_verse"])
            numbers = set(range(start, end + 1))
            if not numbers or not numbers <= poems[poem] or numbers & reviewed[poem]:
                raise ValueError(f"{poem} {start}–{end}: invalid or overlapping review range")
            date.fromisoformat(row["reviewed_on"])
            if row["intro_and_title"] == "yes":
                if poem in framed:
                    raise ValueError(f"{poem}: introduction and title recorded twice")
                framed.add(poem)
            elif row["intro_and_title"] != "no":
                raise ValueError(f"{poem}: invalid intro_and_title value")
            reviewed[poem].update(numbers)
    return poems, reviewed, framed


def coverage(list_pending):
    poems, reviewed, framed = review_record()
    complete = 0
    for poem, verses in poems.items():
        remaining = verses - reviewed[poem]
        if not remaining and poem in framed:
            complete += 1
        elif list_pending:
            spans = ",".join(f"{a}-{b}" for a, b in ranges(remaining))
            print(poem, spans, "yes" if poem not in framed else "no", sep="\t")
    if not list_pending:
        print(f"{complete}/{len(poems)} poems fully reviewed")
        print(f"{sum(map(len, reviewed.values()))}/{sum(map(len, poems.values()))} verses reviewed")
        print(f"{len(framed)}/{len(poems)} titles and introductions reviewed")
        page_ids = {
            "poets": {p.parent.name for p in (CONTENT / "poets").glob("*/poet.json")},
            "reciters": {p.parent.name for p in (CONTENT / "reciters").glob("*/reciter.json")},
            "themes": set(read(CONTENT / "themes.json")),
        }
        accepted = set()
        if (CONTENT / "reviewed-pages.tsv").exists():
            with (CONTENT / "reviewed-pages.tsv").open() as file:
                for row in csv.DictReader(file, delimiter="\t"):
                    key = row["kind"], row["id"]
                    if key in accepted or key[1] not in page_ids[key[0]]:
                        raise ValueError(f"{key}: duplicate or unknown review page")
                    date.fromisoformat(row["reviewed_on"])
                    accepted.add(key)
        for kind, ids in page_ids.items():
            print(f"{sum((kind, id_) in accepted for id_ in ids)}/{len(ids)} {kind} reviewed")


def check_draft(packet):
    assignment = read(packet / "assignment.json")
    poem = assignment["id"]
    original = packet / "original"
    draft = packet / "draft"
    live = CONTENT / "poems" / poem
    if packet.name != poem or not live.is_dir():
        raise ValueError(f"{packet}: assignment and poem folder disagree")
    for name, digest in assignment["sha256"].items():
        for folder in (original, live):
            if hashlib.sha256((folder / name).read_bytes()).hexdigest() != digest:
                raise ValueError(f"{folder / name} has changed since assignment")
    if {file.name for file in draft.iterdir()} != set(LAYERS):
        raise ValueError(f"{draft}: expected the bilingual layers and sources.md")

    verses = {str(v["n"]) for v in read(original / "poem.json")["abyat"]}
    allowed = {str(n) for lo, hi in assignment["remaining_ranges"] for n in range(lo, hi + 1)}
    if not allowed <= verses:
        raise ValueError(f"{poem}: assignment includes a verse outside the poem")
    for lang in ("ar", "en"):
        before = read(original / f"{lang}.json")
        after = read(draft / f"{lang}.json")
        approved_name = assignment.get("source_names", {}).get(lang)
        if approved_name and after.get("source", {}).get("name") == approved_name:
            before["source"]["name"] = approved_name
        fields = {"abyat", "words"}
        if assignment["framing"]:
            fields.update(("title", "intro"))
        for field in (before.keys() | after.keys()) - fields:
            if before.get(field) != after.get(field):
                raise ValueError(f"{poem}/{lang}: edit outside assignment in {field}")
        if set(after["abyat"]) != verses:
            raise ValueError(f"{poem}/{lang}: verse coverage differs from the poem")
        for field in ("abyat", "words"):
            old, new = before.get(field, {}), after.get(field, {})
            for key in old.keys() | new.keys():
                if key.split(".")[0] not in allowed and old.get(key) != new.get(key):
                    raise ValueError(f"{poem}/{lang}: edit outside assignment at {field}.{key}")
    print(f"{poem}: draft matches its assignment and its starting files")


def make_packet(directory, poem, span, include_intro, amendment=False, source_name=None):
    poems, reviewed, framed = review_record()
    remaining = reviewed[poem] if amendment else poems[poem] - reviewed[poem]
    if span:
        start, end = span
        assigned = set(range(start, end + 1))
        if not assigned or not assigned <= remaining:
            needed = "previously reviewed" if amendment else "outstanding"
            raise ValueError(f"{poem} {start}–{end}: range must contain {needed} verses")
    else:
        assigned = remaining
    framing = poem not in framed and (include_intro or not span or min(poems[poem]) in assigned)
    if amendment:
        if include_intro and poem not in framed:
            raise ValueError(f"{poem}: the title and introduction have not been reviewed yet")
        framing = include_intro
    if not assigned and not framing:
        raise ValueError(f"{poem}: requested work has already been reviewed")
    directory.mkdir(parents=True, exist_ok=True)
    target = directory / poem
    if target.exists():
        raise ValueError(f"{target} already exists")
    with tempfile.TemporaryDirectory(dir=directory) as temp:
        packet = Path(temp) / poem
        original = packet / "original"
        shutil.copytree(CONTENT / "poems" / poem, original)
        (packet / "draft").mkdir()
        (packet / "evidence").mkdir()
        for name in LAYERS:
            shutil.copyfile(original / name, packet / "draft" / name)
        assignment = {
            "id": poem,
            "remaining_ranges": list(ranges(assigned)),
            "framing": framing,
            "sha256": {
                str(f.relative_to(original)): hashlib.sha256(f.read_bytes()).hexdigest()
                for f in sorted(original.rglob("*")) if f.is_file()
            },
        }
        if amendment:
            assignment["amendment"] = True
            if source_name:
                lang, name = source_name
                if lang not in ("ar", "en") or not name.strip():
                    raise ValueError("a source name requires ar or en and the corrected label")
                assignment["source_names"] = {lang: name}
        (packet / "assignment.json").write_text(json.dumps(assignment, indent=2) + "\n")
        packet.rename(target)
    print(target)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("status")
    commands.add_parser("pending", help="list poem, remaining ranges and whether the framing is due")
    packet = commands.add_parser("packet", help="prepare an isolated bilingual draft for a writer")
    packet.add_argument("directory", type=Path)
    packet.add_argument("poem")
    packet.add_argument("--range", type=int, nargs=2, metavar=("FIRST", "LAST"))
    packet.add_argument("--include-intro", action="store_true")
    amend = commands.add_parser("amend", help="prepare a correction to a previously reviewed range")
    amend.add_argument("directory", type=Path)
    amend.add_argument("poem")
    amend.add_argument("--range", type=int, nargs=2, metavar=("FIRST", "LAST"), required=True)
    amend.add_argument("--include-intro", action="store_true")
    amend.add_argument("--source-name", nargs=2, metavar=("LANG", "LABEL"), help="allow this exact source label in one language")
    check = commands.add_parser("check-draft")
    check.add_argument("packet", type=Path)
    args = parser.parse_args()
    try:
        if args.command == "check-draft":
            check_draft(args.packet)
        elif args.command in ("packet", "amend"):
            make_packet(args.directory, args.poem, args.range, args.include_intro, args.command == "amend", getattr(args, "source_name", None))
        else:
            coverage(args.command == "pending")
    except (OSError, ValueError, KeyError) as exc:
        parser.exit(1, f"{exc}\n")
