"""Confere o site gerado (dist/) antes de publicar: âncoras internas (#parcelas...) que existem
na página, imagens que existem na pasta e a lista dos links externos, para revisão.
Uso: python3 scripts/conferir_links.py   (depois de "npm run build")
"""

import re
import sys
from pathlib import Path

DIST = Path(__file__).resolve().parent.parent / "dist"


def conferir() -> int:
    html = (DIST / "index.html").read_text(encoding="utf-8")
    js = "".join(p.read_text(encoding="utf-8") for p in (DIST / "assets").glob("*.js"))
    tudo = html + js
    problemas = 0

    ids = set(re.findall(r'id:"([\w-]+)"', js)) | set(re.findall(r'id="([\w-]+)"', html))
    for ancora in sorted(set(re.findall(r'href:"#([\w-]+)"', js))):
        if ancora not in ids:
            print(f"ÂNCORA SEM DESTINO: #{ancora}")
            problemas += 1

    for arquivo in sorted(set(re.findall(r'(?:href|src|content)="\./([^"]+)"', html))):
        if not (DIST / arquivo).exists():
            print(f"ARQUIVO FALTANDO: {arquivo}")
            problemas += 1

    print("Links externos (confira se abrem):")
    for url in sorted(set(re.findall(r'https://[\w./?=&-]+', tudo))):
        if "fonts.g" not in url and "reactjs.org" not in url and "react.dev" not in url:
            print("  ", url)
    print("OK" if problemas == 0 else f"{problemas} problema(s)")
    return problemas


if __name__ == "__main__":
    sys.exit(1 if conferir() else 0)
