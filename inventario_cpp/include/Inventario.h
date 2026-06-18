#ifndef INVENTARIO_H
#define INVENTARIO_H

#include "Producto.h"
#include <vector>

class Inventario {
private:
    std::vector<Producto> productos;

    bool esProductoValido(const Producto& producto) const;

public:
    bool agregarProducto(const Producto& producto);
    Producto* buscarProductoPorId(int id);
    const Producto* buscarProductoPorId(int id) const;
    bool actualizarCantidad(int id, int nuevaCantidad);
    const std::vector<Producto>& obtenerProductos() const;
};

#endif
