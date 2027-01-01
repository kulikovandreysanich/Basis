"""Build the standalone Basis page. Python 3.9+, no network or third-party imports."""
import argparse
import base64
import hashlib
import json
from pathlib import Path
import re
import shutil
import zipfile

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / "assets"
OUT = ROOT / "dist"
VERSION = (ROOT / "VERSION").read_text(encoding="utf-8").strip()


def read(path):
    return (ROOT / path).read_bytes().decode("utf-8")


def load_json(path):
    return json.loads(read(path))


def records(folder):
    return {int(p.stem): load_json(p) for p in sorted((ROOT / folder).glob("[0-9]*.json"))}


def serialize(data, compact=False):
    text = json.dumps(data, ensure_ascii=False, allow_nan=False,
                      separators=(",", ":") if compact else None)
    if compact:
        return re.sub(r"</(?=script)", r"<\\/", text, flags=re.I)
    return text.replace("</", "<\\/")


def vector_notation(value):
    """Use the same accents in legacy TeX, including matching keys in formats."""
    if isinstance(value, list):
        return [vector_notation(v) for v in value]
    if isinstance(value, dict):
        converted = {vector_notation(k): vector_notation(v) for k, v in value.items()}
        if len(converted) != len(value):
            raise ValueError("Duplicate key after vector conversion")
        return converted
    if not isinstance(value, str):
        return value
    # Only the single-symbol vector shorthands used by the imported courses.
    value = re.sub(r"\\mathbf\s*([ABFJLMNPRSTUVWabcdeghknopruvwx0])",
                   r"\\vec{\1}", value)
    return re.sub(r"\\boldsymbol\s*(\\(?:Omega|omega|tau|rho|nu|beta|varphi))(?![a-zA-Z])",
                  r"\\vec{\1}", value)


def render():
    books = {}
    for key, course in [("M", "analysis"), ("P", "physics"), ("G", "geometry")]:
        lectures = records(f"content/{course}/lectures")
        if not lectures or any(no != row["n"] for no, row in lectures.items()):
            raise ValueError(f"Lecture numbers do not match filenames in {course}")
        books[key] = list(lectures.values())
    geometry = load_json("content/shared/data.json")
    geometry["lect"] = books.pop("G")
    tickets = records("content/physics/tickets")
    lectures = {item["n"]: item for item in books["P"]}
    if list(tickets) != list(range(1, 30)):
        raise ValueError("Expected 29 physics tickets in the 2026/27 syllabus")
    for number, ticket in tickets.items():
        headings = [line[1:] for line in ticket["body"] if line.startswith("#")]
        if ticket["steps"] != headings or not ticket["short"] or not ticket["prompt"]:
            raise ValueError(f"Check ticket {number}: outline, prompt, summary")
        if ticket["body"].count("~") != 1:
            raise ValueError(f"Check the interactive figure marker in ticket {number}")
        for line in ticket["body"] + ticket["short"]:
            if line.count("$") % 2:
                raise ValueError(f"Unbalanced math delimiters in ticket {number}")
        for no, section, label in ticket["refs"]:
            if f'id="sec{section}"' not in lectures[no]["html"]:
                raise ValueError(f"Ticket {number} has a broken reference: {label}")

    def data(match):
        k = match[1]
        obj = {"books": books, "data": geometry}.get(k)
        if obj is None:
            obj = load_json(f"content/shared/{k}.json")
        if k in {"books", "sessionData", "formats"}:
            obj = vector_notation(obj)
        return serialize(obj, k in {"ru-data", "speaking-data", "data"})

    pdf = (ROOT / "content/physics/program_meh_2026.pdf").read_bytes()
    reader = read("src/physics.js").replace("__DATA041__", serialize(tickets, True))
    reader = reader.replace("__PDF041__", base64.b64encode(pdf).decode("ascii"))
    paper_path = ROOT / "content/physics/paper-index.json"
    reader = reader.replace("__PHYSPAPERS__", serialize(load_json(paper_path), True) if paper_path.is_file() else "{}")
    page = re.sub(r"@@file:([^@]+)@@", lambda m: read(m[1]), read("src/index.html"))
    page = re.sub(r"@@data:([^@]+)@@", data, page)
    current_tickets = {"M": records("content/analysis/tickets"), "G": records("content/geometry/tickets"), "P": tickets}
    for course, count in (("M",13),("G",15)):
        bank=current_tickets[course]
        if list(bank)!=list(range(1,count+1)): raise ValueError(f"Incomplete {course} programme")
        for n,d in bank.items():
            if not all(d.get(k) for k in ("title","prompt","refs","qa","body","steps","short")): raise ValueError(f"Incomplete {course}{n}")
            if d["steps"] != [s[1:] for s in d["body"] if s.startswith("#")]: raise ValueError(f"Outline mismatch: {course}{n}")
    if not paper_path.is_file(): raise ValueError("Missing verified physics papers")
    for c, doc in (("M","content/analysis/program_2026.pdf"),("G","content/geometry/program_ag_2026.pdf")):
        page=page.replace(f"@@programme-{c}@@",base64.b64encode((ROOT/doc).read_bytes()).decode("ascii"))
    english = ROOT / "content" / "english"
    modules = {k: load_json(english / (k + ".json")) for k in ("course", "skills", "video", "writing")}
    page = page.replace("@@english@@", read("src/english.js"))
    page = page.replace("@@training@@", serialize(modules, True))
    media = []
    for count, prefix, ext in [(3, "v", "webm"), (10, "a", "mp3")]:
        for number in range(1, count + 1):
            key = prefix + str(number)
            raw = (english / (key + "." + ext)).read_bytes()
            if len(raw) < 10000:
                raise ValueError("Missing lesson recording " + key)
            media.append(f'<script type="application/octet-stream" id="en-{key}">' +
                         base64.b64encode(raw).decode("ascii") + '</script>')
    page = page.replace("@@en-media@@", "\n".join(media))
    page = page.replace("@@illustrations@@", read("src/illustrations.js"))
    page = page.replace("@@gallery@@", read("src/gallery.js"))
    page = page.replace("@@planner@@", read("src/planner.js"))
    page = page.replace("@@reschedule@@", read("src/reschedule.js"))
    page = page.replace("@@consult@@", serialize(load_json("content/geometry/consult.json"), True))
    page = page.replace("@@current-tickets@@", serialize(current_tickets, True))
    analysis_papers = ROOT / "content/analysis/papers.json"
    if not analysis_papers.is_file() or len(load_json(analysis_papers))!=49: raise ValueError("Expected 49 written analysis records")
    page = page.replace("@@analysis-papers@@", serialize(load_json(analysis_papers), True) if analysis_papers.is_file() else "[]")
    page = page.replace("@@reader@@", reader + "\n" + read("src/ticket-reader.js")).replace("@@version@@", VERSION)
    if re.search(r"@@(file:|data:|english@@|training@@|en-media@@|illustrations@@|gallery@@|planner@@|reschedule@@|consult@@|reader@@|version@@)", page):
        raise ValueError("Unresolved template placeholder")
    return page.encode("utf-8")


