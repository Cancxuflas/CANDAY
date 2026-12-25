import { afterNextRender, Service, signal } from '@angular/core';
import { guardar } from './almacen';

const CLAVE = 'canday.tema'; // index.html también la lee, para no parpadear al cargar

@Service()
export class Tema {
  private readonly _oscuro = signal(false);
  readonly oscuro = this._oscuro.asReadonly();

  constructor() {
    afterNextRender(() => this._oscuro.set(document.documentElement.dataset['tema'] === 'oscuro'));
  }

  alternar(): void {
    const oscuro = !this._oscuro();
    this._oscuro.set(oscuro);
    if (oscuro) document.documentElement.dataset['tema'] = 'oscuro';
    else delete document.documentElement.dataset['tema'];
    guardar(CLAVE, oscuro ? 'oscuro' : null);
  }
}
