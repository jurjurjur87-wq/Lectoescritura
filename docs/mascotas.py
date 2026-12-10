# Mascotas de las cinco áreas: búho (Leer), liebre (Escuchar), ardilla (Escribir), pulpo (Matemáticas), tortuga (Geometría)
# Mismo estilo: plano, sin contorno, ojos grandes con brillo, mejillas rosadas. Tres posturas: normal, celebra, pista.
import re, os, sys
VB = 'viewBox="0 -12 200 227"'
INK = "#2B2440"

def eyes(pose, lx=78, rx=122, y=86, r=19, pr=9):
    out = '<g class="ojos">' + _eyes(pose, lx, rx, y, r, pr) + '</g>'
    if pose != "celebra":   # párpados cerrados: invisibles; solo se ven un instante al parpadear (versión animada)
        out += (f'<g class="cerrados" opacity="0" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round">'
                f'<path d="M{lx-12} {y-1} Q{lx} {y+9} {lx+12} {y-1}"/><path d="M{rx-12} {y-1} Q{rx} {y+9} {rx+12} {y-1}"/></g>')
    return out

def _eyes(pose, lx, rx, y, r, pr):
    if pose == "celebra":
        return (f'<circle cx="{lx}" cy="{y}" r="{r}" fill="#fff"/><circle cx="{rx}" cy="{y}" r="{r}" fill="#fff"/>'
                f'<path d="M{lx-11} {y+4} Q{lx} {y-10} {lx+11} {y+4}" fill="none" stroke="{INK}" stroke-width="5.5" stroke-linecap="round"/>'
                f'<path d="M{rx-11} {y+4} Q{rx} {y-10} {rx+11} {y+4}" fill="none" stroke="{INK}" stroke-width="5.5" stroke-linecap="round"/>')
    dx, dy = (3, 2) if pose != "pista" else (6, -2)
    return (f'<circle cx="{lx}" cy="{y}" r="{r}" fill="#fff"/><circle cx="{rx}" cy="{y}" r="{r}" fill="#fff"/>'
            f'<circle cx="{lx+dx}" cy="{y+dy}" r="{pr}" fill="{INK}"/><circle cx="{rx+dx}" cy="{y+dy}" r="{pr}" fill="{INK}"/>'
            f'<circle cx="{lx+dx+4}" cy="{y+dy-4}" r="3.4" fill="#fff"/><circle cx="{rx+dx+4}" cy="{y+dy-4}" r="3.4" fill="#fff"/>')

def cheeks(y=108, lx=60, rx=140):
    return f'<ellipse cx="{lx}" cy="{y}" rx="9" ry="5" fill="#F3A6A0" opacity=".6"/><ellipse cx="{rx}" cy="{y}" rx="9" ry="5" fill="#F3A6A0" opacity=".6"/>'

CONFETI = ('<g class="confeti"><circle cx="26" cy="30" r="5" fill="#F6C945"/><rect x="164" y="24" width="10" height="16" rx="2" fill="#5CC48A" transform="rotate(25 169 32)"/>'
           '<rect x="18" y="150" width="9" height="14" rx="2" fill="#F08AA8" transform="rotate(-20 22 157)"/><circle cx="184" cy="140" r="5" fill="#6AB0F5"/>'
           '<path d="M100 6 l4 9 10 1 -8 6 3 10 -9-5 -9 5 3-10 -8-6 10-1z" fill="#F6C945"/></g>')
BOMBILLA = ('<g transform="translate(176 26)"><circle r="16" fill="#FFE27A"/><path d="M-6 14 h12 v7 a3 3 0 0 1 -3 3 h-6 a3 3 0 0 1 -3 -3z" fill="#B9B4C7"/>'
            '<g stroke="#F6C945" stroke-width="3" stroke-linecap="round"><path d="M0 -24 v-6"/><path d="M20 -14 l5 -4"/><path d="M-20 -14 l-5 -4"/></g>'
            '<path d="M-5 4 q5 -10 10 0" fill="none" stroke="#E0A400" stroke-width="2.5"/></g>')
EGG = "M100 40 C150 40 166 82 164 128 C162 176 136 200 100 200 C64 200 38 176 36 128 C34 82 50 40 100 40Z"
BELLY = "M100 104 C132 104 146 128 144 154 C142 182 124 196 100 196 C76 196 58 182 56 154 C54 128 68 104 100 104Z"

