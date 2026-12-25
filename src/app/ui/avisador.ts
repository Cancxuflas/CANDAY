import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Avisos } from '../nucleo/avisos';

@Component({
  selector: 'app-avisador',
  imports: [RouterLink],
  template: `
    <div role="status">
      @if (avisos.actual(); as aviso) {
        <div class="aviso">
          <span>{{ aviso.texto }}</span>
          @if (aviso.enlace; as enlace) {
            <a [routerLink]="enlace.ruta" (click)="avisos.cerrar()">{{ enlace.texto }}</a>
          }
          <button type="button" (click)="avisos.cerrar()" aria-label="Cerrar aviso">×</button>
        </div>
      }
    </div>
  `,
  styles: `
    /* A la izquierda: la esquina derecha es del chat */
    :host {
      position: fixed;
      z-index: 20;
      left: var(--margen);
      right: 5.5rem;
      bottom: 1.25rem;
      display: flex;
      pointer-events: none;
    }
    .aviso {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.5rem 0.5rem 0.5rem 1.25rem;
      border-radius: 1.5rem;
      background: var(--fuerte);
      color: #fff;
      line-height: 1.3;
      pointer-events: auto;
      animation: subir 0.35s var(--muelle);
    }
    a {
      color: var(--amarillo);
      font-weight: 700;
      white-space: nowrap;
    }
    button {
      flex: none;
      width: 2.5rem;
      height: 2.5rem;
      border: 0;
      border-radius: 50%;
      background: #ffffff1f;
      color: inherit;
      font-size: 1.3rem;
      line-height: 1;
    }
    :focus-visible {
      outline-color: #fff;
    }
    @keyframes subir {
      from {
        opacity: 0;
        translate: 0 1.5rem;
      }
    }
  `,
})
export class Avisador {
  protected readonly avisos = inject(Avisos);
}
