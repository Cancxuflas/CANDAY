import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Rayas } from '../ui/rayas';

@Component({
  selector: 'app-nosotros',
  imports: [NgOptimizedImage, RouterLink, Rayas],
  template: `
    <div class="contenedor pagina">
      <div class="historia">
        <div class="cabeza">
          <h1>Dulzura, color y mucho cariño</h1>
          <p class="entradilla">
            Canday nació en 2026 con un único propósito: llenar el mundo de alegría en forma de
            chuches. Empezó como una idea dulce entre amigos y hoy es una tienda online que
            reparte felicidad por todo el país.
          </p>
          <p class="entradilla">
            Queremos que cada pedido sea especial: productos de calidad, empaquetados con mimo y
            enviados con amor.
          </p>
        </div>
        <div class="escena" aria-hidden="true">
          <app-rayas />
          <img ngSrc="img/chuches/conguitos.webp" width="640" height="640" alt="" priority />
        </div>
      </div>

      <section>
        <h2>Lo que nos mueve</h2>
        <dl>
          <div>
            <dt>Pasión</dt>
            <dd>Nos encantan las chuches y eso se nota en cada detalle.</dd>
          </div>
          <div>
            <dt>Diversión</dt>
            <dd>Queremos que comprar aquí sea tan divertido como comer tus dulces favoritos.</dd>
          </div>
          <div>
            <dt>Compromiso</dt>
            <dd>Nos esforzamos por darte un servicio de 10 en todo momento.</dd>
          </div>
        </dl>
      </section>

      <section class="panel cierre">
        <div>
          <h2>¡Queremos conocerte!</h2>
          <p>Síguenos en redes, comparte tu pedido y forma parte de la comunidad Canday.</p>
        </div>
        <a class="boton" routerLink="/contacto">Contacta con nosotros</a>
      </section>
    </div>
  `,
  styles: `
    .historia {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      gap: clamp(1.5rem, 5vw, 4rem);
      align-items: center;
    }
    .escena {
      position: relative;
      display: grid;
      place-items: center;
      aspect-ratio: 6 / 5;
      border-radius: var(--radio);
      background: var(--rosa);
      overflow: hidden;
    }
    .escena img {
      position: relative;
      width: 72%;
    }
    section {
      margin-top: var(--seccion);
    }
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
      gap: 2rem;
      margin-top: 1.5rem;
    }
    dt {
      font: 400 1.6rem/1.3 var(--titular);
      color: var(--rosa-texto);
    }
    dd {
      max-width: 22rem;
    }
    .cierre {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }
    .cierre h2 {
      margin-bottom: 0.5rem;
    }
    @media (max-width: 48rem) {
      .historia {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class Nosotros {}