def svg(parts): return f'<svg xmlns="http://www.w3.org/2000/svg" {VB}>{parts}</svg>'

# ---------- BÚHO (Leer) ----------
def buho(pose):
    body, bodyD, belly, bellyL = "#9C7552", "#7D5B3E", "#F4E3C8", "#E6CFA9"
    base = (f'<path d="{EGG}" fill="{body}"/><path d="M58 52 L48 22 L80 44Z" fill="{bodyD}"/><path d="M142 52 L152 22 L120 44Z" fill="{bodyD}"/>'
            f'<path d="{BELLY}" fill="{belly}"/><g fill="none" stroke="{bellyL}" stroke-width="3" stroke-linecap="round"><path d="M84 132 q6 6 12 0"/><path d="M104 132 q6 6 12 0"/><path d="M74 150 q6 6 12 0"/><path d="M94 150 q6 6 12 0"/><path d="M114 150 q6 6 12 0"/><path d="M84 168 q6 6 12 0"/><path d="M104 168 q6 6 12 0"/></g>'
            f'<g fill="#B8916A"><circle cx="78" cy="88" r="29"/><circle cx="122" cy="88" r="29"/></g>' + cheeks() +
            '<g fill="#F29E38"><path d="M78 196 q-6 10 4 10 q2 -6 6 -2 q2-8 -2-10z"/><path d="M122 196 q6 10 -4 10 q-2 -6 -6 -2 q-2-8 2-10z"/></g>')
    beak = '<path d="M100 98 L91 108 Q100 120 109 108Z" fill="#F29E38"/>' if pose != "celebra" else '<path d="M100 98 L92 106 Q100 112 108 106Z" fill="#F29E38"/><path d="M90 110 Q100 124 110 110" fill="#C2452D"/>'
    book = ('<path d="M100 140 L62 130 L62 178 L100 188Z" fill="#2C5FC1"/><path d="M100 140 L138 130 L138 178 L100 188Z" fill="#2C5FC1"/>'
            '<path d="M100 136 L66 126 L66 172 L100 182Z" fill="#fff"/><path d="M100 136 L134 126 L134 172 L100 182Z" fill="#DDE8FA"/>'
            '<path d="M118 130 L118 148 L123 143 L128 148 L128 127Z" fill="#E5484D"/>'
            '<g stroke="#B8C9E8" stroke-width="2.4" stroke-linecap="round"><path d="M72 138 L94 144"/><path d="M72 148 L94 154"/><path d="M72 158 L90 163"/><path d="M106 144 L128 138"/><path d="M106 154 L128 148"/><path d="M106 163 L124 158"/></g>')
    wl = f'<path d="M42 116 C28 138 36 164 64 170 C70 156 70 136 62 122Z" fill="{bodyD}"/>'
    wr = f'<path d="M158 116 C172 138 164 164 136 170 C130 156 130 136 138 122Z" fill="{bodyD}"/>'
    up_l = f'<path d="M44 112 C22 100 10 74 18 52 C34 64 52 84 60 108Z" fill="{bodyD}"/>'
    up_r = f'<path d="M156 112 C178 100 190 74 182 52 C166 64 148 84 140 108Z" fill="{bodyD}"/>'
    point_r = f'<path d="M152 110 C170 96 178 78 176 58 C162 66 150 84 142 106Z" fill="{bodyD}"/>'
    glasses = '<g fill="none" stroke="#2B3A67" stroke-width="5"><circle cx="78" cy="86" r="24"/><circle cx="122" cy="86" r="24"/><path d="M102 84 Q100 80 98 84"/></g>'
    if pose == "normal": return svg(base + book + wl + wr + eyes(pose, r=21, pr=10) + glasses + beak)
    if pose == "celebra": return svg(CONFETI + base + up_l + up_r + eyes(pose, r=21) + glasses + beak)
    return svg(BOMBILLA + base + book + wl + point_r + eyes(pose, r=21, pr=10) + glasses + beak)

