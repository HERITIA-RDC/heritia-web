"""Importe les six textes Word validés sans réécrire leur contenu français.

Usage : python scripts/import-institutional-documents.py [--verify] <dossier-des-docx>
Le script lit les documents sources sans jamais les modifier.
L'option --verify compare les copies du site aux sources sans les réécrire.
"""

import json
import difflib
import re
import sys
from pathlib import Path

from docx import Document


ROOT = Path(__file__).resolve().parents[1] / "src" / "content" / "fr"


def paragraphs(path: Path) -> list[str]:
    return [paragraph.text for paragraph in Document(path).paragraphs if paragraph.text.strip()]


def markdown(lines: list[str], kind: str) -> str:
    rendered: list[str] = []
    for index, line in enumerate(lines):
        heading = 0
        if index == 0:
            heading = 1
        elif kind == "about" and line in {
            "Qui sommes-nous ?", "Notre histoire",
            "Une nouvelle manière de découvrir notre patrimoine",
            "Une plateforme pour tous", "Notre équipe", "Notre vision",
        }:
            heading = 2
        elif kind == "mission" and line in {
            "Les six piliers de notre mission", "Nos valeurs", "Notre engagement",
        }:
            heading = 2
        elif kind == "mission" and re.match(r"^0[1-6]\. ", line):
            heading = 3
        elif kind == "documentation" and re.match(r"^\d+\.\d+\. ", line):
            heading = 3
        elif kind == "documentation" and re.match(r"^\d+\. ", line):
            heading = 2
        elif kind == "terms" and re.match(r"^Article \d+\. ", line):
            heading = 2
        elif kind == "privacy" and re.match(r"^\d+\.\d+\. ", line):
            heading = 3
        elif kind == "privacy" and re.match(r"^\d+\. ", line):
            heading = 2

        if heading:
            rendered.append(f"{'#' * heading} {line}")
        else:
            rendered.append(line)
    return "\n\n".join(rendered) + "\n"


def faq(lines: list[str]) -> dict:
    categories = [
        "Généralités", "Compte et authentification", "Profils et joueurs",
        "Le Gardien de la Mémoire", "Exploration et activités",
        "Passeport culturel", "Institutions et établissements",
        "Contenus et contributions", "Confidentialité et assistance",
    ]
    category_ids = [
        "general", "account", "profiles", "guardian", "exploration",
        "passport", "institutions", "contributions", "privacy-help",
    ]
    result = {"title": lines[0], "introduction": lines[1], "categories": []}
    current = None
    question = None
    for line in lines[2:]:
        if line in categories:
            position = categories.index(line)
            current = {"id": category_ids[position], "title": line, "questions": []}
            result["categories"].append(current)
            question = None
        elif line.endswith("?"):
            assert current is not None
            question = {
                "id": f"{current['id']}-{len(current['questions']) + 1:02d}",
                "question": line,
                "answer": "",
            }
            current["questions"].append(question)
        else:
            assert question is not None
            question["answer"] += ("\n\n" if question["answer"] else "") + line
    return result


def main(directory: Path, verify: bool = False) -> int:
    documents = {
        "about": next(directory.glob("*propos de HERITIA.docx")),
        "mission": directory / "Notre mission.docx",
        "faq": next(directory.glob("Questions*docx")),
        "documentation": directory / "Documentation HERITIA.docx",
        "terms": next(directory.glob("Conditions*docx")),
        "privacy": next(directory.glob("Politique*docx")),
    }
    if not verify:
        ROOT.mkdir(parents=True, exist_ok=True)
    differences = 0
    for kind, path in documents.items():
        lines = paragraphs(path)
        target = ROOT / ("faq.json" if kind == "faq" else f"{kind}.md")
        if kind == "faq":
            rendered = json.dumps(faq(lines), ensure_ascii=False, indent=2) + "\n"
        else:
            rendered = markdown(lines, kind)
        if verify:
            existing = target.read_text(encoding="utf-8") if target.exists() else ""
            if existing != rendered:
                differences += 1
                print(f"{kind}: DIFFÉRENCE ({len(lines)} paragraphes)")
                print("".join(difflib.unified_diff(
                    existing.splitlines(keepends=True),
                    rendered.splitlines(keepends=True),
                    fromfile=str(target),
                    tofile=str(path),
                )))
            else:
                print(f"{kind}: CONFORME ({len(lines)} paragraphes)")
        else:
            target.write_text(rendered, encoding="utf-8")
            print(f"{kind}: {len(lines)} paragraphes -> {target}")
    return differences


if __name__ == "__main__":
    verify = "--verify" in sys.argv[1:]
    directory = next(Path(arg) for arg in sys.argv[1:] if arg != "--verify")
    sys.exit(1 if main(directory, verify) else 0)
