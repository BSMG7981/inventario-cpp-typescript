import { Producto } from "../models/Producto";

export function validarProducto(producto: Producto): string[] {
  return [
    ...validarId(producto.id),
    ...validarNombre(producto.nombre),
    ...validarCategoria(producto.categoria),
    ...validarPrecio(producto.precio),
    ...validarCantidad(producto.cantidad),
  ];
}

export function validarId(id: number): string[] {
  const errores: string[] = [];

  if (!Number.isInteger(id)) {
    errores.push("El ID debe ser un numero entero.");
  }

  if (id < 0) {
    errores.push("El ID no puede ser negativo.");
  }

  return errores;
}

export function validarCantidad(cantidad: number): string[] {
  const errores: string[] = [];

  if (!Number.isInteger(cantidad)) {
    errores.push("La cantidad debe ser un numero entero.");
  }

  if (cantidad < 0) {
    errores.push("La cantidad no puede ser negativa.");
  }

  return errores;
}

function validarNombre(nombre: string): string[] {
  if (nombre.trim().length === 0) {
    return ["El nombre no puede estar vacio."];
  }

  return [];
}

function validarCategoria(categoria: string): string[] {
  if (categoria.trim().length === 0) {
    return ["La categoria no puede estar vacia."];
  }

  return [];
}

function validarPrecio(precio: number): string[] {
  if (!Number.isFinite(precio)) {
    return ["El precio debe ser un numero valido."];
  }

  if (precio < 0) {
    return ["El precio no puede ser negativo."];
  }

  return [];
}
