/**
 * Registro centralizado de destinos de conversión.
 *
 * Los CTA comerciales abren WhatsApp con un mensaje contextual que identifica
 * la landing y la intención concreta del visitante. Los CTA "Cómo llegar"
 * utilizan las URLs de Google Maps confirmadas por el cliente.
 */
export type LinkKey =
  | 'hero-agenda-visita'
  | 'header-agenda-visita'
  | 'coleccion-salas'
  | 'coleccion-comedores'
  | 'coleccion-recamaras'
  | 'coleccion-sillas'
  | 'coleccion-ocasional'
  | 'coleccion-exterior'
  | 'personaliza-empieza-diseno'
  | 'sucursal-calzada-san-pedro-whatsapp'
  | 'sucursal-calzada-san-pedro-llegar'
  | 'sucursal-plaza-lua-whatsapp'
  | 'sucursal-plaza-lua-llegar'
  | 'sucursal-el-uro-whatsapp'
  | 'sucursal-el-uro-llegar'
  | 'sucursal-plaza-sikara-whatsapp'
  | 'sucursal-plaza-sikara-llegar'
  | 'proyecto-solicita-cita'
  | 'cierre-agenda-visita';

const whatsappNumber = '528110358412';

const whatsappTo = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

const whatsapp = (message: string) => whatsappTo(whatsappNumber, message);

const visitMessage = (source: string) =>
  whatsapp(
    `Hola, vengo de ${source} de la landing de Muebles KEU. Me gustaría agendar una visita a uno de sus showrooms.`,
  );

const collectionMessage = (collection: string) =>
  whatsapp(
    `Hola, vengo de la landing de Muebles KEU. Me interesa cotizar muebles de la colección de ${collection}. ¿Me pueden compartir información?`,
  );

const showroomMessage = (number: string, showroom: string) =>
  whatsappTo(
    number,
    `Hola, vengo de la landing de Muebles KEU. Me gustaría recibir información y agendar una visita en la sucursal ${showroom}.`,
  );

export const pendingLinks: Record<LinkKey, string | null> = {
  'hero-agenda-visita': visitMessage('la sección principal'),
  'header-agenda-visita': visitMessage('el botón de agenda del menú'),
  'coleccion-salas': collectionMessage('Salas'),
  'coleccion-comedores': collectionMessage('Comedores'),
  'coleccion-recamaras': collectionMessage('Recámaras'),
  'coleccion-sillas': collectionMessage('Sillas'),
  'coleccion-ocasional': collectionMessage('Ocasional'),
  'coleccion-exterior': collectionMessage('Exterior'),
  'personaliza-empieza-diseno': whatsapp(
    'Hola, vengo de la landing de Muebles KEU. Me interesa personalizar un comedor o una cama. ¿Podrían asesorarme?',
  ),
  'sucursal-calzada-san-pedro-whatsapp': showroomMessage('528134701122', 'Calzada San Pedro'),
  'sucursal-calzada-san-pedro-llegar': 'https://maps.app.goo.gl/mExYMvFnugpjnGfdA',
  'sucursal-plaza-lua-whatsapp': showroomMessage('528114213405', 'Plaza Lúa'),
  'sucursal-plaza-lua-llegar': 'https://maps.app.goo.gl/DKkAZfd916WHedUd7',
  'sucursal-el-uro-whatsapp': showroomMessage('528134701123', 'El Uro'),
  'sucursal-el-uro-llegar': 'https://maps.app.goo.gl/RobJ8hksryXB8tjw9',
  'sucursal-plaza-sikara-whatsapp': showroomMessage('528111530695', 'Plaza Sikara'),
  'sucursal-plaza-sikara-llegar': 'https://maps.app.goo.gl/oF57JPNmKDNm7MsW7',
  'proyecto-solicita-cita': whatsapp(
    'Hola, vengo de la landing de Muebles KEU. Me gustaría solicitar una cita para recibir asesoría en un proyecto de arquitectura, interiorismo, hotelería o desarrollo.',
  ),
  'cierre-agenda-visita': visitMessage('la sección final'),
};
