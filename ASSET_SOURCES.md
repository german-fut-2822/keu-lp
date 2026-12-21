# ASSET_SOURCES — Muebles KEU

Todas las imágenes de producto/ambiente se descargaron y almacenan localmente en el repositorio
(`src/assets/images/` y `src/assets/brand/`); no hay hotlinking. El origen autorizado para
fotografía e identidad de marca es el sitio oficial `https://www.keu.mx/` (jerarquía de fuentes,
punto 3 del brief). El Google Sites no aporta imágenes editoriales utilizables (solo mapas
incrustados de Google y un bloque de imagen vacío en el hero de la plantilla).

Astro optimiza cada imagen en build time (`astro:assets`): las sirve en WebP, con `width`/`height`
explícitos (previene CLS) y `loading="lazy"` salvo la imagen del hero y el logo, marcadas
`loading="eager"` + `fetchpriority="high"` por ser contenido crítico del primer viewport.

| Archivo local | URL de origen (keu.mx) | Sección | Tipo | Alt |
|---|---|---|---|---|
| `src/assets/brand/keu-logo.png` | `https://www.keu.mx/cdn/shop/files/keu-logo-recortado-20261021.png` | Header / Footer | Logotipo (original, sin alterar) | `Muebles KEU` / decorativo en header (envuelto en enlace con `aria-label`) |
| `src/assets/images/hero-sala.jpg` | `https://www.keu.mx/cdn/shop/files/beriniambientada.png` (Esquinero Berini, ambientada) | Hero | Ambiente completo (sala) | Sala moderna con sofá seccional en tono arena, mesa de centro de madera y vista al jardín |
| `src/assets/images/coleccion-salas.jpg` | `https://www.keu.mx/cdn/shop/files/mesadecentrogizelleambientada.png` (Mesa de Centro Gizelle, ambientada) | Nuestra selección → Salas | Ambiente completo (sala de noche) | Sala de noche con sofá de piel negra, mesa de centro de mármol y vista a la ciudad |
| `src/assets/images/coleccion-comedores.jpg` | `https://www.keu.mx/cdn/shop/files/mesa_comedor_linden_marmol_resina.png` (Mesa Linden) | Nuestra selección → Comedores | Ambiente completo (comedor) | Mesa de comedor redonda de madera con cubierta de mármol junto a un aparador |
| `src/assets/images/coleccion-recamaras.jpg` | `https://www.keu.mx/cdn/shop/files/camaestelleambientada.png` (Cama Estelle, ambientada) | Nuestra selección → Recámaras | Ambiente completo (recámara) | Recámara cálida con cama king size tapizada en tono arena y buró de madera |
| `src/assets/images/coleccion-sillas.jpg` | `https://www.keu.mx/cdn/shop/collections/132_...png` (ficha de colección "Sillas") | Nuestra selección → Sillas | Detalle de producto (silla), recortado en estudio sobre fondo blanco | Silla de comedor tapizada en tela crema con estructura de metal negro y latón |
| `src/assets/images/sillas-ambiente.jpg` | `https://www.keu.mx/cdn/shop/files/863CFDB4-43E4-4F9B-9FF0-8B40B03F778C.jpg` (foto real de showroom, producto Silla Amari) | Nuestra selección → Sillas (fondo) | Ambiente real (piso de showroom), usado desenfocado como fondo detrás del recorte de estudio de arriba | Decorativo (`alt=""`); no se presenta como ambientación de la silla mostrada, solo como textura de piso de showroom |
| `src/assets/images/coleccion-ocasional.jpg` | `https://www.keu.mx/cdn/shop/files/mesaslivornoambientada.png` (Mesas Livorno, ambientada) | Nuestra selección → Ocasional | Ambiente completo (sala, mesas de centro) | Sala con sofá seccional gris y dos mesas de centro redondas de mármol |
| `src/assets/images/coleccion-exterior.jpg` | `https://www.keu.mx/cdn/shop/files/salamali.png` (Sala Mali, foto ambientada real; corrige la v1 de esta tabla, que había tomado por error `set_sala_exterior_mali.png`, un recorte de estudio del mismo producto) | Nuestra selección → Exterior | Ambiente completo (terraza) | Terraza al atardecer con sala de exterior en fibra tejida y cojines color arena |
| `src/assets/images/personaliza-comedor.jpg` | `https://www.keu.mx/cdn/shop/files/amaraambientada.png` (Mesa Amara, extensible, ambientada) | Personaliza tu comedor o tu cama | Ambiente completo (comedor) | Mesa de comedor extensible de madera con sillas tapizadas en tono crema |
| `src/assets/images/personaliza-cama.jpg` | `https://www.keu.mx/cdn/shop/files/camawolkambientada.png` (Cama Wolk, ambientada) | Personaliza tu comedor o tu cama | Ambiente completo (recámara) | Cama king size con cabecera tapizada en azul grafito y buró de mármol |
| `src/assets/images/proyecto-profesional.jpg` | `https://www.keu.mx/cdn/shop/files/comedorlaventa_....png` (Comedor Laventa, ambientada) | Acompañamos tu proyecto | Ambiente completo (comedor exterior/hospitalidad) | Comedor circular de madera oscura con sillas tapizadas en crema y detalles en latón |
| `src/assets/images/cierre-visita.jpg` | `https://www.keu.mx/cdn/shop/files/bufeteroamaraambientado.png` (Bufetero Amara, ambientada) | Visítanos y recorre la colección (cierre) | Ambiente completo (detalle de mobiliario de guardado) | Bufetero de madera con cubierta de mármol, jarrón de cerámica y obra enmarcada |

## Notas sobre selección de imágenes

- Todas muestran piezas reales fotografiadas o renderizadas por KEU para su catálogo/sitio oficial;
  ninguna fue generada, recoloreada, deformada ni editada en proporciones, materiales o acabados.
- Se evitaron deliberadamente los archivos cuyo nombre indica origen con IA generativa de imagen
  (p. ej. variantes "ChatGPT_Image_..." usadas como miniatura de categoría en `keu.mx`), conforme a
  la prohibición de usar IA para representar piezas que aparenten ser reales.
- Se alternan ambientes completos (salas, comedores, recámaras, terraza) con un detalle de producto
  (silla), siguiendo el criterio de composición del PDF de línea gráfica (punto 5).
- El logotipo se usa tal cual se obtuvo del sitio oficial, solo redimensionado (sin recorte de
  proporciones, sin recoloreo, sin filtros). Sobre fondos oscuros (footer, overlay del header en el
  hero) se coloca sobre una placa neutra color Lino en vez de aplicarle un filtro CSS, conforme al
  PDF de línea gráfica.
- `sillas-ambiente.jpg`: fondo desenfocado de la tarjeta "Sillas" (ver `IMPLEMENTATION_NOTES.md`,
  ronda 5). Es una fotografía real de showroom KEU (no generada), pero de otro producto (Silla
  Amari) que el recorte de estudio mostrado en primer plano (`coleccion-sillas.jpg`); se usa
  desenfocada únicamente como textura de piso/ambiente de showroom, marcada `alt=""` para no
  implicar que es la ambientación de la silla exhibida.
