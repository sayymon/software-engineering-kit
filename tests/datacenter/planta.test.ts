// SPDX-License-Identifier: MIT
import { describe, expect, it } from 'vitest';
import { enquadrar, PORTA, plantaDaRecepcao, plantaDaSala, projetar, RACK, UNIDADES_POR_RACK, unidade, type Ponto } from '@lib/experience/datacenter/planta';
import { POR_RACK, SALAS } from '@lib/experience/datacenter/salas';

const sobrepostos = (ps: Ponto[], largura: number, profundidade: number) =>
  ps.flatMap((a, i) => ps.slice(i + 1).filter((b) => Math.abs(a.x - b.x) < largura && Math.abs(a.z - b.z) < profundidade));

describe('planta do data center', () => {
  it('não põe um rack em cima de outro, de 1 a 80 racks', () => {
    for (let n = 1; n <= 80; n++) {
      const { racks, caixa } = plantaDaSala(n);
      expect(racks).toHaveLength(n);
      expect(sobrepostos(racks, RACK.largura, RACK.profundidade), `${n} racks`).toEqual([]);
      for (const r of racks) expect(Math.abs(r.x) + RACK.largura / 2).toBeLessThanOrEqual(caixa.largura / 2);
      for (const r of racks) expect(Math.abs(r.z) + RACK.profundidade / 2).toBeLessThanOrEqual(caixa.profundidade / 2);
    }
  });

  it('dá a cada sala uma porta, sem sobrepor, da esquerda para a direita', () => {
    const { portas } = plantaDaRecepcao(SALAS.length);
    expect(portas).toHaveLength(SALAS.length);
    expect(sobrepostos(portas, PORTA.largura, PORTA.profundidade)).toEqual([]);
    expect(portas.map((p) => p.x)).toEqual([...portas.map((p) => p.x)].sort((a, b) => a - b));
  });

  it('tem uma unidade para cada item de um rack, sem sobrepor e dentro dele', () => {
    expect(UNIDADES_POR_RACK).toBeGreaterThanOrEqual(POR_RACK);
    for (let i = 0; i < POR_RACK; i++) {
      const u = unidade(i);
      expect(u.y - u.altura / 2).toBeGreaterThan(0);
      expect(u.y + u.altura / 2).toBeLessThan(RACK.altura);
      if (i) expect(unidade(i - 1).y - u.y).toBeGreaterThanOrEqual(u.altura);
    }
  });

  it('enquadra a sala inteira em tela larga e estreita', () => {
    const fov = (38 * Math.PI) / 180;
    for (const aspecto of [0.6, 1, 2.2]) {
      const { racks, caixa } = plantaDaSala(41);
      const vista = enquadrar(caixa, aspecto, fov, 0.7);
      for (const r of racks) {
        const t = projetar(vista, { x: r.x, y: r.y + RACK.altura, z: r.z }, aspecto, fov);
        expect(t.profundidade).toBeGreaterThan(0);
        expect(Math.abs(t.x)).toBeLessThanOrEqual(1);
        expect(Math.abs(t.y)).toBeLessThanOrEqual(1);
      }
    }
  });
});
