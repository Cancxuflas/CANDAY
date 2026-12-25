import { afterRenderEffect, Component, ElementRef, inject, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';

let siguiente = 0;

/** Primer error de un campo, visible solo cuando la persona ya ha pasado por él. */
@Component({
  selector: 'app-error-campo',
  template: `
    @let estado = campo()();
    @if (estado.touched() && estado.errors()[0]; as error) {
      <p [id]="id">{{ error.message }}</p>
    }
  `,
  styles: `
    p {
      color: var(--error);
      font-size: 0.95rem;
      font-weight: 600;
      line-height: 1.35;
    }
  `,
})
export class ErrorCampo {
  readonly campo = input.required<FieldTree<string>>();
  protected readonly id = `error-${siguiente++}`;

  constructor() {
    const control = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    // Asocia el mensaje al control que lo precede, para lectores de pantalla.
    afterRenderEffect(() => {
      const estado = this.campo()();
      const error = estado.touched() && estado.invalid();
      control.previousElementSibling?.setAttribute('aria-invalid', String(error));
      control.previousElementSibling?.setAttribute('aria-describedby', error ? this.id : '');
    });
  }
}
