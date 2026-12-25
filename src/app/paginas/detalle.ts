import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Avisos } from '../nucleo/avisos';
import { Carrito } from '../nucleo/carrito';
import { Catalogo } from '../nucleo/catalogo';
import { Cantidad } from '../ui/cantidad';
import { TarjetaProducto } from '../ui/tarjeta-producto';

@Component({
  selector: 'app-detalle',
  imports: [CurrencyPipe, NgOptimizedImage, RouterLink, Cantidad, TarjetaProducto],
  template: `
    <div class="contenedor pagina">
      @if (producto(); as p) {
        <article [attr.data-categoria]="p.categoria">
          <div class="foto">
            <img [ngSrc]="p.imagen" width="640" height="640" [alt]="p.marca + ' ' + p.nombre" priority />
          </div>
          <div class="datos">
            <a class="boton-texto" routerLink="/productos" [queryParams]="{ categoria: p.categoria }">{{
              catalogo.nombreCategoria(p.categoria)
            }}</a>
            <h1><span class="marca">{{ p.marca }}</span> {{ p.nombre }}</h1>
            <p class="entradilla">{{ p.descripcion }}</p>
            <p class="precio">{{ p.precio | currency }} <small>IVA incluido</small></p>
            <p>
              {{ p.formato }}
              @if (p.gramos) {
                ({{ (p.precio / p.gramos) * 1000 | currency }}/kg)
              }
            </p>
            <div class="compra">
              <app-cantidad [nombre]="p.nombre" [(valor)]="unidades" />
              <button type="button" class="boton" (click)="agregar(p.id, p.nombre)">
                Añadir al carrito
              </button>
            </div>
            <p>Recíbelo en casa en 24 h.</p>
          </div>
        </article>

        <section>
          <h2>También te gustarán</h2>
          <div class="rejilla">
            @for (otro of relacionados(); track otro.id) {
              <app-tarjeta-producto [producto]="otro" />
            }
          </div>
        </section>
      } @else {
        <header class="cabeza">
          <h1>No encontramos esa chuche</h1>
          <p class="entradilla">Puede que el enlace esté mal o que ya no la vendamos.</p>
        </header>
        <a class="boton" routerLink="/productos">Ver productos</a>
      }
    </div>
  `,
  styles: `
    article {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: clamp(1.5rem, 5vw, 4.5rem);
      align-items: center;
    }
    .foto {
      display: grid;
      place-items: center;
      padding: clamp(1.5rem, 5vw, 4rem);
      border-radius: var(--radio);
      background: var(--tono);
    }
    .datos {
      display: grid;
      justify-items: start;
      gap: 1rem;
    }
    .marca {
      display: block;
      color: var(--rosa-texto);
      font-size: 0.5em;
    }
    .precio {
      font-size: 2rem;
      font-weight: 750;
      font-variant-numeric: tabular-nums;
    }
    small {
      color: var(--tinta-suave);
      font-size: 1rem;
      font-weight: 400;
    }
    .compra {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }
    app-cantidad {
      background: var(--papel);
    }
    section {
      padding-top: var(--seccion);
    }
    h2 {
      margin-bottom: 1.75rem;
    }
    @media (max-width: 48rem) {
      article {
        grid-template-columns: 1fr;
      }
      .foto img {
        max-width: 17rem;
        width: 100%;
      }
    }
  `,
})
export class Detalle {
  readonly id = input.required<string>();

  protected readonly catalogo = inject(Catalogo);
  private readonly carrito = inject(Carrito);
  private readonly avisos = inject(Avisos);

  protected readonly producto = computed(() => this.catalogo.porId(this.id()));
  /** Vuelve a 1 al cambiar de producto. */
  protected readonly unidades = linkedSignal({ source: this.id, computation: () => 1 });

  /** Primero los de la misma categoría. */
  protected readonly relacionados = computed(() => {
    const actual = this.producto();
    const otros = this.catalogo.productos.filter((p) => p.id !== actual?.id);
    const afin = (categoria: string) => Number(categoria === actual?.categoria);
    return otros.sort((a, b) => afin(b.categoria) - afin(a.categoria)).slice(0, 4);
  });

  protected agregar(id: string, nombre: string): void {
    this.avisos.anadido(nombre, this.carrito.agregar(id, this.unidades()));
    this.unidades.set(1);
  }
}
