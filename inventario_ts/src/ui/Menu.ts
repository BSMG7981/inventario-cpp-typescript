import { calcularValorTotal, Producto } from "../models/Producto";
import { ResultadoOperacion } from "../results/ResultadoOperacion";
import { InventarioService } from "../services/InventarioService";
import { Input } from "./Input";

export class Menu {
  private readonly input: Input;

  constructor(private readonly inventario: InventarioService) {
    this.input = new Input();
  }

  async ejecutar(): Promise<void> {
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

  private mostrarOpciones(): void {
    console.log("\n=== Inventario de Productos ===");
    console.log("1. Mostrar productos");
    console.log("2. Agregar producto");
    console.log("3. Buscar producto por ID");
    console.log("4. Actualizar cantidad");
    console.log("5. Salir");
  }

  private mostrarProductos(): void {
    const productos = this.inventario.obtenerProductos();

    if (productos.length === 0) {
      console.log("No hay productos registrados.");
      return;
    }

    productos.forEach((producto) => this.mostrarProducto(producto, true));
  }

  private async agregarProducto(): Promise<void> {
    const producto: Producto = {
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

  private async buscarProductoPorId(): Promise<void> {
    const id = await this.input.leerEnteroNoNegativo("ID a buscar: ");
    const resultado = this.inventario.buscarProductoResultado(id);

    if (!resultado.exito || resultado.datos === undefined) {
      this.mostrarErrores(resultado);
      return;
    }

    this.mostrarProducto(resultado.datos, true);
  }

  private async actualizarCantidad(): Promise<void> {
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

  private mostrarProducto(producto: Producto, incluirValor: boolean): void {
    const descripcion = `ID: ${producto.id}`
      + ` | Nombre: ${producto.nombre}`
      + ` | Categoria: ${producto.categoria}`
      + ` | Precio: $${producto.precio.toFixed(2)}`
      + ` | Cantidad: ${producto.cantidad}`;

    if (incluirValor) {
      console.log(`${descripcion} | Valor: $${calcularValorTotal(producto).toFixed(2)}`);
      return;
    }

    console.log(descripcion);
  }

  private mostrarErrores<T>(resultado: ResultadoOperacion<T>): void {
    console.log("No se pudo completar la operacion:");
    resultado.errores.forEach((error) => {
      console.log(`* ${error}`);
    });
  }
}
