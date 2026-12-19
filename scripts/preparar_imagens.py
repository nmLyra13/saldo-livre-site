"""Prepara as imagens do site a partir da pasta loja/ (uso: python3 scripts/preparar_imagens.py ../loja).

- Capturas do app: reduz para 540 px de largura e salva em WebP (bem mais leve que o JPEG da loja).
- Ícone: gera o favicon (32 px), o ícone de atalho (192 px) e a imagem de compartilhamento
  para redes sociais (1200 × 630), usada quando alguém cola o link do site no WhatsApp.

Só usa o Pillow (pip install pillow). Não toca nos arquivos originais.
"""

import sys
from pathlib import Path

from PIL import Image, ImageDraw

VERDE = (0, 105, 92)
VERDE_CLARO = (184, 235, 221)
LARGURA_CAPTURA = 540


def preparar(loja: Path, destino: Path) -> None:
    destino.mkdir(parents=True, exist_ok=True)
    for captura in sorted((loja / "capturas").glob("*.jpg")):
        with Image.open(captura) as im:
            altura = round(im.height * LARGURA_CAPTURA / im.width)
            im.convert("RGB").resize((LARGURA_CAPTURA, altura), Image.LANCZOS).save(
                destino / f"{captura.stem}.webp", "WEBP", quality=82, method=6
            )
            print(f"captura  {captura.name} -> {captura.stem}.webp")

    with Image.open(loja / "icone-512.png") as icone:
        icone = icone.convert("RGBA")
        icone.resize((32, 32), Image.LANCZOS).save(destino / "favicon-32.png")
        icone.resize((192, 192), Image.LANCZOS).save(destino / "icone-192.png")

        # Imagem de compartilhamento: fundo verde, ícone à esquerda, faixa verde-clara embaixo.
        cartaz = Image.new("RGB", (1200, 630), VERDE)
        desenho = ImageDraw.Draw(cartaz)
        desenho.rectangle((0, 560, 1200, 630), fill=VERDE_CLARO)
        grande = icone.resize((360, 360), Image.LANCZOS)
        cartaz.paste(grande, (110, 120), grande)
        cartaz.save(destino / "compartilhar.png", optimize=True)
    print("ícones  favicon-32.png, icone-192.png, compartilhar.png")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Uso: python3 scripts/preparar_imagens.py <pasta loja>")
    preparar(Path(sys.argv[1]), Path(__file__).resolve().parent.parent / "public" / "img")
