export {};

interface Producto{
    nombre:string;
    precio: number;
}

function ordenarPorPrecio(productos: Producto[]){
    const lista = [...productos];
    let comparaciones = 0;
    for(let i = 0; i < lista.length - 1; i++){
        for(let j = 0; j < lista.length - 1 - i; j++){
            comparaciones++;
            if (lista[j].precio > lista[j + 1].precio){
                const aux = lista[j];
                lista[j] = lista[j + 1]
                lista[j + 1] = aux;
            }
        }
    }
    return {ordenados: lista, comparaciones};
}

function buscarPorNombre(productos: Producto[], nombre: string): Producto | undefined {
    for(const p of productos){
        if(p.nombre === nombre) return p;
    }
    return undefined;
}

const inventario: Producto[] = [
    {nombre: 'Harina', precio: 1500 },
    {nombre: 'Azúcar', precio: 1200 },
    {nombre: 'Sal', precio: 300 },
];

const{ordenados, comparaciones} = ordenarPorPrecio(inventario);
console.log(ordenados.map(p => `${p.nombre} ($${p.precio})` ));
console.log('Comparaciones: ', comparaciones);
console.log('Buscar Harina:', buscarPorNombre(inventario, 'Harina'));
console.log('Buscar Pan:', buscarPorNombre(inventario, 'Pan'));