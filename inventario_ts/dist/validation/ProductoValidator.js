"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validarProducto = validarProducto;
exports.validarId = validarId;
exports.validarCantidad = validarCantidad;
function validarProducto(producto) {
    return [
        ...validarId(producto.id),
        ...validarNombre(producto.nombre),
        ...validarCategoria(producto.categoria),
        ...validarPrecio(producto.precio),
        ...validarCantidad(producto.cantidad),
    ];
}
function validarId(id) {
    const errores = [];
    if (!Number.isInteger(id)) {
        errores.push("El ID debe ser un numero entero.");
    }
    if (id < 0) {
        errores.push("El ID no puede ser negativo.");
    }
    return errores;
}
function validarCantidad(cantidad) {
    const errores = [];
    if (!Number.isInteger(cantidad)) {
        errores.push("La cantidad debe ser un numero entero.");
    }
    if (cantidad < 0) {
        errores.push("La cantidad no puede ser negativa.");
    }
    return errores;
}
function validarNombre(nombre) {
    if (nombre.trim().length === 0) {
        return ["El nombre no puede estar vacio."];
    }
    return [];
}
function validarCategoria(categoria) {
    if (categoria.trim().length === 0) {
        return ["La categoria no puede estar vacia."];
    }
    return [];
}
function validarPrecio(precio) {
    if (!Number.isFinite(precio)) {
        return ["El precio debe ser un numero valido."];
    }
    if (precio < 0) {
        return ["El precio no puede ser negativo."];
    }
    return [];
}
