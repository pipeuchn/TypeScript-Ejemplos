export {};

interface Item{
    nombre: string;
    cantidad: number | string;
}

function aNumero(valor: number | string): number{
    if(typeof valor === 'string'){
        return parseInt(valor, 10);
    }
    return valor;
}

const entrada: Item[] = [
    {nombre: 'Harina', cantidad: 10},
    {nombre: 'Azúcar', cantidad: '25'},
    {nombre: 'Sal', cantidad: 'abc'},
];

for (const item of entrada){
    const cantidad = aNumero(item.cantidad);
    if (Number.isNaN(cantidad)){
        console.log(`${item.nombre}: cantidad inválida`);
    } else {
        console.log(`${item.nombre}: ${cantidad} unidades`);
    }
}