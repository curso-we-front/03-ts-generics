# 03 — TypeScript: Generics y Utility Types

## Objetivo

Escribir código reutilizable con generics y dominar los utility types más usados en proyectos reales.

## Tareas

### Tarea 1 — Generics básicos (`src/generics.ts`)

```ts
// Función genérica: devuelve el primer elemento o undefined
function first<T>(arr: T[]): T | undefined

// Función genérica con dos tipos
function zip<A, B>(as: A[], bs: B[]): [A, B][]
// zip([1,2], ['a','b']) → [[1,'a'], [2,'b']]

// Clase genérica: Stack (pila LIFO)
class Stack<T> {
  push(item: T): void
  pop(): T | undefined
  peek(): T | undefined
  get size(): number
  isEmpty(): boolean
}
```

### Tarea 2 — Constraints (`src/constraints.ts`)

```ts
// Solo acepta objetos que tengan un campo 'id'
function findById<T extends { id: number }>(items: T[], id: number): T | undefined

// Solo acepta objetos con 'createdAt: Date' y los ordena por fecha
function sortByDate<T extends { createdAt: Date }>(items: T[]): T[]

// Extrae el valor de una clave de un objeto de forma segura
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K]
```

### Tarea 3 — Utility Types en la práctica (`src/utilityTypes.ts`)
Dado el tipo `Article` del ejercicio 01, crea usando **solo utility types** (sin redefinir manualmente):

```ts
type ArticlePreview    // solo id, title, author, createdAt
type ArticleForm       // todos los campos editables, todos opcionales, sin id ni createdAt
type ArticleResponse   // Article completo pero createdAt es string (para JSON)
type ArticleIndex      // Record que mapea slug (string) a ArticlePreview
```

### Tarea 4 — Generic con resultado (`src/result.ts`)
Implementa el tipo `Result<T, E>` para manejar operaciones que pueden fallar:

```ts
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E }

// Implementa estas funciones usando Result:
function divide(a: number, b: number): Result<number, string>
function parsePositiveInt(s: string): Result<number, string>

// Y esta función que encadena resultados:
function chain<T, U, E>(
  result: Result<T, E>,
  fn: (value: T) => Result<U, E>
): Result<U, E>
```

## Estructura esperada

```
03-ts-generics/
├── src/
│   ├── generics.ts
│   ├── constraints.ts
│   ├── utilityTypes.ts
│   └── result.ts
├── tests/
│   ├── generics.test.ts
│   ├── constraints.test.ts
│   └── result.test.ts
├── tsconfig.json
└── package.json
```

## Criterios de evaluación

- [ ] `Stack<T>` funciona con cualquier tipo, no solo números
- [ ] `getProperty` es completamente type-safe (el retorno coincide con el tipo del campo)
- [ ] `Result<T, E>` evita acceder a `.value` sin comprobar `.ok` primero (narrowing)
- [ ] Los utility types no tienen ningún campo escrito a mano
- [ ] Los tests pasan
