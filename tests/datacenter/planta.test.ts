// SPDX-License-Identifier: MIT
import { describe, expect, it } from 'vitest';
import {
  BAIA,
  BALCAO,
  caminhoAtePorta,
  celulas,
  CORREDOR,
  FRENTE,
  fimDoCorredor,
  paradaDoRack,
  PORTA,
  plantaDaSala,
  portaDoCorredor,
  RACK,
} from '@lib/experience/datacenter/planta';
import { POR_RACK, SALAS } from '@lib/experience/datacenter/salas';

describe('planta do data center', () => {
  it('não põe rack nem nicho em cima de outro, de 1 a 80 racks, e tudo cabe na sala', () => {
    for (let n = 1; n <= 80; n++) {
      const { racks, baias, comprimento } = plantaDaSala(n);
      expect(racks.filter(Boolean)).toHaveLength(n);
      for (const lado of [-1, 1]) {
        const faixas = [
          ...racks.filter((r) => r.lado === lado).map((r) => [r.z - RACK.largura / 2, r.z + RACK.largura / 2]),
          ...baias.filter((b) => b.lado === lado).map((b) => [b.z - BAIA / 2, b.z + BAIA / 2]),
        ].sort((a, b) => b[1]! - a[1]!);
        faixas.forEach((f, i) => {
          if (i) expect(f[1]! - faixas[i - 1]![0]!, `${n} racks`).toBeLessThan(1e-6);
          expect(f[1]).toBeLessThan(0);
          expect(f[0]).toBeGreaterThan(-comprimento);
        });
      }
    }
  });

  it('para em frente ao rack, dentro do corredor', () => {
    for (const r of plantaDaSala(43).racks) {
      const p = paradaDoRack(r);
      expect(p.z).toBe(r.z);
      expect(Math.abs(p.x)).toBeLessThan(2);
    }
  });

  it('separa as portas do mesmo lado e acaba o corredor depois da última', () => {
    const portas = SALAS.map((_s, i) => portaDoCorredor(i));
    for (const lado of [-1, 1]) {
      const zs = portas.filter((p) => p.lado === lado).map((p) => p.z);
      zs.slice(1).forEach((z, i) => expect(zs[i]! - z).toBeGreaterThan(PORTA.largura));
    }
    expect(fimDoCorredor(SALAS.length)).toBeLessThan(portas.at(-1)!.z - PORTA.largura / 2);
  });

  it('leva até cada porta sem atravessar o balcão nem as paredes', () => {
    SALAS.forEach((_s, i) => {
      const c = caminhoAtePorta(i);
      c.slice(1).forEach((b, k) => {
        const a = c[k]!;
        for (let t = 0; t <= 1; t += 0.05) {
          const x = a.x + (b.x - a.x) * t;
          const z = a.z + (b.z - a.z) * t;
          expect(Math.abs(x) < BALCAO.largura / 2 && z < BALCAO.frente && z > BALCAO.fundo).toBe(false);
          if (z < -4) expect(Math.abs(x)).toBeLessThan(CORREDOR.meia);
        }
      });
    });
  });

  it('dá uma gaveta por item, sem sobrepor e dentro do rack', () => {
    for (const aspecto of [0.25, 1, 5])
      for (let n = 1; n <= POR_RACK; n++) {
        const cs = celulas(n, aspecto);
        expect(cs).toHaveLength(n);
        expect(new Set(cs.map((c) => `${c.x.toFixed(4)},${c.y.toFixed(4)}`)).size).toBe(n);
        for (const c of cs) {
          expect(Math.abs(c.x) + c.largura / 2).toBeLessThanOrEqual(FRENTE.largura / 2 + 1e-9);
          expect(c.y - c.altura / 2).toBeGreaterThanOrEqual(FRENTE.base - 1e-9);
          expect(c.y + c.altura / 2).toBeLessThan(RACK.altura);
        }
      }
  });
});
