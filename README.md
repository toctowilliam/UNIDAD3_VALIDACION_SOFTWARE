# Carrito de Compras con TDD (Vitest y GitHub Actions)

Proyecto de la Unidad 3 (Verificación y Validación de Software) orientado a implementar un carrito de compras en JavaScript aplicando Desarrollo Dirigido por Pruebas (TDD) y el ciclo Rojo–Verde–Refactor.

## Estructura del proyecto

- `src/`: código fuente de la clase `CarritoCompras`.
- `tests/`: pruebas unitarias con Vitest.
- `.github/workflows/`: flujo de integración continua con GitHub Actions.

## Requisitos previos

- Node.js (versión 18 o superior)
- npm

## Instalación y ejecución desde cero

1. Clonar el repositorio:
   ```bash
   git clone <URL-DEL-REPOSITORIO>
   cd carrito-tdd
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Ejecutar las pruebas unitarias:
   ```bash
   npm test
   ```

4. Generar el reporte de cobertura:
   ```bash
   npm run coverage
   ```
