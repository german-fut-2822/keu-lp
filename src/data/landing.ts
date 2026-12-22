/**
 * Fuente única de contenido visible de la landing.
 *
 * Todo el texto aquí debe coincidir carácter por carácter con CONTENT_LOCK.md,
 * transcrito literalmente del Google Sites de Muebles KEU. No se corrige
 * ortografía, no se resume, no se amplía y no se inventa copy nuevo.
 */
import type { ImageMetadata } from 'astro';
import type { LinkKey } from './links';

import heroSala from '../assets/images/hero-sala.jpg';
import coleccionSalas from '../assets/images/coleccion-salas.jpg';
import coleccionComedores from '../assets/images/coleccion-comedores.jpg';
import coleccionRecamaras from '../assets/images/coleccion-recamaras.jpg';
import coleccionSillas from '../assets/images/coleccion-sillas.jpg';
import coleccionOcasional from '../assets/images/coleccion-ocasional.jpg';
import coleccionExterior from '../assets/images/coleccion-exterior.jpg';
import personalizaComedor from '../assets/images/personaliza-comedor.jpg';
import personalizaCama from '../assets/images/personaliza-cama.jpg';
import proyectoProfesional from '../assets/images/proyecto-profesional.jpg';
import cierreVisita from '../assets/images/cierre-visita.jpg';

interface HeroContent {
  kicker: string;
  heading: string;
  paragraph: string;
  ctaLabel: string;
  ctaKey: LinkKey;
  image: ImageMetadata;
  imageAlt: string;
}

interface ColeccionItem {
  name: string;
  description: string;
  ctaLabel: string;
  ctaKey: LinkKey;
  image: ImageMetadata;
  imageAlt: string;
  featured: boolean;
}

interface SeleccionContent {
  heading: string;
  paragraph: string;
  items: ColeccionItem[];
}

interface DistingueItem {
  title: string;
  description: string;
}

interface DistingueContent {
  heading: string;
  items: DistingueItem[];
}

interface PersonalizaPane {
  image: ImageMetadata;
  imageAlt: string;
}

interface PersonalizaContent {
  heading: string;
  paragraph: string;
  ctaLabel: string;
  ctaKey: LinkKey;
  comedor: PersonalizaPane;
  cama: PersonalizaPane;
}

interface SucursalItem {
  name: string;
  address: string;
  hours: string;
  phone: string;
  whatsappKey: LinkKey;
  directionsKey: LinkKey;
  mapEmbedUrl: string;
}

interface SucursalesContent {
  heading: string;
  paragraph: string;
  items: SucursalItem[];
}

interface ImageCtaContent {
  heading: string;
  paragraph: string;
  ctaLabel: string;
  ctaKey: LinkKey;
  image: ImageMetadata;
  imageAlt: string;
}

interface HeaderCtaContent {
  label: string;
  ctaKey: LinkKey;
}

export const hero: HeroContent = {
  kicker: 'Diseño que inspira cada detalle',
  heading: 'Muebles de diseño en Monterrey y San Pedro',
  paragraph:
    'Recorre colecciones modernas en 4 showrooms y encuentra la pieza que tu hogar necesita.',
  ctaLabel: 'Agenda tu visita',
  ctaKey: 'hero-agenda-visita',
  image: heroSala,
  imageAlt: 'Sala moderna con sofá seccional en tono arena, mesa de centro de madera y vista al jardín',
};

export const seleccion: SeleccionContent = {
  heading: 'Nuestra selección',
  paragraph:
    'Salas, comedores y recámaras modernas, con piezas importadas para cada rincón de tu hogar.',
  items: [
    {
      name: 'Salas',
      description: 'Encuentra salas modernas, esquineros, sofás de diseño y salas modulares.',
      ctaLabel: 'Pregunta por esta colección →',
      ctaKey: 'coleccion-salas',
      image: coleccionSalas,
      imageAlt: 'Sala de noche con sofá de piel negra, mesa de centro de mármol y vista a la ciudad',
      featured: true,
    },
    {
      name: 'Comedores',
      description: 'Elige comedores modernos y mesas de comedor de madera para 8 personas o más.',
      ctaLabel: 'Pregunta por esta colección →',
      ctaKey: 'coleccion-comedores',
      image: coleccionComedores,
      imageAlt: 'Mesa de comedor redonda de madera con cubierta de mármol junto a un aparador',
      featured: false,
    },
    {
      name: 'Recámaras',
      description:
        'Descansa en recámaras modernas con camas king size, cabeceras y burós de diseño.',
      ctaLabel: 'Pregunta por esta colección →',
      ctaKey: 'coleccion-recamaras',
      image: coleccionRecamaras,
      imageAlt: 'Recámara cálida con cama king size tapizada en tono arena y buró de madera',
      featured: false,
    },
    {
      name: 'Sillas',
      description: 'Combina sillas en tela, piel o vinipiel y ten un asiento para cada invitado.',
      ctaLabel: 'Pregunta por esta colección →',
      ctaKey: 'coleccion-sillas',
      image: coleccionSillas,
      imageAlt: 'Silla de comedor tapizada en boucle color hueso con patas de madera oscura, en el showroom KEU',
      featured: false,
    },
    {
      name: 'Ocasional',
      description: 'Mesas de centro, consolas, libreros y espejos que completan tu hogar.',
      ctaLabel: 'Pregunta por esta colección →',
      ctaKey: 'coleccion-ocasional',
      image: coleccionOcasional,
      imageAlt: 'Sala con sofá seccional gris y dos mesas de centro redondas de mármol',
      featured: false,
    },
    {
      name: 'Exterior',
      description:
        'Disfruta tu terraza con salas y comedores de exterior pensados para el sol y la lluvia.',
      ctaLabel: 'Pregunta por esta colección →',
      ctaKey: 'coleccion-exterior',
      image: coleccionExterior,
      imageAlt: 'Terraza al atardecer con sala de exterior en fibra tejida y cojines color arena',
      featured: false,
    },
  ],
};