# ---------- LIEBRE (Escuchar) ----------
def liebre(pose):
    body, bodyD, belly, inner, phone, phoneD = "#EADBC9", "#D8C3AB", "#FFFFFF", "#F6B9C2", "#F08A3C", "#C8662A"
    ears = (f'<g><path d="M70 62 C50 30 52 -4 66 -6 C80 -8 88 30 86 58Z" fill="{body}"/><path d="M72 56 C60 32 60 6 67 4 C74 2 80 30 80 54Z" fill="{inner}"/>'
            f'<path d="M130 62 C150 30 148 -4 134 -6 C120 -8 112 30 114 58Z" fill="{body}"/><path d="M128 56 C140 32 140 6 133 4 C126 2 120 30 120 54Z" fill="{inner}"/></g>')
    if pose == "celebra":
        ears = ears.replace('<g>', '<g transform="rotate(-6 100 60)">', 1)
    base = (ears + f'<path d="{EGG}" fill="{body}"/><path d="{BELLY}" fill="{belly}"/>' + cheeks(110) +
            f'<g fill="{bodyD}"><ellipse cx="74" cy="200" rx="20" ry="9"/><ellipse cx="126" cy="200" rx="20" ry="9"/></g>')
    face = ('<path d="M93 104 Q100 98 107 104 Q100 112 93 104Z" fill="#E77D8E"/><path d="M100 110 v6" stroke="#B9707B" stroke-width="2.5" stroke-linecap="round"/>'
            + ('<path d="M88 118 Q100 134 112 118Z" fill="#C2452D"/><rect x="95" y="118" width="10" height="7" rx="2" fill="#fff"/>' if pose == "celebra"
               else '<path d="M90 116 Q95 122 100 116 Q105 122 110 116" fill="none" stroke="#B9707B" stroke-width="2.5" stroke-linecap="round"/><rect x="95.5" y="118" width="9" height="7" rx="2" fill="#fff"/>'))
    phones = (f'<path d="M48 84 C48 36 152 36 152 84" fill="none" stroke="{phone}" stroke-width="9" stroke-linecap="round"/>'
              f'<rect x="34" y="74" width="22" height="34" rx="9" fill="{phoneD}"/><rect x="144" y="74" width="22" height="34" rx="9" fill="{phoneD}"/>'
              f'<rect x="38" y="78" width="14" height="26" rx="6" fill="{phone}"/><rect x="148" y="78" width="14" height="26" rx="6" fill="{phone}"/>')
    notes = ('<g fill="#F08A3C"><path d="M22 52 v-20 l14 -4 v20" fill="none" stroke="#F08A3C" stroke-width="3"/><circle cx="19" cy="53" r="5"/><circle cx="33" cy="49" r="5"/>'
             '<path d="M178 70 v-18" stroke="#F08A3C" stroke-width="3"/><ellipse cx="174" cy="71" rx="6" ry="4.5"/></g>')
    paws = f'<g fill="{bodyD}"><ellipse cx="66" cy="150" rx="13" ry="10"/><ellipse cx="134" cy="150" rx="13" ry="10"/></g>'
    up = f'<g fill="{body}"><path d="M44 128 C26 110 20 88 26 74 C40 82 54 100 60 120Z"/><path d="M156 128 C174 110 180 88 174 74 C160 82 146 100 140 120Z"/></g>'
    point = f'<g fill="{body}"><path d="M156 126 C170 110 176 92 172 76 C160 84 148 102 142 120Z"/></g><ellipse cx="66" cy="150" rx="13" ry="10" fill="{bodyD}"/>'
    e = eyes(pose, y=88)
    if pose == "normal": return svg(notes + base + paws + e + face + phones)
    if pose == "celebra": return svg(CONFETI + base + up + e + face + phones)
    return svg(BOMBILLA + base + point + e + face + phones)

