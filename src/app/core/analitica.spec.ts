import { seccionDe, sinDatosPersonales, tipoDeEnlace } from './analitica';

describe('analítica', () => {
  it('no cuenta el nombre de la carta de Papá Noel', () => {
    expect(sinDatosPersonales('https://x.app/?para=Ana%20Mar%C3%ADa&ir=adviento')).toBe(
      'https://x.app/?ir=adviento',
    );
    expect(sinDatosPersonales('https://x.app/#para=Ana')).toBe('https://x.app/');
    expect(sinDatosPersonales('https://x.app/servicios/chequeo-preventivo')).toBe(
      'https://x.app/servicios/chequeo-preventivo',
    );
    expect(sinDatosPersonales('no es url')).toBe('no es url');
  });

  it('reconoce los enlaces que se cuentan', () => {
    expect(tipoDeEnlace('https://wa.me/573126885199?text=hola')).toBe('whatsapp');
    expect(tipoDeEnlace('https://wa.me/?text=mira')).toBeNull();
    expect(tipoDeEnlace('https://www.instagram.com/dr.jeisonpatino/')).toBe('instagram');
    expect(tipoDeEnlace('https://www.google.com/maps/search/?api=1&query=x')).toBe('mapa');
    expect(tipoDeEnlace('#reserva')).toBeNull();
    expect(tipoDeEnlace('https://www.paho.org/es')).toBeNull();
  });

  it('nombra la sección desde donde se hizo el clic', () => {
    document.body.innerHTML =
      '<section id="reserva"><a id="x" href="#">a</a></section><footer><a id="y">b</a></footer>';
    expect(seccionDe(document.getElementById('x')!)).toBe('reserva');
    expect(seccionDe(document.getElementById('y')!)).toBe('footer');
  });
});
