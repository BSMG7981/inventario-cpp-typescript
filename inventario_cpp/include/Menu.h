#ifndef MENU_H
#define MENU_H

#include "Inventario.h"

class Menu {
private:
    Inventario& inventario;

    void cargarDatosDePrueba();
    void mostrarOpciones() const;
    void listarProductos() const;
    void agregarProducto();
    void buscarProductoPorId() const;
    void actualizarCantidad();
    void limpiarEntrada() const;

public:
    explicit Menu(Inventario& inventario);
    void ejecutar();
};

#endif
