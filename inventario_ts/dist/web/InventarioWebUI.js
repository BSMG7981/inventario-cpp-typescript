"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventarioWebUI = void 0;
const Producto_1 = require("../models/Producto");
class InventarioWebUI {
    constructor(inventario) {
        this.inventario = inventario;
        this.formularioProducto = this.obtenerElemento("producto-form", HTMLFormElement);
        this.cuerpoTabla = this.obtenerElemento("productos-body", HTMLTableSectionElement);
        this.mensajes = this.obtenerElemento("mensajes", HTMLDivElement);
        this.idProductoInput = this.obtenerElemento("producto-id", HTMLInputElement);
        this.nombreInput = this.obtenerElemento("producto-nombre", HTMLInputElement);
        this.categoriaInput = this.obtenerElemento("producto-categoria", HTMLInputElement);
        this.precioInput = this.obtenerElemento("producto-precio", HTMLInputElement);
        this.cantidadInput = this.obtenerElemento("producto-cantidad", HTMLInputElement);
        this.buscarIdInput = this.obtenerElemento("buscar-id", HTMLInputElement);
        this.actualizarIdInput = this.obtenerElemento("actualizar-id", HTMLInputElement);
        this.nuevaCantidadInput = this.obtenerElemento("actualizar-cantidad", HTMLInputElement);
        this.limiteStockInput = this.obtenerElemento("limite-stock", HTMLInputElement);
    }
    iniciar() {
        this.formularioProducto.addEventListener("submit", (evento) => this.agregarProducto(evento));
        this.obtenerElemento("btn-valor-total", HTMLButtonElement)
            .addEventListener("click", () => this.mostrarValorInventario());
        this.obtenerElemento("btn-buscar", HTMLButtonElement)
            .addEventListener("click", () => this.buscarProductoPorId());
        this.obtenerElemento("btn-actualizar", HTMLButtonElement)
            .addEventListener("click", () => this.actualizarCantidad());
        this.obtenerElemento("btn-bajo-stock", HTMLButtonElement)
            .addEventListener("click", () => this.mostrarProductosBajoStock());
        this.obtenerElemento("btn-mas-caro", HTMLButtonElement)
            .addEventListener("click", () => this.mostrarProductoMasCaro());
        this.obtenerElemento("btn-mayor-valor", HTMLButtonElement)
            .addEventListener("click", () => this.mostrarProductoMayorValor());
        this.obtenerElemento("btn-limpiar", HTMLButtonElement)
            .addEventListener("click", () => this.limpiarMensajes());
        this.renderizarTabla();
        this.mostrarMensaje("Inventario web listo.", "info");
    }
    agregarProducto(evento) {
        evento.preventDefault();
        const producto = {
            id: this.leerNumero(this.idProductoInput),
            nombre: this.nombreInput.value,
            categoria: this.categoriaInput.value,
            precio: this.leerNumero(this.precioInput),
            cantidad: this.leerNumero(this.cantidadInput),
        };
        const resultado = this.inventario.agregarProducto(producto);
        if (!resultado.exito) {
            this.mostrarErrores(resultado);
            return;
        }
        this.formularioProducto.reset();
        this.renderizarTabla();
        this.mostrarMensaje("Producto agregado correctamente.", "exito");
    }
    mostrarValorInventario() {
        const total = this.inventario.calcularValorInventario();
        this.mostrarMensaje(`Valor total del inventario: $${total.toFixed(2)}.`, "info");
    }
    buscarProductoPorId() {
        const id = this.leerNumero(this.buscarIdInput);
        const resultado = this.inventario.buscarProductoResultado(id);
        if (!resultado.exito || resultado.datos === undefined) {
            this.mostrarErrores(resultado);
            return;
        }
        this.mostrarMensaje(`Producto encontrado: ${this.formatearProducto(resultado.datos)}.`, "exito");
    }
    actualizarCantidad() {
        const id = this.leerNumero(this.actualizarIdInput);
        const nuevaCantidad = this.leerNumero(this.nuevaCantidadInput);
        const resultado = this.inventario.actualizarCantidad(id, nuevaCantidad);
        if (!resultado.exito || resultado.datos === undefined) {
            this.mostrarErrores(resultado);
            return;
        }
        this.renderizarTabla();
        this.mostrarMensaje(`Cantidad actualizada: ${this.formatearProducto(resultado.datos)}.`, "exito");
    }
    mostrarProductosBajoStock() {
        const limite = this.leerNumero(this.limiteStockInput);
        const resultado = this.inventario.obtenerProductosBajoStock(limite);
        if (!resultado.exito || resultado.datos === undefined) {
            this.mostrarErrores(resultado);
            return;
        }
        if (resultado.datos.length === 0) {
            this.mostrarMensaje("No hay productos bajo ese limite de stock.", "info");
            return;
        }
        this.mostrarListaProductos("Productos con bajo stock", resultado.datos);
    }
    mostrarProductoMasCaro() {
        const resultado = this.inventario.obtenerProductoMasCaro();
        if (!resultado.exito || resultado.datos === undefined) {
            this.mostrarErrores(resultado);
            return;
        }
        this.mostrarMensaje(`Producto mas caro: ${this.formatearProducto(resultado.datos)}.`, "info");
    }
    mostrarProductoMayorValor() {
        const resultado = this.inventario.obtenerProductoMayorValor();
        if (!resultado.exito || resultado.datos === undefined) {
            this.mostrarErrores(resultado);
            return;
        }
        this.mostrarMensaje(`Producto con mayor valor acumulado: ${this.formatearProducto(resultado.datos)}.`, "info");
    }
    renderizarTabla() {
        this.cuerpoTabla.replaceChildren();
        const productos = this.inventario.obtenerProductos();
        if (productos.length === 0) {
            const fila = document.createElement("tr");
            const celda = document.createElement("td");
            celda.colSpan = 6;
            celda.textContent = "No hay productos registrados.";
            celda.className = "empty-cell";
            fila.appendChild(celda);
            this.cuerpoTabla.appendChild(fila);
            return;
        }
        productos.forEach((producto) => {
            const fila = document.createElement("tr");
            [
                producto.id.toString(),
                producto.nombre,
                producto.categoria,
                `$${producto.precio.toFixed(2)}`,
                producto.cantidad.toString(),
                `$${(0, Producto_1.calcularValorTotal)(producto).toFixed(2)}`,
            ].forEach((texto) => {
                const celda = document.createElement("td");
                celda.textContent = texto;
                fila.appendChild(celda);
            });
            this.cuerpoTabla.appendChild(fila);
        });
    }
    mostrarListaProductos(titulo, productos) {
        const detalles = productos.map((producto) => this.formatearProducto(producto)).join(" | ");
        this.mostrarMensaje(`${titulo}: ${detalles}.`, "info");
    }
    mostrarErrores(resultado) {
        const errores = resultado.errores.length > 0
            ? resultado.errores
            : ["No se pudo completar la operacion."];
        this.mostrarMensaje(errores.join(" "), "error");
    }
    mostrarMensaje(texto, tipo) {
        const mensaje = document.createElement("p");
        mensaje.className = `message message-${tipo}`;
        mensaje.textContent = texto;
        this.mensajes.prepend(mensaje);
    }
    limpiarMensajes() {
        this.mensajes.replaceChildren();
    }
    formatearProducto(producto) {
        return `${producto.nombre} (ID ${producto.id}, ${producto.cantidad} unidades, valor $${(0, Producto_1.calcularValorTotal)(producto).toFixed(2)})`;
    }
    leerNumero(input) {
        const valor = input.value.trim();
        if (valor.length === 0) {
            return Number.NaN;
        }
        return Number(valor);
    }
    obtenerElemento(id, constructorElemento) {
        const elemento = document.getElementById(id);
        if (!(elemento instanceof constructorElemento)) {
            throw new Error(`No se encontro el elemento HTML esperado: ${id}.`);
        }
        return elemento;
    }
}
exports.InventarioWebUI = InventarioWebUI;
