import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Avisos } from '../nucleo/avisos';
import { Carrito } from '../nucleo/carrito';
import { Producto } from '../nucleo/producto';

@Component({
  selector: 'app-tarjeta-producto',
  imports: [CurrencyPipe, NgOptimizedImage, RouterLink],
  host: { '[attr.data-categoria]': 'producto().categoria' },
  template: `
    @let p = producto();
    <div class="foto">
      <img [ngSrc]="p.imagen" width="640" height="640" [alt]="p.marca + ' ' + p.nombre" [priority]="prioritaria()" />
    </div>
    <div class="datos">
      <span class="marca">{{ p.marca }}</span>
      <h3>
        <a [routerLink]="['/productos', p.id]">{{ p.nombre }}</a>
      </h3>
      <p>{{ p.formato }}</p>
      <div class="compra">
        <strong>{{ p.precio | currency }}</strong>
        <button
          type="button"
          class="boton"
          (click)="agregar()"
          [attr.aria-label]="'Añadir ' + p.marca + ' ' + p.nombre + ' al carrito'"
        >
          Añadir
        </button>
      </div>
    </div>
  `,
  styles: `
    :host {
      position: relative;
      display: flex;
      flex-direction: column;
      border-radius: var(--radio);
      background: var(--papel);
      overflow: hidden;
    }
    .foto {
      display: grid;
      place-items: center;
      padding: 1rem;
      background: var(--tono);
    }
    img {
      width: 100%;
      max-width: 15rem;
      transition: scale 0.4s var(--muelle), rotate 0.4s var(--muelle);
    }
    :host(:hover) img {
      scale: 1.07;
      rotate: -3deg;
    }
    .datos {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      padding: 1.25rem;
    }
    h3 a {
      text-decoration: none;
    }
    /* Toda la tarjeta lleva a la ficha; el botón queda por encima */
    h3 a::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: var(--radio);
    }
    h3 a:focus-visible {
      outline: none;
    }
    h3 a:focus-visible::after {
      outline: 3px solid var(--tinta);
      outline-offset: -3px;
    }
    p {
      color: var(--tinta-suave);
      line-height: 1.45;
    }
    .compra {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-top: auto;
      padding-top: 0.75rem;
    }
    strong {
      font-size: 1.3rem;
      font-variant-numeric: tabular-nums;
    }
    .marca {
      color: var(--rosa-texto);
      font-size: 0.95rem;
      font-weight: 700;
      line-height: 1.2;
    }
    .boton {
      position: relative;
      z-index: 1;
    }
    /* Dos por fila en el móvil */
    @media (max-width: 36rem) {
      .foto {
        padding: 0.5rem;
      }
      .datos {
        padding: 0.9rem;
      }
      h3 {
        font-size: 1.15rem;
      }
      p {
        font-size: 0.95rem;
      }
      .compra {
        flex-direction: column;
        align-items: stretch;
        gap: 0.6rem;
      }
    }
  `,
})
export class TarjetaProducto {
  readonly producto = input.required<Producto>();
  readonly prioritaria = input(false);

  private readonly carrito = inject(Carrito);
  private readonly avisos = inject(Avisos);

  protected agregar(): void {
    const { id, nombre } = this.producto();
    this.avisos.anadido(nombre, this.carrito.agregar(id));
  }
}
