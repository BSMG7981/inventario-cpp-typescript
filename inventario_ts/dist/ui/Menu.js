"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Menu = void 0;
const Producto_1 = require("../models/Producto");
const Input_1 = require("./Input");
class Menu {
    constructor(inventario) {
        this.inventario = inventario;
        this.input = new Input_1.Input();
    }
    async ejecutar() {
        let salir = false;
        while (!salir) {
            this.mostrarOpciones();
            const opcion = await this.input.leerOpcionMenu("Seleccione una opcion: ", 1, 5);
            switch (opcion) {
                case 1:
                    this.mostrarProductos();
                    break;
                case 2:
                    await this.agregarProducto();
                    break;
                case 3:
                    await this.buscarProductoPorId();
                    break;
                case 4:
                    await this.actualizarCantidad();
                    break;
                case 5:
                    salir = true;
                    console.log("Saliendo del sistema.");
                    break;
            }
            if (!salir) {
                await this.input.pausar();
            }
        }
        this.input.cerrar();
    }
    mostrarOpciones() {
        console.log("\n=== Inventario de Productos ===");
        console.log("1. Mostrar productos");
        console.log("2. Agregar producto");
        console.log("3. Buscar producto por ID");
        console.log("4. Actualizar cantidad");
        console.log("5. Salir");
    }
    mostrarProductos() {
        const productos = this.inventario.obtenerProductos();
        if (productos.length === 0) {
            console.log("No hay productos registrados.");
            return;
        }
        productos.forEach((producto) => this.mostrarProducto(producto, true));
    }
    async agregarProducto() {
        const producto = {
            id: await this.input.leerEnteroNoNegativo("ID: "),
            nombre: await this.input.leerTextoNoVacio("Nombre: "),
            categoria: await this.input.leerTextoNoVacio("Categoria: "),
            precio: await this.input.leerNumeroNoNegativo("Precio: "),
            cantidad: await this.input.leerEnteroNoNegativo("Cantidad: "),
        };
        const resultado = this.inventario.agregarProducto(producto);
        if (!resultado.exito) {
            this.mostrarErrores(resultado);
            return;
        }
        console.log("Producto agregado correctamente.");
        this.mostrarProducto(producto, true);
    }
    async buscarProductoPorId() {
        const id = await this.input.leerEnteroNoNegativo("ID a buscar: ");
        const resultado = this.inventario.buscarProductoResultado(id);
        if (!resultado.exito || resultado.datos === undefined) {
            this.mostrarErrores(resultado);
            return;
        }
        this.mostrarProducto(resultado.datos, true);
    }
    async actualizarCantidad() {
        const id = await this.input.leerEnteroNoNegativo("ID del producto: ");
        const nuevaCantidad = await this.input.leerEnteroNoNegativo("Nueva cantidad: ");
        const resultado = this.inventario.actualizarCantidad(id, nuevaCantidad);
        if (!resultado.exito || resultado.datos === undefined) {
            this.mostrarErrores(resultado);
            return;
        }
        console.log("Cantidad actualizada.");
        this.mostrarProducto(resultado.datos, true);
    }
    mostrarProducto(producto, incluirValor) {
        const descripcion = `ID: ${producto.id}`
            + ` | Nombre: ${producto.nombre}`
            + ` | Categoria: ${producto.categoria}`
            + ` | Precio: $${producto.precio.toFixed(2)}`
            + ` | Cantidad: ${producto.cantidad}`;
        if (incluirValor) {
            console.log(`${descripcion} | Valor: $${(0, Producto_1.calcularValorTotal)(producto).toFixed(2)}`);
            return;
        }
        console.log(descripcion);
    }
    mostrarErrores(resultado) {
        console.log("No se pudo completar la operacion:");
        resultado.errores.forEach((error) => {
            console.log(`* ${error}`);
        });
    }
}
exports.Menu = Menu;
