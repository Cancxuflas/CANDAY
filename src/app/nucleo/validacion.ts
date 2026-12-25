import { email, FieldTree, required, SchemaPath, validate } from '@angular/forms/signals';

/** Obligatorio de verdad: escribir solo espacios no cuenta. */
export function obligatorio(campo: SchemaPath<string>, message: string): void {
  required(campo, { message });
  validate(campo, ({ value }) => (value().trim() ? undefined : { kind: 'vacio', message }));
}

export function correoValido(campo: SchemaPath<string>): void {
  required(campo, { message: 'Escribe tu correo electrónico.' });
  email(campo, { message: 'Ese correo no parece completo. Ejemplo: nombre@correo.com' });
}

/** Lleva el foco al primer campo con error cuando se intenta enviar. */
export function enfocarPrimerError(formulario: FieldTree<unknown>): void {
  formulario().errorSummary()[0]?.fieldTree().focusBoundControl();
}