# ---------- ARDILLA (Escribir) ----------
def ardilla(pose):
    body, bodyD, belly, tail, tailL = "#D9813F", "#B8652A", "#F8E0C2", "#C8692C", "#E7A062"
    tailp = (f'<path d="M150 190 C196 180 204 120 182 82 C164 50 186 22 168 8 C140 0 128 40 140 70 C152 100 150 130 136 160Z" fill="{tail}"/>'
             f'<path d="M150 178 C184 164 188 120 172 90 C160 66 174 36 164 22 C150 22 144 46 152 70 C162 100 160 130 148 160Z" fill="{tailL}" opacity=".7"/>')
    ears = (f'<path d="M58 56 L56 26 C66 24 78 36 80 46Z" fill="{body}"/><path d="M142 56 L144 26 C134 24 122 36 120 46Z" fill="{body}"/>'
            f'<path d="M58 50 L58 32 C64 32 70 38 72 44Z" fill="#F6B9C2"/><path d="M142 50 L142 32 C136 32 130 38 128 44Z" fill="#F6B9C2"/>')
    base = (tailp + ears + f'<path d="{EGG}" fill="{body}"/><path d="{BELLY}" fill="{belly}"/>' + cheeks(110) +
            f'<g fill="{bodyD}"><ellipse cx="76" cy="200" rx="18" ry="8"/><ellipse cx="124" cy="200" rx="18" ry="8"/></g>')
    face = ('<ellipse cx="100" cy="104" rx="7" ry="5" fill="#5A3A28"/>' +
            ('<path d="M88 114 Q100 130 112 114Z" fill="#C2452D"/><rect x="95" y="114" width="10" height="7" rx="2" fill="#fff"/>' if pose == "celebra"
             else '<path d="M90 112 Q95 118 100 112 Q105 118 110 112" fill="none" stroke="#5A3A28" stroke-width="2.5" stroke-linecap="round"/><rect x="95.5" y="114" width="9" height="8" rx="2" fill="#fff"/>'))
    pencil = ('<g transform="rotate(-35 100 150)"><rect x="40" y="140" width="104" height="20" rx="3" fill="#F6C343"/><rect x="40" y="140" width="104" height="6" fill="#FBD96E"/>'
              '<rect x="30" y="140" width="12" height="20" fill="#B9B4C7"/><rect x="18" y="140" width="13" height="20" rx="4" fill="#F08AA8"/>'
              '<path d="M144 140 L170 150 L144 160Z" fill="#F2D7A8"/><path d="M162 147 L170 150 L162 153Z" fill="#3B3350"/></g>')
    paws = f'<g fill="{bodyD}"><ellipse cx="72" cy="158" rx="12" ry="10"/><ellipse cx="126" cy="134" rx="12" ry="10"/></g>'
    up = f'<g fill="{body}"><path d="M44 126 C26 108 20 86 26 72 C40 80 54 98 60 118Z"/><path d="M156 126 C174 108 180 86 174 72 C160 80 146 98 140 118Z"/></g>'
    point = f'<path d="M156 124 C170 108 176 90 172 74 C160 82 148 100 142 118Z" fill="{body}"/>'
    e = eyes(pose, y=86)
    if pose == "normal": return svg(base + pencil + paws + e + face)
    if pose == "celebra": return svg(CONFETI + base + up + e + face)
    return svg(BOMBILLA + base + pencil + f'<ellipse cx="72" cy="158" rx="12" ry="10" fill="{bodyD}"/>' + point + e + face)

