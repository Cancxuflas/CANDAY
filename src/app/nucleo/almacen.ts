/** Acceso a localStorage que no falla si está bloqueado, lleno o corrupto. */
export function leer(clave: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(clave) ?? 'null');
  } catch {
    return null;
  }
}

export function guardar(clave: string, valor: unknown): void {
  try {
    if (valor === null) localStorage.removeItem(clave);
    else localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // Sin almacenamiento, los datos duran lo que dure la pestaña.
  }
}
