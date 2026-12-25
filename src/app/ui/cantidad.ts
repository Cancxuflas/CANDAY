import { Component, input, model } from '@angular/core';
import { MAX_UNIDADES } from '../nucleo/carrito';

@Component({
  selector: 'app-cantidad',
  host: { role: 'group', '[attr.aria-label]': '"Cantidad de " + nombre()' },
  template: `
    <button
      type="button"
      aria-label="Quitar una unidad"
      [disabled]="valor() <= 1"
      (click)="valor.set(valor() - 1)"
    >
      −
    </button>
    <output>{{ valor() }}</output>
    <button
      type="button"
      aria-label="Añadir una unidad"
      [disabled]="valor() >= max"
      (click)="valor.set(valor() + 1)"
    >
      +
    </button>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      border-radius: 99rem;
      background: var(--fondo);
    }
    button {
      width: 2.75rem;
      height: 2.75rem;
      border: 0;
      border-radius: 50%;
      background: none;
      font-size: 1.35rem;
      font-weight: 700;
      line-height: 1;
    }
    button:hover:not(:disabled) {
      background: var(--linea);
    }
    button:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }
    output {
      min-width: 1.75rem;
      text-align: center;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class Cantidad {
  readonly nombre = input.required<string>();
  readonly valor = model.required<number>();
  protected readonly max = MAX_UNIDADES;
}
