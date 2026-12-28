"""Build the standalone Basis page. Python 3.9+, no network or third-party imports."""
import argparse
import base64
import hashlib
import json
from pathlib import Path
import re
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
    page = re.sub(r"@@file:([^@]+)@@", lambda m: read(m[1]), read("src/index.html"))
    page = re.sub(r"@@data:([^@]+)@@", data, page)
    page = page.replace("@@reader@@", reader).replace("@@version@@", VERSION)
    if re.search(r"@@(file:|data:|reader@@|version@@)", page):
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
        with zipfile.ZipFile(out.with_suffix(".zip"), "w", compression=zipfile.ZIP_DEFLATED) as z:
            z.write(out, out.name)


if __name__ == "__main__":
    main()
