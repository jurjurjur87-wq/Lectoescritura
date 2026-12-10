# Lectoescritura

Aplicación de lectoescritura y conciencia fonológica para **pizarra digital táctil** (Guadalinex), **tablets Android**, **móviles** y **PC**. Funciona en el navegador, sin instalar nada y sin conexión una vez abierta.

Pensada para Infantil, Primaria y alumnado con necesidades específicas: cada alumno tiene su propio nivel **por áreas** (escuchar, leer y escribir), su **tipo de letra** y sus **ayudas**.

**Abrir la app:** https://jurjurjur87-wq.github.io/Lectoescritura/

![Portada](docs/capturas/01_portada.jpg)

| Trazado con modelo animado | Conciencia fonológica | Progreso del alumno |
|---|---|---|
| ![](docs/capturas/03_escolar_modelo.jpg) | ![](docs/capturas/06_escuchar_rima.jpg) | ![](docs/capturas/11_progreso.jpg) |

## Qué incluye (versión 0.4)

### Para el alumnado
El alumno entra sin saber leer: toca su clase y después su animal. Tiene tres áreas. Al entrar en cada una aparece **todo el catálogo de actividades**, ordenado en apartados por nivel (sílabas, sonidos, palabras…), cada actividad con su icono y su nombre. El apartado del nivel del alumno sale el primero, marcado con una estrella, pero puede abrir cualquiera.

En todos los juegos, tocar una opción solo la marca (si es un dibujo, además lo dice en voz alta); la respuesta se da con **Comprobar**, así no se responde por error. Tras dos fallos, la app quita opciones incorrectas como ayuda (cuenta como un intento). El número de ejercicios por ronda (4, 6 u 8) se elige para cada alumno.

**Escuchar** (conciencia fonológica y comprensión oral)
1. **Sílabas**: ¿cuántas palmadas?, la palabra más larga, ¿cuál es más corta?, une las sílabas, cuenta las palabras de una frase.
2. **Sonidos**: ¿dónde suena «ma»?, ¿cómo empieza?, ¿cómo termina?, la intrusa, ¿suena igual?
3. **Comprensión**: escucha una frase y elige la escena; **Escucha y ordena**: suena una frase (sujeto, acción, objeto y a veces un lugar o un momento: «El niño come una manzana en el parque») y se ordena primero con pictogramas, uno por palabra (también artículos, preposiciones y pronombres, con dibujos propios: flecha = «este», cuadrado azul = masculino, círculo rosa = femenino, línea discontinua = «uno cualquiera», caja = «en», reloj = «por», dos personas de la mano = «con», flecha hacia = «al», persona que se señala = «se»), con borde de color como en los SAAC (personas amarillo, acciones verde, cosas y lugares naranja, palabras pequeñas gris); después se pone cada palabra debajo de su pictograma.
4. **Escenas**: escucha y monta la escena con dibujos.
5. **Juegos de sonidos**: rimas, quita una sílaba, añade una sílaba, da la vuelta, encadenadas.
6. **Sílaba tónica**: con el dibujo y la palabra, el alumno separa las sílabas tocando entre las letras, toca la sílaba tónica y dice si la palabra es aguda, llana o esdrújula (cada paso se comprueba; tras dos fallos en un paso hay ayuda). Más de 600 palabras con dibujo, con muchas agudas y esdrújulas; la separación en sílabas (diptongos, hiatos, grupos como pl, br, tr…) y la sílaba tónica se calculan con las normas ortográficas. **¿Lleva tilde?** (variante de más nivel): la palabra aparece siempre sin tilde y, tras los tres pasos, hay un cuarto: decidir si lleva tilde. Al acertar se explica por qué según las normas generales (agudas acabadas en vocal, n o s; llanas que no acaban en vocal, n ni s; esdrújulas siempre) y, si la lleva, aparece en la sílaba tónica. 609 palabras (sin las de tilde por hiato, como «sandía» o «río», que siguen otra norma).

