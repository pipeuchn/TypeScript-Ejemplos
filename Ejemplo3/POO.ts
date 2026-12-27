export {};

interface Describe {
    descripcion(): string;
}

class Producto implements Describe{
        public nombre: string;
        public precio: number;
        public stock: number;
    constructor(nombre:string, precio:number, stock:number) {
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    valorTotal():number{
        return this.precio*this.stock;
    }
    
    descripcion(): string {
        return `${this.nombre}: $${this.precio} (stock: ${this.stock})`;
    }
}

class ProductoPerecible extends Producto{
    public diasParaVencer: number;
    constructor(
        nombre: string,
        precio: number,
        stock: number,
        diasParaVencer: number
    ){
        super(nombre, precio, stock);
        this.diasParaVencer = diasParaVencer;
    }

    descripcion(): string {
        return `${super.descripcion()} - vence en ${this.diasParaVencer} días`;
    }
}

const productos: Producto[] = [
    new Producto('Molde de silicona', 3200, 2 ),
    new ProductoPerecible('Leche', 900, 10, 5),
];

for (const p of productos){
    console.log(p.descripcion(), '| valor total:', p.valorTotal())
}