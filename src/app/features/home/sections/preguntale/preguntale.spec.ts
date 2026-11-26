import { mensajePregunta } from './preguntale';

describe('Pregúntale al doctor', () => {
  it('arma el mensaje con y sin nombre', () => {
    expect(mensajePregunta('  ¿Es malo el café? ', '')).toBe(
      'Hola Dr. Patiño, tengo una pregunta para «Pregúntale al doctor». Mi pregunta es: ¿Es malo el café?',
    );
    expect(mensajePregunta('¿Y el agua?', ' Ana ')).toContain('Me llamo Ana. ');
  });
});
