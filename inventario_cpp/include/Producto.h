#ifndef PRODUCTO_H
#define PRODUCTO_H

#include <string>

class Producto {
private:
    int id;
    std::string nombre;
    std::string categoria;
    double precio;
    int cantidad;

public:
    Producto(int id, const std::string& nombre, const std::string& categoria, double precio, int cantidad);

    int getId() const;
    std::string getNombre() const;
    std::string getCategoria() const;
    double getPrecio() const;
    int getCantidad() const;

    void setCantidad(int nuevaCantidad);
    double calcularValorTotal() const;
};

#endif
