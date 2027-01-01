// SPDX-License-Identifier: MIT
// Signs with the names of doors and racks: one picture and one mesh for all of them.
import { BufferAttribute, BufferGeometry, CanvasTexture, Color, Mesh, MeshBasicMaterial, SRGBColorSpace } from 'three';
import { escrever } from './telas';

export interface Placa {
  nome: string;
  /** Second line, smaller. */
  linha?: string;
  cor: number;
  x: number;
  y: number;
  z: number;
  ry: number;
}

const COLUNAS = 4;
const PX = 384;

/** `tamanho` in meters. The last signs may repeat a name: each one is drawn once. */
export function criarPlacas(placas: readonly Placa[], [l, a]: readonly [number, number]): { malha: Mesh; soltar(): void } {
  const chaves = [...new Map(placas.map((p) => [p.nome, p])).values()];
  const alto = Math.round((PX * a) / l);
  const linhas = Math.ceil(chaves.length / COLUNAS);
  const canvas = document.createElement('canvas');
  canvas.width = PX * COLUNAS;
  canvas.height = alto * linhas;
  const c = canvas.getContext('2d')!;
  c.textAlign = 'center';
  chaves.forEach((p, i) => {
    const x = (i % COLUNAS) * PX;
    const y = Math.floor(i / COLUNAS) * alto;
    const cor = `#${new Color(p.cor).getHexString()}`;
    c.fillStyle = '#0a0d18';
    c.fillRect(x, y, PX, alto);
    c.fillStyle = cor;
    c.fillRect(x, y + alto - 6, PX, 6);
    c.fillStyle = '#ffffff';
    escrever(c, p.nome, x + PX / 2, y + alto * (p.linha ? 0.38 : 0.46), PX - 28, alto * (p.linha ? 0.5 : 0.8), alto * 0.42, 2, 700);
    if (p.linha) {
      c.fillStyle = cor;
      escrever(c, p.linha, x + PX / 2, y + alto * 0.77, PX - 28, alto * 0.3, alto * 0.2, 1, 600);
    }
  });
  const textura = new CanvasTexture(canvas);
  textura.colorSpace = SRGBColorSpace;
  textura.anisotropy = 8;
  const pos: number[] = [];
  const uv: number[] = [];
  for (const p of placas) {
    const i = chaves.findIndex((k) => k.nome === p.nome);
    const u = (i % COLUNAS) / COLUNAS;
    const v = 1 - Math.floor(i / COLUNAS) / linhas;
    const canto = (sx: number, sy: number) => {
      pos.push(p.x + Math.cos(p.ry) * sx * (l / 2), p.y + sy * (a / 2), p.z - Math.sin(p.ry) * sx * (l / 2));
      uv.push(u + (sx > 0 ? 1 / COLUNAS : 0), v - (sy < 0 ? 1 / linhas : 0));
    };
    for (const [sx, sy] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, -1],
      [1, 1],
      [-1, 1],
    ] as const)
      canto(sx, sy);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  const material = new MeshBasicMaterial({ map: textura });
  material.color.setScalar(1.25);
  return {
    malha: new Mesh(g, material),
    soltar() {
      g.dispose();
      material.dispose();
      textura.dispose();
    },
  };
}
