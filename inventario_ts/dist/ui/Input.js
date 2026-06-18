"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Input = void 0;
const readline = require("readline");
const { stdin, stdout } = require("process");
class Input {
    constructor() {
        this.rl = readline.createInterface({
            input: stdin,
            output: stdout,
        });
    }
    leerTexto(mensaje) {
        return this.preguntar(mensaje);
    }
    async leerTextoNoVacio(mensaje) {
        while (true) {
            const valor = await this.leerTexto(mensaje);
            if (valor.trim().length > 0) {
                return valor;
            }
            console.log("Debe ingresar un texto no vacio.");
        }
    }
    async leerNumero(mensaje) {
        while (true) {
            const valor = await this.leerTexto(mensaje);
            const numero = Number(valor);
            if (valor.trim().length > 0 && Number.isFinite(numero)) {
                return numero;
            }
            console.log("Debe ingresar un numero valido.");
        }
    }
    async leerEntero(mensaje) {
        while (true) {
            const numero = await this.leerNumero(mensaje);
            if (Number.isInteger(numero)) {
                return numero;
            }
            console.log("Debe ingresar un numero entero.");
        }
    }
    async leerNumeroNoNegativo(mensaje) {
        while (true) {
            const numero = await this.leerNumero(mensaje);
            if (numero >= 0) {
                return numero;
            }
            console.log("Debe ingresar un numero no negativo.");
        }
    }
    async leerEnteroNoNegativo(mensaje) {
        while (true) {
            const numero = await this.leerEntero(mensaje);
            if (numero >= 0) {
                return numero;
            }
            console.log("Debe ingresar un entero no negativo.");
        }
    }
    async leerOpcionMenu(mensaje, minimo, maximo) {
        while (true) {
            const opcion = await this.leerEntero(mensaje);
            if (opcion >= minimo && opcion <= maximo) {
                return opcion;
            }
            console.log(`Debe ingresar una opcion entre ${minimo} y ${maximo}.`);
        }
    }
    async pausar() {
        await this.leerTexto("\nPresione Enter para continuar...");
    }
    cerrar() {
        this.rl.close();
    }
    preguntar(mensaje) {
        return new Promise((resolve) => {
            this.rl.question(mensaje, resolve);
        });
    }
}
exports.Input = Input;
