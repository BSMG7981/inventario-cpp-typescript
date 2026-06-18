# Inventario de Productos en TypeScript

Proyecto para comparar una implementacion modular en TypeScript con una version equivalente en C++. Incluye una interfaz por consola y una interfaz web que reutilizan la misma logica del inventario.

## Arquitectura

- `src/models/Producto.ts`: estructura del producto.
- `src/validation/ProductoValidator.ts`: valida reglas del producto y campos como ID y cantidad.
- `src/results/ResultadoOperacion.ts`: define una estructura comun para respuestas exitosas o con errores.
- `src/services/InventarioService.ts`: contiene la logica reutilizable del inventario, sin consola ni lectura de datos.
- `src/ui/Input.ts`: centraliza la lectura por consola y repite preguntas cuando la entrada es invalida.
- `src/ui/Menu.ts`: muestra opciones, pide datos y presenta resultados al usuario en consola.
- `src/web/InventarioWebUI.ts`: renderiza el dashboard web, conecta el sidebar y las operaciones con `InventarioService`.
- `src/web/main-web.ts`: inicia la version web y carga datos de prueba.
- `src/web/styles.css`: estilos de la interfaz web.
- `src/main.ts`: inicia el programa, carga datos de prueba y ejecuta el menu.
- `index.html`: documento principal de la interfaz web.

Esta separacion permite cambiar la presentacion sin reescribir la logica del inventario. La consola y la web reutilizan `InventarioService`, `ProductoValidator` y `ResultadoOperacion`.

## Interfaz por consola

La version por consola conserva solo las operaciones basicas: mostrar productos, agregar producto, buscar producto por ID, actualizar cantidad y salir.

```bash
npm run dev
```

Tambien puede compilarse y ejecutarse desde `dist/`:

```bash
npm install
npm run build
npm start
```

## Interfaz web

La interfaz web usa un dashboard minimalista con sidebar izquierdo. Permite mostrar productos, agregar producto, buscar producto por ID y actualizar cantidad usando la misma logica del inventario.

```bash
npm run dev:web
```

Para generar y previsualizar la version web:

```bash
npm run build:web
npm run preview:web
```

## Funciones principales

- `agregarProducto(producto)`
- `buscarProductoPorId(id)`
- `buscarProductoResultado(id)`
- `actualizarCantidad(id, nuevaCantidad)`
- `obtenerProductos()`
