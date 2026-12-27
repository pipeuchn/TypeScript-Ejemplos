import type { Producto } from "./modelo.ts";    
import { masBarato, masCaro, promedio } from "./estadisticas.ts";

const inventario: Producto[] = [
    {nombre: 'Harina', precio: 1500, categoria: 'Insumos'},
    {nombre: 'Azúcar', precio: 1200, categoria: 'Insumos'},
    {nombre: 'Molde de silicona', precio: 3200, categoria: 'Utensilios' },
    {nombre: 'Mantequilla', precio: 2800, categoria: 'Insumos' },
];

console.log('Promedio: ', promedio(inventario));
console.log('Más barato: ', masBarato(inventario).nombre);
console.log('Más caro: ', masCaro(inventario).nombre);