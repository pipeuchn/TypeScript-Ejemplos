import type {Producto} from './modelo.ts';

export function promedio(productos: Producto[]): number {
    let suma = 0;
    for (const producto of productos) {
        suma += producto.precio;
    }
    return suma / productos.length;
}

export const masBarato = (productos: Producto[]): Producto => {
    let barato = productos[0];

    for (const actual of productos) {
        if (actual.precio < barato.precio) {
            barato = actual;
        }
    }
    return barato;  
}

export const masCaro = (productos: Producto[]): Producto => {
    let caro = productos[0];

    for (const actual of productos) {
        if (actual.precio > caro.precio) {
            caro = actual;
        }
    }
    return caro;  
}
