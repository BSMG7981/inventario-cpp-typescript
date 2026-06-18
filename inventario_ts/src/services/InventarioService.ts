import { Producto } from "../models/Producto";
import { ResultadoOperacion } from "../results/ResultadoOperacion";
import { validarCantidad, validarId, validarProducto } from "../validation/ProductoValidator";

export class InventarioService {
  private readonly productos: Producto[] = [];

  agregarProducto(producto: Producto): ResultadoOperacion<Producto> {
    const errores = validarProducto(producto);

    if (this.buscarProductoPorId(producto.id) !== undefined) {
      errores.push("El ID ya existe.");
    }

    if (errores.length > 0) {
      return { exito: false, errores };
    }

    this.productos.push(producto);
    return { exito: true, datos: producto, errores: [] };
  }

  buscarProductoPorId(id: number): Producto | undefined {
    return this.productos.find((producto) => producto.id === id);
  }

  buscarProductoResultado(id: number): ResultadoOperacion<Producto> {
    const errores = validarId(id);

    if (errores.length > 0) {
      return { exito: false, errores };
    }

    const producto = this.buscarProductoPorId(id);
    if (producto === undefined) {
      return { exito: false, errores: ["No existe un producto con ese ID."] };
    }

    return { exito: true, datos: producto, errores: [] };
  }

  actualizarCantidad(id: number, nuevaCantidad: number): ResultadoOperacion<Producto> {
    const errores = [
      ...validarId(id),
      ...validarCantidad(nuevaCantidad),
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

  obtenerProductos(): Producto[] {
    return [...this.productos];
  }
}
