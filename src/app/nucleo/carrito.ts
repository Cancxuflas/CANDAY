import { afterNextRender, computed, inject, Service, signal } from '@angular/core';
import { guardar, leer } from './almacen';
import { Catalogo } from './catalogo';
import { Producto } from './producto';

const CLAVE = 'carrito';
export const MAX_UNIDADES = 99;

export interface Linea {
  readonly producto: Producto;
  readonly cantidad: number;
}

@Service()
export class Carrito {
  private readonly catalogo = inject(Catalogo);
  /** id de producto → unidades */
  private readonly unidades = signal<ReadonlyMap<string, number>>(new Map());

  /** Falso hasta leer el navegador: evita enseñar «carrito vacío» por error. */
  readonly listo = signal(false);

  readonly lineas = computed<Linea[]>(() =>
    [...this.unidades()].flatMap(([id, cantidad]) => {
      const producto = this.catalogo.porId(id);
      return producto ? [{ producto, cantidad }] : [];
    }),
  );
  readonly cantidad = computed(() => this.lineas().reduce((n, l) => n + l.cantidad, 0));
  readonly total = computed(
    // En céntimos, para no arrastrar errores de coma flotante.
    () =>
      this.lineas().reduce((n, l) => n + Math.round(l.producto.precio * 100) * l.cantidad, 0) / 100,
  );

  constructor() {
    // El HTML prerenderizado no conoce el carrito: se carga tras hidratar.
    afterNextRender(() => this.cargar());
  }

  /** Devuelve las unidades añadidas: pueden ser menos si se llega al máximo. */
  agregar(id: string, cantidad = 1): number {
    const antes = this.unidades().get(id) ?? 0;
    this.fijar(id, antes + cantidad);
    return this.unidades().get(id)! - antes;
  }

  fijar(id: string, cantidad: number): void {
    const siguiente = new Map(this.unidades());
    if (cantidad > 0) siguiente.set(id, Math.min(cantidad, MAX_UNIDADES));
    else siguiente.delete(id);
    this.actualizar(siguiente);
  }

  quitar(id: string): void {
    this.fijar(id, 0);
  }

  vaciar(): void {
    this.actualizar(new Map());
  }

  private actualizar(unidades: ReadonlyMap<string, number>): void {
    this.unidades.set(unidades);
    guardar(
      CLAVE,
      [...unidades].map(([id, cantidad]) => ({ id, cantidad })),
    );
  }

  private cargar(): void {
    const guardado = leer(CLAVE);
    const unidades = new Map<string, number>();
    if (Array.isArray(guardado)) {
      for (const { id, cantidad } of guardado.filter((l) => l && typeof l === 'object')) {
        if (this.catalogo.porId(id) && Number.isInteger(cantidad) && cantidad > 0) {
          unidades.set(id, Math.min((unidades.get(id) ?? 0) + cantidad, MAX_UNIDADES));
        }
      }
    }
    this.unidades.set(unidades);
    this.listo.set(true);
  }
}
