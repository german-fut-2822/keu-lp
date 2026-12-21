# CONTENT_LOCK — Muebles KEU

Transcripción literal y ordenada de todo el contenido editorial visible en el Google Sites:
`https://sites.google.com/futurite.com/muebleskeulp?usp=sharing` (página única `/inicio`).

Capturado el 2026-12-21 mediante lectura completa del DOM renderizado (`document.body.innerText`),
confirmando carácter por carácter. Es el manifiesto de control: cualquier texto visible en la
landing debe coincidir exactamente con lo transcrito aquí. Nada de lo que sigue fue corregido,
resumido, ampliado o reinterpretado.

No se incluyen elementos de interfaz de Google Sites (p. ej. "Última actualización de la página",
"Denunciar abuso", controles de búsqueda/edición), por no ser contenido editorial de la landing.

---

## 1. Hero

- Kicker: "Diseño que inspira cada detalle"
- Encabezado: "Muebles de diseño en Monterrey y San Pedro"
- Párrafo: "Recorre colecciones modernas en 4 showrooms y encuentra la pieza que tu hogar necesita."
- CTA: "Agenda tu visita" (enlace: placeholder `http://www` — ver PENDIENTES)

## 2. Nuestra selección

- Encabezado de sección: "Nuestra selección"
- Párrafo: "Salas, comedores y recámaras modernas, con piezas importadas para cada rincón de tu hogar."

### Tarjetas de colección (6)

1. **Salas**
   - Descripción: "Encuentra salas modernas, esquineros, sofás de diseño y salas modulares."
   - CTA: "Pregunta por esta colección →" (placeholder `http://www`)
2. **Comedores**
   - Descripción: "Elige comedores modernos y mesas de comedor de madera para 8 personas o más."
   - CTA: "Pregunta por esta colección →" (placeholder `http://www`)
3. **Recámaras**
   - Descripción: "Descansa en recámaras modernas con camas king size, cabeceras y burós de diseño."
   - CTA: "Pregunta por esta colección →" (placeholder `http://www`)
4. **Sillas**
   - Descripción: "Combina sillas en tela, piel o vinipiel y ten un asiento para cada invitado."
   - CTA: "Pregunta por esta colección →" (placeholder `http://www`)
5. **Ocasional**
   - Descripción: "Mesas de centro, consolas, libreros y espejos que completan tu hogar."
   - CTA: "Pregunta por esta colección →" (placeholder `http://www`)
6. **Exterior**
   - Descripción: "Disfruta tu terraza con salas y comedores de exterior pensados para el sol y la lluvia."
   - CTA: "Pregunta por esta colección →" (placeholder `http://www`)

## 3. Lo que nos distingue

- Encabezado de sección: "Lo que nos distingue"

### Diferenciadores (4)

1. **Diseño importado** — "Piezas seleccionadas por su diseño y su calidad."
2. **4 showrooms** — "Cada uno con piezas distintas para ver, tocar y probar antes de elegir."
3. **Asesoría atenta** — "Te acompañamos en showroom y por WhatsApp."
4. **Materiales nobles** — "Maderas, mármol, piel y tejidos elegidos por su calidad."

## 4. Personaliza tu comedor o tu cama

- Encabezado: "Personaliza tu comedor o tu cama"
- Párrafo: "Define materiales, acabados y detalles para tener una pieza única. Contamos con comedores a la medida y camas personalizadas."
- CTA: "Empieza tu diseño" (placeholder `http://www`)

## 5. Te esperamos en nuestras sucursales

- Encabezado: "Te esperamos en nuestras sucursales"
- Párrafo: "Cuatro mueblerías en Monterrey y San Pedro. Elige la más cercana y agenda tu visita."

### Sucursales (4) — nombre, dirección, horario literal

1. **Calzada San Pedro**
   - Dirección: "Calz. Mauricio Fernández Garza 215 Nte., Del Valle, San Pedro Garza García, N.L."
   - Horario: "Horario: 10:00 a 20:00 h"
   - CTA: "Contactar WhatsApp" (placeholder `http://www`)
   - CTA: "Cómo llegar" (placeholder `http://www`)
