export class CarritoCompras {
  constructor() {
    this.productos = [];
  }

  agregarProducto(producto) {
    const existente = this.productos.find((p) => p.id === producto.id);
    if (existente) {
      existente.cantidad += producto.cantidad;
    } else {
      this.productos.push({ ...producto });
    }
  }

  obtenerProductos() {
    return this.productos;
  }

  calcularSubtotal() {
    let subtotal = 0;
    for (const p of this.productos) {
      subtotal += p.precio * p.cantidad;
    }
    return subtotal;
  }

  calcularTotal() {
    return this.calcularSubtotal();
  }
}