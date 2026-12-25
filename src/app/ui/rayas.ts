import { Component } from '@angular/core';

/** Las rayas diagonales del logo. Decorativas; se colocan con CSS desde fuera. */
@Component({
  selector: 'app-rayas',
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice">
      @for (raya of rayas; track $index) {
        <line
          pathLength="1"
          [attr.x1]="raya.x"
          [attr.y1]="raya.y"
          [attr.x2]="raya.x + raya.largo"
          [attr.y2]="raya.y - raya.largo * 0.72"
          [attr.stroke]="raya.color"
          [attr.stroke-width]="raya.grosor"
          [style.animation-delay.ms]="$index * 70"
        />
      }
    </svg>
  `,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    line {
      stroke-linecap: round;
      stroke-dasharray: 1 2;
      animation: trazar 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
    }
    @keyframes trazar {
      from {
        stroke-dashoffset: 1;
        opacity: 0;
      }
    }
  `,
})
export class Rayas {
  protected readonly rayas = [
    { x: 40, y: 330, largo: 330, grosor: 46, color: 'var(--naranja)' },
    { x: 30, y: 430, largo: 470, grosor: 58, color: 'var(--cian)' },
    { x: 150, y: 440, largo: 400, grosor: 40, color: 'var(--amarillo)' },
    { x: 230, y: 470, largo: 330, grosor: 54, color: 'var(--lima)' },
    { x: 400, y: 440, largo: 150, grosor: 34, color: 'var(--chicle)' },
  ];
}
