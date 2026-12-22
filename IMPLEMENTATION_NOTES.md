# IMPLEMENTATION_NOTES — Muebles KEU

## 1. Stack y arquitectura

- **Astro 7** (`output: "static"`), sin framework de UI adicional: toda la landing es HTML/CSS
  estático con un par de scripts nativos muy pequeños (ver sección 5). No hay islas hidratadas
  porque ninguna interacción lo requiere.
- Repositorio estaba vacío (solo `references/KEU_Linea_Grafica.pdf`, sin commits) al iniciar: se
  inicializó el proyecto Astro desde cero, sin necesidad de migrar nada.
- Estructura (`src/components/{layout,sections,ui}`, `src/data`, `src/layouts`, `src/pages`,
  `src/styles`, `src/assets/{images,brand}`, `public/fonts`) sigue la sugerida en el brief.
- Tipografías: `@fontsource/montserrat` (400/600/700) y `@fontsource/cormorant-garamond`
  (500/600 italic), autoalojadas vía npm (sin dependencia de Google Fonts en runtime, sin CLS por
  carga de fuente gracias a los metadatos de `@fontsource` y fallbacks del sistema en `tokens.css`).
- Imágenes: `astro:assets` (`<Image>`), optimizadas a WebP en build, con `width`/`height`
  explícitos y `loading="lazy"` salvo hero/logo (`eager` + `fetchpriority="high"`).
- Contenido: fuente única en `src/data/landing.ts`, tipado con TypeScript; debe coincidir
  carácter por carácter con `CONTENT_LOCK.md`.
- Enlaces: registro centralizado en `src/data/links.ts` (`LinkKey` → URL). Ver sección 3.

## 2. Verificación de contenido

- El Google Sites fue accesible y se leyó por completo (DOM renderizado vía
  `document.body.innerText`, no solo el árbol de accesibilidad, para evitar texto truncado).
- No se encontraron errores ortográficos ni gramaticales en el texto fuente del Google Sites.
- No se detectaron textos de interfaz de Google Sites filtrados como si fueran contenido editorial
  (se excluyeron explícitamente; ver `CONTENT_LOCK.md`, sección final).
- Comparación carácter por carácter `src/data/landing.ts` ↔ `CONTENT_LOCK.md`: confirmada para
  encabezados, párrafos, descripciones de colección, diferenciadores, sucursales (nombre,
  dirección, horario) y textos de CTA. No se corrigió, resumió, amplió ni se agregó copy nuevo.
- No hay omisiones: las 6 colecciones, los 4 diferenciadores y las 4 sucursales del Google Sites
  están presentes en la implementación.
- No hay duplicaciones accidentales. Las únicas repeticiones de CTA son intencionales (ver 2.1).

### 2.1 Repeticiones intencionales de CTA

- **"Agenda tu visita"**: aparece en el Hero y en el cierre ("Visítanos y recorre la colección"),
  igual que en el Google Sites, y se repite una **tercera vez** en la barra de navegación fija
  (header persistente) como CTA de conversión principal siempre visible. Mismo texto exacto, mismo
  destino de WhatsApp, misma intención en las 3 apariciones.
- **"Pregunta por esta colección →"**: se repite una vez por cada una de las 6 tarjetas de
  colección (Salas, Comedores, Recámaras, Sillas, Ocasional, Exterior), tal como en la fuente.
- **"Contactar WhatsApp"** y **"Cómo llegar"**: se repiten una vez por cada una de las 4 sucursales,
  tal como en la fuente.

## 3. Enlaces de conversión confirmados

Los CTA generales se conectaron al WhatsApp `+52 81 1035 8412` mediante `wa.me`. Cada enlace incluye
un mensaje precargado natural, sin mencionar la landing, que conserva el contexto del clic: visita
general, colección específica, personalización o proyecto profesional.

Los CTA de cada showroom utilizan su número directo: Calzada San Pedro (`+52 81 3470 1122`), El Uro
(`+52 81 3470 1123`), Plaza Lúa (`+52 81 1421 3405`) y Plaza Sikara (`+52 81 1153 0695`). El mensaje
precargado también identifica la sucursal seleccionada.

Los cuatro CTA "Cómo llegar" utilizan los enlaces de Google Maps entregados por el cliente. Los
enlaces de Calzada San Pedro, Plaza Lúa y Plaza Sikara se validaron directamente. El enlace recibido
para El Uro incluía un carácter `Ç` final y devolvía HTTP 400; se retiró únicamente ese carácter y el
enlace resultante se verificó contra la ficha "Muebles Keu El Uro".

