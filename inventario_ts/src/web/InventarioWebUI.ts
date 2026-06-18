import { calcularValorTotal, Producto } from "../models/Producto";
import { ResultadoOperacion } from "../results/ResultadoOperacion";
import { InventarioService } from "../services/InventarioService";

type Accion =
  | "productos"
  | "agregar"
  | "buscar"
  | "actualizar";

type TipoMensaje = "exito" | "error" | "info" | "vacio";

interface OperacionDashboard {
  accion: Accion;
  titulo: string;
  icono: string;
  descripcion: string;
}

const OPERACIONES: OperacionDashboard[] = [
  {
    accion: "productos",
    titulo: "Mostrar productos",
    icono: "#",
    descripcion: "Consulta todos los productos registrados.",
  },
  {
    accion: "agregar",
    titulo: "Agregar producto",
    icono: "+",
    descripcion: "Registra un producto usando las reglas del inventario.",
  },
  {
    accion: "buscar",
    titulo: "Buscar producto por ID",
    icono: "o",
    descripcion: "Encuentra un producto especifico por su identificador.",
  },
  {
    accion: "actualizar",
    titulo: "Actualizar cantidad",
    icono: "~",
    descripcion: "Cambia la cantidad disponible de un producto.",
  },
];

export class InventarioWebUI {
  private readonly app: HTMLElement;
  private accionActiva: Accion = "productos";

  constructor(private readonly inventario: InventarioService) {
    const app = document.getElementById("app");

    if (app === null) {
      throw new Error("No se encontro el contenedor principal #app.");
    }

    this.app = app;
  }

  iniciar(): void {
    this.renderizarDashboard();
    this.seleccionarAccion("productos");
  }

  private renderizarDashboard(): void {
    this.app.replaceChildren();

    const shell = document.createElement("div");
    shell.className = "dashboard-shell";

    const sidebar = document.createElement("aside");
    sidebar.className = "sidebar";
    sidebar.appendChild(this.crearMarca());
    sidebar.appendChild(this.crearNavegacion());

    const main = document.createElement("main");
    main.className = "main-panel";
    main.innerHTML = `
      <header class="main-header">
        <p class="eyebrow">Panel de operaciones</p>
        <h1 id="operation-title"></h1>
        <p id="operation-description" class="operation-description"></p>
      </header>
      <section id="command-panel" class="command-panel" aria-label="Panel de comando"></section>
      <section id="output-panel" class="output-panel" aria-live="polite"></section>
    `;

    shell.append(sidebar, main);
    this.app.appendChild(shell);
  }

  private crearMarca(): HTMLElement {
    const marca = document.createElement("div");
    marca.className = "brand";
    marca.innerHTML = `
      <span class="brand-mark">INV</span>
      <div>
        <strong>Inventario</strong>
        <small>Productos</small>
      </div>
    `;
    return marca;
  }

  private crearNavegacion(): HTMLElement {
    const navegacion = document.createElement("nav");
    navegacion.className = "sidebar-nav";
    navegacion.setAttribute("aria-label", "Operaciones de inventario");

    OPERACIONES.forEach((operacion) => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "sidebar-button";
      boton.dataset.accion = operacion.accion;
      boton.innerHTML = `
        <span class="sidebar-icon" aria-hidden="true">${operacion.icono}</span>
        <span>${operacion.titulo}</span>
      `;
      boton.addEventListener("click", () => this.seleccionarAccion(operacion.accion));
      navegacion.appendChild(boton);
    });

