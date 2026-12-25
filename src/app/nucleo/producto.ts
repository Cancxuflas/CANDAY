export type CategoriaId =
  | 'gominolas'
  | 'chocolate'
  | 'caramelos'
  | 'regaliz'
  | 'chicles'
  | 'sin-azucar';

export interface Producto {
  /** Identifica el producto en la URL y da nombre a su imagen. */
  readonly id: string;
  readonly marca: string;
  readonly nombre: string;
  readonly descripcion: string;
  /** Precio en euros, IVA incluido. */
  readonly precio: number;
  /** Cómo se vende: «Bolsa de 1 kg», «Caja de 200 uds.»… */
  readonly formato: string;
  /** Peso neto total, si se vende al peso. */
  readonly gramos?: number;
  readonly categoria: CategoriaId;
  /** Puesto en el Top 3 de su categoría, si está en él. */
  readonly top?: number;
  readonly imagen: string;
}

export interface Categoria {
  readonly id: CategoriaId;
  readonly nombre: string;
}
