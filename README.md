# Ejemplos de programación en TypeScript

Repositorio con seis ejemplos funcionales, documentados y reproducibles, desarrollados para el proyecto final de **Algoritmos y Paradigmas de Programación**. Todos giran en torno a un mismo tema, el **inventario de un almacén**, para que el código se pueda comparar y reutilizar de un ejemplo a otro.

## Ejemplos

| N.º | Carpeta    | Qué muestra                                                                                     | Archivo principal         |
| --- | ---------- | ----------------------------------------------------------------------------------------------- | ------------------------- |
| 1   | `Ejemplo1` | Sintaxis básica, tipos de datos y estructuras de control (`for`, `if`): estadísticas de precios | `estadisticas.ts`         |
| 2   | `Ejemplo2` | Funciones y modularización con `import`/`export` y una `interface`                              | `index.ts`                |
| 3   | `Ejemplo3` | Programación orientada a objetos: clase base, clase hija e interfaz                             | `POO.ts`                  |
| 4   | `Ejemplo4` | Estructura de datos con clase genérica: cola de pedidos `Cola<T>`                               | `estructuraDatos.ts`      |
| 5   | `Ejemplo5` | Algoritmo de ordenamiento (burbuja) y búsqueda lineal, con conteo de comparaciones              | `algoritmOrdenamiento.ts` |
| 6   | `Ejemplo6` | Característica distintiva: tipos unión y estrechamiento de tipos (`typeof`)                     | `unionyEstrechamiento.ts` |

Cada carpeta contiene su propio `README.md` con el propósito, la explicación de la solución, el código comentado, las instrucciones de ejecución, el resultado esperado y el análisis de las características del lenguaje usadas.

## Requisitos

- **Node.js 22.18 o superior.** Desde esa versión, Node ejecuta archivos `.ts` directamente, quitando los tipos al cargarlos.
- **npm**, que viene incluido con Node.js.

Para comprobar la versión instalada:

```bash
node -v
```

## Instalación

```bash
git clone <URL-DEL-REPOSITORIO>
cd <NOMBRE-DEL-REPOSITORIO>
npm install
```

`npm install` instala TypeScript, que se usa solo para **verificar tipos**. Para ejecutar los ejemplos no hace falta compilar nada.

## Ejecución

Desde la raíz del repositorio:

```bash
node Ejemplo1/estadisticas.ts
node Ejemplo2/index.ts
node Ejemplo3/POO.ts
node Ejemplo4/estructuraDatos.ts
node Ejemplo5/algoritmOrdenamiento.ts
node Ejemplo6/unionyEstrechamiento.ts
```

Si se usa la extensión **Code Runner** de Visual Studio Code, hay que configurarla para que ejecute los archivos `.ts` con `node` (en la configuración `code-runner.executorMap`, asignar `"typescript": "node"`).

## Verificación de tipos

Node ejecuta el código sin comprobar los tipos. Para revisarlos con el modo estricto de TypeScript:

```bash
npx tsc -p .
```

Si no aparece ningún mensaje, no hay errores de tipos. La configuración está en `tsconfig.json` (`strict: true`).

## Resultados esperados

Salidas obtenidas al ejecutar los ejemplos con Node.js 22 y TypeScript 7.1.

| Ejemplo | Salida                                                                                                                        |
| ------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 1       | Promedio `2312.5`, mínimo `800`, máximo `4000`                                                                                |
| 2       | Promedio `2175`, más barato `Azúcar`, más caro `Molde de silicona`                                                            |
| 3       | `Molde de silicona: $3200 (stock: 2) \| valor total: 6400` y `Leche: $900 (stock: 10) - vence en 5 días \| valor total: 9000` |
| 4       | `Pedidos en espera: 3` y luego los pedidos 1, 2 y 3 despachados en orden                                                      |
| 5       | `[ 'Sal ($300)', 'Azúcar ($1200)', 'Harina ($1500)' ]`, `Comparaciones: 3`, Harina encontrada y Pan `undefined`               |
| 6       | `Harina: 10 unidades`, `Azúcar: 25 unidades`, `Sal: cantidad inválida`                                                        |

## Estructura del repositorio

```
.
├── Ejemplo1/
├── Ejemplo2/        estadisticas.ts, index.ts, modelo.ts
├── Ejemplo3/
├── Ejemplo4/
├── Ejemplo5/
├── Ejemplo6/
├── package.json
├── tsconfig.json
└── README.md
```

## Convenciones del código

- Los tipos se verifican en modo estricto (`strict: true`).
- Las importaciones de tipos usan `import type`, y los imports llevan la extensión `.ts`, como exige la ejecución directa con Node.
- Se evitan construcciones que Node no puede ejecutar sin compilar (`enum`, propiedades declaradas en el parámetro del constructor); la opción `erasableSyntaxOnly` avisa si se usa alguna.
- Los archivos que no importan ni exportan nada terminan con `export {};` para tratarse como módulos y no compartir nombres entre ejemplos.

## Declaración de uso de inteligencia artificial

Se usó **Claude (Anthropic)** como asistente para proponer la estructura de los ejemplos, sugerir ajustes de estilo y revisar el código. Los ejemplos fueron escritos, ejecutados y verificados por el autor; las salidas de la sección «Resultados esperados» provienen de su ejecución real.

## Referencias

- Microsoft, «TypeScript documentation». <https://www.typescriptlang.org/docs/>
- OpenJS Foundation, «Modules: TypeScript», Node.js Documentation. <https://nodejs.org/api/typescript.html>
- Microsoft, «TSConfig reference». <https://www.typescriptlang.org/tsconfig/>
