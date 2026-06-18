"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventarioService = void 0;
const ProductoValidator_1 = require("../validation/ProductoValidator");
class InventarioService {
    constructor() {
        this.productos = [];
    }
    agregarProducto(producto) {
        const errores = (0, ProductoValidator_1.validarProducto)(producto);
        if (this.buscarProductoPorId(producto.id) !== undefined) {
            errores.push("El ID ya existe.");
        }
        if (errores.length > 0) {
            return { exito: false, errores };
        }
        this.productos.push(producto);
        return { exito: true, datos: producto, errores: [] };
    }
    buscarProductoPorId(id) {
        return this.productos.find((producto) => producto.id === id);
    }
    buscarProductoResultado(id) {
        const errores = (0, ProductoValidator_1.validarId)(id);
        if (errores.length > 0) {
            return { exito: false, errores };
        }
        const producto = this.buscarProductoPorId(id);
        if (producto === undefined) {
            return { exito: false, errores: ["No existe un producto con ese ID."] };
        }
        return { exito: true, datos: producto, errores: [] };
    }
    actualizarCantidad(id, nuevaCantidad) {
        const errores = [
            ...(0, ProductoValidator_1.validarId)(id),
            ...(0, ProductoValidator_1.validarCantidad)(nuevaCantidad),
        ];
        if (errores.length > 0) {
            return { exito: false, errores };
        }
        const producto = this.buscarProductoPorId(id);
        if (producto === undefined) {
            return { exito: false, errores: ["No existe un producto con ese ID."] };
        }
        producto.cantidad = nuevaCantidad;
        return { exito: true, datos: producto, errores: [] };
    }
    obtenerProductos() {
        return [...this.productos];
    }
}
exports.InventarioService = InventarioService;
