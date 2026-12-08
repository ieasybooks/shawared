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


def digest(value):
    text = json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def poem_versions(poem):
    folder = CONTENT / "poems" / poem
    core = read(folder / "poem.json")
    framing = {"poem": {k: v for k, v in core.items() if k not in ("abyat", "added")}}
    passages = {str(b["n"]): {"verse": b} for b in core["abyat"]}
    for file in sorted(folder.glob("*.json")):
        if file.name == "poem.json":
            continue
        layer = read(file)
        framing[file.name] = {k: v for k, v in layer.items() if k not in ("abyat", "words")}
        for n, text in layer.get("abyat", {}).items():
            passages[n][file.name] = {"text": text}
        for address, card in layer.get("words", {}).items():
            n = address.split(".", 1)[0]
            entry = passages[n].setdefault(file.name, {})
            entry.setdefault("words", {})[address] = card
    return {"framing": digest(framing), **{n: digest(value) for n, value in passages.items()}}


def page_versions():
    values = {}
    for kind in ("poets", "reciters"):
        for file in sorted((CONTENT / kind).glob(f"*/{kind[:-1]}.json")):
            data = {p.name: read(p) for p in file.parent.glob("*.json")}
            values[kind, file.parent.name] = digest(data)
    for key, value in read(CONTENT / "themes.json").items():
        values["themes", key] = digest(value)
    return values


def accepted_versions():
    file = CONTENT / "reviewed-versions.json"
    return read(file) if file.exists() else {}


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


def current_record(versions):
    poems, reviewed, framed = review_record()
    for poem, numbers in reviewed.items():
        current = poem_versions(poem)
        signed = versions.get(f"poems/{poem}", {})
        reviewed[poem] = {n for n in numbers if signed.get(str(n)) == current[str(n)]}
        if signed.get("framing") != current["framing"]:
            framed.discard(poem)
    return poems, reviewed, framed


def page_record(current):
    accepted = set()
    file = CONTENT / "reviewed-pages.tsv"
    if file.exists():
        with file.open() as stream:
            for row in csv.DictReader(stream, delimiter="\t"):
                key = row["kind"], row["id"]
                if key in accepted or key not in current:
                    raise ValueError(f"{key}: duplicate or unknown review page")
                date.fromisoformat(row["reviewed_on"])
                accepted.add(key)
    return accepted


def coverage(list_pending, pages_only=False):
    versions = accepted_versions()
    if not pages_only:
        poems, reviewed, framed = current_record(versions)
        complete = 0
        for poem, verses in poems.items():
            remaining = verses - reviewed[poem]
            if not remaining and poem in framed:
                complete += 1
            elif list_pending:
                spans = ",".join(f"{a}-{b}" for a, b in ranges(remaining))
                print(poem, spans, "yes" if poem not in framed else "no", sep="\t")
        if list_pending:
            return
        print(f"{complete}/{len(poems)} poems fully reviewed")
        print(f"{sum(map(len, reviewed.values()))}/{sum(map(len, poems.values()))} verses reviewed")
        print(f"{len(framed)}/{len(poems)} titles and introductions reviewed")

    current = page_versions()
    accepted = {key for key in page_record(current) if versions.get("/".join(key), {}).get("page") == current[key]}
    if list_pending:
        for key in sorted(current.keys() - accepted):
            print(*key, sep="\t")
    else:
        for kind in ("poets", "reciters", "themes"):
            print(f"{sum(k == kind for k, _ in accepted)}/{sum(k == kind for k, _ in current)} {kind} reviewed")


def record_version(kind, key, span, framing):
    if kind == "poems":
        _, recorded, framed = review_record()
        if not span and not framing:
            raise ValueError("select the verses with --range or the framing with --include-intro")
        parts = []
        if span:
            first, last = span
            if last < first or not set(range(first, last + 1)) <= recorded[key]:
                raise ValueError("the selected range must be in reviewed-ranges.tsv")
            parts.extend(str(n) for n in range(first, last + 1))
        if framing:
            if key not in framed:
                raise ValueError("the title and introduction must be in reviewed-ranges.tsv")
            parts.append("framing")
        current = poem_versions(key)
        selected = {part: current[part] for part in parts}
    else:
        if span or framing:
            raise ValueError("page reviews cover the whole page")
        current = page_versions()
        if (kind, key) not in page_record(current):
            raise ValueError("the page must be in reviewed-pages.tsv")
        selected = {"page": current[kind, key]}

    # As with a Git index lock, concurrent writers cannot discard another review.
    # The previous manifest stays readable until the complete new one replaces it.
    path = CONTENT / "reviewed-versions.json"
    lock = path.with_suffix(".json.lock")
    stream = lock.open("x", encoding="utf-8")
    try:
        with stream:
            versions = accepted_versions()
            versions.setdefault(f"{kind}/{key}", {}).update(selected)
            json.dump(dict(sorted(versions.items())), stream, indent=2)
            stream.write("\n")
        lock.replace(path)
    except BaseException:
        lock.unlink(missing_ok=True)
        raise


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
    poems, reviewed, framed = review_record() if amendment else current_record(accepted_versions())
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
    pending = commands.add_parser("pending", help="list outstanding verse ranges and framing")
    pending.add_argument("--pages", action="store_true", help="list outstanding poet, reciter and theme pages")
    record = commands.add_parser("record", help="record the version of a passage or page after review")
    record.add_argument("kind", choices=("poems", "poets", "reciters", "themes"))
    record.add_argument("id")
    record.add_argument("--range", type=int, nargs=2, metavar=("FIRST", "LAST"))
    record.add_argument("--include-intro", action="store_true")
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
        elif args.command == "record":
            record_version(args.kind, args.id, args.range, args.include_intro)
        else:
            coverage(args.command == "pending", getattr(args, "pages", False))
    except (OSError, ValueError, KeyError) as exc:
        parser.exit(1, f"{exc}\n")
