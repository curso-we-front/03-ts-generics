/**
 * Tarea 2: Generics con constraints (extends)
 */

/**
 * Busca el primer elemento cuyo id coincide.
 * T debe tener al menos un campo id: number.
 */
export function findById<T extends { id: number }>(
  items: T[],
  id: number
): T | undefined {
  // TODO
  return undefined
}

/**
 * Ordena un array de objetos por su campo createdAt (ascendente).
 * T debe tener al menos createdAt: Date.
 */
export function sortByDate<T extends { createdAt: Date }>(items: T[]): T[] {
  // TODO
  return []
}

/**
 * Extrae el valor de una clave de un objeto.
 * El tipo de retorno debe coincidir exactamente con el tipo del campo.
 *
 * getProperty({ name: 'Ana', age: 32 }, 'name') → 'Ana' (string)
 * getProperty({ name: 'Ana', age: 32 }, 'age')  → 32 (number)
 */
export function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  // TODO
  return obj[key]
}
