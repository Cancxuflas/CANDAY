import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, pattern } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { Carrito, Linea } from '../nucleo/carrito';
import { correoValido, enfocarPrimerError, obligatorio } from '../nucleo/validacion';
import { Cantidad } from '../ui/cantidad';
import { ErrorCampo } from '../ui/error-campo';

interface Pedido {
  readonly nombre: string;
  readonly lineas: readonly Linea[];
  readonly total: number;
}

@Component({
  selector: 'app-pagina-carrito',
  imports: [CurrencyPipe, NgOptimizedImage, RouterLink, FormField, FormRoot, Cantidad, ErrorCampo],
  template: `
    <div class="contenedor pagina">
      @if (pedido(); as p) {
        <div class="panel hecho" role="status">
          <h1>¡Listo, {{ p.nombre }}!</h1>
          <ul>
            @for (linea of p.lineas; track linea.producto.id) {
              <li>{{ linea.cantidad }} × {{ linea.producto.marca }} {{ linea.producto.nombre }}</li>
            }
          </ul>
          <p class="total"><span>Total</span> {{ p.total | currency }}</p>
          <p class="nota">Pedido de demostración: no se ha cobrado nada ni se enviará nada.</p>
          <a class="boton" routerLink="/productos">Seguir comprando</a>
        </div>
      } @else if (carrito.lineas().length) {
        <header class="cabeza"><h1>Tu carrito</h1></header>
        <div class="columnas">
          <section class="panel resumen" aria-label="Productos">
            <ul>
              @for (linea of carrito.lineas(); track linea.producto.id) {
                @let p = linea.producto;
                <li [attr.data-categoria]="p.categoria">
                  <img [ngSrc]="p.imagen" width="640" height="640" alt="" />
                  <div class="linea">
                    <a [routerLink]="['/productos', p.id]">{{ p.marca }} {{ p.nombre }}</a>
                    <strong>{{ p.precio * linea.cantidad | currency }}</strong>
                    <app-cantidad
                      [nombre]="p.nombre"
                      [valor]="linea.cantidad"
                      (valorChange)="carrito.fijar(p.id, $event)"
                    />
                    <button
                      type="button"
                      class="boton-texto"
                      [attr.aria-label]="'Quitar ' + p.nombre"
                      (click)="carrito.quitar(p.id)"
                    >
                      Quitar
                    </button>
                  </div>
                </li>
              }
            </ul>
            <p class="total"><span>Total, IVA incluido</span> {{ carrito.total() | currency }}</p>
          </section>

          <form class="panel formulario" [formRoot]="formulario">
            <div>
              <h2>Datos de envío</h2>
              <p>Enviamos a toda España en 24 h.</p>
            </div>
            <div class="pareja">
              <div class="campo">
                <label for="nombre">Nombre</label>
                <input id="nombre" autocomplete="given-name" [formField]="formulario.nombre" />
                <app-error-campo [campo]="formulario.nombre" />
              </div>
              <div class="campo">
                <label for="apellidos">Apellidos</label>
                <input id="apellidos" autocomplete="family-name" [formField]="formulario.apellidos" />
                <app-error-campo [campo]="formulario.apellidos" />
              </div>
            </div>
            <div class="campo">
              <label for="correo">Correo electrónico</label>
              <input id="correo" type="email" autocomplete="email" [formField]="formulario.correo" />
              <app-error-campo [campo]="formulario.correo" />
            </div>
            <div class="campo">
              <label for="direccion">Dirección</label>
              <input
                id="direccion"
                autocomplete="street-address"
                [formField]="formulario.direccion"
              />
              <app-error-campo [campo]="formulario.direccion" />
            </div>
            <div class="pareja">
              <div class="campo">
                <label for="localidad">Localidad</label>
                <input
                  id="localidad"
                  autocomplete="address-level2"
                  [formField]="formulario.localidad"
                />
                <app-error-campo [campo]="formulario.localidad" />
              </div>
              <div class="campo">
                <label for="cp">Código postal</label>
                <input
                  id="cp"
                  inputmode="numeric"
                  autocomplete="postal-code"
                  [formField]="formulario.codigoPostal"
                />
                <app-error-campo [campo]="formulario.codigoPostal" />
              </div>
            </div>
            <fieldset>
              <legend>Forma de pago</legend>
              <label><input type="radio" value="tarjeta" [formField]="formulario.pago" /> Tarjeta</label>
              <label><input type="radio" value="paypal" [formField]="formulario.pago" /> PayPal</label>
            </fieldset>
            <p class="nota">Tienda de demostración: no te pediremos la tarjeta ni se cobrará nada.</p>
            <button class="boton">Comprar por {{ carrito.total() | currency }}</button>
          </form>
        </div>
      } @else if (carrito.listo()) {
        <header class="cabeza">
          <h1>Tu carrito está vacío</h1>
          <p class="entradilla">Eso tiene fácil arreglo.</p>
        </header>
        <a class="boton" routerLink="/productos">Ver productos</a>
      }
    </div>
  `,
  styles: `
    .columnas {
      display: grid;
      grid-template-columns: 1fr 1.1fr;
      gap: 1.5rem;
      align-items: start;
    }
    .resumen li {
      display: flex;
      gap: 1rem;
      padding-block: 1rem;
      border-bottom: 2px solid var(--fondo);
    }
    .resumen li:first-child {
      padding-top: 0;
    }
    .resumen img {
      flex: none;
      width: 6rem;
      height: 6rem;
      padding: 0.25rem;
      border-radius: var(--radio-s);
      background: var(--tono);
    }
    .linea {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: 0.25rem 1rem;
    }
    .linea a {
      font-weight: 700;
      line-height: 1.25;
      text-decoration: none;
    }
    .linea a:hover {
      text-decoration: underline;
    }
    .linea app-cantidad {
      justify-self: start;
    }
    .linea .boton-texto {
      justify-self: end;
    }
    .total {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 0 1rem;
      padding-top: 1.25rem;
      font-size: 1.75rem;
      font-weight: 750;
    }
    .total span {
      font-size: 1.0625rem;
      font-weight: 400;
    }
    strong,
    .total {
      font-variant-numeric: tabular-nums;
    }
    form h2 {
      font-size: 1.75rem;
    }
    .pareja {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.15rem 1rem;
    }
    fieldset {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      padding: 0;
      border: 0;
    }
    legend {
      margin-bottom: 0.35rem;
      font-weight: 650;
    }
    fieldset label {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.75rem 1rem;
      border: 2px solid var(--linea);
      border-radius: var(--radio-s);
      cursor: pointer;
    }
    fieldset label:has(:checked) {
      border-color: var(--rosa);
      background: var(--fondo);
    }
    input[type='radio'] {
      width: 1.2rem;
      height: 1.2rem;
      accent-color: var(--rosa);
    }
    .hecho {
      display: grid;
      gap: 1.25rem;
      max-width: 36rem;
      margin-inline: auto;
    }
    @media (max-width: 56rem) {
      .columnas {
        grid-template-columns: 1fr;
      }
    }
    @media (max-width: 30rem) {
      .pareja {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class PaginaCarrito {
  protected readonly carrito = inject(Carrito);
  protected readonly pedido = signal<Pedido | null>(null);

  private readonly datos = signal({
    nombre: '',
    apellidos: '',
    correo: '',
    direccion: '',
    localidad: '',
    codigoPostal: '',
    pago: 'tarjeta',
  });

  protected readonly formulario = form(
    this.datos,
    (f) => {
      obligatorio(f.nombre, 'Escribe tu nombre.');
      obligatorio(f.apellidos, 'Escribe tus apellidos.');
      correoValido(f.correo);
      obligatorio(f.direccion, 'Escribe la dirección de entrega.');
      obligatorio(f.localidad, 'Escribe la localidad.');
      obligatorio(f.codigoPostal, 'Escribe el código postal.');
      pattern(f.codigoPostal, /^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/, {
        message: 'Escribe un código postal español de 5 cifras.',
      });
    },
    {
      submission: {
        // Punto de conexión para el backend y la pasarela de pago.
        action: async () => {
          this.pedido.set({
            nombre: this.datos().nombre.trim(),
            lineas: this.carrito.lineas(),
            total: this.carrito.total(),
          });
          this.carrito.vaciar();
          scrollTo({ top: 0 });
        },
        onInvalid: enfocarPrimerError,
      },
    },
  );
}
