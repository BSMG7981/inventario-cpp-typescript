#include "Inventario.h"

#include <algorithm>

bool Inventario::esProductoValido(const Producto& producto) const {
    return !producto.getNombre().empty()
        && producto.getPrecio() >= 0
        && producto.getCantidad() >= 0;
}

bool Inventario::agregarProducto(const Producto& producto) {
    if (!esProductoValido(producto) || buscarProductoPorId(producto.getId()) != nullptr) {
        return false;
    }

    productos.push_back(producto);
    return true;
}

Producto* Inventario::buscarProductoPorId(int id) {
    auto encontrado = std::find_if(productos.begin(), productos.end(), [id](const Producto& producto) {
        return producto.getId() == id;
    });

    return encontrado != productos.end() ? &(*encontrado) : nullptr;
}

const Producto* Inventario::buscarProductoPorId(int id) const {
    auto encontrado = std::find_if(productos.begin(), productos.end(), [id](const Producto& producto) {
        return producto.getId() == id;
    });

    return encontrado != productos.end() ? &(*encontrado) : nullptr;
}

bool Inventario::actualizarCantidad(int id, int nuevaCantidad) {
    if (nuevaCantidad < 0) {
        return false;
    }

    Producto* producto = buscarProductoPorId(id);
    if (producto == nullptr) {
        return false;
    }

    producto->setCantidad(nuevaCantidad);
    return true;
}

const std::vector<Producto>& Inventario::obtenerProductos() const {
    return productos;
}
