import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { Catalogo } from './nucleo/catalogo';
import { Inicio } from './paginas/inicio';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Inicio, title: 'Canday · Tu tienda de chuches online' },
  {
    path: 'productos',
    title: 'Productos · Canday',
    loadComponent: () => import('./paginas/productos').then((m) => m.Productos),
  },
  {
    path: 'productos/:id',
    title: (ruta) => {
      const p = inject(Catalogo).porId(ruta.paramMap.get('id')!);
      return `${p ? `${p.nombre} (${p.marca})` : 'Producto no encontrado'} · Canday`;
    },
    loadComponent: () => import('./paginas/detalle').then((m) => m.Detalle),
  },
  {
    path: 'top',
    title: 'Top 3 · Canday',
    loadComponent: () => import('./paginas/top').then((m) => m.Top),
  },
  {
    path: 'nosotros',
    title: 'Sobre nosotros · Canday',
    loadComponent: () => import('./paginas/nosotros').then((m) => m.Nosotros),
  },
  {
    path: 'contacto',
    title: 'Contacto · Canday',
    loadComponent: () => import('./paginas/contacto').then((m) => m.Contacto),
  },
  {
    path: 'carrito',
    title: 'Tu carrito · Canday',
    loadComponent: () => import('./paginas/carrito').then((m) => m.PaginaCarrito),
  },
  {
    path: 'login',
    title: 'Iniciar sesión · Canday',
    loadComponent: () => import('./paginas/login').then((m) => m.Login),
  },
  {
    path: 'registro',
    title: 'Crear cuenta · Canday',
    loadComponent: () => import('./paginas/registro').then((m) => m.Registro),
  },

  // Direcciones de la versión anterior
  { path: 'home', redirectTo: '' },
  { path: 'catalogo', redirectTo: 'productos' },
  // Los productos numerados ya no existen: se enseña el catálogo.
  { path: 'detalle/:id', redirectTo: 'productos' },
  { path: 'top5', redirectTo: 'top' },
  { path: 'aboutus', redirectTo: 'nosotros' },
  { path: 'formulariopago', redirectTo: 'carrito' },
  { path: 'register', redirectTo: 'registro' },

  {
    path: '**',
    title: 'Página no encontrada · Canday',
    loadComponent: () => import('./paginas/no-encontrada').then((m) => m.NoEncontrada),
  },
];
