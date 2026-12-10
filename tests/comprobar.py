"""Comprobación automática de la app antes de publicar.

Abre cada pantalla y cada actividad del catálogo en varios tamaños (tablet, pizarra, móvil en vertical,
móvil en horizontal y móvil pequeño) y falla si encuentra:
  - errores de JavaScript,
  - algo que se sale por los lados o desplazamiento lateral,
  - textos cortados dentro de su tarjeta,
  - el botón Comprobar/Listo/Siguiente fuera de la pantalla,
  - dibujos de color con un tamaño distinto del previsto,
  - desplazamiento vertical donde no debe haberlo.
El contenido aleatorio se fija con una semilla para que el resultado sea siempre el mismo.

Uso:  python3 tests/comprobar.py                (todos los tamaños, en paralelo)
      python3 tests/comprobar.py 390x844        (un solo tamaño)
Necesita:  pip install playwright && python3 -m playwright install chromium
"""
import asyncio, json, os, subprocess, sys, threading, functools, http.server, socketserver

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAMANOS = {"tablet": (1280, 800), "pizarra": (1920, 1080), "movil": (390, 844), "movil-horizontal": (844, 390), "movil-pequeno": (667, 375)}
# Problemas de matemáticas: en el móvil en vertical se desplazan a propósito (datos, operación, solución y zona para resolver)
DESPLAZA_PERMITIDO = {"movil": {"m-cambio", "m-combinacion", "m-comparacion", "m-igualacion", "m-grupos", "m-reparto", "m-reto", "m-juntar", "m-quitar"}}
TOLERANCIA_PX = 4

SEMILLA = """(()=>{let s=20261210;Math.random=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648;};})()"""
DATOS = """
DB.groups.push({id:'g1',name:'2.º A',color:'#5B8DEF',icon:'🦋',defaults:defaultCfg()});
DB.students.push({id:'s0',group:'g1',name:'Hugo',avatar:'🐰',cfg:defaultCfg(),helps:defaultHelps(),letters:null,notes:''});
DB.teachers.push({id:'t1',name:'Docente',pin:'1234',admin:true}); DB.groups[0].teachers=['t1'];
DB.settings.tried=true; save(); S.groupId='g1'; S.studentId='s0';
"""
MEDIR = """() => {
  const vw=innerWidth, vh=innerHeight, out={};
  const main=document.querySelector('.main');
  out.lateral = main ? main.scrollWidth - main.clientWidth : 0;
  out.pagina = document.documentElement.scrollWidth - vw;
  out.vertical = main ? main.scrollHeight - main.clientHeight : 0;
  const ok=[...document.querySelectorAll('button')].find(b=>/Comprobar|Listo|Siguiente/.test(b.textContent) && b.offsetParent);
  out.boton = ok ? Math.round(ok.getBoundingClientRect().bottom - vh) : null;
  const cards=[...document.querySelectorAll('.main .opt, .main .tile, .main .prompt, .main .piece, .main .slot, .main .btn')];
  out.cortado = cards.filter(c=>c.offsetParent && (c.scrollWidth>c.clientWidth+2)).length;
  out.fuera = [...document.querySelectorAll('.main *')].filter(e=>{ if(!e.offsetParent) return false; const r=e.getBoundingClientRect(); return r.width>0 && (r.right>vw+2 || r.left<-2); }).length;
  out.dibujos = [...document.querySelectorAll('img.fe')].filter(e=>e.offsetParent).filter(e=>{const fs=parseFloat(getComputedStyle(e).fontSize);const w=e.getBoundingClientRect().width;const q=w/(fs*1.16);return q>1.05||q<0.95;}).length;
  return out;
}"""
PESTANAS = ["grupos", "alumnos", "progreso", "palabras", "audios", "copias", "ajustes", "docentes"]