def append_assets(f):
    available = {path.name: path.read_bytes() for path in ASSETS.glob("*.pdf")}
    for group in sorted(ASSETS.glob("media-*.zip")):
        with zipfile.ZipFile(group) as z:
            for name in z.namelist():
                if name in available:
                    raise ValueError(f"Duplicate media entry {name}")
                available[name] = z.read(name)
    for name in read("assets/order.txt").splitlines():
        if not re.fullmatch(r"[\w-]+\.(pdf|webp|png)", name):
            raise ValueError(f"Invalid asset name {name}")
        marker = f'<script type="application/octet-stream" id="{Path(name).stem}">'
        f.write(marker.encode("utf-8"))
        f.write(base64.b64encode(available.pop(name)))
        f.write(b"</script>")
    if available:
        raise ValueError(f"Not in order.txt: {list(available)}")
    f.write(b"</body></html>\n")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify release checksum")
    parser.add_argument("--zip", action="store_true", help="Make a downloadable archive too")
    args = parser.parse_args()
    if not re.fullmatch(r"\d+\.\d+\.\d+", VERSION):
        raise ValueError("VERSION must be X.Y.Z")
    OUT.mkdir(exist_ok=True)
    out = OUT / f"Basis_{VERSION}.html"
    tmp = out.with_suffix(".tmp")
    with tmp.open("wb") as f:
        f.write(render())
        append_assets(f)
    digest = hashlib.sha256(tmp.read_bytes()).hexdigest()
    if args.check and digest != read(f"checksums/{VERSION}.sha256").split()[0]:
        raise SystemExit("Checksum mismatch: " + digest)
    tmp.replace(out)
    print(digest, out.name)
    if args.zip:
        # Fixed metadata: rebuilding on another operating system yields the same ZIP.
        entry=zipfile.ZipInfo(out.name,(2026,12,30,0,0,0))
        entry.create_system=3; entry.external_attr=0o100644<<16; entry.compress_type=zipfile.ZIP_DEFLATED
        archive=out.with_suffix(".zip")
        with zipfile.ZipFile(archive,"w") as z, out.open("rb") as src, z.open(entry,"w") as dest:
            shutil.copyfileobj(src,dest,1<<20)
        with zipfile.ZipFile(archive) as z:
            if z.namelist()!=[out.name] or z.testzip(): raise ValueError("ZIP integrity check failed")
            digest_zip=hashlib.sha256()
            with z.open(out.name) as src:
                for chunk in iter(lambda:src.read(1<<20),b""): digest_zip.update(chunk)
            if digest_zip.hexdigest()!=digest: raise ValueError("Archive HTML mismatch")


if __name__ == "__main__":
    main()
