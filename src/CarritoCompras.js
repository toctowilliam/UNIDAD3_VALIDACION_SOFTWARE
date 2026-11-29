export class CarritoCompras {
  constructor() {
    this.productos = [];
    this.descuento = 0;
  }

  agregarProducto(producto) {
    if (producto.precio < 0) {
      throw new Error('El precio no puede ser negativo');
    }
    if (producto.cantidad <= 0) {
      throw new Error('La cantidad debe ser mayor que cero');
    }

    const productoExistente = this.productos.find((item) => item.id === producto.id);

    if (productoExistente) {
      productoExistente.cantidad += producto.cantidad;
      return;
    }

    this.productos.push({ ...producto });
  }

  obtenerProductos() {
    return [...this.productos];
  }

  aplicarDescuento(porcentaje) {
    if (porcentaje < 0 || porcentaje > 100) {
      throw new Error('El descuento debe estar entre 0 y 100');
    }
    this.descuento = porcentaje;
  }

  calcularSubtotal() {
    return this.productos.reduce(
      (acumulado, item) => acumulado + item.precio * item.cantidad,
      0
    );
  }

  calcularTotal() {
    const subtotal = this.calcularSubtotal();
    const montoDescuento = subtotal * (this.descuento / 100);
    const total = subtotal - montoDescuento;
    return total < 0 ? 0 : total;
  }
}