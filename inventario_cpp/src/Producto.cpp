#include "Producto.h"

Producto::Producto(int id, const std::string& nombre, const std::string& categoria, double precio, int cantidad)
    : id(id), nombre(nombre), categoria(categoria), precio(precio), cantidad(cantidad) {}

int Producto::getId() const {
    return id;
}

std::string Producto::getNombre() const {
    return nombre;
}

std::string Producto::getCategoria() const {
    return categoria;
}

double Producto::getPrecio() const {
    return precio;
}

int Producto::getCantidad() const {
    return cantidad;
}

void Producto::setCantidad(int nuevaCantidad) {
    cantidad = nuevaCantidad;
}

double Producto::calcularValorTotal() const {
    return precio * cantidad;
}
