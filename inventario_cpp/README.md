# Inventario de Productos en C++

Proyecto de consola para comparar una implementacion orientada a objetos en C++ con una version equivalente en TypeScript.

## Estructura

- `include/Producto.h`: modelo del producto.
- `include/Inventario.h`: contrato de la logica del inventario.
- `include/Menu.h`: contrato de la interfaz de consola.
- `src/Producto.cpp`: implementacion del modelo.
- `src/Inventario.cpp`: reglas y operaciones del inventario.
- `src/Menu.cpp`: lectura y salida por consola.
- `src/main.cpp`: punto de entrada.

## Compilar y ejecutar

```bash
make
./inventario
```

Tambien puede ejecutarse con:

```bash
make run
```

## Funciones principales

- `agregarProducto(producto)`
- `buscarProductoPorId(id)`
- `actualizarCantidad(id, nuevaCantidad)`
- `obtenerProductos()`

## Opciones del menu

- Mostrar productos
- Agregar producto
- Buscar producto por ID
- Actualizar cantidad
- Salir
