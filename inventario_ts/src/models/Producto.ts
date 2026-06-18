export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  cantidad: number;
}

export function calcularValorTotal(producto: Producto): number {
  return producto.precio * producto.cantidad;
}
