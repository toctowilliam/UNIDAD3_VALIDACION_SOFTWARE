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

describe('CarritoCompras - Ciclo 2 (RF-03 y RF-05)', () => {
    let carrito;

    beforeEach(() => {
        carrito = new CarritoCompras();
    });

    it('debe aplicar un descuento válido del 20% sobre el subtotal', () => {
        // Arrange
        carrito.agregarProducto({ id: 1, nombre: 'Monitor', precio: 100, cantidad: 1 });

        // Act
        carrito.aplicarDescuento(20);

        // Assert
        expect(carrito.calcularTotal()).toBe(80);
    });

    it('debe permitir descuentos límite de 0% y 100% sin generar totales negativos', () => {
        // Arrange
        carrito.agregarProducto({ id: 1, nombre: 'Monitor', precio: 100, cantidad: 1 });

        // Act & Assert (0%)
        carrito.aplicarDescuento(0);
        expect(carrito.calcularTotal()).toBe(100);

        // Act & Assert (100%)
        carrito.aplicarDescuento(100);
        expect(carrito.calcularTotal()).toBe(0);
    });

    it('debe lanzar error al agregar un producto con precio negativo', () => {
        // Act & Assert
        expect(() =>
            carrito.agregarProducto({ id: 1, nombre: 'Mouse', precio: -10, cantidad: 1 })
        ).toThrow('El precio no puede ser negativo');
    });

    it('debe lanzar error al agregar un producto con cantidad 0 o negativa', () => {
        // Act & Assert
        expect(() =>
            carrito.agregarProducto({ id: 1, nombre: 'Mouse', precio: 20, cantidad: 0 })
        ).toThrow('La cantidad debe ser mayor que cero');

        expect(() =>
            carrito.agregarProducto({ id: 2, nombre: 'Teclado', precio: 30, cantidad: -2 })
        ).toThrow('La cantidad debe ser mayor que cero');
    });

    it('debe lanzar error al aplicar un descuento menor a 0% o mayor a 100%', () => {
        // Act & Assert
        expect(() => carrito.aplicarDescuento(-5)).toThrow(
            'El descuento debe estar entre 0 y 100'
        );
        expect(() => carrito.aplicarDescuento(120)).toThrow(
            'El descuento debe estar entre 0 y 100'
        );
    });
});

describe('CarritoCompras - Ciclo 3 (RF-04)', () => {
    let carrito;

    beforeEach(() => {
        carrito = new CarritoCompras();
        carrito.agregarProducto({ id: 1, nombre: 'Mouse', precio: 20, cantidad: 2 });
        carrito.agregarProducto({ id: 2, nombre: 'Teclado', precio: 50, cantidad: 1 });
    });

    it('debe actualizar la cantidad de un producto existente y recalcular el total', () => {
        // Act
        carrito.actualizarCantidad(1, 5);

        // Assert
        const mouse = carrito.obtenerProductos().find((p) => p.id === 1);
        expect(mouse.cantidad).toBe(5);
        expect(carrito.calcularTotal()).toBe(150);
    });

    it('debe eliminar un producto del carrito por su ID', () => {
        // Act
        carrito.eliminarProducto(1);

        // Assert
        expect(carrito.obtenerProductos()).toHaveLength(1);
        expect(carrito.calcularTotal()).toBe(50);
    });

    it('debe lanzar error al intentar actualizar un producto que no existe', () => {
        // Act & Assert
        expect(() => carrito.actualizarCantidad(99, 3)).toThrow('Producto no encontrado');
    });

    it('debe lanzar error al actualizar con una cantidad menor o igual a cero', () => {
        // Act & Assert
        expect(() => carrito.actualizarCantidad(1, 0)).toThrow(
            'La cantidad debe ser mayor que cero'
        );
        expect(() => carrito.actualizarCantidad(1, -3)).toThrow(
            'La cantidad debe ser mayor que cero'
        );
    });

    it('debe lanzar error al intentar eliminar un producto que no existe', () => {
        // Act & Assert
        expect(() => carrito.eliminarProducto(99)).toThrow('Producto no encontrado');
    });
});