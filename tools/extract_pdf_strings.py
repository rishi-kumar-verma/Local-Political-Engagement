import re
import json
from pathlib import Path
from PyPDF2 import PdfReader

PDF_PATH = Path(r"c:\Users\rishi\OneDrive\Documents\code-playground\Local Political Engagement\visily-multicomponents.pdf")
EN_FILE = Path("apps/web/locales/en.json")
HI_FILE = Path("apps/web/locales/hi.json")


def slugify(s: str) -> str:
    s = s.lower()
    s = re.sub(r"[^a-z0-9]+", "_", s)
    s = re.sub(r"_{2,}", "_", s)
    s = s.strip("_")
    if len(s) > 50:
        s = s[:50]
    if not s:
        s = "key"
    return s


def extract_text(pdf_path: Path):
    reader = PdfReader(str(pdf_path))
    texts = []
    for page in reader.pages:
        try:
            txt = page.extract_text() or ""
        except Exception:
            txt = ""
        for line in txt.splitlines():
            line = line.strip()
            if not line:
                continue
            # filter lines that are too short or look like coordinates
            if len(line) < 3:
                continue
            texts.append(line)
    return texts


def merge_locales(en_updates: dict, hi_updates: dict):
    if EN_FILE.exists():
        en = json.loads(EN_FILE.read_text(encoding='utf-8'))
    else:
        en = {}
    if HI_FILE.exists():
        hi = json.loads(HI_FILE.read_text(encoding='utf-8'))
    else:
        hi = {}
    changed = False
    for k, v in en_updates.items():
        if k not in en:
            en[k] = v
            changed = True
    for k, v in hi_updates.items():
        if k not in hi:
            hi[k] = v
            changed = True
    if changed:
        EN_FILE.write_text(json.dumps(en, ensure_ascii=False, indent=2), encoding='utf-8')
        HI_FILE.write_text(json.dumps(hi, ensure_ascii=False, indent=2), encoding='utf-8')
    return changed


def main():
    if not PDF_PATH.exists():
        print("PDF not found at", PDF_PATH)
        return
    lines = extract_text(PDF_PATH)
    seen = set()
    ordered = []
    for l in lines:
        if l in seen:
            continue
        seen.add(l)
        ordered.append(l)

    # create keys
    en_updates = {}
    hi_updates = {}
    for i, txt in enumerate(ordered):
        # skip lines that look like long hashes or file names
        if re.match(r"^[0-9a-fA-F]{8,}$", txt):
            continue
        key = slugify(txt)
        # ensure unique key
        base = key
        suffix = 1
        while key in en_updates:
            key = f"{base}_{suffix}"
            suffix += 1
        en_updates[key] = txt
        # placeholder hi translation is same text (review later)
        hi_updates[key] = txt

    changed = merge_locales(en_updates, hi_updates)
    print(f"Extracted {len(en_updates)} strings, updated locales: {changed}")


if __name__ == '__main__':
    main()
