/**
 * Tarea 4: El tipo Result para operaciones que pueden fallar.
 * Alternativa tipada a los try/catch de JS.
 */

export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E }

// Helpers para construir Results fácilmente:
export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value })
export const err = <E>(error: E): Result<never, E> => ({ ok: false, error })

/**
 * Divide a entre b.
 * Devuelve error si b === 0.
 */
export function divide(a: number, b: number): Result<number, string> {
  // TODO
  return err('Not implemented')
}

/**
 * Parsea un string a entero positivo.
 * Devuelve error si no es un número o si es <= 0.
 */
export function parsePositiveInt(s: string): Result<number, string> {
  // TODO
  return err('Not implemented')
}

/**
 * Encadena dos operaciones Result.
 * Si el primero es error, devuelve ese error sin ejecutar fn.
 * Si es ok, pasa el valor a fn y devuelve su resultado.
 */
export function chain<T, U, E>(
  result: Result<T, E>,
  fn: (value: T) => Result<U, E>
): Result<U, E> {
  // TODO
  return result as unknown as Result<U, E>
}
