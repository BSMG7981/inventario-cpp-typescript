#include "Menu.h"

#include <iomanip>
#include <iostream>
#include <limits>

Menu::Menu(Inventario& inventario) : inventario(inventario) {}

void Menu::ejecutar() {
    cargarDatosDePrueba();

    int opcion = 0;
    do {
        mostrarOpciones();
        std::cout << "Seleccione una opcion: ";

        if (!(std::cin >> opcion)) {
            limpiarEntrada();
            std::cout << "Entrada invalida.\n";
            continue;
        }

        switch (opcion) {
            case 1:
                listarProductos();
                break;
            case 2:
                agregarProducto();
                break;
            case 3:
                buscarProductoPorId();
                break;
            case 4:
                actualizarCantidad();
                break;
            case 5:
                std::cout << "Saliendo del sistema.\n";
                break;
            default:
                std::cout << "Opcion no valida.\n";
                break;
        }
    } while (opcion != 5);
}

void Menu::cargarDatosDePrueba() {
    inventario.agregarProducto(Producto(1, "Laptop", "Tecnologia", 850.00, 5));
    inventario.agregarProducto(Producto(2, "Teclado", "Accesorios", 35.50, 20));
    inventario.agregarProducto(Producto(3, "Monitor", "Tecnologia", 220.00, 8));
}

void Menu::mostrarOpciones() const {
    std::cout << "\n=== Inventario de Productos ===\n"
              << "1. Mostrar productos\n"
              << "2. Agregar producto\n"
              << "3. Buscar producto por ID\n"
              << "4. Actualizar cantidad\n"
              << "5. Salir\n";
}

void Menu::listarProductos() const {
    const std::vector<Producto>& productos = inventario.obtenerProductos();
    if (productos.empty()) {
        std::cout << "No hay productos registrados.\n";
        return;
    }

    std::cout << std::fixed << std::setprecision(2);
    for (const Producto& producto : productos) {
        std::cout << "ID: " << producto.getId()
                  << " | Nombre: " << producto.getNombre()
                  << " | Categoria: " << producto.getCategoria()
                  << " | Precio: $" << producto.getPrecio()
                  << " | Cantidad: " << producto.getCantidad()
                  << " | Valor: $" << producto.calcularValorTotal()
                  << '\n';
    }
}

void Menu::agregarProducto() {
    int id = 0;
    std::string nombre;
    std::string categoria;
    double precio = 0;
    int cantidad = 0;

    std::cout << "ID: ";
    std::cin >> id;
    limpiarEntrada();

    std::cout << "Nombre: ";
    std::getline(std::cin, nombre);

    std::cout << "Categoria: ";
    std::getline(std::cin, categoria);

    std::cout << "Precio: ";
    std::cin >> precio;

    std::cout << "Cantidad: ";
    std::cin >> cantidad;

    if (inventario.agregarProducto(Producto(id, nombre, categoria, precio, cantidad))) {
        std::cout << "Producto agregado correctamente.\n";
    } else {
        std::cout << "No se pudo agregar. Revise ID repetido, nombre vacio, precio o cantidad negativos.\n";
    }
}

void Menu::buscarProductoPorId() const {
    int id = 0;
    std::cout << "ID a buscar: ";
    std::cin >> id;

    const Producto* producto = inventario.buscarProductoPorId(id);
    if (producto == nullptr) {
        std::cout << "Producto no encontrado.\n";
        return;
    }

    std::cout << std::fixed << std::setprecision(2)
              << "ID: " << producto->getId()
              << " | Nombre: " << producto->getNombre()
              << " | Categoria: " << producto->getCategoria()
              << " | Precio: $" << producto->getPrecio()
              << " | Cantidad: " << producto->getCantidad()
              << '\n';
}

void Menu::actualizarCantidad() {
    int id = 0;
    int nuevaCantidad = 0;

    std::cout << "ID del producto: ";
    std::cin >> id;

    std::cout << "Nueva cantidad: ";
    std::cin >> nuevaCantidad;

    if (inventario.actualizarCantidad(id, nuevaCantidad)) {
        std::cout << "Cantidad actualizada.\n";
    } else {
        std::cout << "No se pudo actualizar. Revise el ID o que la cantidad no sea negativa.\n";
    }
}

void Menu::limpiarEntrada() const {
    std::cin.clear();
    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
}
