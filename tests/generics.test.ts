import { first, zip, Stack } from '../src/generics'
import { findById, sortByDate, getProperty } from '../src/constraints'
import { divide, parsePositiveInt, chain } from '../src/result'

describe('first', () => {
  test('devuelve el primer elemento', () => expect(first([1, 2, 3])).toBe(1))
  test('devuelve undefined en array vacío', () => expect(first([])).toBeUndefined())
})

describe('zip', () => {
  test('combina dos arrays', () => {
    expect(zip([1, 2], ['a', 'b'])).toEqual([[1, 'a'], [2, 'b']])
  })
  test('usa la longitud del más corto', () => {
    expect(zip([1, 2, 3], ['a'])).toEqual([[1, 'a']])
  })
})

describe('Stack', () => {
  test('push y pop funciona en orden LIFO', () => {
    const s = new Stack<number>()
    s.push(1); s.push(2); s.push(3)
    expect(s.pop()).toBe(3)
    expect(s.pop()).toBe(2)
    expect(s.size).toBe(1)
  })
  test('isEmpty es true al inicio', () => {
    expect(new Stack().isEmpty()).toBe(true)
  })
})

describe('findById', () => {
  const items = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Carlos' }]
  test('encuentra por id', () => expect(findById(items, 1)?.name).toBe('Ana'))
  test('devuelve undefined si no existe', () => expect(findById(items, 99)).toBeUndefined())
})

describe('divide', () => {
  test('divide correctamente', () => {
    const r = divide(10, 2)
    expect(r.ok).toBe(true)
    if (r.ok) expect(r.value).toBe(5)
  })
  test('error al dividir por cero', () => {
    const r = divide(10, 0)
    expect(r.ok).toBe(false)
  })
})

describe('chain', () => {
  test('encadena dos operaciones exitosas', () => {
    const result = chain(
      parsePositiveInt('10'),
      (n) => divide(100, n)
    )
    expect(result.ok).toBe(true)
    if (result.ok) expect(result.value).toBe(10)
  })
  test('propaga el error del primer resultado', () => {
    const result = chain(
      parsePositiveInt('no-es-numero'),
      (n) => divide(100, n)
    )
    expect(result.ok).toBe(false)
  })
})
