import { afterNextRender, Service, signal } from '@angular/core';
import { guardar, leer } from './almacen';

const CLAVE = 'canday.sesion';

/**
 * Sesión de demostración: solo recuerda el nombre en este navegador.
 * No hay servidor, así que no autentica a nadie y nunca guarda contraseñas.
 */
@Service()
export class Sesion {
  private readonly _nombre = signal<string | null>(null);
  readonly nombre = this._nombre.asReadonly();
  /** Falso hasta leer el navegador. */
  readonly lista = signal(false);

  constructor() {
    afterNextRender(() => {
      const guardado = leer(CLAVE);
      if (typeof guardado === 'string') this._nombre.set(guardado);
      this.lista.set(true);
    });
  }

  entrar(nombre: string): void {
    this._nombre.set(nombre);
    guardar(CLAVE, nombre);
  }

  salir(): void {
    this._nombre.set(null);
    guardar(CLAVE, null);
  }
}
