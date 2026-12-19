"""Transforma o build de prévia (dist-previa/index.html) num trecho de página para publicar
como Artifact no claude.ai: tira <!doctype>, <html>, <head> e <body>, que o Artifact já coloca,
e mantém título, fontes, estilos, script e conteúdo. Uso: python3 scripts/gerar_previa.py <saída>
"""

import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent


def gerar(saida: Path) -> None:
    html = (RAIZ / "dist-previa" / "index.html").read_text(encoding="utf-8")
    cabeca = re.search(r"<head>(.*)</head>", html, re.S).group(1)
    corpo = re.search(r"<body>(.*)</body>", html, re.S).group(1)
    titulo = re.search(r"<title>.*?</title>", cabeca, re.S).group(0)
    fontes = re.findall(r'<link[^>]+fonts\.googleapis\.com/css2[^>]*>', cabeca)
    blocos = re.findall(r"<style[^>]*>.*?</style>|<script[^>]*>.*?</script>", cabeca, re.S)
    partes = [
        titulo,
        '<meta name="claude:viewport-fit-sides" content="cover">',
        *fontes,
        *blocos,
        corpo.strip(),
    ]
    saida.write_text("\n".join(partes) + "\n", encoding="utf-8")
    print(f"prévia: {saida} ({saida.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    gerar(Path(sys.argv[1]))