    return navegacion;
  }

  private seleccionarAccion(accion: Accion): void {
    this.accionActiva = accion;
    const operacion = this.obtenerOperacion(accion);

    this.actualizarSidebar();
    this.obtenerElemento("operation-title").textContent = operacion.titulo;
    this.obtenerElemento("operation-description").textContent = operacion.descripcion;
    this.obtenerElemento("command-panel").replaceChildren();
    this.obtenerElemento("output-panel").replaceChildren();

    switch (accion) {
      case "productos":
        this.mostrarProductos();
        break;
      case "agregar":
        this.renderizarFormularioAgregar();
        break;
      case "buscar":
        this.renderizarFormularioBuscar();
        break;
      case "actualizar":
        this.renderizarFormularioActualizar();
        break;
    }
  }

  private actualizarSidebar(): void {
    const botones = this.app.querySelectorAll<HTMLButtonElement>(".sidebar-button");

    botones.forEach((boton) => {
      const estaActivo = boton.dataset.accion === this.accionActiva;
      boton.classList.toggle("is-active", estaActivo);
      boton.setAttribute("aria-current", estaActivo ? "page" : "false");
    });
  }

  private renderizarFormularioAgregar(): void {
    const formulario = this.crearFormulario(`
      <div class="form-grid form-grid-product">
        ${this.crearCampo("producto-id", "ID", "number", "1")}
        ${this.crearCampo("producto-nombre", "Nombre", "text")}
        ${this.crearCampo("producto-categoria", "Categoria", "text")}
        ${this.crearCampo("producto-precio", "Precio", "number", "0.01")}
        ${this.crearCampo("producto-cantidad", "Cantidad", "number", "1")}
      </div>
    `);

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const id = this.leerEntero("producto-id", "El ID debe ser un numero entero.");
      const cantidad = this.leerEntero("producto-cantidad", "La cantidad debe ser un numero entero.");

      if (!id.exito || id.datos === undefined) {
        this.mostrarErrores(id);
        return;
      }

      if (!cantidad.exito || cantidad.datos === undefined) {
        this.mostrarErrores(cantidad);
        return;
      }

      const producto: Producto = {
        id: id.datos,
        nombre: this.leerTexto("producto-nombre"),
        categoria: this.leerTexto("producto-categoria"),
        precio: this.leerNumero("producto-precio"),
        cantidad: cantidad.datos,
      };

      const resultado = this.inventario.agregarProducto(producto);

      if (!resultado.exito) {
        this.mostrarErrores(resultado);
        return;
      }

      formulario.reset();
      this.mostrarMensaje("Producto agregado correctamente.", "exito");
      this.renderizarProductos([producto]);
    });

    this.mostrarAyuda("Completa los datos y ejecuta la operacion. Las reglas reales se validan desde el servicio.");
  }

  private renderizarFormularioBuscar(): void {
    const formulario = this.crearFormulario(`
      <div class="form-grid form-grid-compact">
        ${this.crearCampo("buscar-id", "ID", "number", "1")}
      </div>
    `);

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const id = this.leerEntero("buscar-id", "El ID debe ser un numero entero.");

      if (!id.exito || id.datos === undefined) {
        this.mostrarErrores(id);
        return;
      }

      const resultado = this.inventario.buscarProductoResultado(id.datos);

      if (!resultado.exito || resultado.datos === undefined) {
        this.mostrarErrores(resultado);
        return;
      }

      this.mostrarMensaje("Producto encontrado.", "exito");
      this.renderizarProductos([resultado.datos]);
    });

    this.mostrarAyuda("Ingresa el ID del producto que deseas consultar.");
  }

  private renderizarFormularioActualizar(): void {
    const formulario = this.crearFormulario(`
      <div class="form-grid form-grid-compact">
        ${this.crearCampo("actualizar-id", "ID", "number", "1")}
        ${this.crearCampo("actualizar-cantidad", "Nueva cantidad", "number", "1")}
      </div>
    `);

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const id = this.leerEntero("actualizar-id", "El ID debe ser un numero entero.");
      const nuevaCantidad = this.leerEntero("actualizar-cantidad", "La cantidad debe ser un numero entero.");

      if (!id.exito || id.datos === undefined) {
        this.mostrarErrores(id);
        return;
      }

      if (!nuevaCantidad.exito || nuevaCantidad.datos === undefined) {
        this.mostrarErrores(nuevaCantidad);
        return;
      }

      const resultado = this.inventario.actualizarCantidad(id.datos, nuevaCantidad.datos);

      if (!resultado.exito || resultado.datos === undefined) {
        this.mostrarErrores(resultado);
        return;
      }

      this.mostrarMensaje("Cantidad actualizada correctamente.", "exito");
      this.renderizarProductos([resultado.datos]);
    });

    this.mostrarAyuda("Actualiza la cantidad disponible sin cambiar los demas datos del producto.");
  }

  private crearFormulario(contenido: string): HTMLFormElement {
    const panel = this.obtenerElemento("command-panel");
    panel.replaceChildren();

    const formulario = document.createElement("form");
    formulario.className = "command-form";
    formulario.innerHTML = `
      ${contenido}
      <div class="form-actions">
        <button type="submit" class="primary-button">Ejecutar</button>
      </div>
    `;

    panel.appendChild(formulario);
    return formulario;
  }

  private crearCampo(id: string, label: string, tipo: "number" | "text", step?: string): string {
    const extra = step === undefined ? "" : ` step="${step}"`;
    return `
      <label class="field" for="${id}">
        <span>${label}</span>
        <input id="${id}" type="${tipo}"${extra} required />
      </label>
    `;
  }

  private mostrarProductos(): void {
    const productos = this.inventario.obtenerProductos();

    if (productos.length === 0) {
      this.mostrarVacio("No hay productos registrados.", "Agrega tu primer producto.");
      return;
    }

    this.mostrarMensaje(`Inventario con ${productos.length} producto(s).`, "info");
    this.renderizarProductos(productos);
  }

  private renderizarProductos(productos: Producto[]): void {
    const output = this.obtenerElemento("output-panel");
    const lista = document.createElement("div");
    lista.className = "product-list";

    productos.forEach((producto) => {
      lista.appendChild(this.crearTarjetaProducto(producto));
    });

    output.appendChild(lista);
  }

  private crearTarjetaProducto(producto: Producto): HTMLElement {
    const tarjeta = document.createElement("article");
    tarjeta.className = "product-card";

    const encabezado = document.createElement("div");
    encabezado.className = "product-card-header";

    const id = document.createElement("span");
    id.className = "product-id";
    id.textContent = `ID ${producto.id.toString().padStart(3, "0")}`;

    const nombre = document.createElement("h2");
    nombre.textContent = producto.nombre;

    encabezado.append(id, nombre);

    const detalle = document.createElement("dl");
    detalle.className = "product-data";
    this.agregarDato(detalle, "Categoria", producto.categoria);
    this.agregarDato(detalle, "Precio", `$${producto.precio.toFixed(2)}`);
    this.agregarDato(detalle, "Cantidad", producto.cantidad.toString());
    this.agregarDato(detalle, "Valor", `$${calcularValorTotal(producto).toFixed(2)}`);

    tarjeta.append(encabezado, detalle);
    return tarjeta;
  }

  private agregarDato(lista: HTMLDListElement, etiqueta: string, valor: string): void {
    const grupo = document.createElement("div");
    grupo.className = "data-pair";

    const termino = document.createElement("dt");
    termino.textContent = etiqueta;

    const descripcion = document.createElement("dd");
    descripcion.textContent = valor;

    grupo.append(termino, descripcion);
    lista.appendChild(grupo);
  }

  private mostrarAyuda(texto: string): void {
    this.mostrarMensaje(texto, "vacio", false);
  }

  private mostrarVacio(titulo: string, sugerencia: string): void {
    const output = this.obtenerElemento("output-panel");
    const estado = document.createElement("section");
    estado.className = "empty-state";

    const encabezado = document.createElement("strong");
    encabezado.textContent = titulo;

    const texto = document.createElement("p");
    texto.textContent = sugerencia;

    estado.append(encabezado, texto);
    output.appendChild(estado);
  }

  private mostrarErrores<T>(resultado: ResultadoOperacion<T>): void {
    const errores = resultado.errores.length > 0
      ? resultado.errores
      : ["No se pudo completar la operacion."];

    const bloque = document.createElement("section");
    bloque.className = "message message-error";

    const titulo = document.createElement("strong");
    titulo.textContent = "No se pudo completar la operacion";

    const lista = document.createElement("ul");
    errores.forEach((error) => {
      const item = document.createElement("li");
      item.textContent = error;
      lista.appendChild(item);
    });

    bloque.append(titulo, lista);
    this.obtenerElemento("output-panel").prepend(bloque);
  }

  private mostrarMensaje(texto: string, tipo: TipoMensaje, limpiarSalida = true): void {
    const output = this.obtenerElemento("output-panel");

    if (limpiarSalida) {
      output.replaceChildren();
    }

    const mensaje = document.createElement("section");
    mensaje.className = `message message-${tipo}`;
    mensaje.textContent = texto;
    output.appendChild(mensaje);
  }

  private leerNumero(id: string): number {
    const input = this.obtenerInput(id);
    const valor = input.value.trim();

    if (valor.length === 0) {
      return Number.NaN;
    }

    return Number(valor);
  }

  private leerEntero(id: string, mensajeError: string): ResultadoOperacion<number> {
    const numero = this.leerNumero(id);

    if (!Number.isInteger(numero)) {
      return { exito: false, errores: [mensajeError] };
    }

    return { exito: true, datos: numero, errores: [] };
  }

  private leerTexto(id: string): string {
    return this.obtenerInput(id).value;
  }

  private obtenerOperacion(accion: Accion): OperacionDashboard {
    const operacion = OPERACIONES.find((item) => item.accion === accion);

    if (operacion === undefined) {
      throw new Error(`Operacion no configurada: ${accion}.`);
    }

    return operacion;
  }

  private obtenerInput(id: string): HTMLInputElement {
    const elemento = document.getElementById(id);

    if (!(elemento instanceof HTMLInputElement)) {
      throw new Error(`No se encontro el input esperado: ${id}.`);
    }

    return elemento;
  }

  private obtenerElemento(id: string): HTMLElement {
    const elemento = document.getElementById(id);

    if (elemento === null) {
      throw new Error(`No se encontro el elemento esperado: ${id}.`);
    }

    return elemento;
  }
}
