"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const InventarioService_1 = require("./services/InventarioService");
const Menu_1 = require("./ui/Menu");
async function main() {
    const inventario = new InventarioService_1.InventarioService();
    cargarProductosDePrueba(inventario);
    const menu = new Menu_1.Menu(inventario);
    await menu.ejecutar();
}
function cargarProductosDePrueba(inventario) {
    inventario.agregarProducto({ id: 1, nombre: "Laptop", categoria: "Tecnologia", precio: 850.00, cantidad: 5 });
    inventario.agregarProducto({ id: 2, nombre: "Teclado", categoria: "Accesorios", precio: 35.50, cantidad: 20 });
    inventario.agregarProducto({ id: 3, nombre: "Monitor", categoria: "Tecnologia", precio: 220.00, cantidad: 8 });
}
main().catch((error) => {
    console.error("Error al ejecutar el sistema:", error);
});