export const distingue: DistingueContent = {
  heading: 'Lo que nos distingue',
  items: [
    { title: 'Diseño importado', description: 'Piezas seleccionadas por su diseño y su calidad.' },
    {
      title: '4 showrooms',
      description: 'Cada uno con piezas distintas para ver, tocar y probar antes de elegir.',
    },
    { title: 'Asesoría atenta', description: 'Te acompañamos en showroom y por WhatsApp.' },
    {
      title: 'Materiales nobles',
      description: 'Maderas, mármol, piel y tejidos elegidos por su calidad.',
    },
  ],
};

export const personaliza: PersonalizaContent = {
  heading: 'Personaliza tu comedor o tu cama',
  paragraph:
    'Define materiales, acabados y detalles para tener una pieza única. Contamos con comedores a la medida y camas personalizadas.',
  ctaLabel: 'Empieza tu diseño',
  ctaKey: 'personaliza-empieza-diseno',
  comedor: {
    image: personalizaComedor,
    imageAlt: 'Mesa de comedor rectangular con cubierta de mármol y base de metal dorado, en sala con acabados en piedra',
  },
  cama: {
    image: personalizaCama,
    imageAlt: 'Cama king size con cabecera tapizada en azul grafito y buró de mármol',
  },
};

export const sucursales: SucursalesContent = {
  heading: 'Te esperamos en nuestras sucursales',
  paragraph: 'Cuatro mueblerías en Monterrey y San Pedro. Elige la más cercana y agenda tu visita.',
  items: [
    {
      name: 'Calzada San Pedro',
      address: 'Calz. Mauricio Fernández Garza 215 Nte., Del Valle, San Pedro Garza García, N.L.',
      hours: 'Horario: 10:00 a 20:00 h',
      phone: '+52 81 3470 1122',
      whatsappKey: 'sucursal-calzada-san-pedro-whatsapp',
      directionsKey: 'sucursal-calzada-san-pedro-llegar',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.679877978969!2d-100.3711816254137!3d25.66006357741593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8662bd0a1a0e0c23%3A0xa5a21048c887a0c9!2sMuebles%20KEU%20Calzada%20San%20Pedro!5e1!3m2!1ses!2smx!4v1797879466716!5m2!1ses!2smx',
    },
    {
      name: 'Plaza Lúa',
      address: 'Río Missouri 600, San Pedro Garza García, N.L.',
      hours: 'Horario: 10:00 a 20:00 h',
      phone: '+52 81 1421 3405',
      whatsappKey: 'sucursal-plaza-lua-whatsapp',
      directionsKey: 'sucursal-plaza-lua-llegar',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.734242520248!2d-100.3556877254137!3d25.65791347741743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8662bde3072c4475%3A0x8913ccb416719dff!2sMuebles%20KEU%20Plaza%20L%C3%BAa!5e1!3m2!1ses!2smx!4v1797879502386!5m2!1ses!2smx',
    },
    {
      name: 'El Uro',
      address: 'Carretera Nacional 4290, Monterrey, N.L.',
      hours: 'Horario: 10:00 a 20:00 h',
      phone: '+52 81 3470 1123',
      whatsappKey: 'sucursal-el-uro-whatsapp',
      directionsKey: 'sucursal-el-uro-llegar',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3018.060097716116!2d-100.24098952541732!3d25.565768777474958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8662c72a827c69cd%3A0x382431d1170bac74!2sMuebles%20Keu%20El%20Uro!5e1!3m2!1ses!2smx!4v1797879481635!5m2!1ses!2smx',
    },
    {
      name: 'Plaza Sikara',
      address: 'Paseo de los Leones 1001, Monterrey, N.L.',
      hours: 'Horario: 10:00 a 20:00 h',
      phone: '+52 81 1153 0695',
      whatsappKey: 'sucursal-plaza-sikara-whatsapp',
      directionsKey: 'sucursal-plaza-sikara-llegar',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3013.6005802188106!2d-100.41049722541025!3d25.742173477364126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8662972b0668e55f%3A0x61531fac6a467845!2sMuebles%20KEU%20Plaza%20Sikara!5e1!3m2!1ses!2smx!4v1797879520383!5m2!1ses!2smx',
    },
  ],
};

export const proyecto: ImageCtaContent = {
  heading: 'Acompañamos tu proyecto',
  paragraph:
    'Asesoramos a arquitectos, interioristas, hoteles y desarrollos en la selección de mobiliario para cada proyecto.',
  ctaLabel: 'Solicita una cita',
  ctaKey: 'proyecto-solicita-cita',
  image: proyectoProfesional,
  imageAlt: 'Comedor circular de madera oscura con sillas tapizadas en crema y detalles en latón',
};

export const cierre: ImageCtaContent = {
  heading: 'Visítanos y recorre la colección',
  paragraph: 'Escríbenos y te ayudamos a encontrar lo que tu hogar necesita.',
  ctaLabel: 'Agenda tu visita',
  ctaKey: 'cierre-agenda-visita',
  image: cierreVisita,
  imageAlt: 'Bufetero de madera con cubierta de mármol, jarrón de cerámica y obra enmarcada',
};

export const headerCta: HeaderCtaContent = {
  label: 'Agenda tu visita',
  ctaKey: 'header-agenda-visita',
};
