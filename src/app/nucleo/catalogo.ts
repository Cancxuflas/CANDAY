import { Service } from '@angular/core';
import { Categoria, Producto } from './producto';
import datos from './productos.json';

export type Orden = 'destacados' | 'precio-asc' | 'precio-desc' | 'nombre';

export interface Filtro {
  readonly texto?: string;
  readonly categoria?: string;
  readonly marca?: string;
  readonly orden?: string;
}

const comparadores: Record<string, (a: Producto, b: Producto) => number> = {
  'precio-asc': (a, b) => a.precio - b.precio,
  'precio-desc': (a, b) => b.precio - a.precio,
  nombre: (a, b) => a.nombre.localeCompare(b.nombre, 'es'),
};

/** Minúsculas y sin tildes, para que «azucar» encuentre «Azúcar». */
const normalizar = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();

@Service()
export class Catalogo {
  readonly productos: readonly Producto[] = (datos as readonly Omit<Producto, 'imagen'>[]).map(
    (p) => ({ ...p, imagen: `img/chuches/${p.id}.webp` }),
  );

  readonly categorias: readonly Categoria[] = [
    { id: 'gominolas', nombre: 'Gominolas' },
    { id: 'chocolate', nombre: 'Chocolate' },
    { id: 'caramelos', nombre: 'Caramelos' },
    { id: 'regaliz', nombre: 'Regaliz' },
    { id: 'chicles', nombre: 'Chicles' },
    { id: 'sin-azucar', nombre: 'Sin azúcar' },
  ];

  readonly marcas = [...new Set(this.productos.map((p) => p.marca))].sort((a, b) =>
    a.localeCompare(b, 'es'),
  );

  /** Las tres mejores de cada categoría, en orden. */
  readonly tops = this.categorias.map((categoria) => ({
    categoria,
    productos: this.productos
      .filter((p) => p.categoria === categoria.id && p.top)
      .sort((a, b) => a.top! - b.top!),
  }));

  porId(id: string): Producto | undefined {
    return this.productos.find((p) => p.id === id);
  }

  nombreCategoria(id: string): string {
    return this.categorias.find((c) => c.id === id)?.nombre ?? '';
  }

  buscar({ texto = '', categoria, marca, orden = '' }: Filtro): Producto[] {
    const aguja = normalizar(texto);
    const encontrados = this.productos.filter(
      (p) =>
        (!categoria || p.categoria === categoria) &&
        (!marca || p.marca === marca) &&
        normalizar(`${p.marca} ${p.nombre} ${p.descripcion}`).includes(aguja),
    );
    const comparar = comparadores[orden];
    return comparar ? encontrados.sort(comparar) : encontrados;
  }
}
