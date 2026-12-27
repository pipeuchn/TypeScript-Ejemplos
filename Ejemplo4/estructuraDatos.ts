export {};

class Cola<T> {
    private elementos: T[]=[];

    agregaraCola(elemento: T):void {
        this.elementos.push(elemento);
    }

    quitardeCola(): T | undefined{
        return this.elementos.shift();
    }

    estaVacia(): boolean {
        return this.elementos.length === 0;
    }

    get tamano(): number {
        return this.elementos.length;
    }
}

interface Pedido{
    id: number;
    producto: string;
    cantidad: number;
}

const pedidos = new Cola<Pedido>();
pedidos.agregaraCola({ id: 1, producto: 'Harina', cantidad: 5 });
pedidos.agregaraCola({ id: 2, producto: 'Azúcar', cantidad: 3 });
pedidos.agregaraCola({ id: 3, producto: 'Sal', cantidad: 10 });

console.log('Pedidos en espera: ', pedidos.tamano);
while (!pedidos.estaVacia()){
    const pedido = pedidos.quitardeCola();
    if(pedido){
        console.log(`Despachando pedido ${pedido.id}: ${pedido.cantidad} x ${pedido.producto}`);
    }
}