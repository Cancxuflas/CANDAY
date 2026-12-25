import { TestBed } from '@angular/core/testing';
import { Carrito, MAX_UNIDADES } from './carrito';

const SNICKERS = 'snickers'; // 2,75 €

describe('Carrito', () => {
  const abrir = () => {
    const carrito = TestBed.inject(Carrito);
    TestBed.tick(); // ejecuta la carga posterior al primer render
    return carrito;
  };

  beforeEach(() => localStorage.clear());

  it('agrupa unidades del mismo producto y suma el total', () => {
    const carrito = abrir();
    carrito.agregar(SNICKERS);
    carrito.agregar(SNICKERS, 2);
    carrito.agregar('ferrero-rocher');
    expect(carrito.lineas().length).toBe(2);
    expect(carrito.cantidad()).toBe(4);
    expect(carrito.total()).toBe(14.2);
  });

  it('quita la línea al llegar a cero y limita el máximo', () => {
    const carrito = abrir();
    carrito.agregar(SNICKERS, 500);
    expect(carrito.cantidad()).toBe(MAX_UNIDADES);
    carrito.fijar(SNICKERS, 0);
    expect(carrito.lineas()).toEqual([]);
  });

  it('recupera el carrito guardado', () => {
    abrir().agregar(SNICKERS, 2);
    TestBed.resetTestingModule();
    expect(abrir().cantidad()).toBe(2);
  });

  it('dice cuántas unidades han entrado al llegar al máximo', () => {
    const carrito = abrir();
    expect(carrito.agregar(SNICKERS, 98)).toBe(98);
    expect(carrito.agregar(SNICKERS, 5)).toBe(1);
    expect(carrito.agregar(SNICKERS)).toBe(0);
  });

  it('descarta datos corruptos o productos que ya no existen', () => {
    localStorage.setItem('carrito', '[{"id":1,"nombre":"Gomitas de Osito"},{"id":"snickers","cantidad":-4},null,7]');
    expect(abrir().lineas()).toEqual([]);
    TestBed.resetTestingModule();
    localStorage.setItem('carrito', '{no es json');
    expect(abrir().listo()).toBe(true);
  });
});
