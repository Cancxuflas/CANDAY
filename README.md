# Canday 🍬

Tienda de chuches online hecha con Angular 22: catálogo con búsqueda y filtros, ficha de producto, carrito persistente y proceso de compra.

> Es una demostración sin servidor. La compra, el contacto y el acceso validan los datos, pero no cobran, no envían nada ni autentican a nadie.

## Empezar

Requiere Node 24.15 o superior (también 22.22.3+ o 26+).

```bash
npm install
npm start        # http://localhost:4200
```

| Comando         | Qué hace                                             |
| --------------- | ---------------------------------------------------- |
| `npm start`     | Servidor de desarrollo                               |
| `npm test`      | Pruebas con Vitest                                   |
| `npm run build` | Web estática prerenderizada en `dist/canday/browser` |

## Estructura

```
public/img/        Logo y fotos de producto (WebP)
src/styles.css     Colores, tipografía y piezas comunes
src/app/nucleo/    Datos y estado: catálogo, carrito, sesión, avisos
src/app/ui/        Componentes compartidos
src/app/paginas/   Una página por ruta
```

- **Añadir un producto:** edita `src/app/nucleo/productos.json` y pon su imagen cuadrada en `public/img/chuches/<id>.webp`. Con `"top": 1`, `2` o `3` entra en el Top 3 de su categoría.
- **Conectar un backend:** los puntos de enlace son las `action` de los formularios en `carrito.ts`, `contacto.ts`, `login.ts` y `registro.ts`.

## Fotos y marcas

Proyecto personal, solo para uso local. Las fotos y las marcas son de sus propietarios; productos, precios y fotos se tomaron en diciembre de 2026 de lacasadelasgolosinas.com y tienda.mercadona.es. Antes de publicar la web habría que sustituirlas o pedir permiso.
