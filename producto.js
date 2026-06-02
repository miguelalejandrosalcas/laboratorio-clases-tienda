class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }
    calcularTotal() {
        let compraTotal = this.precio + (this.precio * 0.19);
        return compraTotal;
    }
    aplicarDescuento(porcentaje) {
        this.porcentaje = porcentaje;
        let descuento = 0;
        let descuentoFinal;
        if (this.porcentaje > 0) {
            let descuento = (this.precio * this.porcentaje) / 100;
            let descuentoFinal = this.precio - descuento;
            return descuentoFinal;
        }
        else {
            return descuento;
        }
    }
    resumen() {
        return `
            Nombre producto:   ${this.nombre}
            Categoria:         ${this.categoria}
            Precio:          $ ${this.precio}`;
    }
    tarjeta() {
        return `
            ${this.resumen()}
            (IVA):             19%  
            Precio (IVA):    $ ${this.calcularTotal()}
            Descuento:       $ ${this.aplicarDescuento()}
            Total:           $ ${this.calcularTotal() - this.aplicarDescuento()}
        `;
    }
}

class ProductoDigital extends Producto {
    constructor(nombre, precio, licencia) {
        super(nombre, precio);
        this.licencia = licencia;
    }
    calcularTotal() {
        let compraTotal = super.calcularTotal();

        return compraTotal;
    }
    tarjeta() {
        return `
            Nombre producto:   ${this.nombre}
            Tipo de licencia:  ${this.licencia}
            Precio:          $ ${this.precio}
        `;
    }
}

const prod = new ProductoDigital("Tablet", 40000, "tech")
console.log(prod.calcularTotal())
const prod1 = new Producto("Barra de sonido", 3000000, "Tech")
console.log(prod1.aplicarDescuento(20))
console.log(prod1.tarjeta())

export { Producto, ProductoDigital }