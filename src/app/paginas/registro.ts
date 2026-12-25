import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, minLength, required, validate } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { Sesion } from '../nucleo/sesion';
import { correoValido, enfocarPrimerError, obligatorio } from '../nucleo/validacion';
import { ErrorCampo } from '../ui/error-campo';

@Component({
  selector: 'app-registro',
  imports: [FormField, FormRoot, RouterLink, ErrorCampo],
  styleUrl: './acceso.css',
  template: `
    <div class="contenedor pagina">
      <div class="panel">
        <h1>Crear cuenta</h1>
        <p class="nota">Demostración: usa una contraseña inventada. No se guarda en ningún sitio.</p>
        <form class="formulario" [formRoot]="formulario">
          <div class="campo">
            <label for="nombre">Nombre de usuario</label>
            <input id="nombre" autocomplete="username" [formField]="formulario.nombre" />
            <app-error-campo [campo]="formulario.nombre" />
          </div>
          <div class="campo">
            <label for="correo">Correo electrónico</label>
            <input id="correo" type="email" autocomplete="email" [formField]="formulario.correo" />
            <app-error-campo [campo]="formulario.correo" />
          </div>
          <div class="campo">
            <label for="clave">Contraseña (mínimo 8 caracteres)</label>
            <input
              id="clave"
              type="password"
              autocomplete="new-password"
              [formField]="formulario.clave"
            />
            <app-error-campo [campo]="formulario.clave" />
          </div>
          <div class="campo">
            <label for="repetida">Repite la contraseña</label>
            <input
              id="repetida"
              type="password"
              autocomplete="new-password"
              [formField]="formulario.repetida"
            />
            <app-error-campo [campo]="formulario.repetida" />
          </div>
          <button class="boton">Registrarse</button>
        </form>
        <p>¿Ya tienes cuenta? <a routerLink="/login">Inicia sesión</a></p>
      </div>
    </div>
  `,
})
export class Registro {
  private readonly sesion = inject(Sesion);
  private readonly router = inject(Router);
  private readonly datos = signal({ nombre: '', correo: '', clave: '', repetida: '' });

  protected readonly formulario = form(
    this.datos,
    (f) => {
      obligatorio(f.nombre, 'Elige un nombre de usuario.');
      correoValido(f.correo);
      required(f.clave, { message: 'Elige una contraseña.' });
      minLength(f.clave, 8, { message: 'Usa al menos 8 caracteres.' });
      validate(f.repetida, ({ value, valueOf }) =>
        value() === valueOf(f.clave)
          ? undefined
          : { kind: 'distinta', message: 'Las contraseñas no coinciden.' },
      );
    },
    {
      submission: {
        action: async () => {
          this.sesion.entrar(this.datos().nombre.trim());
          await this.router.navigateByUrl('/');
        },
        onInvalid: enfocarPrimerError,
      },
    },
  );
}
