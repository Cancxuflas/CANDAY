import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogo } from '../nucleo/catalogo';

@Component({
  selector: 'app-top',
  imports: [CurrencyPipe, NgOptimizedImage, RouterLink],
  template: `
    <div class="contenedor pagina">
      <header class="cabeza">
        <h1>Las tres mejores de cada</h1>
        <p class="entradilla">Las chuches más populares de cada categoría, de la primera a la tercera.</p>
      </header>

      @for (top of catalogo.tops; track top.categoria.id; let primera = $first) {
        <section [attr.data-categoria]="top.categoria.id">
          <h2>{{ top.categoria.nombre }}</h2>
          <ol>
            @for (producto of top.productos; track producto.id) {
              <li>
                <span class="numero" aria-hidden="true">{{ $index + 1 }}</span>
                <img [ngSrc]="producto.imagen" width="640" height="640" alt="" [priority]="primera" />
                <h3>
                  <small>{{ producto.marca }}</small>
                  {{ producto.nombre }}
                </h3>
                <a class="boton boton-tinta" [routerLink]="['/productos', producto.id]"
                  >Ver por {{ producto.precio | currency
                  }}<span class="solo-lector">: {{ producto.nombre }}</span></a
                >
              </li>
            }
          </ol>
        </section>
      }
    </div>
  `,
  styles: `
    section {
      margin-top: 1.5rem;
      padding: clamp(1.5rem, 4vw, 3rem);
      border-radius: var(--radio);
      background: var(--tono);
      color: var(--tinta-fija);
    }
    ol {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2.5rem 2rem;
      margin-top: 1.5rem;
    }
    li {
      position: relative;
      display: grid;
      justify-items: center;
      align-content: end;
      gap: 1rem;
      text-align: center;
    }
    small {
      display: block;
      font: 700 1rem/1.3 var(--texto);
    }
    img {
      width: 100%;
      max-width: 15rem;
    }
    .numero {
      position: absolute;
      left: 0;
      top: 0;
      z-index: 1;
      font: 400 clamp(4rem, 9vw, 7rem) / 0.8 var(--titular);
      color: #fff;
      -webkit-text-stroke: 0.12em var(--tinta-fija);
      paint-order: stroke fill;
    }
    @media (max-width: 48rem) {
      ol {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class Top {
  protected readonly catalogo = inject(Catalogo);
}
