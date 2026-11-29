import { describe, it, expect, beforeEach } from 'vitest';
import { CarritoCompras } from '../src/CarritoCompras.js';

describe('CarritoCompras - Ciclo 1 (RF-01 y RF-02)', () => {
    let carrito;

    beforeEach(() => {
        carrito = new CarritoCompras();
    });

    it('debe agregar un producto válido al carrito', () => {
        // Arrange & Act
        carrito.agregarProducto({ id: 1, nombre: 'Mouse', precio: 20, cantidad: 2 });

        // Assert
        expect(carrito.obtenerProductos()).toHaveLength(1);
        expect(carrito.obtenerProductos()[0].cantidad).toBe(2);
    });

    it('debe acumular la cantidad si se agrega un producto con el mismo ID', () => {
        // Arrange
        carrito.agregarProducto({ id: 1, nombre: 'Mouse', precio: 20, cantidad: 2 });

        // Act
        carrito.agregarProducto({ id: 1, nombre: 'Mouse', precio: 20, cantidad: 3 });

        // Assert
        expect(carrito.obtenerProductos()).toHaveLength(1);
        expect(carrito.obtenerProductos()[0].cantidad).toBe(5);
    });

    it('debe calcular correctamente el subtotal y el total con varios productos', () => {
        // Arrange
        carrito.agregarProducto({ id: 1, nombre: 'Mouse', precio: 20, cantidad: 2 });
        carrito.agregarProducto({ id: 2, nombre: 'Teclado', precio: 50, cantidad: 1 });

        // Act
        const subtotal = carrito.calcularSubtotal();
        const total = carrito.calcularTotal();

        // Assert
        expect(subtotal).toBe(90);
        expect(total).toBe(90);
    });

    it('debe devolver 0 en subtotal y total cuando el carrito está vacío', () => {
        // Act & Assert
        expect(carrito.calcularSubtotal()).toBe(0);
        expect(carrito.calcularTotal()).toBe(0);
    });
});