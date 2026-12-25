import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Avisos } from '../nucleo/avisos';
import { Sesion } from '../nucleo/sesion';
import { InterruptorTema } from './interruptor-tema';

/** Icono de perfil. El navegador cierra el panel con Escape o al pulsar fuera. */
@Component({
  selector: 'app-menu-perfil',
  imports: [RouterLink, InterruptorTema],
  template: `
    <button type="button" class="perfil" popovertarget="panel-perfil" aria-label="Tu perfil">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <circle cx="12" cy="8" r="4.2" />
        <path d="M3.8 20.5c.8-4.3 4-6.3 8.2-6.3s7.4 2 8.2 6.3" />
      </svg>
    </button>
    <div #panel id="panel-perfil" popover>
      <p>
        Has iniciado sesión como <strong>{{ sesion.nombre() }}</strong>
      </p>
      <a routerLink="/carrito" (click)="panel.hidePopover()">Mi carrito</a>
      <app-interruptor-tema />
      <button type="button" class="salir" (click)="salir()">Cerrar sesión</button>
    </div>
  `,
  styles: `
    .perfil {
      display: grid;
      place-items: center;
      width: 3rem;
      height: 3rem;
      border: 0;
      border-radius: 50%;
      background: var(--rosa);
      color: #fff;
    }
    .perfil:hover {
      background: var(--rosa-oscuro);
    }
    svg {
      fill: none;
      stroke: currentColor;
      stroke-width: 2.3;
      stroke-linecap: round;
    }
    #panel-perfil {
      position: fixed;
      inset: 4.5rem max(var(--margen), (100vw - var(--ancho)) / 2) auto auto;
      width: 17rem;
      padding: 0.5rem 1.25rem;
      border: 1px solid var(--linea);
      border-radius: 1.25rem;
      background: var(--papel);
      color: var(--tinta);
      box-shadow: 0 1rem 2.5rem #12070e40;
      font-weight: 650;
    }
    #panel-perfil:popover-open {
      animation: abrir 0.18s ease-out;
    }
    #panel-perfil > * + * {
      border-top: 1px solid var(--linea);
    }
    p {
      padding-block: 0.75rem;
      color: var(--tinta-suave);
      font-weight: 400;
      line-height: 1.35;
    }
    strong {
      display: block;
      overflow: hidden;
      color: var(--tinta);
      font-size: 1.15rem;
      text-overflow: ellipsis;
    }
    a,
    .salir {
      display: flex;
      align-items: center;
      width: 100%;
      min-height: 3rem;
      padding: 0;
      background: none;
      text-decoration: none;
    }
    .salir {
      border: 0;
      color: var(--rosa-texto);
      font-weight: inherit;
    }
    a:hover,
    .salir:hover {
      text-decoration: underline;
      text-underline-offset: 0.25em;
    }
    app-interruptor-tema {
      display: block;
      padding-block: 0.15rem;
    }
    @keyframes abrir {
      from {
        opacity: 0;
        translate: 0 -0.5rem;
      }
    }
  `,
})
export class MenuPerfil {
  protected readonly sesion = inject(Sesion);
  private readonly avisos = inject(Avisos);

  protected salir(): void {
    this.sesion.salir();
    this.avisos.mostrar({ texto: 'Has cerrado sesión' });
  }
}
