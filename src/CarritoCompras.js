export class CarritoCompras {
  constructor() {
    this.productos = [];
    this.descuento = 0;
  }

  validarProducto(producto) {
    if (producto.precio < 0) {
      throw new Error('El precio no puede ser negativo');
    }
    if (producto.cantidad <= 0) {
      throw new Error('La cantidad debe ser mayor que cero');
    }
  }

  validarDescuento(porcentaje) {
    if (porcentaje < 0 || porcentaje > 100) {
      throw new Error('El descuento debe estar entre 0 y 100');
    }
  }

  agregarProducto(producto) {
    this.validarProducto(producto);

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
    this.validarDescuento(porcentaje);
    this.descuento = porcentaje;
  }

  actualizarCantidad(id, nuevaCantidad) {
    if (nuevaCantidad <= 0) {
      throw new Error('La cantidad debe ser mayor que cero');
    }

    const productoExistente = this.productos.find((item) => item.id === id);

    if (!productoExistente) {
      throw new Error('Producto no encontrado');
    }

    productoExistente.cantidad = nuevaCantidad;
  }

  eliminarProducto(id) {
    const indice = this.productos.findIndex((item) => item.id === id);

    if (indice === -1) {
      throw new Error('Producto no encontrado');
    }

    this.productos.splice(indice, 1);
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
    return Math.max(0, subtotal - montoDescuento);
  }
}