**Leer**
1. **Letras**: escucha y toca la letra.
2. **Sílabas**: escucha y toca la sílaba; completa la sílaba que falta.
3. **Palabras**: elige la palabra del dibujo; forma la palabra con sílabas; completa la letra que falta; une palabra y dibujo; la tarjeta equivocada.
4. **Frases**: lee y toca el dibujo; ordena la frase; **las tijeras** (separa las palabras de una frase); ¿verdad o mentira? (más de 440 frases).

**Novedades (diciembre de 2026, tras la v84)**
- **Comprobación automática antes de publicar:** cada vez que se sube un cambio a `main`, GitHub abre las 170 actividades en tablet, pizarra, móvil en vertical, móvil en horizontal y móvil pequeño. Si algo da error, se sale de la pantalla o no cabe, no se publica. Se puede lanzar a mano con `python3 tests/comprobar.py`, o en GitHub subiendo a la rama `comprobar` (no publica nada).
- **Versión automática:** el número de versión lo pone GitHub al publicar (`tools/version.py`). Se ve en Panel docente → Ajustes.
- **Arranque más ligero:** al instalar solo se guarda lo imprescindible. Los dibujos se guardan después, en segundo plano, y se conservan entre versiones.
- **Mascotas con vida:** parpadean y dan un saltito por turnos y celebran al acabar la ronda. Durante los ejercicios, en el aspecto Sensible y con «movimiento reducido» están quietas.
- **Informe y fichas imprimibles** con el acabado de la app: cabecera con el logo, tarjetas por área, barras de color y la mascota del área. La ficha de problemas ya no falla con «Variados».
- **Accesibilidad** revisada con axe-core en todas las pantallas: contraste, nombres de botones y dibujos para lectores de pantalla, zonas de la página y uso con teclado en el panel docente. En el panel y en los impresos se puede ampliar con dos dedos; en las pantallas del alumnado no, para que no se amplíe sin querer.
- **Código ordenado:** núcleo dividido en `js/nucleo/`, contenidos aparte en `datos/` y hoja de estilos ordenada por componentes.
- **Móvil:** la tabla de audios y las tablas de la ficha del alumno se ven como tarjetas; «Lee y responde» cabe en móviles pequeños en horizontal.

**Novedades de la versión 83**
- **Mascotas de las áreas:** búho (Leer), liebre (Escuchar), ardilla (Escribir), pulpo (Matemáticas) y tortuga (Geometría). Salen en el menú de áreas, en la cabecera de cada catálogo, al dar una pista, al acabar la ronda y en la portada. Dibujos propios de la app (`app/img/mascotas/`, generados con `docs/mascotas.py`).
- **Leer · Letras:** mayúscula y minúscula, la letra distinta, letras que se confunden (b, d, p, q…).
- **Leer · Sílabas:** sílabas trabadas (pla, bra, tre…) y lee la sílaba y busca el dibujo.
- **Leer · Textos** (nivel nuevo, 3.º a 6.º): lee y responde, ordena el cuento, la idea principal, ¿qué significa? (vocabulario en contexto), sinónimos y antónimos.
- **Escribir · Ortografía** (nivel nuevo): b/v, g/j, con h o sin h, c/z, c/qu, r/rr, la tilde y las mayúsculas.
- **Escribir · Gramática** (nivel nuevo): nombre, adjetivo o verbo; singular y plural; masculino y femenino; signos de puntuación; construye la oración.
- **Escuchar · Escenas:** ¿dónde está? (encima, debajo, al lado) y sigue las instrucciones.
- **Escuchar · Cuentos** (nivel nuevo): escucha y responde, ¿qué pasó primero? y ¿qué es? (escucha la definición).
- **Dibujos en color también dentro de los ejercicios** (Fluent Emoji): los emojis del equipo se cambian por los mismos dibujos de la navegación, iguales en todas las tablets y pizarras.
- **Sonidos suaves:** un toque al pulsar, dos notas al acertar, un aviso grave y corto al fallar y un arpegio al terminar la ronda. Volumen bajo y sin agudos. Se quitan en Ajustes → Sonidos.
- **Icono de la app y pantalla de bienvenida** con el búho, y dibujo del colegio de la portada suavizado.
- **Panel docente · Progreso:** tarjetas por área con tendencia de 8 semanas y cambio respecto al mes anterior; gráfica de líneas de la evolución (toca un área para ocultarla); resumen de la clase con cuántos alumnos han practicado esta semana.

