declare function require(moduleName: string): any;

const readline = require("readline");
const { stdin, stdout } = require("process");

type ReadlineInterface = {
  question(query: string, callback: (answer: string) => void): void;
  close(): void;
};

export class Input {
  private readonly rl: ReadlineInterface;

  constructor() {
    this.rl = readline.createInterface({
      input: stdin,
      output: stdout,
    });
  }

  leerTexto(mensaje: string): Promise<string> {
    return this.preguntar(mensaje);
  }

  async leerTextoNoVacio(mensaje: string): Promise<string> {
    while (true) {
      const valor = await this.leerTexto(mensaje);

      if (valor.trim().length > 0) {
        return valor;
      }

      console.log("Debe ingresar un texto no vacio.");
    }
  }

  async leerNumero(mensaje: string): Promise<number> {
    while (true) {
      const valor = await this.leerTexto(mensaje);
      const numero = Number(valor);

      if (valor.trim().length > 0 && Number.isFinite(numero)) {
        return numero;
      }

      console.log("Debe ingresar un numero valido.");
    }
  }

  async leerEntero(mensaje: string): Promise<number> {
    while (true) {
      const numero = await this.leerNumero(mensaje);

      if (Number.isInteger(numero)) {
        return numero;
      }

      console.log("Debe ingresar un numero entero.");
    }
  }

  async leerNumeroNoNegativo(mensaje: string): Promise<number> {
    while (true) {
      const numero = await this.leerNumero(mensaje);

      if (numero >= 0) {
        return numero;
      }

      console.log("Debe ingresar un numero no negativo.");
    }
  }

  async leerEnteroNoNegativo(mensaje: string): Promise<number> {
    while (true) {
      const numero = await this.leerEntero(mensaje);

      if (numero >= 0) {
        return numero;
      }

      console.log("Debe ingresar un entero no negativo.");
    }
  }

  async leerOpcionMenu(mensaje: string, minimo: number, maximo: number): Promise<number> {
    while (true) {
      const opcion = await this.leerEntero(mensaje);

      if (opcion >= minimo && opcion <= maximo) {
        return opcion;
      }

      console.log(`Debe ingresar una opcion entre ${minimo} y ${maximo}.`);
    }
  }

  async pausar(): Promise<void> {
    await this.leerTexto("\nPresione Enter para continuar...");
  }

  cerrar(): void {
    this.rl.close();
  }

  private preguntar(mensaje: string): Promise<string> {
    return new Promise((resolve) => {
      this.rl.question(mensaje, resolve);
    });
  }
}
