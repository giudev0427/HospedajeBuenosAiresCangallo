/**
 * Servicios y comodidades del hospedaje.
 *
 * NO mostrar como disponibles hasta ser confirmados por el propietario.
 * Rellena este arreglo cuando los servicios estén confirmados y las
 * tarjetas se generarán automáticamente.
 *
 * Ejemplo de estructura por servicio:
 * {
 *   id: 'wifi',
 *   name: 'WiFi',
 *   description: 'Conexión a internet en las áreas comunes.',
 *   icon: 'wifi', // nombre del icono disponible en Icon
 * }
 */

export interface Service {
  id: string
  name: string
  description: string
  icon: string
}

export const services: Service[] = []