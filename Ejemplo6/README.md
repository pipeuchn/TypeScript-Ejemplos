# Ejemplo 6: Tipos unión y estrechamiento de tipos

**Requerimiento de la pauta:** resolución de un problema que aproveche una característica distintiva del lenguaje.

## Propósito

En el almacén, una cantidad puede llegar como número o como texto (por ejemplo, desde un formulario). El ejemplo modela esa situación con un **tipo unión** y la resuelve con **estrechamiento de tipos**, dos características propias del sistema de tipos de TypeScript.

## Explicación de la solución

- La `interface Item` declara `cantidad: number | string`: puede ser un número **o** un texto.
- La función `aNumero` recibe ese valor y lo convierte a número. Si `typeof valor === 'string'`, usa `parseInt`; si no, devuelve el valor tal cual.
- El programa recorre una lista con tres ítems: una cantidad numérica (`10`), una en texto convertible (`'25'`) y una en texto no válido (`'abc'`). Si el resultado es `NaN` (`Number.isNaN`), informa que la cantidad es inválida.

## Código

[`unionyEstrechamiento.ts`](unionyEstrechamiento.ts)

## Cómo ejecutarlo

Desde la raíz del repositorio (requisitos en el [README principal](../README.md)):

```bash
node Ejemplo6/unionyEstrechamiento.ts
```

## Resultado esperado

```
Harina: 10 unidades
Azúcar: 25 unidades
Sal: cantidad inválida
```

## Análisis de las características del lenguaje usadas

- **Tipo unión (`number | string`):** el compilador solo permite usar sobre el valor las operaciones comunes a ambos tipos. Por ejemplo, llamar `item.cantidad.toFixed()` dentro del ciclo produciría un error de compilación, porque `toFixed` existe en `number` pero no en `string`. En JavaScript puro, ese error aparecería recién al ejecutar con el valor `'25'`.
- **Estrechamiento (*narrowing*):** dentro del `if (typeof valor === 'string')`, TypeScript sabe que `valor` es `string`; fuera de él, sabe que es `number`. El compilador analiza el flujo del código y reduce el tipo automáticamente.
- **Retorno `number` garantizado:** gracias al estrechamiento, ambas ramas devuelven un número y el tipo de retorno declarado se cumple.
- **Limitación:** `parseInt('25abc')` devuelve `25` e ignora el resto del texto. Para validaciones estrictas habría que comprobar el formato completo, por ejemplo con `Number()` en vez de `parseInt`.
