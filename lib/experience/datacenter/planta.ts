// SPDX-License-Identifier: MIT
// Floor plan of the data center (spec catalogo-data-center-3d): where the doors, racks and units stand, and how far the camera
// has to be to see them. Fixed and calculated, no randomness. x grows to the right, z towards the person, y up. Pure.

export interface Ponto {
  x: number;
  z: number;
}
/** Box on the floor that holds everything the camera has to show. */
export interface Caixa {
  x: number;
  /** Base of the box; the floor when absent. */
  y?: number;
  z: number;
  largura: number;
  profundidade: number;
  altura: number;
}

export const RACK = { largura: 1.2, profundidade: 0.6, altura: 2.2 } as const;
export const PORTA = { largura: 1.5, profundidade: 0.3, altura: 2.4 } as const;
const PASSO_X = 2.2;
const PASSO_Z = 2.4;
const COLUNAS = 7;
/** Each row stands on a step above the one in front, so its units and names stay in sight. */
export const DEGRAU = 1.3;

/** Racks in rows, centred on x = 0, the first row in front. */
export function plantaDaSala(racks: number, maximo = COLUNAS): { racks: Array<Ponto & { y: number }>; caixa: Caixa } {
  const colunas = Math.min(maximo, Math.max(1, Math.ceil(Math.sqrt(racks * 2))));
  const linhas = Math.max(1, Math.ceil(racks / colunas));
  const frente = ((linhas - 1) * PASSO_Z) / 2;
  const lugares = Array.from({ length: racks }, (_v, i) => {
    const linha = Math.floor(i / colunas);
    return { x: ((i % colunas) - (colunas - 1) / 2) * PASSO_X, y: linha * DEGRAU, z: frente - linha * PASSO_Z };
  });
  // The margin on the sides keeps room for the scenery of the room.
  const altura = RACK.altura + 0.6 + (linhas - 1) * DEGRAU;
  return { racks: lugares, caixa: { x: 0, z: 0, largura: colunas * PASSO_X + 2.6, profundidade: linhas * PASSO_Z + 0.6, altura } };
}

/** Doors in a half circle behind the counter, from left to right. `giro` turns each one to face the centre. */
export function plantaDaRecepcao(portas: number): { portas: Array<Ponto & { giro: number }>; caixa: Caixa } {
  const raio = Math.max(6, portas * 0.82);
  const lugares = Array.from({ length: portas }, (_v, i) => {
    const angulo = portas === 1 ? Math.PI / 2 : Math.PI - (i * Math.PI) / (portas - 1);
    return { x: Math.cos(angulo) * raio, z: raio / 2 - Math.sin(angulo) * raio, giro: Math.PI / 2 - angulo };
  });
  return { portas: lugares, caixa: { x: 0, z: 0, largura: raio * 2 + PORTA.largura, profundidade: raio + 2, altura: PORTA.altura } };
}

export const UNIDADES_POR_RACK = 40;
/** Height of unit `i`, from the top of the rack, and its thickness. */
export function unidade(i: number): { y: number; altura: number } {
  const passo = (RACK.altura - 0.2) / UNIDADES_POR_RACK;
  return { y: RACK.altura - 0.1 - passo * (i + 0.5), altura: passo * 0.7 };
}

export interface Vista {
  /** Point the camera looks at. */
  x: number;
  y: number;
  z: number;
  distancia: number;
  /** Turn around the point, in radians. */
  giro: number;
  /** Height of the look: 0 is level with the floor. */
  inclinacao: number;
}

export function posicaoDaCamera(v: Vista): { x: number; y: number; z: number } {
  const chao = Math.cos(v.inclinacao) * v.distancia;
  return { x: v.x + Math.sin(v.giro) * chao, y: v.y + Math.sin(v.inclinacao) * v.distancia, z: v.z + Math.cos(v.giro) * chao };
}

/** Screen position of a point, from -1 to 1 on both axes. `fov` is the vertical aperture, in radians. */
export function projetar(v: Vista, p: { x: number; y: number; z: number }, aspecto: number, fov: number): { x: number; y: number; profundidade: number } {
  const c = posicaoDaCamera(v);
  const d = { x: p.x - c.x, y: p.y - c.y, z: p.z - c.z };
  const si = Math.sin(v.inclinacao);
  const ci = Math.cos(v.inclinacao);
  const sg = Math.sin(v.giro);
  const cg = Math.cos(v.giro);
  const profundidade = -d.x * sg * ci - d.y * si - d.z * cg * ci;
  const direita = d.x * cg - d.z * sg;
  const cima = -d.x * sg * si + d.y * ci - d.z * cg * si;
  const escala = profundidade * Math.tan(fov / 2);
  return { x: direita / (escala * aspecto), y: cima / escala, profundidade };
}

/** Closest view that keeps the whole box on screen, leaving `margem` of each side free. */
export function enquadrar(caixa: Caixa, aspecto: number, fov: number, inclinacao: number, margem = 0.06): Vista {
  const chao = caixa.y ?? 0;
  const base = { x: caixa.x, y: chao + caixa.altura / 2, z: caixa.z, giro: 0, inclinacao };
  const cantos = [-0.5, 0.5].flatMap((a) =>
    [0, 1].flatMap((b) => [-0.5, 0.5].map((c) => ({ x: caixa.x + a * caixa.largura, y: chao + b * caixa.altura, z: caixa.z + c * caixa.profundidade }))),
  );
  const cabe = (distancia: number) =>
    cantos.every((p) => {
      const t = projetar({ ...base, distancia }, p, aspecto, fov);
      return t.profundidade > 0 && Math.abs(t.x) <= 1 - margem && Math.abs(t.y) <= 1 - margem;
    });
  let perto = 1;
  let longe = 1000;
  for (let i = 0; i < 40; i++) {
    const meio = (perto + longe) / 2;
    if (cabe(meio)) longe = meio;
    else perto = meio;
  }
  return { ...base, distancia: longe };
}