2. **Plaza Lúa**
   - Dirección: "Río Missouri 600, San Pedro Garza García, N.L."
   - Horario: "Horario: 10:00 a 20:00 h"
   - CTA: "Contactar WhatsApp" (placeholder `http://www`)
   - CTA: "Cómo llegar" (placeholder `http://www`)
3. **El Uro**
   - Dirección: "Carretera Nacional 4290, Monterrey, N.L."
   - Horario: "Horario: 10:00 a 20:00 h"
   - CTA: "Contactar WhatsApp" (placeholder `http://www`)
   - CTA: "Cómo llegar" (placeholder `http://www`)
4. **Plaza Sikara**
   - Dirección: "Paseo de los Leones 1001, Monterrey, N.L."
   - Horario: "Horario: 10:00 a 20:00 h"
   - CTA: "Contactar WhatsApp" (placeholder `http://www`)
   - CTA: "Cómo llegar" (placeholder `http://www`)

> Nota de verificación (`innerText`): en el árbol de accesibilidad el nombre de la cuarta sucursal
> aparecía partido en dos nodos ("Plaza" / "Sikara"); `document.body.innerText` confirma que el
> texto literal y continuo es **"Plaza Sikara"**.

## 6. Acompañamos tu proyecto

- Encabezado: "Acompañamos tu proyecto"
- Párrafo: "Asesoramos a arquitectos, interioristas, hoteles y desarrollos en la selección de mobiliario para cada proyecto."
- CTA: "Solicita una cita" (placeholder `http://www`)

## 7. Visítanos y recorre la colección (cierre)

- Encabezado: "Visítanos y recorre la colección"
- Párrafo: "Escríbenos y te ayudamos a encontrar lo que tu hogar necesita."
- CTA: "Agenda tu visita" (placeholder `http://www`)

---

## Repeticiones intencionales de CTA

- **"Agenda tu visita"** aparece 2 veces en el Google Sites (Hero y Cierre). En la implementación
  se repite una tercera vez en la barra de navegación fija (header persistente), por ser el mismo
  CTA principal de conversión del sitio. Mismo texto exacto, mismo intento (agendar visita a
  showroom) en las 3 apariciones. Repetición intencional registrada también en
  `IMPLEMENTATION_NOTES.md`.
- **"Pregunta por esta colección →"** aparece 6 veces (una por tarjeta de colección). Es el mismo
  CTA repetido intencionalmente por diseño de la fuente (un enlace por colección), no una
  duplicación accidental.
- **"Contactar WhatsApp"** y **"Cómo llegar"** aparecen 4 veces cada uno (una vez por sucursal).
  Mismo patrón: repetición intencional por sucursal.

## Enlaces: estado confirmado

Se inspeccionaron los `href` reales de **todos** los enlaces de la página (vía
`document.querySelectorAll('a[href]')`). Todos, sin excepción, resuelven a través del redirector
de Google (`http://www.google.com/url?q=http%3A%2F%2Fwww&...`) hacia el marcador provisional
**`http://www`**. Es decir: ningún CTA del Google Sites tiene un destino real confirmado.
Ver `IMPLEMENTATION_NOTES.md` para el tratamiento aplicado (enlaces centralizados, pendientes,
sin `href="#"`, sin saltos al inicio).

## Elementos de interfaz excluidos (no editoriales)

- "Muebles KEU | LP" (título de pestaña del sitio / nombre técnico del proyecto en Google Sites).
- Botones "Copiar vínculo de encabezado".
- Controles de búsqueda ("Buscar en este sitio", "Borrar la búsqueda").
- "Ir al contenido principal" / "Ir a la barra de navegación" (enlaces de accesibilidad propios
  de la plataforma).
- Widgets de Google Maps incrustados bajo cada sucursal (atribución "Google", "Abrir en Maps",
  "Datos del mapa ©2026 Google, INEGI", etc.) — son el visor de mapas de Google Sites, no texto
  editorial de KEU. Las direcciones que confirman se transcriben arriba desde el texto editorial.
- "Última actualización de la página:" y "Denunciar abuso" (pie técnico de Google Sites).