Todos los destinos externos abren en una pestaña nueva con `rel="noopener noreferrer"`.

La sección de sucursales muestra los cuatro mapas de Google Maps de forma simultánea en una retícula
4×1 en escritorio, 2×2 en tableta y 1×4 en móvil. Los iframes usan carga diferida nativa y cada
tarjeta conserva el teléfono, WhatsApp y enlace externo "Cómo llegar" de su ubicación.

## 4. Identidad visual aplicada

- Paleta y tipografías tomadas literalmente de `references/KEU_Linea_Grafica.pdf` (variables en
  `src/styles/tokens.css`). Los grafitos/piedra se reservan para líneas, bordes y texto secundario
  (nunca se redujo todo a beige/nogal).
- Logotipo original (`src/assets/brand/keu-logo.png`), sin reconstrucción, deformación ni
  recoloreo. En el header se mantiene sobre una superficie clara translúcida y en el footer sobre
  el fondo Lino, nunca mediante filtros CSS.
- Dirección visual: editorial cálida, retículas arquitectónicas (mosaico de colecciones con
  divisores de 1–2 px en vez de tarjetas con sombra/esquinas redondeadas), tipografía con jerarquía
  marcada, fotografía de gran formato como protagonista, un único momento de animación orquestada
  en el hero y revelados de scroll discretos en el resto (`prefers-reduced-motion` respetado en
  `tokens.css`/`global.css`).

## 5. JavaScript del cliente

Dos scripts nativos, ambos en `BaseLayout.astro`, sin dependencias:

1. `IntersectionObserver` para el revelado progresivo (`.reveal` → `.is-visible`).
2. `IntersectionObserver` sobre el hero para alternar el fondo del header fijo (transparente sobre
   la fotografía → sólido al hacer scroll).

Sin JavaScript, el contenido ya es visible (clase `no-js` en `<html>`, removida por un script
`is:inline`), por lo que nunca queda oculto.

## 6. Validación técnica ejecutada

```bash
npm install
npx astro check   # 0 errores, 0 warnings
npx astro build    # build de producción exitoso
```

- `astro check`: 0 errores / 0 warnings / 0 hints.
- `astro build`: compila a estático, genera `dist/`, optimiza las 13 imágenes a WebP (reducción de
  ~30–60% de peso por imagen) con `width`/`height` fijos.
- Verificado en navegador (servidor de desarrollo): sin errores de consola; recorrido completo de
  escritorio (1211 px) y móvil (375 px) sin overflow horizontal, sin contenido cortado, sin
  solapamientos; foco de teclado visible (ajustado a un anillo de doble contraste —claro + oscuro—
  para que se vea tanto sobre fotografía oscura como sobre fondo claro); navegación por teclado
  (Tab) funcional sobre header, CTAs y enlaces de pie.
- Ningún recurso local falta; todas las imágenes referenciadas en `src/data/landing.ts` existen en
  `src/assets/`.

## 7. Revisión de dirección visual (ronda 2)

A petición del cliente, se redujo la paleta operativa a 3 colores con roles fijos (el resto de la
línea gráfica queda en papeles de apoyo bien definidos, no como fondos protagonistas):

- **Lino** — base/lienzo de las secciones claras.
- **Grafito** — contraste: fondo de las secciones oscuras y de todo scrim sobre fotografía (antes
  se usaba un scrim con tinte café/chocolate; ahora es un negro mineral frío, sin "blur café").
- **Caramelo** — acento vivo único: todos los CTA sólidos, estados hover/foco, la banda completa
  de "Lo que nos distingue" y una costura de 3px entre cada cambio de sección.

Secciones alternadas para que ninguna comparta tono con la contigua: Hero (oscuro, foto) →
Nuestra selección (claro) → Lo que nos distingue (acento Caramelo, con una animación de "wipe"
de entrada) → Personaliza (claro, con divisor Caramelo entre las dos imágenes) → Sucursales
(oscuro, Grafito) → Acompañamos tu proyecto (claro, con regla vertical Caramelo) → Cierre (oscuro,
foto) → Footer (claro).

Logotipo: se eliminaron las "placas" sólidas que lo mostraban como un rectángulo sobrepuesto sobre
la fotografía o el fondo oscuro. El header ahora es una barra translúcida (vidrio esmerilado)
persistente de principio a fin, así el logo original siempre se apoya en una superficie clara
continua. El footer pasó de fondo oscuro a fondo Lino, por lo que el logo se apoya ahí de forma
natural, sin ninguna placa.

