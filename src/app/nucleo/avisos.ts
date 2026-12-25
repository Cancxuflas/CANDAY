import { Service, signal } from '@angular/core';

export interface Aviso {
  readonly texto: string;
  readonly enlace?: { readonly texto: string; readonly ruta: string };
}

/** Mensajes breves que confirman una acción. */
@Service()
export class Avisos {
  private temporizador?: ReturnType<typeof setTimeout>;
  readonly actual = signal<Aviso | null>(null);

  mostrar(aviso: Aviso): void {
    clearTimeout(this.temporizador);
    this.actual.set(aviso);
    this.temporizador = setTimeout(() => this.actual.set(null), 5000);
  }

  /** Cuenta lo que de verdad ha entrado en el carrito. */
  anadido(nombre: string, unidades: number): void {
    this.mostrar({
      texto: unidades
        ? `${nombre}: ${unidades === 1 ? 'añadido' : unidades + ' añadidos'}`
        : `Ya tienes el máximo de ${nombre}`,
      enlace: { texto: 'Ver carrito', ruta: '/carrito' },
    });
  }

  cerrar(): void {
    clearTimeout(this.temporizador);
    this.actual.set(null);
  }
}
