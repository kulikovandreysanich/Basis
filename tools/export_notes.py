"""Render lecture reference copies. Optional dependency: markdownify."""
import base64
import json
import re
from pathlib import Path

from bs4 import BeautifulSoup
from markdownify import markdownify

root = Path(__file__).resolve().parents[1]
index = ["# Лекции Basis", "", "Версия для чтения. Для правок сайта используются файлы в [content](../content).", ""]
for section, name in [("physics", "Физика"), ("analysis", "Математический анализ")]:
    index.extend(["## " + name, ""])
    out = root / "notes" / section
    (out / "svg").mkdir(exist_ok=True, parents=True)
    for file in sorted((root / "content" / section / "lectures").glob("*.json")):
        lesson = json.loads(file.read_text(encoding="utf-8"))
        soup = BeautifulSoup(lesson["html"], "html.parser")
        for i, image in enumerate(soup.find_all("img"), start=1):
            ref = f"svg/{file.stem}-{i:03d}.svg"
            prefix, raw = image["src"].split(",", 1)
            if prefix != "data:image/svg+xml;base64":
                raise ValueError(prefix)
            (out / ref).write_bytes(base64.b64decode(raw, validate=True))
            image["src"] = ref

        def tex(match):
            expression, display = lesson["eq"][int(match[1])]
            expression = expression.strip()
            return ("\n\n$$\n" + expression + "\n$$\n\n" if display else "$" + expression + "$")

        text = markdownify(str(soup), heading_style="ATX", bullets="-")
        text = re.sub("EQBASIS([0-9]+)END", tex, text)
        text = re.sub(r"\n{3,}", "\n\n", text).strip()
        header = f'§ {lesson["n"]}. {lesson["title"]}'
        link = f"[Исходник лекции](../../content/{section}/lectures/{file.name})"
        (out / (file.stem + ".md")).write_text(f"# {header}\n\n{link}\n\n{text}\n", encoding="utf-8")
        index.append(f"- [{header}]({section}/{file.stem}.md)")
    index.append("")
index.extend(["## Аналитическая геометрия", "", "[Все 17 параграфов](geometry/Лекции/Содержание.md) · [Билеты](geometry/Билеты.md) · [Задачи](geometry/Задачи.md)", ""])
(root / "notes" / "README.md").write_text("\n".join(index), encoding="utf-8")
