/**
 * Registro centralizado de destinos de enlace.
 *
 * Todos los CTA del Google Sites fuente resuelven, sin excepción, al marcador
 * provisional `http://www` (confirmado inspeccionando el href real de cada
 * enlace). Mientras el cliente no confirme el destino definitivo de cada uno,
 * el valor aquí debe permanecer en `null`: los componentes de la landing
 * interpretan `null` como "pendiente" y renderizan un control deshabilitado,
 * accesible y sin navegación, en vez de inventar una URL.
 *
 * Para activar un enlace: reemplazar su valor `null` por la URL real que
 * entregue el cliente. Ver IMPLEMENTATION_NOTES.md para el detalle de qué
 * debe proporcionar el cliente en cada caso.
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

export const pendingLinks: Record<LinkKey, string | null> = {
  'hero-agenda-visita': null,
  'header-agenda-visita': null,
  'coleccion-salas': null,
  'coleccion-comedores': null,
  'coleccion-recamaras': null,
  'coleccion-sillas': null,
  'coleccion-ocasional': null,
  'coleccion-exterior': null,
  'personaliza-empieza-diseno': null,
  'sucursal-calzada-san-pedro-whatsapp': null,
  'sucursal-calzada-san-pedro-llegar': null,
  'sucursal-plaza-lua-whatsapp': null,
  'sucursal-plaza-lua-llegar': null,
  'sucursal-el-uro-whatsapp': null,
  'sucursal-el-uro-llegar': null,
  'sucursal-plaza-sikara-whatsapp': null,
  'sucursal-plaza-sikara-llegar': null,
  'proyecto-solicita-cita': null,
  'cierre-agenda-visita': null,
};
