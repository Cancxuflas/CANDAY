import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogo } from '../nucleo/catalogo';
import { Rayas } from '../ui/rayas';
import { TarjetaProducto } from '../ui/tarjeta-producto';

@Component({
  selector: 'app-inicio',
  imports: [NgOptimizedImage, RouterLink, Rayas, TarjetaProducto],
  template: `
    <section class="portada">
      <div class="contenedor interior">
        <div class="mensaje">
          <h1>Compra desde casa, disfruta como un niño</h1>
          <p>Haribo, Fini, Trolli, Chupa Chups y todas tus marcas de siempre. Haz tu pedido hoy y recíbelo en 24 h.</p>
          <a class="boton boton-claro" routerLink="/productos">Ver todas las chuches</a>
        </div>
        <div class="escena" aria-hidden="true">
          <app-rayas />
          <img class="a" ngSrc="img/chuches/trolli-pizzas.webp" width="640" height="640" alt="" priority />
          <img class="b" ngSrc="img/chuches/kojak-sandia.webp" width="640" height="640" alt="" priority />
          <img class="c" ngSrc="img/chuches/haribo-ositos-de-oro.webp" width="640" height="640" alt="" priority />
        </div>
      </div>
    </section>

    <section class="contenedor seccion">
      <h2>¿Qué te apetece?</h2>
      <ul class="estantes">
        @for (top of catalogo.tops; track top.categoria.id) {
          <li [attr.data-categoria]="top.categoria.id">
            <a routerLink="/productos" [queryParams]="{ categoria: top.categoria.id }">
              <img [ngSrc]="top.productos[0].imagen" width="640" height="640" alt="" />
              <span>{{ top.categoria.nombre }}</span>
            </a>
          </li>
        }
      </ul>
    </section>

    <section class="contenedor seccion">
      <div class="fila">
        <h2>Nuestras favoritas</h2>
        <a class="boton-texto" routerLink="/productos">Ver los {{ catalogo.productos.length }} productos</a>
      </div>
      <div class="rejilla">
        @for (producto of favoritas; track producto.id) {
          <app-tarjeta-producto [producto]="producto" />
        }
      </div>
    </section>

    <section class="contenedor seccion">
      <h2>Lo que dicen nuestros clientes</h2>
      <div class="opiniones">
        @for (opinion of opiniones; track opinion.autor) {
          <figure>
            <blockquote>«{{ opinion.texto }}»</blockquote>
            <figcaption>{{ opinion.autor }}</figcaption>
          </figure>
        }
      </div>
    </section>
  `,
  styles: `
    .portada {
      background: var(--rosa);
      color: #fff;
      overflow: hidden;
    }
    .portada :focus-visible {
      outline-color: #fff;
    }
    .interior {
      display: grid;
      grid-template-columns: 1fr 1.1fr;
      align-items: center;
      gap: 1rem;
      min-height: min(40rem, 82dvh);
    }
    .mensaje {
      position: relative;
      z-index: 1;
      display: grid;
      justify-items: start;
      gap: 1.5rem;
      padding-block: 3rem;
    }
    .mensaje h1 {
      font-size: clamp(2.75rem, 6.2vw, 5.25rem);
      line-height: 0.98;
    }
    .mensaje p {
      max-width: 27rem;
      font-size: 1.25rem;
      line-height: 1.45;
    }
    .escena {
      position: relative;
      align-self: stretch;
      min-height: 22rem;
    }
    .escena img {
      position: absolute;
      top: 50%;
      width: 52%;
      animation: caer 0.7s var(--muelle) backwards;
    }
    .a {
      left: -3%;
      translate: 0 -42%;
      rotate: -11deg;
      animation-delay: 0.25s;
    }
    .b {
      right: -5%;
      translate: 0 -58%;
      rotate: 10deg;
      animation-delay: 0.35s;
    }
    .escena .c {
      left: 22%;
      width: 58%;
      translate: 0 -46%;
      rotate: 2deg;
      animation-delay: 0.45s;
    }
    @keyframes caer {
      from {
        opacity: 0;
        translate: 0 -95%;
        rotate: 0deg;
      }
    }

    .seccion {
      padding-top: var(--seccion);
    }
    .seccion:last-child {
      padding-bottom: var(--seccion);
    }
    .seccion > h2,
    .fila {
      margin-bottom: 1.75rem;
    }
    .fila {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.5rem 2rem;
    }

    .estantes {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 1rem;
    }
    .estantes a {
      display: grid;
      gap: 0.75rem;
      padding: 1.25rem 1rem;
      border-radius: var(--radio);
      background: var(--tono);
      color: var(--tinta-fija);
      font: 400 1.35rem/1 var(--titular);
      text-align: center;
      text-decoration: none;
    }
    .estantes img {
      transition: translate 0.35s var(--muelle);
    }
    .estantes a:hover img {
      translate: 0 -0.6rem;
    }

    .rejilla {
      grid-template-columns: repeat(4, 1fr);
    }
    @media (max-width: 72rem) {
      .rejilla {
        grid-template-columns: 1fr 1fr;
      }
    }

    .opiniones {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
    }
    figure {
      display: grid;
      align-content: space-between;
      gap: 1rem;
      padding-top: 1.25rem;
      border-top: 0.5rem solid var(--cian);
    }
    figure:nth-child(2) {
      border-color: var(--naranja);
    }
    figure:nth-child(3) {
      border-color: var(--lima);
    }
    blockquote {
      font-size: 1.3rem;
      line-height: 1.4;
    }
    figcaption {
      color: var(--tinta-suave);
    }

    @media (max-width: 56rem) {
      .interior {
        grid-template-columns: 1fr;
        gap: 0;
      }
      .mensaje {
        padding-block: 3rem 1rem;
      }
      .escena {
        min-height: 0;
        aspect-ratio: 6 / 5;
        width: min(100%, 32rem);
        margin-inline: auto;
      }
      .opiniones {
        grid-template-columns: 1fr;
      }
      /* Estantería deslizable en pantallas estrechas */
      .estantes {
        grid-template-columns: none;
        grid-auto-flow: column;
        grid-auto-columns: 10.5rem;
        margin-inline: calc(-1 * var(--margen));
        padding-inline: var(--margen);
        overflow-x: auto;
        scroll-snap-type: x proximity;
        scroll-padding-inline: var(--margen);
        scrollbar-width: none;
      }
      .estantes li {
        scroll-snap-align: start;
      }
    }
  `,
})
export class Inicio {
  protected readonly catalogo = inject(Catalogo);
  protected readonly favoritas = this.catalogo.tops.slice(0, 4).map((top) => top.productos[1]);
  protected readonly opiniones = [
    { texto: 'El pedido llegó rapidísimo y las chuches están increíbles.', autor: 'Lucía, Valencia' },
    { texto: 'Nunca pensé que pedir chuches online sería tan fácil. ¡Repetiré!', autor: 'Carlos, Madrid' },
    { texto: 'Mis hijos encantados, y yo también. Muy recomendable.', autor: 'Ana, Sevilla' },
  ];
}
