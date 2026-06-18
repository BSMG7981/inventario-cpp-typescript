import { InventarioService } from "../services/InventarioService";
import { InventarioWebUI } from "./InventarioWebUI";
// @ts-ignore: ignore missing type declarations for CSS import
import "./styles.css";

const inventario = new InventarioService();

inventario.agregarProducto({ id: 1, nombre: "Laptop", categoria: "Tecnologia", precio: 850, cantidad: 5 });
inventario.agregarProducto({ id: 2, nombre: "Teclado", categoria: "Accesorios", precio: 45, cantidad: 12 });
inventario.agregarProducto({ id: 3, nombre: "Monitor", categoria: "Pantallas", precio: 220, cantidad: 3 });

const interfaz = new InventarioWebUI(inventario);
interfaz.iniciar();
