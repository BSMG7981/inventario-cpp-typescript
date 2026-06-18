#include "Inventario.h"
#include "Menu.h"

int main() {
    Inventario inventario;
    Menu menu(inventario);
    menu.ejecutar();

    return 0;
}
