export class CarritoCompras {
  constructor() {
    this.productos = [];
    this.descuento = 0;
  }

  validarCantidad(cantidad) {
    if (cantidad <= 0) {
      throw new Error('La cantidad debe ser mayor que cero');
    }
  }

  validarProducto(producto) {
    if (producto.precio < 0) {
      throw new Error('El precio no puede ser negativo');
    }
    this.validarCantidad(producto.cantidad);
  }

  validarDescuento(porcentaje) {
    if (porcentaje < 0 || porcentaje > 100) {
      throw new Error('El descuento debe estar entre 0 y 100');
    }
  }

  buscarProductoPorId(id) {
    return this.productos.find((item) => item.id === id);
  }

  agregarProducto(producto) {
    this.validarProducto(producto);

    const productoExistente = this.buscarProductoPorId(producto.id);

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
    this.validarCantidad(nuevaCantidad);

    const productoExistente = this.buscarProductoPorId(id);

    if (!productoExistente) {
      throw new Error('Producto no encontrado');
    }

    productoExistente.cantidad = nuevaCantidad;
  }

  eliminarProducto(id) {
    const productoExistente = this.buscarProductoPorId(id);

    if (!productoExistente) {
      throw new Error('Producto no encontrado');
    }

    this.productos = this.productos.filter((item) => item.id !== id);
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