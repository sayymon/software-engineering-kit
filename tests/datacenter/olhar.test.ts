// SPDX-License-Identifier: MIT
import { describe, expect, it } from 'vitest';
import { giroDaPinca, limitar, moldura, type Tela, ZOOM } from '@lib/experience/datacenter/olhar';
import { RACK } from '@lib/experience/datacenter/planta';

const telas: Array<[string, Tela]> = [
  ['360 x 560', { largura: 348, altura: 544, topo: 50, base: 236, fov: 74 }],
  ['390 x 844', { largura: 388, altura: 740, topo: 50, base: 318, fov: 74 }],
  ['celular deitado', { largura: 830, altura: 512, topo: 50, base: 223, fov: 60 }],
  ['tablet em pé', { largura: 800, altura: 890, topo: 50, base: 382, fov: 74 }],
];
const meiaTela = (t: Tela, a: number) => (Math.tan((t.fov * Math.PI) / 360) * a * t.largura) / t.altura;

describe('moldura da estante com o painel embaixo', () => {
  it.each(telas)('%s: a estante inteira e o SEK Bot cabem na parte livre, lado a lado', (_n, t) => {
    const m = moldura(t, false);
    const livre = 2 * m.longe * Math.tan((t.fov * Math.PI) / 360) * ((t.altura - t.topo - t.base) / t.altura);
    expect(livre).toBeGreaterThanOrEqual(RACK.altura);
    // The rack is to the left of who stepped to the right.
    expect(m.passo + RACK.largura / 2).toBeLessThanOrEqual(meiaTela(t, m.longe));
    expect(m.robo.direita + m.robo.escala * 0.7).toBeLessThanOrEqual(meiaTela(t, m.robo.frente));
    // The camera stays inside the hall, away from the racks of the other wall.
    expect(m.longe).toBeLessThanOrEqual(6);
  });
  it.each(telas)('%s: perto de um item o robô encolhe e continua no quadro', (_n, t) => {
    const m = moldura(t, true);
    expect(m.robo.direita + m.robo.escala * 0.7).toBeLessThanOrEqual(meiaTela(t, m.robo.frente));
    expect(m.robo.escala).toBeLessThanOrEqual(moldura(t, false).robo.escala);
  });
});

describe('pinça', () => {
  it('o zoom tem limites', () => {
    expect(limitar(9, ZOOM)).toBe(ZOOM.maior);
    expect(limitar(0.1, ZOOM)).toBe(ZOOM.menor);
  });
  it('o que está entre os dedos fica no lugar', () => {
    const [x, y] = [0.3, 0.2];
    const g = giroDaPinca(x, y, 1, 2);
    // Turned to the right and up, towards the fingers.
    expect(g.giro).toBeLessThan(0);
    expect(g.sobe).toBeGreaterThan(0);
    expect(Math.tan(Math.atan(x) + g.giro) * 2).toBeCloseTo(x, 5);
    expect(Math.tan(Math.atan(y) - g.sobe) * 2).toBeCloseTo(y, 5);
    expect(giroDaPinca(0, 0, 1, 3)).toEqual({ giro: 0, sobe: 0 });
  });
});
