# Ejemplo 3: Programación orientada a objetos

**Requerimiento de la pauta:** implementación de un paradigma representativo del lenguaje.

## Propósito

Modelar los productos del almacén con clases, herencia e interfaces. Un producto normal y un producto perecible (con fecha de vencimiento) comparten comportamiento, y el perecible agrega información propia.

## Explicación de la solución

- La `interface Describe` obliga a quien la implemente a tener un método `descripcion()`.
- La clase `Producto` implementa `Describe`. Tiene `nombre`, `precio` y `stock`, el método `valorTotal()` (precio por stock) y `descripcion()`.
- La clase `ProductoPerecible` **hereda** de `Producto` con `extends`, agrega `diasParaVencer` y **redefine** `descripcion()`: llama a `super.descripcion()` y le suma el texto del vencimiento.
- El arreglo `productos: Producto[]` mezcla un producto normal y uno perecible. Al llamar `p.descripcion()` en el ciclo, se ejecuta la versión que corresponde a cada objeto (**polimorfismo**).

## Código

[`POO.ts`](POO.ts)

## Diagrama UML

```mermaid
classDiagram
  class Describe {
    <<interface>>
    +descripcion() string
  }
  class Producto {
    +nombre: string
    +precio: number
    +stock: number
    +valorTotal() number
    +descripcion() string
  }
  class ProductoPerecible {
    +diasParaVencer: number
    +descripcion() string
  }
  Describe <|.. Producto
  Producto <|-- ProductoPerecible
```

## Cómo ejecutarlo

Desde la raíz del repositorio (requisitos en el [README principal](../README.md)):

```bash
node Ejemplo3/POO.ts
```

## Resultado esperado

```
Molde de silicona: $3200 (stock: 2) | valor total: 6400
Leche: $900 (stock: 10) - vence en 5 días | valor total: 9000
```

## Análisis de las características del lenguaje usadas

- **Clases con modificadores de acceso** (`public`) y propiedades con tipo declarado.
- **`implements`:** la clase se compromete a cumplir el contrato de la interfaz; si faltara `descripcion()`, habría un error de compilación.
- **Herencia (`extends`) y `super`:** reutilizan el constructor y los métodos de la clase base.
- **Polimorfismo:** una variable de tipo `Producto` puede contener un `ProductoPerecible`, porque es una subclase.
- **Propiedades declaradas explícitamente:** las propiedades se declaran y se asignan dentro del constructor, en vez de usar la forma abreviada `constructor(public nombre: string)`. La forma abreviada genera código al compilar y Node.js no puede ejecutarla sin compilar.