**Escribir**
1. **Letras**: abecedario con estrellas y trazado letra a letra; **trazos de preescritura** (palos, caminos, toboganes, montañas, olas, castillo, puentes, cunas, bucles, ruedas, caracol y muelles); copia la letra; escribe la letra que oyes; ¿con qué letra empieza?
2. **Sílabas**: repasa; dictado con letras móviles; copia la sílaba; escribe la sílaba que oyes; completa la palabra con la sílaba que falta.
3. **Palabras**: repasa; dictado con letras móviles; copia la palabra (sin modelo punteado); completa la palabra; escribe la palabra que oyes; escribe lo que ves (solo el dibujo); ordena las letras.
4. **Frases** (unas 150 frases cortas): repasa la frase; copia la frase; dictado de frases con palabras móviles; completa la frase.

### Trazado trazo a trazo
- En **imprenta**, **mayúsculas** y **letra escolar enlazada**, cada letra tiene su punto de inicio, flecha de dirección, número de trazo y **modelo animado** («Ver cómo se hace»).
- La app avisa si se empieza en otro sitio, al revés o si se sale del camino.
- La **letra escolar** (solo minúsculas, con rabito de entrada) se usa en toda la app: tarjetas, opciones, palabras y frases, que van enteras en minúscula. Las palabras se escriben enlazadas, y los puntos, tildes y rayas se hacen al final.

### Contenidos
- Banco de **casi 400 palabras** con sílabas y dibujo, **unas 185 frases** y **más de 750 escenas**. Las actividades se generan al azar y la app recuerda lo que le ha salido **a cada alumno** (también entre sesiones) para no repetírselo enseguida.
- **Palabras y frases propias** del docente (nombres del alumnado, vocabulario del tema…), con separación en sílabas automática y foto opcional.
- **Pictogramas de ARASAAC**: se descargan una vez y se usan solos en todas las actividades. Si falta alguno, se usa el emoji. Cada dibujo se puede cambiar eligiendo otro pictograma o una foto propia.
- **Audios grabados por el docente** para letras, sílabas, palabras, frases, ánimos y **enunciados** (se graban por trozos, por ejemplo «¿Qué palabra empieza por…», y la app añade la sílaba o palabra). Si no hay grabación, se usa la voz del equipo.

### Estilo visual y ayudas
- Tres aspectos: **Plus** (más colorido, por defecto), **Básico** y **Sensible** (sobrio: colores apagados, sin adornos ni animaciones).
- Ayudas por alumno: modo sensible, botones grandes, voz lenta, apoyo con dibujos, exigencia del trazado y letras trabajadas.
- Celebración configurable (estrellas, solo ✓ o nada) y voz de ánimo activable.

### Para el docente
- Cuentas con PIN. Puede haber **varios administradores** (siempre al menos uno); la administración se puede transferir.
- Clases compartidas entre docentes (tutora + PT + AL). Alta rápida pegando una lista de nombres.
- **Alumnado en varias clases**: un alumno puede estar en su clase y también en PT (o trasladarse de clase). Cada clase puede añadir alumnos de otras sin quitárselos. Es el mismo alumno, pero **cada clase puede ponerle sus propios niveles y tipo de letra** (las ayudas y las letras trabajadas son comunes), y **cada docente, también la administración, solo ve el progreso hecho en las clases en las que da clase**.
- **Progreso**: resumen de la clase, evolución semanal por áreas, mapa por letras, resultados **por actividad** y lo que más le cuesta a cada alumno. Cada aviso cuenta como intento, y un ejercicio que no se termina bien cuenta como fallo.
- **Informe imprimible** por alumno (o en PDF), con observaciones.
- **Ficha de repaso** para imprimir: letras, sílabas, palabras o lo que más le cuesta, con la letra del alumno (también escolar), modelo, copias punteadas y pauta libre.
- **Modo proyección** («Proyectar» en el panel o «Toda la clase»): actividades a pantalla completa para el grupo, sin guardar el progreso de nadie.
- **Bloqueo del aula**: clase fija en el equipo; cambiar de clase y el modo proyección piden PIN.
- **Copias de seguridad** en archivo (con o sin audios), con recordatorio cada 14 días.

