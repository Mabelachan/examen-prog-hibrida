import { FormatoFechaPipe } from './formato-fecha-pipe';

describe('FormatoFechaPipe', () => {
  it('create an instance', () => {
    const pipe = new FormatoFechaPipe();
    expect(pipe).toBeTruthy();
  });

  it('formatea ISO en fecha con guiones y hora local', () => {
    const pipe = new FormatoFechaPipe();
    const salida = pipe.transform('2026-05-14T16:30:00.000Z');
    expect(salida).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/);
  });
});
