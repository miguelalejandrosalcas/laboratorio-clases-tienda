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
        let descuento = this.precio - (this.precio * this.porcentaje) / 100;
        return descuento;
    }
    resumen() {
        return `
            Nombre producto:   ${this.nombre}
            Categoria:         ${this.categoria}
            Precio:          $ ${this.precio}
        `;
    }
    tarjeta() {
        return `
            Nombre producto:   ${this.nombre}
            Categoria:         ${this.categoria}
            Precio:          $ ${this.precio}
            (IVA):             19%  
            Precio (IVA):    $ ${this.calcularTotal()}
        `;
    }
}

class ProductoDigital extends Producto {
    constructor(nombre, precio, licencia) {
        super(nombre, precio);
        this.licencia = licencia;
    }
    calcularTotal() {
        super.calcularTotal();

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

export { Producto, ProductoDigital }