**Matemáticas** (cuarta área, con nivel propio por clase y alumno: Infantil · 1.º y 2.º · 3.º y 4.º · 5.º y 6.º): problemas de cambio, combinación, comparación, igualación, grupos iguales, reparto y agrupamiento, y retos de dos pasos, generados con nombres variados y con escenas del cole y de la vida diaria (biblioteca, autobús, huerto, comedor, granja, estadio, pueblo, cooperativa…). Cada escena solo aparece con números que le cuadran: en 1.º y 2.º, peces de la pecera o patas de las gallinas; en 5.º y 6.º, habitantes de un pueblo, kilos de la cooperativa o ordenadores que compra el colegio. Los problemas de «Lucía tiene… canicas» se reservan para números pequeños. Los retos incluyen dinero que te devuelven, ahorro, viajeros que suben y bajan, «entre los dos» y repartir lo que queda. Cada problema se resuelve en una ficha táctil con la estructura de la tarjeta de resolución: **Datos** (se tocan los números del enunciado), **Operación** (+ − × :), **Resuelvo** (cuadrícula para hacer la cuenta con el dedo; en infantil, dibujos para contar, tachar o repartir) y **Solución** (teclado grande). Al terminar hay una **explicación animada con voz**: los datos, el dibujo del problema (barras u objetos que se juntan, se van o se reparten), la operación, la cuenta en vertical con las llevadas (o la división en galera) y la solución. En 1.º y 2.º, junto a la cuenta aparecen **bloques de decenas y unidades** que se mueven: diez unidades se convierten en una decena («me llevo una») o una decena se cambia por diez unidades para poder restar. Cada grupo se dibuja con lo suyo (gallinas con sus patas, amigos con sus cromos) y el dibujo lleva la unidad del problema. Tras tres intentos fallidos se explica igualmente. Desde Progreso, el docente puede crear una **ficha de problemas imprimible** para un alumno o para toda la clase (la misma para todos o una distinta para cada uno): nivel, tipo de problema y número, con la tarjeta de resolución en papel (Datos, Operación para rodear, Resuelvo con cuadrícula y Solución; en infantil, dibujos para contar, tachar o repartir) y hoja de soluciones al final.

**Geometría** (quinta área, con nivel propio por clase y alumno: Infantil · 1.º y 2.º · 3.º y 4.º · 5.º y 6.º):
- **Infantil**: busca la forma (círculo, cuadrado, triángulo y rectángulo, de distintos tamaños, colores y giros); ¿qué forma tiene? (reloj, ventana, señal, puerta…); ¿dónde está? (encima, debajo y al lado de la mesa; dentro y fuera de la caja; delante, detrás y al lado del árbol); sigue la serie (por forma, por color o por las dos).
- **1.º y 2.º**: lados y vértices (se puede tocar cada lado o esquina para ir contando); los polígonos (del dibujo al nombre y del nombre al dibujo); líneas rectas y curvas, abiertas y cerradas; cuerpos geométricos (dado → cubo, lata → cilindro, cucurucho → cono…); simetría (se pinta la otra mitad en una cuadrícula; tras dos fallos se marca lo que sobra y lo que falta); el robot (se programa el camino con flechas hasta la estrella, esquivando piedras; tras dos fallos se marca el primer paso).
- **3.º y 4.º**: clases de triángulos (según sus lados, con rayitas que marcan los lados iguales, y según sus ángulos); cuadriláteros (cuadrado, rectángulo, rombo, romboide y trapecio); ángulos (agudo, recto, obtuso y llano); rectas paralelas, perpendiculares y secantes oblicuas; perímetro y área contando cuadraditos (figuras sin huecos); coordenadas en cuadrícula, como en «hundir la flota».
- **5.º y 6.º**: mide el ángulo con el transportador; áreas de rectángulo, cuadrado, triángulo, romboide, rombo y trapecio con sus medidas; circunferencia y círculo (partes, radio y diámetro, y longitud con π = 3,14); caras, vértices y aristas de prismas y pirámides (con las aristas ocultas en punteado); desarrollos del cubo (la app comprueba plegándolos de verdad cuáles forman un cubo); escala en mapas (gráfica y numérica, como 1 : 50 000); coordenadas en ejes cartesianos.
- **Tangram** (en los cuatro niveles, 151 figuras): se arrastran las piezas hasta la figura y encajan solas cuando están en su sitio y bien giradas. **Infantil**: 22 figuras de 1 a 3 piezas; solo salen esas piezas, ya giradas, con el hueco de cada una marcado en su color. **1.º y 2.º**: 129 figuras con las líneas de dentro; salen siempre las 7 piezas y en 35 figuras sobran algunas; tocar una pieza la gira 45°. **3.º y 4.º**: 94 figuras con las 7 piezas, cada una una sola vez, solo la silueta; las piezas se giran con un tirador, como en Polypad (al soltar se ajusta de 45 en 45 grados). **5.º y 6.º**: las mismas, pero el giro se ajusta de 15 en 15 grados. El punto del tirador se coloca solo en un sitio libre. «Pista» coloca una pieza (cuenta como un intento). Todas las figuras están resueltas por un programa que las rellena con las piezas reales (nunca más piezas de las que tiene el tangram), y no hay dos iguales aunque estén giradas o en espejo.

