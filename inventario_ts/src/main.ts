import { InventarioService } from "./services/InventarioService";
import { Menu } from "./ui/Menu";

async function main(): Promise<void> {
  const inventario = new InventarioService();
  cargarProductosDePrueba(inventario);

  const menu = new Menu(inventario);
  await menu.ejecutar();
}

function cargarProductosDePrueba(inventario: InventarioService): void {
  inventario.agregarProducto({ id: 1, nombre: "Laptop", categoria: "Tecnologia", precio: 850.00, cantidad: 5 });
  inventario.agregarProducto({ id: 2, nombre: "Teclado", categoria: "Accesorios", precio: 35.50, cantidad: 20 });
  inventario.agregarProducto({ id: 3, nombre: "Monitor", categoria: "Tecnologia", precio: 220.00, cantidad: 8 });
}

main().catch((error: unknown) => {
  console.error("Error al ejecutar el sistema:", error);
});
