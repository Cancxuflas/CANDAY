import { existsSync } from 'node:fs';
import { TestBed } from '@angular/core/testing';
import { Catalogo } from './catalogo';

describe('Catalogo', () => {
  let catalogo: Catalogo;
  const nombres = (filtro: Parameters<Catalogo['buscar']>[0]) =>
    catalogo.buscar(filtro).map((p) => p.nombre);

  beforeEach(() => (catalogo = TestBed.inject(Catalogo)));

  it('busca sin distinguir tildes ni mayúsculas', () => {
    expect(nombres({ texto: 'PICTOLIN sin azucar' })).toEqual(['Pictolín sin azúcar']);
  });

  it('combina marca, categoría y orden por precio', () => {
    expect(nombres({ marca: 'Haribo', categoria: 'regaliz', orden: 'precio-asc' })).toEqual([
      'Regaliz Oro',
      'Mega Torcidas rojas',
      'Discos de regaliz negro',
    ]);
  });

  it('ignora un orden desconocido y no altera el catálogo', () => {
    const original = catalogo.productos.map((p) => p.id);
    catalogo.buscar({ orden: 'precio-desc' });
    expect(catalogo.buscar({ orden: 'x' }).map((p) => p.id)).toEqual(original);
  });

  it('no hay productos repetidos, sin precio, sin marca ni sin categoría', () => {
    const { productos } = catalogo;
    expect(new Set(productos.map((p) => p.id)).size).toBe(productos.length);
    for (const p of productos) {
      expect(p.precio, p.id).toBeGreaterThan(0);
      expect(p.marca && p.formato, p.id).toBeTruthy();
      expect(catalogo.nombreCategoria(p.categoria), p.id).not.toBe('');
    }
  });

  it('todas las fotos existen', () => {
    for (const p of catalogo.productos) expect(existsSync(`public/${p.imagen}`), p.id).toBe(true);
  });

  it('cada categoría tiene un Top 3 completo', () => {
    for (const { categoria, productos } of catalogo.tops) {
      expect(productos.map((p) => p.top), categoria.id).toEqual([1, 2, 3]);
    }
  });
});
