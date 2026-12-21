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
- Enlaces: registro centralizado en `src/data/links.ts` (`LinkKey` → URL o `null`). Ver sección 3.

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
  destino (pendiente), misma intención en las 3 apariciones.
- **"Pregunta por esta colección →"**: se repite una vez por cada una de las 6 tarjetas de
  colección (Salas, Comedores, Recámaras, Sillas, Ocasional, Exterior), tal como en la fuente.
- **"Contactar WhatsApp"** y **"Cómo llegar"**: se repiten una vez por cada una de las 4 sucursales,
  tal como en la fuente.

## 3. Enlaces pendientes de confirmación por el cliente

Se inspeccionó el `href` real de **todos** los enlaces del Google Sites
(`document.querySelectorAll('a[href]')`). **Sin excepción**, todos resuelven —vía el redirector de
Google— al marcador provisional `http://www`. Es decir: ningún destino de CTA está confirmado en la
fuente.

Por diseño (`src/data/links.ts`), mientras un valor permanezca en `null`, el CTA correspondiente se
renderiza como `<button type="button" aria-disabled="true">` (ver `src/components/ui/Cta.astro`):
mismo texto visible, sin `href="#"`, sin salto al inicio de la página, sin navegación engañosa, con
un estado visual atenuado y un sufijo solo para lectores de pantalla
("enlace pendiente de confirmación por el cliente").

Para activar cada enlace, reemplazar su valor `null` en `src/data/links.ts` por la URL real:

| Clave | CTA | Qué debe proporcionar el cliente |
|---|---|---|
| `hero-agenda-visita`, `header-agenda-visita`, `cierre-agenda-visita` | "Agenda tu visita" (×3) | Un único destino: formulario de agendado, WhatsApp general o calendario de citas |
| `coleccion-salas` … `coleccion-exterior` | "Pregunta por esta colección →" (×6) | Destino por colección: puede ser el mismo WhatsApp con mensaje distinto por colección, o una página de catálogo por categoría |
| `personaliza-empieza-diseno` | "Empieza tu diseño" | Formulario o contacto específico del servicio de personalización |
| `sucursal-*-whatsapp` (×4) | "Contactar WhatsApp" por sucursal | Número de WhatsApp real de cada una de las 4 sucursales (`wa.me/<número>`) |
| `sucursal-*-llegar` (×4) | "Cómo llegar" por sucursal | URL de Google Maps confirmada para cada una de las 4 sucursales |
| `proyecto-solicita-cita` | "Solicita una cita" | Contacto del equipo de proyectos profesionales |

### 3.1 Nota importante sobre `keu.mx`

El sitio oficial (`https://www.keu.mx/pages/contacto`) **sí** publica WhatsApp y Google Maps reales,
pero solo para **2 de las 4** sucursales (Calzada San Pedro y El Uro), con una redacción de
dirección ligeramente distinta a la del Google Sites. Siguiendo la jerarquía de fuentes del brief
—el Google Sites es la fuente exclusiva y absoluta del contenido editorial, y está prohibido tomar
del sitio oficial información de contacto que no aparezca en el Google Sites—, **no se usaron** esos
números ni URLs. Se recomienda que el cliente confirme si esos datos siguen vigentes y los
proporcione explícitamente para las 4 sucursales, en vez de asumir que coinciden con `keu.mx`.

## 4. Identidad visual aplicada

- Paleta y tipografías tomadas literalmente de `references/KEU_Linea_Grafica.pdf` (variables en
  `src/styles/tokens.css`). Los grafitos/piedra se reservan para líneas, bordes y texto secundario
  (nunca se redujo todo a beige/nogal).
- Logotipo original (`src/assets/brand/keu-logo.png`), sin reconstrucción, deformación ni
  recoloreo. Sobre fondos oscuros (footer; overlay del header mientras se ve el hero) se coloca
  sobre una **placa neutra** color Lino —nunca con filtros CSS— conforme al PDF.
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

## 7. Limitaciones conocidas

- Los 18 destinos de CTA están pendientes de confirmación del cliente (sección 3); hasta entonces
  son controles deshabilitados, no enlaces reales.
- Las fotografías son auténticas de `keu.mx` pero no corresponden necesariamente a las sucursales,
  colecciones exactas o SKUs que el cliente venda en cada showroom local: se eligieron por
  coherencia de ambiente/categoría (ver `ASSET_SOURCES.md`), no por confirmación 1:1 de inventario
  en tienda.
- No se incluyó una fotografía real de fachada/showroom de ninguna sucursal (no se encontró ninguna
  en las fuentes autorizadas); la sección de sucursales se resolvió como directorio editorial
  (tipografía + jerarquía) en vez de tarjetas con imagen de fachada inventada.