Microinteracciones añadidas (sin bloquear el contenido ni distraer del CTA): marco Caramelo al
pasar el cursor sobre cada tarjeta del mosaico, fila de sucursal que se ilumina con un borde
Caramelo al pasar el cursor, zoom suave en imágenes al pasar el cursor, nudge horizontal en los
CTA de texto. Todo respeta `prefers-reduced-motion`.

## 8. Ajuste de densidad y consistencia (ronda 3)

- Las seis colecciones usan tarjetas de proporción y altura uniformes: 3 columnas en escritorio,
  2 en tableta y 1 en móvil, sin traslapes ni piezas protagonistas de tamaño arbitrario.
- Los cuatro diferenciadores tienen la misma altura y alineación, con un icono lineal propio para
  reforzar su lectura sin alterar el contenido aprobado.
- Los cuatro mapas quedan visibles sin pestañas. La tarjeta de proyecto es completamente opaca y
  se coloca por encima de la fotografía mediante una capa explícita.
- Se redujo el espaciado vertical global y el alto del header. El footer se amplió con accesos a
  colecciones, ubicaciones, WhatsApp y teléfonos directos de cada sucursal.
- La revisión visual se realizó en escritorio (1280×720) y móvil (390×844), sin desbordamiento
  horizontal.

## 9. Limitaciones conocidas

- Los CTA generales comparten el número principal confirmado por el cliente; los CTA de sucursal
  utilizan los cuatro números directos proporcionados.
- Las fotografías son auténticas de `keu.mx` pero no corresponden necesariamente a las sucursales,
  colecciones exactas o SKUs que el cliente venda en cada showroom local: se eligieron por
  coherencia de ambiente/categoría (ver `ASSET_SOURCES.md`), no por confirmación 1:1 de inventario
  en tienda.
- No se incluyó una fotografía real de fachada/showroom de ninguna sucursal (no se encontró ninguna
  en las fuentes autorizadas); la sección de sucursales se resolvió como directorio editorial
  (tipografía + jerarquía) en vez de tarjetas con imagen de fachada inventada.

## 10. Carrusel del hero y fondos de producto (ronda 4)

A petición del cliente (referencia visual: hero de `dkassa.com.mx`):

- **Hero**: pasó de layout partido (texto a la izquierda, foto a la derecha) a un carrusel de
  fotografía a pantalla completa con el texto centrado encima (kicker, encabezado, párrafo y CTA
  sin cambios, siguen coincidiendo con `CONTENT_LOCK.md`). Reutiliza 4 fotos ya existentes en el
  repositorio (`hero-sala`, `coleccion-salas`, `coleccion-comedores`, `personaliza-cama`; ver
  `ASSET_SOURCES.md`), ninguna nueva. Las fotos del carrusel son decorativas (`alt=""`): el mensaje
  lo llevan el encabezado y el párrafo, no cada imagen suelta. Autoplay cada 6.5s, flechas y
  paginación por puntos, pausa al pasar el cursor o al enfocar con teclado, y sin autoplay bajo
  `prefers-reduced-motion` (controles manuales siguen activos). Sin JavaScript se ve la primera
  foto fija, sin contenido oculto.
  - Esto reabre, de forma deliberada y a petición expresa del cliente, la decisión de la ronda 2 de
    usar "un único momento de animación orquestada en el hero": ya no aplica, el hero ahora es un
    carrusel continuo.
- **Nuestra selección → Sillas y Exterior**: son las dos únicas fotos de catálogo recortadas en
  estudio (fondo blanco plano), a diferencia de las otras cuatro que son ambientes completos. Se
  les agregó un fondo propio con los colores de marca (degradado Caramelo→Nogal para Sillas,
  Lino→Arena→Piedra para Exterior) y el blanco del recorte se funde con ese fondo vía
  `mix-blend-mode: multiply` (sin generar ni editar fotografía, solo tratamiento CSS), para que el
  producto no quede sobre un rectángulo blanco ajeno al resto del mosaico.
  - **Reemplazado en la ronda 5** (ver abajo): el cliente pidió un fondo que se viera como una
    fotografía real, no un degradado. Se mantiene solo como antecedente de la primera iteración.

## 11. Corrección de fondos reales en "Nuestra selección" (ronda 5)

El cliente pidió que el fondo de Sillas/Exterior se viera como una fotografía real, no un
degradado de color. Se investigó cada caso por separado en vez de aplicar el mismo tratamiento:

