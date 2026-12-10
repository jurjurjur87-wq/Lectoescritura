"""Pone el número de versión en la app antes de publicar o empaquetar.

En el repositorio la versión es «dev». Al publicar, GitHub ejecuta este script con el número de la
publicación y lo escribe en tres sitios: los ?v= de index.html (para que los navegadores descarguen
lo nuevo), el nombre de la caché de sw.js (para que la app sin conexión se actualice) y la etiqueta
<meta name="version"> que se ve en el panel docente → Ajustes.

Uso: python3 tools/version.py 123
"""
import re, sys, os
ver = sys.argv[1] if len(sys.argv) > 1 else "dev"
app = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "app")
p = os.path.join(app, "index.html"); s = open(p, encoding="utf-8").read()
s, n1 = re.subn(r"\?v=[\w.-]+", f"?v={ver}", s)
s, n2 = re.subn(r'<meta name="version" content="[^"]*">', f'<meta name="version" content="{ver}">', s)
open(p, "w", encoding="utf-8").write(s)
p = os.path.join(app, "sw.js"); s = open(p, encoding="utf-8").read()
s, n3 = re.subn(r'const CACHE = "lectoescritura-[^"]*";', f'const CACHE = "lectoescritura-{ver}";', s)
open(p, "w", encoding="utf-8").write(s)
if not (n1 and n2 and n3): sys.exit(f"No se encontró dónde poner la versión ({n1}, {n2}, {n3})")
print(f"Versión {ver}: {n1} enlaces, caché y etiqueta actualizados")
