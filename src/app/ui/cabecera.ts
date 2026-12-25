import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Carrito } from '../nucleo/carrito';
import { Sesion } from '../nucleo/sesion';
import { MenuPerfil } from './menu-perfil';

@Component({
  selector: 'app-cabecera',
  imports: [RouterLink, RouterLinkActive, MenuPerfil],
  host: { '(document:keydown.escape)': 'abierto.set(false)' },
  template: `
    <a class="saltar" href="#contenido" (click)="saltar($event)">Saltar al contenido</a>
    <div class="contenedor barra">
      <a class="marca" routerLink="/" (click)="abierto.set(false)">
        <img src="img/logo.webp" width="48" height="48" alt="" />
        Canday
      </a>

      <nav id="menu" aria-label="Principal" [class.abierto]="abierto()">
        @for (enlace of enlaces; track enlace.ruta) {
          <a
            [routerLink]="enlace.ruta"
            routerLinkActive="activo"
            ariaCurrentWhenActive="page"
            [routerLinkActiveOptions]="{ exact: enlace.ruta === '/' }"
            (click)="abierto.set(false)"
            >{{ enlace.texto }}</a
          >
        }
        @if (!sesion.nombre()) {
          <div class="acceso-movil">
            <a class="boton boton-suave" routerLink="/login" (click)="abierto.set(false)">Iniciar sesión</a>
            <a class="boton" routerLink="/registro" (click)="abierto.set(false)">Registrarse</a>
          </div>
        }
      </nav>

      <a class="boton boton-tinta carrito" routerLink="/carrito" (click)="abierto.set(false)">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M2.5 4h3l2.4 11h10.2l2.4-8H6.5M9.5 19.5v.01M16.5 19.5v.01" />
        </svg>
        <span class="palabra">Carrito</span>
        <span class="cuenta-carrito" [class.lleno]="carrito.cantidad()">{{ carrito.cantidad() }}</span>
        <span class="solo-lector">productos</span>
      </a>

      <div class="acceso" [class.pendiente]="!sesion.lista()">
        @if (sesion.nombre()) {
          <app-menu-perfil />
        } @else {
          <a class="boton boton-suave" routerLink="/login">Iniciar sesión</a>
          <a class="boton" routerLink="/registro">Registrarse</a>
        }
      </div>

      <button
        type="button"
        class="hamburguesa"
        aria-controls="menu"
        [attr.aria-expanded]="abierto()"
        (click)="abierto.set(!abierto())"
      >
        <span class="solo-lector">Menú</span>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path [attr.d]="abierto() ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'" />
        </svg>
      </button>
    </div>
  `,
  styles: `
    :host {
      position: sticky;
      top: 0;
      z-index: 10;
      background: var(--papel);
      view-transition-name: cabecera;
    }
    .saltar {
      position: absolute;
      left: 1rem;
      top: -5rem;
      z-index: 1;
      padding: 0.75rem 1.25rem;
      background: var(--fuerte);
      color: #fff;
      border-radius: 0 0 1rem 1rem;
    }
    .saltar:focus {
      top: 0;
    }
    .barra {
      display: flex;
      align-items: center;
      gap: 1rem;
      min-height: 4.75rem;
    }
    .marca {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      margin-right: auto;
      font: 400 1.75rem/1 var(--titular);
      color: var(--rosa-texto);
      text-decoration: none;
    }
    .marca img {
      border-radius: 50%;
    }
    nav {
      display: flex;
      align-items: center;
      gap: 0.15rem;
    }
    nav > a {
      padding: 0.6rem 0.9rem;
      border: 0;
      border-radius: 99rem;
      background: none;
      font-weight: 650;
      text-decoration: none;
      white-space: nowrap;
    }
    nav > a:hover {
      background: var(--fondo);
    }
    nav > a.activo {
      color: var(--rosa-texto);
    }
    .acceso {
      display: flex;
      gap: 0.5rem;
    }
    /* El HTML prerenderizado no sabe si hay sesión: no se enseña nada falso */
    .acceso.pendiente {
      visibility: hidden;
    }
    .acceso-movil {
      display: none;
    }
    .barra .boton {
      white-space: nowrap;
    }
    .carrito {
      padding-inline: 1.1rem 0.6rem;
    }
    .cuenta-carrito {
      min-width: 1.8rem;
      padding: 0.3rem 0.4rem;
      border-radius: 99rem;
      background: #ffffff26;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }
    .cuenta-carrito.lleno {
      background: var(--amarillo);
      color: var(--tinta-fija);
    }
    .hamburguesa {
      display: none;
      place-items: center;
      width: 3rem;
      height: 3rem;
      border: 0;
      border-radius: 50%;
      background: var(--fondo);
    }
    path {
      fill: none;
      stroke: currentColor;
      stroke-width: 2.5;
      stroke-linecap: round;
    }
    @media (max-width: 74rem) {
      .barra {
        gap: 0.5rem;
      }
      .hamburguesa {
        display: grid;
      }
      nav {
        display: none;
        position: absolute;
        inset: 100% 0 auto;
        flex-direction: column;
        align-items: stretch;
        padding: 0.5rem var(--margen) 1.5rem;
        background: var(--papel);
        box-shadow: 0 1.5rem 2rem #26101f1f;
      }
      nav.abierto {
        display: flex;
      }
      nav > a {
        padding: 0.85rem 0.5rem;
        font-size: 1.15rem;
        text-align: left;
      }
      .acceso > a,
      .palabra {
        display: none;
      }
      .acceso-movil {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.75rem;
        padding-top: 1rem;
      }
    }
  `,
})
export class Cabecera {
  protected readonly carrito = inject(Carrito);
  protected readonly sesion = inject(Sesion);
  protected readonly abierto = signal(false);
  protected readonly enlaces = [
    { ruta: '/', texto: 'Inicio' },
    { ruta: '/productos', texto: 'Productos' },
    { ruta: '/top', texto: 'Top 3' },
    { ruta: '/nosotros', texto: 'Nosotros' },
    { ruta: '/contacto', texto: 'Contacto' },
  ];

  protected saltar(evento: Event): void {
    // Con <base href="/">, un ancla suelta navegaría a la portada.
    evento.preventDefault();
    document.getElementById('contenido')?.focus();
  }
}
