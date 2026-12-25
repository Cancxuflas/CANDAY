import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InterruptorTema } from './interruptor-tema';

@Component({
  selector: 'app-pie',
  imports: [RouterLink, InterruptorTema],
  template: `
    <footer>
      <div class="contenedor interior">
        <div>
          <p class="marca">Canday</p>
          <p>Tu tienda favorita de dulces.</p>
        </div>
        <nav aria-label="Pie de página">
          <a routerLink="/productos">Productos</a>
          <a routerLink="/top">Top 3</a>
          <a routerLink="/nosotros">Sobre nosotros</a>
          <a routerLink="/contacto">Contacto</a>
          <a routerLink="/carrito">Carrito</a>
        </nav>
        <div class="redes">
          <p>Instagram y Facebook: <strong>&#64;canday</strong></p>
          <app-interruptor-tema />
        </div>
        <p class="legal">© 2026 Canday Shop. Todos los derechos reservados.</p>
      </div>
    </footer>
  `,
  styles: `
    footer {
      background: var(--pie);
      color: #f7e3ec;
      padding-block: 3.5rem 6rem;
    }
    .interior {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 2rem;
      align-items: start;
    }
    .marca {
      font: 400 2.5rem/1.1 var(--titular);
      color: var(--chicle);
    }
    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem 1.5rem;
    }
    a {
      padding-block: 0.4rem;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
      text-underline-offset: 0.3em;
    }
    :focus-visible {
      outline-color: #fff;
    }
    app-interruptor-tema {
      display: block;
      width: 11rem;
      margin-top: 0.5rem;
    }
    .legal {
      font-size: 0.95rem;
      text-align: right;
    }
    @media (max-width: 48rem) {
      .interior {
        grid-template-columns: 1fr;
      }
      .legal {
        text-align: left;
      }
    }
  `,
})
export class Pie {}
