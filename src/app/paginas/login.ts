import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { Sesion } from '../nucleo/sesion';
import { correoValido, enfocarPrimerError } from '../nucleo/validacion';
import { ErrorCampo } from '../ui/error-campo';

@Component({
  selector: 'app-login',
  imports: [FormField, FormRoot, RouterLink, ErrorCampo],
  styleUrl: './acceso.css',
  template: `
    <div class="contenedor pagina">
      <div class="panel">
        <h1>Iniciar sesión</h1>
        <p class="nota">Demostración: entra con cualquier correo y contraseña inventada.</p>
        <form class="formulario" [formRoot]="formulario">
          <div class="campo">
            <label for="correo">Correo electrónico</label>
            <input id="correo" type="email" autocomplete="email" [formField]="formulario.correo" />
            <app-error-campo [campo]="formulario.correo" />
          </div>
          <div class="campo">
            <label for="clave">Contraseña</label>
            <input
              id="clave"
              type="password"
              autocomplete="current-password"
              [formField]="formulario.clave"
            />
            <app-error-campo [campo]="formulario.clave" />
          </div>
          <button class="boton">Iniciar sesión</button>
        </form>
        <p>¿No tienes cuenta? <a routerLink="/registro">Regístrate</a></p>
      </div>
    </div>
  `,
})
export class Login {
  private readonly sesion = inject(Sesion);
  private readonly router = inject(Router);
  private readonly datos = signal({ correo: '', clave: '' });

  protected readonly formulario = form(
    this.datos,
    (f) => {
      correoValido(f.correo);
      required(f.clave, { message: 'Escribe tu contraseña.' });
    },
    {
      submission: {
        action: async () => {
          this.sesion.entrar(this.datos().correo.split('@')[0]);
          await this.router.navigateByUrl('/');
        },
        onInvalid: enfocarPrimerError,
      },
    },
  );
}
