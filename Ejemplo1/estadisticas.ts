export {};

let precios: number[] = [1500, 2000, 2500, 3000, 3500, 1200, 800, 4000];

function promedio(precios: number[]): number {
    let suma= 0;
    for (const precio of precios) {
        suma += precio;
    }
    return suma / precios.length;
}

const minimo = (precios: number[]): number => Math.min(...precios);
const maximo = (precios: number[]): number => Math.max(...precios);


console.log("Calculadora de estadísticas de precios");
if (precios.length === 0) {
    console.log("No hay precios disponibles para calcular estadísticas.");
} else {
    console.log("Lista de precios:", precios);
    console.log("Promedio de precios:", promedio(precios));
    console.log("Precio mínimo:", minimo(precios));
    console.log("Precio máximo:", maximo(precios));
}
