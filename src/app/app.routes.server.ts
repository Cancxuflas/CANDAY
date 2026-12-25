import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { Catalogo } from './nucleo/catalogo';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'productos/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () =>
      inject(Catalogo).productos.map((producto) => ({ id: producto.id })),
  },
  // Enlaces antiguos: los resuelve el navegador.
  { path: 'detalle/:id', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender },
];