- **Exterior**: resultó ser un **error de la ronda 1**, no una decisión de diseño. El producto
  (Sala Mali) sí tiene una foto ambientada real en `keu.mx`
  (`https://www.keu.mx/cdn/shop/files/salamali.png`, terraza al atardecer) que coincide
  exactamente con el alt text ya escrito en `src/data/landing.ts` ("Terraza al atardecer con sala
  de exterior en fibra tejida y cojines color arena"); por error se había descargado en su lugar
  `set_sala_exterior_mali.png`, un recorte de estudio del mismo producto sobre fondo blanco. Se
  reemplazó `src/assets/images/coleccion-exterior.jpg` por la foto ambientada correcta y se quitó
  el tratamiento especial de tarjeta "estudio": ahora se comporta como una tarjeta normal del
  mosaico, igual que Salas/Comedores/Recámaras/Ocasional. Ver `ASSET_SOURCES.md` para el registro
  del error y la corrección.
- **Sillas**: a diferencia de Exterior, esta sí fue una decisión de diseño documentada en la ronda
  1 (alternar ambientes completos con un detalle de producto, punto 5 del PDF de línea gráfica), y
  no se encontró una foto ambientada de ese modelo específico en `keu.mx`. Como el cliente pidió
  explícitamente un fondo real y no un degradado, se agregó detrás del recorte una segunda
  fotografía (`src/assets/images/sillas-ambiente.jpg`: foto real de showroom KEU, no generada,
  de otro producto — Silla Amari —, usada desenfocada únicamente como ambiente/textura de piso de
  showroom, `alt=""`). El blanco del recorte en primer plano se sigue fundiendo con ese fondo vía
  `mix-blend-mode: multiply`. No se generó ni editó ninguna imagen con IA, conforme a la
  prohibición registrada en `ASSET_SOURCES.md`.
  - **Ajuste**: la primera versión de este fondo (recorte del centro de la foto, desenfoque leve)
    dejaba ver la silueta de otra silla detrás de la que se exhibe, como un "fantasma" borroso, y
    el producto se veía flotando, sin sombra de apoyo. Se corrigió recortando y haciendo zoom sobre
    una zona de piso limpia de la misma foto (sin otro mueble reconocible al desenfocar más fuerte),
    y se agregó una sombra de contacto (`.collection-card__ground`, un degradado radial oscuro) bajo
    las patas de la silla para que se vea apoyada en el fondo, no sobrepuesta.
  - **Reemplazado en la ronda 6** (ver abajo): aun con el ajuste, el cliente no quedó conforme con
    el resultado de recorte + fondo desenfocado compuesto. Se mantiene solo como antecedente.

## 12. Sillas como foto real completa, igual que Exterior (ronda 6)

El cliente pidió explícitamente que Sillas se viera "como Exterior": una fotografía real completa,
no un recorte de estudio compuesto sobre un fondo (por bien resuelto que estuviera el fondo). Se
abandona por completo el enfoque de recorte + fondo + `mix-blend-mode` de las rondas 1 y 5.

- Se reemplazó `src/assets/images/coleccion-sillas.jpg` por la misma fotografía real de showroom
  KEU usada como fondo en la ronda 5 (`https://www.keu.mx/cdn/shop/files/863CFDB4-...jpg`, producto
  Silla Amari, sin recortar ni desenfocar), siguiendo el mismo patrón ya aplicado a Exterior en la
  ronda 5: una sola foto real a pantalla completa, sin composición.
- Se eliminó por completo el tratamiento especial de tarjeta "estudio" de `Seleccion.astro`
  (`collection-card--studio`, `collection-card__backdrop`, `collection-card__ground`,
  `mix-blend-mode`) y el archivo `src/assets/images/sillas-ambiente.jpg`, que ya no se usa. Las seis
  tarjetas del mosaico vuelven a ser visualmente idénticas entre sí (misma estructura de
  `collection-card`, sin casos especiales).
- Se actualizó el `imageAlt` de "Sillas" en `src/data/landing.ts` para describir la foto real (antes
  describía la silla con marco de metal y latón del recorte de estudio, que ya no se usa). El texto
  editorial visible (encabezado, descripción, CTA) no cambió.
- Esto reemplaza explícitamente la decisión original de la ronda 1 (alternar ambientes completos
  con un detalle de producto, punto 5 del PDF de línea gráfica): el cliente prefirió consistencia
  visual total entre las seis tarjetas por sobre esa variación de composición.
