import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-no-encontrada',
  imports: [NgOptimizedImage, RouterLink],
  template: `
    <div class="contenedor pagina">
      <img ngSrc="img/chuches/trolli-pulpos-brillo.webp" width="640" height="640" alt="" priority />
      <h1>Esta página se la ha comido alguien</h1>
      <p class="entradilla">La dirección no existe o ha cambiado.</p>
      <a class="boton" routerLink="/">Volver al inicio</a>
    </div>
  `,
  styles: `
    .pagina {
      display: grid;
      justify-items: center;
      gap: 1.25rem;
      text-align: center;
    }
    img {
      width: 13rem;
    }
  `,
})
export class NoEncontrada {}
