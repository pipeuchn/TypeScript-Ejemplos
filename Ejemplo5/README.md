# Ejemplo 5: Algoritmos de ordenamiento y búsqueda

**Requerimiento de la pauta:** implementación y análisis de un algoritmo de búsqueda, ordenamiento, recorrido u otro algoritmo relevante.

## Propósito

Ordenar el inventario por precio con el algoritmo de **burbuja** y buscar un producto por nombre con **búsqueda lineal**, contando las comparaciones para respaldar el análisis de complejidad con datos.

## Explicación de la solución

- `ordenarPorPrecio` copia la lista (`[...productos]`) para no modificar la original. Con dos ciclos anidados compara pares de elementos vecinos y los intercambia si están en orden incorrecto. Cada pasada deja el mayor elemento restante en su posición final. Devuelve la lista ordenada y el número de comparaciones.
- `buscarPorNombre` recorre la lista y devuelve el primer producto con ese nombre, o `undefined` si no existe.
- El programa ordena el inventario de ejemplo, muestra el resultado y busca un producto que existe (`Harina`) y otro que no (`Pan`).

## Código

[`algoritmOrdenamiento.ts`](algoritmOrdenamiento.ts)

## Cómo ejecutarlo

Desde la raíz del repositorio (requisitos en el [README principal](../README.md)):

```bash
node Ejemplo5/algoritmOrdenamiento.ts
```

## Resultado esperado

```
[ 'Sal ($300)', 'Azúcar ($1200)', 'Harina ($1500)' ]
Comparaciones:  3
Buscar Harina: { nombre: 'Harina', precio: 1500 }
Buscar Pan: undefined
```

## Análisis del algoritmo

| Algoritmo | Complejidad en el peor caso | Observación |
| --- | --- | --- |
| Burbuja | O(n²) | Hace siempre n(n-1)/2 comparaciones, porque esta versión no se detiene antes aunque la lista ya esté ordenada. |
| Búsqueda lineal | O(n) | Revisa elementos uno por uno hasta encontrarlo o llegar al final. |

Con n = 3 productos, la fórmula n(n-1)/2 da 3 comparaciones, lo que coincide con la salida. Según la fórmula, con n = 8 serían 28 y con n = 16 serían 120: al duplicar los datos, el trabajo se multiplica por cuatro aproximadamente. Se puede comprobar agregando productos a la lista.

Para listas grandes conviene usar `Array.prototype.sort` (O(n log n)). Burbuja se implementa aquí por motivos didácticos.

## Análisis de las características del lenguaje usadas

- **Interfaz `Producto`:** el compilador verifica que cada elemento tenga `nombre` y `precio`, y que el algoritmo use solo propiedades que existen.
- **`Producto | undefined`:** el tipo de retorno de la búsqueda obliga a considerar el caso «no encontrado».
- **Desestructuración:** `const { ordenados, comparaciones } = ...` extrae los dos valores que devuelve la función, y TypeScript infiere el tipo del objeto retornado sin escribirlo.
- **Operador de propagación:** `[...productos]` crea una copia superficial del arreglo.
