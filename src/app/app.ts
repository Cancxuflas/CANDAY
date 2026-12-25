import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Avisador } from './ui/avisador';
import { Cabecera } from './ui/cabecera';
import { Pie } from './ui/pie';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cabecera, Pie, Avisador],
  template: `
    <app-cabecera />
    <main id="contenido" tabindex="-1"><router-outlet /></main>
    <app-pie />
    <app-avisador />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
    }
    main {
      flex: 1;
      outline: none;
    }
  `,
})
export class App {}
