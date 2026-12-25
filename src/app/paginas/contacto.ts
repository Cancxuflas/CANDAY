import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { form, FormField, FormRoot, minLength } from '@angular/forms/signals';
import { correoValido, enfocarPrimerError, obligatorio } from '../nucleo/validacion';
import { ErrorCampo } from '../ui/error-campo';

@Component({
  selector: 'app-contacto',
  imports: [NgOptimizedImage, FormField, FormRoot, ErrorCampo],
  template: `
    <div class="contenedor pagina">
      <div>
        <header class="cabeza">
          <h1>Escríbenos</h1>
          <p class="entradilla">¿Dudas, sugerencias o simplemente quieres saludarnos?</p>
        </header>
        <p>También estamos en Instagram y Facebook como <strong>&#64;canday</strong>.</p>
        <img ngSrc="img/chuches/vidal-fresas-silvestres.webp" width="640" height="640" alt="" priority />
      </div>

      <div class="panel">
        @if (enviado(); as nombre) {
          <div class="formulario" role="status">
            <h2>¡Gracias, {{ nombre }}!</h2>
            <p class="nota">
              Esto es una demostración: tu mensaje está bien escrito, pero aún no hay un servidor que
              lo reciba.
            </p>
            <button type="button" class="boton" (click)="enviado.set('')">Escribir otro</button>
          </div>
        } @else {
          <form class="formulario" [formRoot]="formulario">
            <div class="campo">
              <label for="nombre">Nombre</label>
              <input id="nombre" autocomplete="name" [formField]="formulario.nombre" />
              <app-error-campo [campo]="formulario.nombre" />
            </div>
            <div class="campo">
              <label for="correo">Correo electrónico</label>
              <input id="correo" type="email" autocomplete="email" [formField]="formulario.correo" />
              <app-error-campo [campo]="formulario.correo" />
            </div>
            <div class="campo">
              <label for="mensaje">Mensaje</label>
              <textarea id="mensaje" rows="5" [formField]="formulario.mensaje"></textarea>
              <app-error-campo [campo]="formulario.mensaje" />
            </div>
            <button class="boton">Enviar mensaje</button>
          </form>
        }
      </div>
    </div>
  `,
  styles: `
    .contenedor {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: clamp(1.5rem, 5vw, 4rem);
      align-items: start;
    }
    .cabeza {
      margin-bottom: 1rem;
    }
    img {
      width: min(100%, 22rem);
      margin-top: 1rem;
    }
    @media (max-width: 48rem) {
      .contenedor {
        grid-template-columns: 1fr;
      }
      img {
        display: none;
      }
    }
  `,
})
export class Contacto {
  protected readonly enviado = signal('');
  private readonly datos = signal({ nombre: '', correo: '', mensaje: '' });

  protected readonly formulario = form(
    this.datos,
    (f) => {
      obligatorio(f.nombre, 'Escribe tu nombre.');
      correoValido(f.correo);
      obligatorio(f.mensaje, 'Cuéntanos qué necesitas.');
      minLength(f.mensaje, 10, { message: 'Cuéntanos un poco más (mínimo 10 caracteres).' });
    },
    {
      submission: {
        action: async () => {
          this.enviado.set(this.datos().nombre.trim());
          this.formulario().reset({ nombre: '', correo: '', mensaje: '' });
        },
        onInvalid: enfocarPrimerError,
      },
    },
  );
}
