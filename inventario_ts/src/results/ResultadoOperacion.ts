export interface ResultadoOperacion<T = void> {
  exito: boolean;
  datos?: T;
  errores: string[];
}
