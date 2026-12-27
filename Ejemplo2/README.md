# Ejemplo 2: Funciones y modularización

**Requerimiento de la pauta:** implementación de funciones y modularización del código.

## Propósito

Dividir el programa de estadísticas en módulos con responsabilidades separadas: el modelo de datos, las funciones de cálculo y el programa principal. Muestra cómo conectar archivos con `import` y `export`, y cómo describir datos con una `interface`.

## Explicación de la solución

| Archivo | Responsabilidad |
| --- | --- |
| [`modelo.ts`](modelo.ts) | Define y exporta la `interface Producto` (`nombre`, `precio`, `categoria`). |
| [`estadisticas.ts`](estadisticas.ts) | Exporta `promedio`, `masBarato` y `masCaro`, que reciben una lista de productos. |
| [`index.ts`](index.ts) | Importa lo anterior, crea el inventario y muestra los resultados. |

- `promedio` suma los precios con `for...of` y divide por la cantidad de productos.
- `masBarato` y `masCaro` parten con el primer producto como candidato y recorren la lista, reemplazándolo cuando encuentran uno con menor (o mayor) precio.

## Código

[`modelo.ts`](modelo.ts), [`estadisticas.ts`](estadisticas.ts) e [`index.ts`](index.ts)

## Cómo ejecutarlo

Desde la raíz del repositorio (requisitos en el [README principal](../README.md)):

```bash
node Ejemplo2/index.ts
```

## Resultado esperado

```
Promedio:  2175
Más barato:  Azúcar
Más caro:  Molde de silicona
```

Verificación: (1500 + 1200 + 3200 + 2800) / 4 = 8700 / 4 = 2175.

## Análisis de las características del lenguaje usadas

- **Módulos ES:** `export` expone funciones e interfaces; `import` las usa en otro archivo.
- **`interface`:** describe la forma de un objeto. Solo existe para el compilador y desaparece al ejecutar, por eso se importa con `import type`.
- **Tipado estructural:** los objetos del inventario no se crean con una clase; basta que tengan las propiedades correctas para ser aceptados como `Producto`. Si a uno le faltara `categoria`, el compilador marcaría el error.
- **Extensión `.ts` en los imports:** es necesaria para que Node.js ejecute los archivos directamente, sin compilar.
- **Limitación:** `masBarato`, `masCaro` y `promedio` no contemplan una lista vacía (`productos[0]` sería `undefined` y el promedio daría `NaN`).
