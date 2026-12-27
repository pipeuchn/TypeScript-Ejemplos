# Ejemplo 4: Estructura de datos, cola de pedidos

**Requerimiento de la pauta:** manipulación de una estructura de datos avanzada.

## Propósito

Implementar una **cola** (estructura FIFO: el primero en llegar es el primero en salir) para atender los pedidos del almacén en orden de llegada. La cola es genérica: sirve para cualquier tipo de dato.

## Explicación de la solución

- La clase genérica `Cola<T>` guarda sus elementos en un arreglo privado y ofrece cuatro operaciones:
  - `agregaraCola(elemento)`: agrega al final (`push`).
  - `quitardeCola()`: quita y devuelve el primero (`shift`), o `undefined` si está vacía.
  - `estaVacia()`: indica si no quedan elementos.
  - `tamano`: propiedad de solo lectura (`get`) con la cantidad de elementos.
- La `interface Pedido` describe un pedido (`id`, `producto`, `cantidad`).
- El programa crea `new Cola<Pedido>()`, agrega tres pedidos y los despacha con un `while` hasta que la cola queda vacía.

## Código

[`estructuraDatos.ts`](estructuraDatos.ts)

## Diagrama UML

```mermaid
classDiagram
  class Cola~T~ {
    -elementos: T[]
    +agregaraCola(elemento: T) void
    +quitardeCola() T
    +estaVacia() boolean
    +tamano() number
  }
  class Pedido {
    <<interface>>
    +id: number
    +producto: string
    +cantidad: number
  }
  Cola ..> Pedido : se usa como Cola~Pedido~
```

## Cómo ejecutarlo

Desde la raíz del repositorio (requisitos en el [README principal](../README.md)):

```bash
node Ejemplo4/estructuraDatos.ts
```

## Resultado esperado

```
Pedidos en espera:  3
Despachando pedido 1: 5 x Harina
Despachando pedido 2: 3 x Azúcar
Despachando pedido 3: 10 x Sal
```

## Análisis de las características del lenguaje usadas

- **Genéricos (`<T>`):** la misma clase funciona con pedidos, números o texto, y el compilador verifica que solo se agreguen elementos del tipo elegido.
- **Modificador `private`:** el arreglo interno no se puede manipular desde fuera; solo se accede con los métodos de la cola. Es una verificación de compilación.
- **`T | undefined`:** el tipo de retorno de `quitardeCola()` obliga a comprobar que haya un elemento (`if (pedido)`) antes de usarlo, lo que evita errores al sacar de una cola vacía.
- **Accesor `get`:** `tamano` se usa como una propiedad, sin paréntesis.
- **Limitación:** `shift()` desplaza los elementos restantes, por lo que en colas muy grandes puede ser lento. Para ese caso se usaría una lista enlazada o dos índices.
