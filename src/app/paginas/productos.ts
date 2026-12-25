import { afterRenderEffect, Component, computed, ElementRef, inject, input, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Catalogo } from '../nucleo/catalogo';
import { TarjetaProducto } from '../ui/tarjeta-producto';

@Component({
  selector: 'app-productos',
  imports: [RouterLink, TarjetaProducto],
  template: `
    <div class="contenedor pagina">
      <header class="cabeza">
        <h1>{{ catalogo.nombreCategoria(activa() ?? '') || 'Todas las chuches' }}</h1>
        <p class="entradilla">Elige tus favoritas y recíbelas en casa en 24 h.</p>
      </header>

      <div class="filtros">
        <nav aria-label="Categorías">
          <a routerLink="." [queryParams]="{ categoria: null }" queryParamsHandling="merge"
            [attr.aria-current]="activa() ? null : 'true'">Todas</a>
          @for (c of catalogo.categorias; track c.id) {
            <a
              routerLink="."
              [queryParams]="{ categoria: c.id }"
              queryParamsHandling="merge"
              [attr.data-categoria]="c.id"
              [attr.aria-current]="activa() === c.id ? 'true' : null"
              >{{ c.nombre }}</a
            >
          }
        </nav>
        <div class="controles">
          <div class="campo">
            <label for="buscar">Buscar</label>
            <input
              #texto
              id="buscar"
              type="search"
              autocomplete="off"
              (input)="filtrar({ q: texto.value || null })"
            />
          </div>
          <div class="campo">
            <label for="marca">Marca</label>
            <select #selMarca id="marca" (change)="filtrar({ marca: selMarca.value || null })">
              <option value="">Todas</option>
              @for (m of catalogo.marcas; track m) {
                <option [value]="m" [selected]="m === marca()">{{ m }}</option>
              }
            </select>
          </div>
          <div class="campo">
            <label for="orden">Ordenar por</label>
            <select #sel id="orden" (change)="filtrar({ orden: sel.value || null })">
              @for (o of ordenes; track o.id) {
                <option [value]="o.id" [selected]="o.id === (orden() ?? '')">{{ o.texto }}</option>
              }
            </select>
          </div>
        </div>
      </div>

      <p class="recuento" role="status">
        {{ resultados().length }} {{ resultados().length === 1 ? 'producto' : 'productos' }}
      </p>
      <div class="rejilla">
        @for (producto of resultados(); track producto.id) {
          <app-tarjeta-producto [producto]="producto" [prioritaria]="$index < 4" />
        } @empty {
          <div class="panel vacio">
            <h2>Aquí no hay chuches</h2>
            <p>Ningún producto coincide con tu búsqueda.</p>
            <a class="boton" routerLink=".">Quitar filtros</a>
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    .filtros {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      justify-content: space-between;
      gap: 1.25rem 2rem;
      margin-bottom: 2rem;
    }
    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    nav a {
      padding: 0.6rem 1.1rem;
      border-radius: 99rem;
      background: var(--papel);
      font-weight: 650;
      text-decoration: none;
    }
    nav a:hover {
      background: var(--linea);
    }
    nav a[aria-current] {
      background: var(--tono, var(--tinta));
      color: var(--tinta-fija);
    }
    nav a[aria-current]:not([data-categoria]) {
      color: var(--papel);
    }
    .controles {
      display: flex;
      flex: 0 1 40rem;
      gap: 0.75rem;
    }
    .controles .campo {
      flex: 1;
      min-width: 0;
    }
    @media (max-width: 36rem) {
      .controles {
        flex-wrap: wrap;
      }
      .controles .campo:first-child {
        flex-basis: 100%;
      }
    }
    .recuento {
      margin-bottom: 1rem;
      color: var(--tinta-suave);
    }
    .vacio {
      grid-column: 1 / -1;
      display: grid;
      justify-items: start;
      gap: 1rem;
    }
  `,
})
export class Productos {
  // Llegan de la URL: los filtros se pueden compartir y el botón atrás funciona.
  readonly categoria = input<string>();
  readonly q = input<string>();
  readonly marca = input<string>();
  readonly orden = input<string>();

  protected readonly catalogo = inject(Catalogo);
  private readonly router = inject(Router);

  protected readonly ordenes = [
    { id: '', texto: 'Destacados' },
    { id: 'precio-asc', texto: 'Precio: de menor a mayor' },
    { id: 'precio-desc', texto: 'Precio: de mayor a menor' },
    { id: 'nombre', texto: 'Nombre' },
  ];

  /** Una categoría inventada en la URL equivale a no filtrar. */
  protected readonly activa = computed(() =>
    this.catalogo.nombreCategoria(this.categoria() ?? '') ? this.categoria() : undefined,
  );

  protected readonly resultados = computed(() =>
    this.catalogo.buscar({
      texto: this.q(),
      categoria: this.activa(),
      marca: this.marca(),
      orden: this.orden(),
    }),
  );

  private readonly campoTexto = viewChild.required<ElementRef<HTMLInputElement>>('texto');

  constructor() {
    // Refleja la URL en el buscador, salvo mientras se escribe: la navegación va
    // unos milisegundos por detrás y se comería letras.
    afterRenderEffect(() => {
      const texto = this.q() ?? '';
      const campo = this.campoTexto().nativeElement;
      if (document.activeElement !== campo) campo.value = texto;
    });
  }

  protected filtrar(queryParams: Record<string, string | null>): void {
    this.router.navigate([], { queryParams, queryParamsHandling: 'merge', replaceUrl: true });
  }
}