# ---------- PULPO (Matemáticas) ----------
def pulpo(pose):
    body, bodyD, suck = "#F27C8E", "#D95B70", "#FBC4CC"
    def arm(d, flip=False): return f'<path d="{d}" fill="none" stroke="{body}" stroke-width="15" stroke-linecap="round"/>'
    arms_down = "".join(arm(d) for d in ["M62 140 C48 160 40 186 54 198", "M80 148 C74 172 70 192 82 204", "M100 150 C100 176 96 196 108 206",
                                          "M120 148 C126 172 130 192 118 204", "M138 140 C152 160 160 186 146 198"])
    suckers = f'<g fill="{suck}"><circle cx="50" cy="186" r="2.6"/><circle cx="74" cy="190" r="2.6"/><circle cx="99" cy="192" r="2.6"/><circle cx="126" cy="190" r="2.6"/><circle cx="150" cy="186" r="2.6"/></g>'
    head = (f'<path d="M100 20 C152 20 172 60 170 100 C168 136 140 156 100 156 C60 156 32 136 30 100 C28 60 48 20 100 20Z" fill="{body}"/>'
            f'<path d="M100 20 C130 20 150 34 160 56 C140 40 120 34 100 34 C80 34 60 40 40 56 C50 34 70 20 100 20Z" fill="#F69AA8"/>'
            f'<g fill="{bodyD}" opacity=".35"><circle cx="58" cy="54" r="6"/><circle cx="144" cy="50" r="4.5"/><circle cx="150" cy="70" r="3"/></g>')
    base = arms_down + suckers + head + cheeks(110)
    face = ('<path d="M88 112 Q100 128 112 112Z" fill="#9C2E43"/>' if pose == "celebra"
            else '<path d="M90 112 Q100 122 110 112" fill="none" stroke="#9C2E43" stroke-width="3" stroke-linecap="round"/>')
    abaco = ('<g><rect x="58" y="132" width="84" height="56" rx="6" fill="#B07A47"/><rect x="64" y="138" width="72" height="44" rx="3" fill="#FFF4DE"/>'
             '<g stroke="#8C5E33" stroke-width="2.2"><path d="M64 149 H136"/><path d="M64 160 H136"/><path d="M64 171 H136"/></g>'
             '<g><circle cx="74" cy="149" r="4.6" fill="#E5484D"/><circle cx="84" cy="149" r="4.6" fill="#E5484D"/><circle cx="124" cy="149" r="4.6" fill="#E5484D"/>'
             '<circle cx="74" cy="160" r="4.6" fill="#3E7BEA"/><circle cx="114" cy="160" r="4.6" fill="#3E7BEA"/><circle cx="124" cy="160" r="4.6" fill="#3E7BEA"/>'
             '<circle cx="74" cy="171" r="4.6" fill="#2BA36A"/><circle cx="84" cy="171" r="4.6" fill="#2BA36A"/><circle cx="94" cy="171" r="4.6" fill="#2BA36A"/></g></g>')
    hold = arm("M44 120 C36 138 44 152 60 150") + arm("M156 120 C164 138 156 152 140 150")
    up = arm("M44 118 C26 100 22 76 34 60") + arm("M156 118 C174 100 178 76 166 60")
    point = arm("M44 120 C36 138 44 152 60 150") + arm("M156 118 C172 104 176 84 168 66")
    e = eyes(pose, y=84)
    if pose == "normal": return svg(base + abaco + hold + e + face)
    if pose == "celebra": return svg(CONFETI + base + up + e + face)
    return svg(BOMBILLA + base + abaco + point + e + face)

# ---------- TORTUGA (Geometría) ----------
def tortuga(pose):
    skin, skinD, shell, shellL, plast = "#7FC56E", "#5FA851", "#2F7FC1", "#6FB1EA", "#F3E3A6"
    shellp = (f'<path d="M100 92 C156 92 176 128 172 164 C168 194 140 206 100 206 C60 206 32 194 28 164 C24 128 44 92 100 92Z" fill="{shell}"/>'
              f'<g fill="none" stroke="{shellL}" stroke-width="4" stroke-linejoin="round"><path d="M40 150 l10 -16 h18 l10 16 l-10 16 h-18z"/><path d="M122 150 l10 -16 h18 l10 16 l-10 16 h-18z"/></g>')
    head = (f'<circle cx="100" cy="80" r="52" fill="{skin}"/><g fill="{skinD}" opacity=".45"><circle cx="66" cy="52" r="5"/><circle cx="134" cy="56" r="4"/></g>')
    plastron = (f'<path d="M100 118 C130 118 142 140 140 164 C138 188 122 200 100 200 C78 200 62 188 60 164 C58 140 70 118 100 118Z" fill="{plast}"/>'
                f'<g fill="none" stroke="#E2CC7E" stroke-width="3"><path d="M100 120 V200"/><path d="M62 150 H138"/><path d="M64 178 H136"/></g>')
    feet = f'<g fill="{skinD}"><ellipse cx="72" cy="204" rx="18" ry="8"/><ellipse cx="128" cy="204" rx="18" ry="8"/></g>'
    base = shellp + feet + plastron + head + cheeks(102, 62, 138)
    face = ('<path d="M86 106 Q100 122 114 106Z" fill="#2F6B2A"/>' if pose == "celebra"
            else '<path d="M86 104 Q100 116 114 104" fill="none" stroke="#2F6B2A" stroke-width="3.2" stroke-linecap="round"/>')
    shapes = ('<g><path d="M100 128 L130 178 H70Z" fill="#F5A524"/><path d="M100 140 L120 172 H80Z" fill="#F8C062"/></g>')
    arms = f'<g fill="{skin}"><ellipse cx="66" cy="166" rx="13" ry="11"/><ellipse cx="134" cy="166" rx="13" ry="11"/></g>'
    up = f'<g fill="{skin}"><path d="M40 136 C24 120 18 98 24 84 C38 92 52 110 56 128Z"/><path d="M160 136 C176 120 182 98 176 84 C162 92 148 110 144 128Z"/></g>'
    point = f'<g fill="{skin}"><ellipse cx="66" cy="166" rx="13" ry="11"/><path d="M160 134 C174 118 180 100 176 84 C164 92 152 110 146 128Z"/></g>'
    e = eyes(pose, y=74, r=17, pr=8)
    if pose == "normal": return svg(base + shapes + arms + e + face)
    if pose == "celebra": return svg(CONFETI + base + up + e + face)
    return svg(BOMBILLA + base + shapes + point + e + face)

