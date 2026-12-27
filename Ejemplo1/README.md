# Ejemplo 1: Calculadora de estadísticas de precios

**Requerimiento de la pauta:** uso de sintaxis básica, tipos de datos y estructuras de control.

## Propósito

Calcular el promedio, el precio mínimo y el precio máximo de una lista de precios del almacén. Sirve para conocer la sintaxis básica de TypeScript: variables, tipos, funciones, ciclos y condicionales.

## Explicación de la solución

1. Se declara una lista de precios como arreglo de números (`number[]`).
2. `promedio` recorre la lista con un ciclo `for...of`, acumula la suma en una variable y la divide por la cantidad de elementos.
3. `minimo` y `maximo` son funciones flecha que usan `Math.min` y `Math.max`. El operador de propagación (`...precios`) entrega los elementos del arreglo como argumentos separados.
4. Antes de calcular, un `if` comprueba que la lista no esté vacía. Con una lista vacía, el promedio daría `NaN` y el mínimo `Infinity`, por lo que se muestra un mensaje en su lugar.

## Código

[`estadisticas.ts`](estadisticas.ts)

## Cómo ejecutarlo

Desde la raíz del repositorio (requisitos en el [README principal](../README.md)):

```bash
node Ejemplo1/estadisticas.ts
```

## Resultado esperado

```
Calculadora de estadísticas de precios
Lista de precios: [
  1500, 2000, 2500,
  3000, 3500, 1200,
   800, 4000
]
Promedio de precios: 2312.5
Precio mínimo: 800
Precio máximo: 4000
```

Verificación: la suma es 18.500 y hay 8 precios, por lo que 18.500 / 8 = 2312,5.

## Análisis de las características del lenguaje usadas

- **Anotaciones de tipo:** `number[]` para el arreglo y `: number` en los parámetros y el retorno de cada función. Si se llamara a `promedio('hola')`, el compilador lo marcaría como error antes de ejecutar.
- **Inferencia de tipos:** en `let suma = 0` no hace falta escribir el tipo, porque TypeScript deduce `number`.
- **Funciones flecha** (`=>`) con retorno implícito, heredadas de JavaScript moderno.
- **Estructuras de control:** `for...of` (recorrer sin manejar índices) y `if/else`.
- **Operador de propagación** (`...`), también heredado de JavaScript.
- **Limitación:** `promedio`, `minimo` y `maximo` suponen que la lista no está vacía; por eso el `if` previo es necesario.
