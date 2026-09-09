/**
 * Habitaciones del hospedaje.
 *
 * Todavía no se han proporcionado los tipos de habitaciones.
 * Cuando el propietario los confirme, rellena este arreglo y las
 * tarjetas se generarán automáticamente.
 *
 * Ejemplo de estructura por habitación:
 * {
 *   id: 'doble',
 *   name: 'Habitación Doble',
 *   description: 'Una habitación cómoda para dos personas.',
 *   features: ['Baño privado', 'Televisión'],
 *   price: 'S/ 80 por noche',
 *   image: '/images/hospedaje/habitacion-doble.jpg',
 *   alt: 'Habitación doble en Hospedaje Buenos Aires Cangallo',
 * }
 */

export interface Room {
  id: string
  name: string
  description: string
  features: string[]
  price?: string
  image?: string
  alt: string
}

export const rooms: Room[] = []