# ---------- Versión animada («vivo») ----------
# Solo se mueve con CSS dentro del propio dibujo: no hace falta ninguna librería y pesa uno o dos KB más.
# Normal: cada 10 s parpadea y da un saltito; cada área empieza en un momento distinto (así, en el menú,
# solo se mueve una a la vez). Celebra: tres botes y el confeti centellea. Quietas con «movimiento reducido».
RETRASO = {"lectura": 0, "escucha": 2, "escritura": 4, "mates": 6, "geo": 8}
def vivo(area, pose):
    s = ALL[area](pose)
    i = s.index(">") + 1
    d = RETRASO[area]
    if pose == "celebra":
        css = ('.todo{transform-origin:100px 205px;animation:bote .62s cubic-bezier(.3,.7,.4,1) 3 .15s}'
               '@keyframes bote{0%,100%{transform:translateY(0) scale(1,1)}35%{transform:translateY(-14px) scale(.98,1.03)}70%{transform:translateY(0) scale(1.03,.97)}}'
               '.confeti>*{transform-box:fill-box;transform-origin:center;animation:brillo 1.6s ease-in-out infinite}'
               '.confeti>:nth-child(2){animation-delay:.3s}.confeti>:nth-child(3){animation-delay:.6s}.confeti>:nth-child(4){animation-delay:.9s}.confeti>:nth-child(5){animation-delay:1.2s}'
               '@keyframes brillo{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.55;transform:scale(.8) rotate(12deg)}}')
    else:
        css = (f'.todo{{transform-origin:100px 205px;animation:salto 10s ease-in-out {d}s infinite}}'
               '@keyframes salto{0%,9%,100%{transform:translateY(0) rotate(0)}3%{transform:translateY(-7px) rotate(-3deg)}6%{transform:translateY(0) rotate(2deg)}}'
               f'.ojos{{transform-box:fill-box;transform-origin:center;animation:parpadeo 10s linear {d + 1.4}s infinite}}'
               '@keyframes parpadeo{0%,3%,100%{transform:scaleY(1)}1.2%{transform:scaleY(.08)}}'
               f'.cerrados{{animation:parpado 10s linear {d + 1.4}s infinite}}'
               '@keyframes parpado{0%,.7%,2%,100%{opacity:0}.9%,1.6%{opacity:1}}')
    css += '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'
    return s[:i] + f'<style>{css}</style><g class="todo">' + s[i:-6] + '</g></svg>'

ALL = {"lectura": buho, "escucha": liebre, "escritura": ardilla, "mates": pulpo, "geo": tortuga}
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    os.makedirs(out, exist_ok=True)
    for area, f in ALL.items():
        for p in ("normal", "celebra", "pista"):
            s = re.sub(r">\s+<", "><", f(p))
            open(os.path.join(out, f"{area}-{p}.svg"), "w").write(s)
        for p in ("normal", "celebra"):
            open(os.path.join(out, f"{area}-{p}-vivo.svg"), "w").write(re.sub(r">\s+<", "><", vivo(area, p)))
    bg = {"lectura": "#DCEBFF", "escucha": "#FFE9D2", "escritura": "#DDF3E5", "mates": "#FFEFC8", "geo": "#DCEEFF"}
    html = '<html><body style="margin:0;padding:20px;background:#fff;font-family:sans-serif"><table cellspacing="12">' + "".join(
        f'<tr><td style="font-weight:700">{a}</td>' + "".join(f'<td style="background:{bg[a]};border-radius:20px;padding:10px"><img src="{out}/{a}-{p}.svg" width="190"></td>' for p in ("normal", "celebra", "pista")) +
        f'<td style="background:{bg[a]};border-radius:16px"><img src="{out}/{a}-normal.svg" width="70"></td></tr>' for a in ALL) + '</table></body></html>'
    open("todas.html", "w").write(html)
