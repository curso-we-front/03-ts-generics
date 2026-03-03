/**
 * Tarea 1: Funciones y clases genéricas
 */

/** Devuelve el primer elemento del array o undefined si está vacío */
export function first<T>(arr: T[]): T | undefined {
  // TODO
  return undefined
}

/**
 * Combina dos arrays en un array de tuplas.
 * zip([1,2,3], ['a','b','c']) → [[1,'a'], [2,'b'], [3,'c']]
 * Si tienen distinta longitud, usa la del más corto.
 */
export function zip<A, B>(as: A[], bs: B[]): [A, B][] {
  // TODO
  return []
}

/** Pila genérica (LIFO) */
export class Stack<T> {
  private items: T[] = []

  /** Añade un elemento al tope */
  push(item: T): void {
    // TODO
  }

  /** Extrae y devuelve el elemento del tope, o undefined si está vacía */
  pop(): T | undefined {
    // TODO
    return undefined
  }

  /** Devuelve el elemento del tope sin extraerlo */
  peek(): T | undefined {
    // TODO
    return undefined
  }

  get size(): number {
    // TODO
    return 0
  }

  isEmpty(): boolean {
    // TODO
    return true
  }
}
