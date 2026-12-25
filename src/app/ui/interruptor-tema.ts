import { Component, inject } from '@angular/core';
import { Tema } from '../nucleo/tema';

@Component({
  selector: 'app-interruptor-tema',
  template: `
    <button
      type="button"
      role="switch"
      [attr.aria-checked]="tema.oscuro()"
      (click)="tema.alternar()"
    >
      Modo oscuro
      <span class="carril" aria-hidden="true"></span>
    </button>
  `,
  styles: `
    button {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      width: 100%;
      min-height: 2.75rem;
      padding: 0;
      border: 0;
      background: none;
      font-weight: inherit;
      text-align: left;
    }
    .carril {
      flex: none;
      width: 2.75rem;
      padding: 0.2rem;
      border-radius: 99rem;
      background: #8f7486;
      transition: background-color 0.2s;
    }
    .carril::before {
      content: '';
      display: block;
      width: 1.2rem;
      height: 1.2rem;
      border-radius: 50%;
      background: #fff;
      transition: translate 0.25s var(--muelle);
    }
    [aria-checked='true'] .carril {
      background: var(--rosa);
    }
    [aria-checked='true'] .carril::before {
      translate: 1.15rem 0;
    }
  `,
})
export class InterruptorTema {
  protected readonly tema = inject(Tema);
}