def servidor():
    class Silencioso(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    h = functools.partial(Silencioso, directory=RAIZ)
    socketserver.TCPServer.allow_reuse_address = True
    s = socketserver.ThreadingTCPServer(("127.0.0.1", 0), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s.server_address[1]


async def comprobar_tamano(nombre):
    from playwright.async_api import async_playwright
    W, H = TAMANOS[nombre]
    puerto = servidor(); fallos = []; errores = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": W, "height": H}, reduced_motion="reduce")
        await ctx.add_init_script(SEMILLA)
        pg = await ctx.new_page()
        pg.on("pageerror", lambda e: errores.append(str(e)))
        await pg.goto(f"http://127.0.0.1:{puerto}/app/index.html"); await pg.wait_for_timeout(1800)
        await pg.evaluate(DATOS)

        def revisar(sitio, m, permitido_vertical=False):
            if errores: fallos.append(f"{sitio}: error de JavaScript: {errores[0][:160]}"); errores.clear()
            if m["lateral"] > TOLERANCIA_PX or m["pagina"] > TOLERANCIA_PX: fallos.append(f"{sitio}: se desplaza hacia los lados ({max(m['lateral'], m['pagina'])} px)")
            if m["fuera"]: fallos.append(f"{sitio}: {m['fuera']} elementos se salen de la pantalla por los lados")
            if m["cortado"]: fallos.append(f"{sitio}: {m['cortado']} textos no caben en su tarjeta")
            if m["boton"] is not None and m["boton"] > TOLERANCIA_PX: fallos.append(f"{sitio}: el botón Comprobar se sale {m['boton']} px por abajo")
            if m["dibujos"]: fallos.append(f"{sitio}: {m['dibujos']} dibujos con un tamaño distinto del previsto")
            if m["vertical"] > TOLERANCIA_PX and not permitido_vertical: fallos.append(f"{sitio}: hay que desplazar hacia abajo ({m['vertical']} px)")

        await pg.evaluate("screenStudentHome()"); await pg.wait_for_timeout(500)
        revisar("Inicio", await pg.evaluate(MEDIR), True)
        cat = await pg.evaluate("Object.fromEntries(Object.entries(CATALOG).map(([a,l])=>[a,l.map(e=>({act:e.act,name:e.name,lvl:e.lvl}))]))")
        n = 0
        for area, lista in cat.items():
            await pg.evaluate(f"screenArea('{area}')"); await pg.wait_for_timeout(400)
            revisar(f"Menú {area}", await pg.evaluate(MEDIR), True)
            for i, e in enumerate(lista):
                await pg.evaluate(f"screenArea('{area}')"); await pg.wait_for_timeout(150)
                await pg.click(f'[data-a="{i}"]'); await pg.wait_for_timeout(700)
                ok_v = e["act"] in DESPLAZA_PERMITIDO.get(nombre, set())
                revisar(f"{area} · {e['name']} (nivel {e['lvl']})", await pg.evaluate(MEDIR), ok_v); n += 1
                await pg.evaluate("document.querySelectorAll('.modal-bg').forEach(x=>x.remove())")
        await pg.evaluate("S.teacherId='t1';S.tGroup='g1';")
        for t in PESTANAS:
            await pg.evaluate(f"S.tTab='{t}';S.tStudent=null;teacherPanel()"); await pg.wait_for_timeout(400)
            m = await pg.evaluate(MEDIR); m["cortado"] = 0; m["boton"] = None
            revisar(f"Panel docente · {t}", m, True)
        await pg.evaluate("S.tTab='progreso';S.tStudent='s0';teacherPanel()"); await pg.wait_for_timeout(400)
        m = await pg.evaluate(MEDIR); m["cortado"] = 0; m["boton"] = None; revisar("Panel docente · ficha del alumno", m, True)
        await b.close()
    return n, fallos


def main():
    pedidos = [a for a in sys.argv[1:] if not a.startswith("-")]
    if len(pedidos) == 1:
        nombre = pedidos[0] if pedidos[0] in TAMANOS else next(k for k, v in TAMANOS.items() if f"{v[0]}x{v[1]}" == pedidos[0])
        n, fallos = asyncio.run(comprobar_tamano(nombre))
        print(json.dumps({"tamano": nombre, "actividades": n, "fallos": fallos}, ensure_ascii=False)); return
    nombres = pedidos or list(TAMANOS)
    procs = {k: subprocess.Popen([sys.executable, __file__, k], stdout=subprocess.PIPE, text=True) for k in nombres}
    total = 0
    for k, pr in procs.items():
        out, _ = pr.communicate()
        try: r = json.loads(out.strip().splitlines()[-1])
        except Exception: print(f"✗ {k}: la comprobación no terminó"); total += 1; continue
        W, H = TAMANOS[k]
        if r["fallos"]:
            print(f"✗ {k} ({W}×{H}): {len(r['fallos'])} problemas en {r['actividades']} actividades")
            for f in r["fallos"]: print("    -", f)
        else: print(f"✓ {k} ({W}×{H}): {r['actividades']} actividades sin problemas")
        total += len(r["fallos"])
    sys.exit(1 if total else 0)


if __name__ == "__main__":
    main()