**Escritura libre** (Copia, Escribe lo que oyes, ¿Con qué letra empieza?, Completa): no hay camino que seguir. El niño escribe a su manera sobre la pauta, con los trazos y en el orden que quiera, y pulsa «He terminado». Se compara la forma con el modelo: se perdona escribir más grande, más pequeño o desplazado, y cada letra se ajusta por separado. «Pista» muestra el modelo clarito unos segundos (cuenta como un intento).

**Turnos en la pizarra**: al terminar una actividad sale «¿Quién sigue?» con los compañeros de la clase (los que ya han salido aparecen marcados). Se toca al siguiente, o «Al azar» entre los que aún no han salido, y entra directo en la misma actividad. «Finalizar» vuelve a «¿Quién eres?». Se puede desactivar en Ajustes → Pizarra digital.

**Vuelta automática**: si nadie toca la pantalla durante unos minutos (5 por defecto; ajustable o «Nunca»), la aplicación vuelve a «¿Quién eres?».

**Toques sin querer**: si hay otro dedo o la palma apoyados, los toques no cuentan; al trazar solo dibuja un dedo y se ignoran los contactos muy grandes (palma, manga); los toques dobles muy seguidos en el mismo sitio cuentan como uno.

**Abrir directamente en la pizarra (Guadalinex)**: en Ajustes → Pizarra digital → «Descargar acceso directo». Se guarda el archivo `lectoescritura.desktop` en el Escritorio, se le da permiso para lanzar (botón derecho → Permitir lanzar) y abre la aplicación a pantalla completa sin barras del navegador (Chromium o, si no está, Firefox). Para salir: Alt + F4. Para que se abra sola al encender, se copia también en `~/.config/autostart`.

**Portada**: con el aspecto Plus aparece un dibujo del colegio (CEIP Salvador Allende) en la parte de abajo.

**Pizarra baja** (ajuste de cada clase): en pantallas grandes, todo lo que toca el alumnado baja a la mitad inferior para que los más pequeños lleguen sin estirarse; el botón de volver queda arriba, al alcance del docente. Además, cada actividad tiene junto a su nombre un botón para activarla o desactivarla mientras se está en ella; al salir vuelve a lo que diga el ajuste de la clase.

**Privacidad**: cada docente (también la administración) solo ve el progreso de las clases en las que figura como docente. Quién se añade o se quita como docente de una clase queda anotado y lo ven todos los docentes de esa clase. La administración gestiona clases, alumnado, docentes y copias, pero no ve el progreso de clases en las que no da clase.

Los datos se guardan **solo en el dispositivo** donde se usa la app (en el navegador). No se envía nada a internet. La app pide al navegador que no borre sus datos. El progreso se guarda en la base de datos del navegador (IndexedDB), sin el límite de espacio de unos 5 MB del almacenamiento sencillo, así que aguanta años de uso diario en una pizarra compartida.

## Cómo usarla

