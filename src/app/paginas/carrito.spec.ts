import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Carrito } from '../nucleo/carrito';
import { PaginaCarrito } from './carrito';

registerLocaleData(localeEs);

describe('Página del carrito', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    window.scrollTo = () => undefined;
  });

  async function abrir() {
    const fixture = TestBed.createComponent(PaginaCarrito);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const enviar = async () => {
      el.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
      await fixture.whenStable();
    };
    return { fixture, el, enviar };
  }

  it('avisa si está vacío', async () => {
    const { el } = await abrir();
    expect(el.textContent).toContain('Tu carrito está vacío');
  });

  it('no compra con datos incompletos y explica los errores', async () => {
    const { fixture, el, enviar } = await abrir();
    const carrito = TestBed.inject(Carrito);
    carrito.agregar('snickers');
    await fixture.whenStable();
    await enviar();
    expect(el.textContent).toContain('Escribe tu nombre.');
    expect(carrito.cantidad()).toBe(1);
  });

  it('rechaza espacios en blanco y códigos postales que no existen', async () => {
    const { fixture, el, enviar } = await abrir();
    TestBed.inject(Carrito).agregar('snickers');
    await fixture.whenStable();
    for (const [id, valor] of [
      ['nombre', '   '],
      ['cp', '99999'],
    ]) {
      const campo = el.querySelector<HTMLInputElement>('#' + id)!;
      campo.value = valor;
      campo.dispatchEvent(new Event('input'));
    }
    await enviar();
    expect(el.textContent).toContain('Escribe tu nombre.');
    expect(el.textContent).toContain('código postal español');
  });

  it('confirma el pedido y vacía el carrito', async () => {
    const { fixture, el, enviar } = await abrir();
    const carrito = TestBed.inject(Carrito);
    carrito.agregar('snickers', 2);
    await fixture.whenStable();
    const datos = { nombre: 'Eva', apellidos: 'Gil', correo: 'eva@correo.com', direccion: 'Sol 1', localidad: 'Madrid', cp: '28001' };
    for (const [id, valor] of Object.entries(datos)) {
      const campo = el.querySelector<HTMLInputElement>('#' + id)!;
      campo.value = valor;
      campo.dispatchEvent(new Event('input'));
    }
    await enviar();
    expect(el.textContent).toContain('¡Listo, Eva!');
    expect(carrito.cantidad()).toBe(0);
  });
});
