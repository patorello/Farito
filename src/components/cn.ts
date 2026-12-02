/**
 * Junta clases de CSS y descarta las vacías.
 *
 * Sirve para escribir clases condicionales sin terminar con espacios de más:
 *   cn('base', activo && 'activo', props.className)
 *
 * Está escrito a mano a propósito: hace falta tan poco que no justifica
 * sumar una dependencia al proyecto.
 */
export function cn(...clases: Array<string | false | null | undefined>): string {
  return clases.filter(Boolean).join(' ')
}