### En la pizarra (Guadalinex) o en un PC
1. Abre https://jurjurjur87-wq.github.io/Lectoescritura/ en Firefox o Chromium.
2. Pulsa el botón de pantalla completa de la portada (o F11).
3. Usa siempre el **mismo navegador** y no borres sus datos de navegación: ahí se guarda el progreso.

En Chrome se puede instalar como aplicación: menú ⋮ → *Enviar, guardar y compartir* → *Instalar página como aplicación*.

### En tablet o móvil Android
Abre la dirección en Chrome y elige menú ⋮ → **Añadir a pantalla de inicio**. Después funciona sin conexión.

### Actualizaciones
Cada vez que se publica una versión nueva, se carga sola la próxima vez que se abre la app con internet. Clases, alumnado, progreso, audios y pictogramas se mantienen.

### Pasar datos entre dispositivos
Cada dispositivo guarda sus propios datos. Para pasarlos de uno a otro: *Panel docente → Copias → Descargar copia* en uno y *Recuperar copia* en el otro.

### Voz
La app usa la voz del sistema. En Guadalinex puede hacer falta instalar una voz en español:

```
sudo apt install speech-dispatcher espeak-ng
```

## Estructura

```
app/                La aplicación web
  index.html        Página principal
  css/              Estilos (Plus, Básico y Sensible)
  datos/            Contenidos, separados de la programación (se pueden revisar y ampliar sin tocar el código):
    palabras-y-frases.js   palabras, frases, escenas y sílaba tónica
    lengua.js              textos, cuentos, vocabulario, ortografía y gramática
    matematicas.js         nombres, objetos y escenarios de los problemas
    tienda-reloj-graficas.js, balanza-fracciones.js, cuento-de-elegir.js   actividades nuevas
  js/contenidos.js  Letras, niveles y actividades
  js/trazos.js      Forma y orden de cada letra (imprenta, mayúsculas y escolar)
  js/medios.js      Audios, pictogramas e iconos
  js/iconos.js      Iconos y dibujos de navegación
  img/emoji/        Dibujos de color de las actividades, áreas y clases
  js/geometria.js   Geometría: Infantil y 1.º y 2.º
  js/geometria2.js  Geometría: de 3.º a 6.º
  js/geometria3.js  Tangram
  js/nucleo/        Núcleo de la app, por temas (se cargan en este orden):
    datos.js, voz.js, interfaz.js          datos guardados, voz y utilidades de pantalla
    alumnado.js, motor.js                  pantallas del alumnado y motor de rondas
    act-leer-escuchar.js, act-escribir.js  actividades de Leer, Escuchar y Escribir
    docente*.js                            panel docente (clases, progreso, impresos, recursos)
    arranque.js                            arranque de la app
  fonts/            Fuentes (licencia SIL OFL)
  sw.js             Uso sin conexión
electron/           Envoltorio de escritorio (preparado, sin usar de momento)
docs/capturas/      Capturas de pantalla
```

## Publicación
- **Web:** cada cambio en `main` se publica solo en GitHub Pages (`.github/workflows/pages.yml`).
- **Instaladores** (opcional, sin usar de momento): el `.deb` para Guadalinex y el instalador de Windows se generan solo si se lanza a mano el flujo «Empaquetar» en la pestaña *Actions* (`.github/workflows/release.yml`).
- **Versiones:** cada entrega importante se marca con una etiqueta (`v0.3.0`…) para tener un punto de referencia y poder volver a él.

## Licencias
- Aplicación: [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es). Se puede usar y compartir citando al autor, sin fines comerciales y sin distribuir versiones modificadas.
- Fuentes Andika, Playwrite España e Inter (panel docente): SIL Open Font License 1.1.
- Dibujos de las actividades, las áreas y las clases: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) de Microsoft, licencia MIT (aviso en `app/img/emoji/LICENSE.txt`).
- Iconos de los botones y del panel docente: [Lucide](https://lucide.dev), licencia ISC (aviso completo en `app/js/iconos.js`).
- Pictogramas (si se descargan): Sergio Palao. Origen: ARASAAC (https://arasaac.org). Licencia: CC BY-NC-SA. Propiedad: Gobierno de Aragón (España).
