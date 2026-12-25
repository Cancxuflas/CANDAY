import { TestBed } from '@angular/core/testing';
import { Tema } from './tema';

describe('Tema', () => {
  it('cambia el documento y recuerda la elección', () => {
    localStorage.clear();
    const tema = TestBed.inject(Tema);
    TestBed.tick();
    tema.alternar();
    expect(document.documentElement.dataset['tema']).toBe('oscuro');
    expect(localStorage.getItem('canday.tema')).toBe('"oscuro"');
    tema.alternar();
    expect(document.documentElement.dataset['tema']).toBeUndefined();
    expect(localStorage.getItem('canday.tema')).toBeNull();
  });
});
