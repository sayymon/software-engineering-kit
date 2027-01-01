// SPDX-License-Identifier: MIT
// Puts a place together: the lobby with its corridor of doors, or one room. Only one of them exists at a time.
import { BoxGeometry, type Group, Mesh, MeshBasicMaterial, type Object3D } from 'three';
import {
  ATRIO,
  BAIA,
  BALCAO,
  celulas,
  CORREDOR,
  fimDoCorredor,
  plantaDaSala,
  type PlantaDaSala,
  PORTA,
  portaDoCorredor,
  RACK,
  SALA,
} from '@lib/experience/datacenter/planta';
import type { SalaId } from '@lib/experience/datacenter/salas';
import { type Avesso, criarAvesso, type Inicio } from './avesso';
import { espelhar, type Materiais, Oficina, soltar, type Vivo } from './oficina';
import { criarPlacas, type Placa } from './placas';
import type { Destino, RackNaCena } from './renderer';
import { TEMAS } from './salas';
import { livros, MADEIRA, moldura, planta, sofa } from './salas/moveis';
import type { Telas } from './telas';

export interface Cenario {
  grupo: Group;
  vivos: Vivo[];
  /** What a click finds: a door or a rack, by its id. Boxes that are never drawn. */
  alvos: Mesh[];
  longe: number;
  claridade: number;
  cor: number;
  teto: number;
  refletir(): void;
  soltar(): void;
}
export interface Predio extends Cenario {
  /** Home page seen from behind, at the back of the lobby. */
  avesso: Avesso;
  portas: ReadonlyMap<string, { indice: number; folha: Object3D }>;
}
export interface Salao extends Cenario {
  /** Leaf of the door the person came in by. */
  porta: Object3D;
  planta: PlantaDaSala;
  racks: ReadonlyMap<string, number>;
}

/** Id of the way out of a room, among its racks. */
export const ID_DA_SAIDA = 'recepcao';

/** How far behind the entrance of a room its door is. */
const ATRAS = 2.6;

/** Dashboard with the health of the providers: the one of the lobby and the one at the end of the server room. */
export const ID_DO_PAINEL = 'painel-de-saude';
/** The bell on the counter. */
export const ID_DA_CAMPAINHA = 'campainha';
export const SINO = { x: -0.9, y: 1.1, z: 0.3 } as const;

const semDesenho = new MeshBasicMaterial();
function alvo(id: string, tamanho: [number, number, number], x: number, y: number, z: number): Mesh {
  const m = new Mesh(new BoxGeometry(...tamanho), semDesenho);
  m.position.set(x, y, z);
  m.updateMatrixWorld();
  m.userData.id = id;
  return m;
}

/** Lit frame, reader and glass leaf of a door, facing +z. `mover` gets the leaf, which slides along x. */
function porta(o: Oficina, cor: number, mover: (folha: Object3D) => void = () => {}): void {
  const { largura: lp, altura: ap } = PORTA;
  for (const s of [-1, 1])
    o.caixa([s * (lp / 2 + 0.06), 0, -0.1], [0.14, ap + 0.1, 0.34], 0x3f4c80, { r: 0.02, m: 'metal' }).caixa(
      [s * (lp / 2 + 0.005), 0, 0.075],
      [0.035, ap, 0.02],
      cor,
      { m: 'luz' },
    );
  o.caixa([0, ap, -0.1], [lp + 0.26, 0.14, 0.34], 0x3f4c80, { r: 0.02, m: 'metal' }).caixa([0, ap - 0.02, 0.075], [lp, 0.035, 0.02], cor, { m: 'luz' });
  // Reader by the door.
  o.caixa([lp / 2 + 0.3, 1.15, 0.03], [0.16, 0.28, 0.05], 0x11162a, { r: 0.02 }).caixa([lp / 2 + 0.3, 1.3, 0.057], [0.09, 0.09, 0.006], cor, { m: 'luz' });
  o.vivo(
    [0, 0, -0.1],
    0,
    (f) => {
      for (const s of [-1, 1]) f.caixa([s * (lp / 2 - 0.13), 0.02, 0], [0.26, ap - 0.04, 0.07], 0x56669f, { m: 'metal' });
      f.caixa([0, 0.02, 0], [lp - 0.5, 0.75, 0.07], 0x56669f, { m: 'metal' }).caixa([0, ap - 0.32, 0], [lp - 0.5, 0.3, 0.07], 0x56669f, { m: 'metal' });
      f.caixa([0, 0.77, 0], [lp - 0.5, ap - 1.09, 0.03], 0x1c2540, { m: 'polido' }).caixa([0, 0.62, 0.04], [lp - 0.5, 0.025, 0.01], cor, { m: 'luz' });
      f.caixa([-lp / 2 + 0.16, 0.95, 0.055], [0.035, 0.6, 0.04], 0xe8eefc, { m: 'metal', r: 0.015 });
    },
    mover,
  );
}

export function montarPredio(materiais: Materiais, telas: Telas, portas: readonly Destino[], inicio: Inicio, estreito: boolean): Predio {
  const o = new Oficina(materiais, telas);
  const { largura, frente, fundo, altura } = ATRIO;
  const comprido = frente - fundo;
  const meio = (frente + fundo) / 2;
  const fim = fimDoCorredor(portas.length);
  const lc = fundo - fim;
  const mc = (fundo + fim) / 2;

  // ---- lobby ----
  o.caixa([0, -0.1, meio], [largura, 0.1, comprido], 0x1b2238, { m: 'chao' }).caixa([0, altura, meio], [largura, 0.1, comprido], 0x151b30);
  for (let i = 0; i < 6; i++) o.caixa([0, 0.001, frente - 1.5 - i * 2.4], [largura, 0.004, 0.025], 0x33406b);
  for (const s of [-1, 1]) {
    o.caixa([s * (largura / 2), 0, meio], [0.2, altura, comprido], 0x2a3357);
    // Window wall to the city on both sides.
    o.em(s * (largura / 2 - 0.11), 0, meio, -s * (Math.PI / 2), () => {
      o.tela('cidade', [0, 2.35, 0.01], [13.4, 3.6]);
      for (let i = 0; i < 9; i++) o.caixa([-6.7 + (i * 13.4) / 8, 0.5, 0.05], [0.09, 3.7, 0.12], 0x11162a, { m: 'metal' });
      o.caixa([0, 0.45, 0.1], [13.6, 0.12, 0.3], 0x3f4c80, { m: 'polido' }).caixa([0, 4.15, 0.05], [13.6, 0.1, 0.14], 0x11162a);
    });
    // Seats, plants and columns.
    sofa(o, s * 4.75, 2.6, -s * (Math.PI / 2), 2.4, s < 0 ? 0x3b6bd0 : 0x8e55a3);
    o.cilindro([s * 3.55, 0.36, 2.6], 0.42, 0.045, MADEIRA, { lados: 30 }).cilindro([s * 3.55, 0, 2.6], 0.05, 0.36, 0x23262f);
    livros(o, s * 3.55 - 0.12, 0.405, 2.6, 0.2, 5, 0.2);
    planta(o, s * 5.5, 4.6, 2.1, 0xe9edf8);
    planta(o, s * 5.5, 0.4, 1.8, 0xe9edf8);
    o.caixa([s * 3.3, 0, -3.62], [0.5, altura, 0.5], 0x36416c, { r: 0.05, m: 'polido' }).caixa(
      [s * 3.3, 0, -3.35],
      [0.05, altura, 0.03],
      s < 0 ? 0x5fa8ff : 0xc58bff,
      { m: 'luz' },
    );
    // Wall around the mouth of the corridor.
    const lado = largura / 2 - CORREDOR.meia;
    o.caixa([s * (CORREDOR.meia + lado / 2), 0, fundo], [lado, altura, 0.25], 0x2a3357);
    o.caixa([s * (CORREDOR.meia + 0.05), 0, fundo + 0.15], [0.08, CORREDOR.altura, 0.06], 0x7ab8ff, { m: 'luz' });
    moldura(o, s < 0 ? 'painel' : 'rede', s * 4.9, 2.5, fundo + 0.17, 2.1, 1.05);
  }
  o.caixa([0, CORREDOR.altura, fundo], [CORREDOR.meia * 2, altura - CORREDOR.altura, 0.25], 0x222b4c).caixa(
    [0, CORREDOR.altura, fundo + 0.15],
    [CORREDOR.meia * 2 + 0.18, 0.08, 0.06],
    0x7ab8ff,
    { m: 'luz' },
  );
  o.tela('marca', [0, 4.28, fundo + 0.2], [4.4, 1.1]);
  // Frame of the glass where the home page is.
  o.caixa([0, altura - 0.1, frente - 0.1], [largura, 0.1, 0.16], 0x11162a, { m: 'metal' }).caixa([0, 0, frente - 0.1], [largura, 0.06, 0.16], 0x7ab8ff, {
    m: 'luz',
  });
  for (const s of [-1, 1]) o.caixa([s * (largura / 2 - 0.14), 0, frente - 0.1], [0.06, altura, 0.1], s < 0 ? 0xc58bff : 0x5fa8ff, { m: 'luz' });
  // Ring of light over the counter.
  o.aro([0, 4.25, 0.4], 2.1, 0.05, 0xcfe0ff, { m: 'luz', rx: Math.PI / 2 }).aro([0, 4.33, 0.4], 2.1, 0.075, 0x11162a, { rx: Math.PI / 2 });
  for (let i = 0; i < 3; i++)
    o.cabo(
      [
        [Math.cos(i * 2.1) * 2.1, 4.3, 0.4 + Math.sin(i * 2.1) * 2.1],
        [Math.cos(i * 2.1) * 2.1, altura, 0.4 + Math.sin(i * 2.1) * 2.1],
      ],
      0.008,
      0x11162a,
    );

  // ---- counter: curved front with ribs, top and the things on it ----
  const N = 23;
  for (let i = 0; i < N; i++) {
    const k = i / (N - 1) - 0.5;
    const x = k * BALCAO.largura;
    const z = BALCAO.frente - 0.2 - k * k * 2.1;
    o.caixa([x, 0.08, z], [0.17, 0.92, 0.12], i % 2 ? 0x4a5fa8 : 0x3a4a86, { ry: k * 1.5, r: 0.03 });
    o.caixa([x, 0.03, z + 0.05], [0.21, 0.03, 0.03], 0x7ab8ff, { m: 'luz', ry: k * 1.5 }).caixa([x, 1, z - 0.09], [0.22, 0.055, 0.5], 0xe8eefc, {
      ry: k * 1.5,
      m: 'polido',
    });
  }
  o.em(1.35, 1.055, 0.08, 0, () => {
    o.monitor('painel', [0, 0, 0], 0.52, { ry: Math.PI + 0.35 });
    planta(o, 0.42, 0.02, 0.42, 0xffffff);
  });
  o.em(-1.4, 1.055, 0.12, 0, () => {
    // Bell and leaflets.
    o.cilindro([0.5, 0, 0.18], 0.075, 0.015, 0x23262f)
      .esfera([0.5, 0.018, 0.18], [0.065, 0.05, 0.065], 0xe8b23a, { m: 'metal' })
      .cilindro([0.5, 0.06, 0.18], 0.009, 0.022, 0xe8b23a, { m: 'metal' });
    for (let i = 0; i < 4; i++) o.caixa([-0.15 + i * 0.13, 0, -0.02], [0.11, 0.17, 0.02], [0x5fa8ff, 0xc58bff, 0x5fe0c8, 0xffb454][i]!, { rx: -0.3 });
  });

  // ---- corridor ----
  o.caixa([0, -0.1, mc], [CORREDOR.meia * 2, 0.1, lc], 0x171d31, { m: 'chao' }).caixa([0, CORREDOR.altura, mc], [CORREDOR.meia * 2 + 0.4, 0.1, lc], 0x12172a);
  for (const s of [-1, 1]) {
    o.caixa([s * 1.05, 0.002, mc], [0.03, 0.006, lc], 0x4d7fe0, { m: 'luz' }).caixa(
      [s * (CORREDOR.meia - 0.12), CORREDOR.altura - 0.08, mc],
      [0.07, 0.05, lc],
      0xaec8ff,
      { m: 'luz' },
    );
    o.cabo(
      [
        [s * 1.9, 3.35, fundo],
        [s * 1.9, 3.35, fim],
      ],
      0.06,
      s < 0 ? 0x5a77c9 : 0x8a62b0,
      0,
      'metal',
    ).cabo(
      [
        [s * 1.7, 3.4, fundo],
        [s * 1.7, 3.4, fim],
      ],
      0.035,
      0x9aa8cc,
      0,
      'metal',
    );
  }
  for (let z = fundo - 1.5; z > fim; z -= 3)
    o.caixa([0, CORREDOR.altura - 0.03, z], [1.1, 0.03, 1.5], 0xdfe9ff, { m: 'luz' }).caixa([0, CORREDOR.altura - 0.045, z], [1.24, 0.03, 1.64], 0x252d4a);
  o.caixa([0, 0, fim], [CORREDOR.meia * 2, CORREDOR.altura, 0.15], 0x222b4c);
  moldura(o, 'cerebro', 0, 1.95, fim + 0.1, 3.7, 2.1, 0x0d1122);

  // Walls between doors, with a window into the dark racks.
  for (const s of [-1, 1] as const) {
    const zs = portas.map((_p, i) => portaDoCorredor(i)).filter((p) => p.lado === s);
    let de = fundo;
    const muro = (ate: number) => {
      if (de - ate < 0.05) return;
      const l = de - ate;
      const z = (de + ate) / 2;
      o.caixa([s * (CORREDOR.meia + 0.12), 0, z], [0.24, CORREDOR.altura, l], 0x2c365c)
        .caixa([s * CORREDOR.meia, 0, z], [0.03, 0.14, l], 0x4a5b96)
        .caixa([s * CORREDOR.meia, 1.05, z], [0.02, 0.05, l], 0x56699f, { m: 'metal' });
      if (l > 2.4)
        o.em(s * (CORREDOR.meia - 0.01), 0, z, -s * (Math.PI / 2), () => {
          const w = Math.min(1.7, l - 1);
          moldura(o, (['grafico', 'terminal', 'codigo', 'rede'] as const)[Math.round(-z) % 4]!, 0, 1.85, 0.03, w, 0.95, 0x11162a);
        });
    };
    for (const p of zs) {
      muro(p.z + PORTA.largura / 2 + 0.12);
      de = p.z - PORTA.largura / 2 - 0.12;
    }
    muro(fim);
  }

  // Doors: lit frame, glass leaf that slides and the glow of the room behind it.
  const placas: Placa[] = [];
  const achadas = new Map<string, { indice: number; folha: Object3D }>();
  const alvos: Mesh[] = [];
  const folhas: Object3D[] = [];
  portas.forEach((d, i) => {
    const { x, z, lado } = portaDoCorredor(i);
    const cor = TEMAS[d.id as SalaId].cor;
    const { largura: lp, altura: ap } = PORTA;
    o.em(x, 0, z, -lado * (Math.PI / 2), () => {
      o.caixa([0, ap, -0.12], [lp + 0.24, CORREDOR.altura - ap, 0.24], 0x2c365c).caixa([0, 0, -0.5], [lp + 0.3, ap + 0.2, 0.04], cor, { m: 'luz' });
      porta(o, cor);
    });
    // Flag sign seen by who walks, and the name over the door.
    placas.push(
      { nome: d.nome, cor, x: x - lado * 0.72, y: 2.95, z: z + 1.12, ry: 0 },
      { nome: d.nome, cor, x: x - lado * 0.72, y: 2.95, z: z + 1.09, ry: Math.PI },
      { nome: d.nome, cor, x: x - lado * 0.03, y: 2.98, z, ry: -lado * (Math.PI / 2) },
    );
    o.caixa([x - lado * 0.72, 3.16, z + 1.105], [1.24, 0.04, 0.05], 0x11162a);
    alvos.push(alvo(d.id, [0.6, ap + 0.7, lp + 0.3], x, (ap + 0.7) / 2, z), alvo(d.id, [1.24, 0.42, 0.1], x - lado * 0.72, 2.95, z + 1.1));
  });

  // The bell is small, so its target is larger than it.
  alvos.push(alvo(ID_DA_CAMPAINHA, [0.3, 0.26, 0.26], SINO.x, SINO.y + 0.05, SINO.z), alvo(ID_DO_PAINEL, [2.1, 1.05, 0.06], -4.9, 2.5, fundo + 0.17));

  const grupo = o.construir();
  // The leaves are the last moving pieces, in the order of the doors.
  grupo.traverse((x) => {
    if (x.parent && x.parent.parent === grupo && x.type === 'Group') folhas.push(x);
  });
  portas.forEach((d, i) => achadas.set(d.id, { indice: i, folha: folhas[i]! }));
  const letreiro = criarPlacas(placas, [1.2, 0.36]);
  const avesso = criarAvesso(
    inicio,
    portas.map((p) => p.nome),
    estreito,
  );
  grupo.add(letreiro.malha, avesso.pagina);
  const refletir = espelhar(grupo);
  // Beyond the glass there is no floor to reflect in.
  grupo.add(avesso.alem);
  return {
    grupo,
    avesso,
    refletir,
    vivos: [avesso.mover],
    alvos,
    portas: achadas,
    longe: 0x0a0f22,
    claridade: 0.95,
    cor: 0x7ab8ff,
    teto: CORREDOR.altura,
    soltar() {
      soltar(grupo);
      letreiro.soltar();
      avesso.soltar();
      for (const a of alvos) a.geometry.dispose();
    },
  };
}

export function montarSalao(materiais: Materiais, telas: Telas, sala: SalaId, racks: readonly RackNaCena[], recepcao: string): Salao {
  const tema = TEMAS[sala];
  const o = new Oficina(materiais, telas);
  const p = plantaDaSala(racks.length);
  const { meia, altura } = SALA;
  const c = p.comprimento;

  // ---- shell ----
  o.caixa([0, -0.1, (ATRAS - c) / 2], [meia * 2 + 3.4, 0.1, c + ATRAS], tema.piso, { m: 'chao' }).caixa(
    [0, altura, (ATRAS - c) / 2],
    [meia * 2 + 3.4, 0.1, c + ATRAS],
    tema.teto,
  );
  o.caixa([0, 0, ATRAS], [meia * 2 + 3.4, altura, 0.1], tema.parede);
  // The door the person came in by, on the wall behind them, with the light of the corridor in it.
  let folha!: Object3D;
  o.em(0, 0, ATRAS - 0.2, Math.PI, () => {
    // The corridor seen through it: frames of light, each one farther.
    o.caixa([0, 0, -0.149], [PORTA.largura, PORTA.altura, 0.004], 0x1a2444);
    for (const [k, forca] of [
      [0.78, 0x6f97e0],
      [0.52, 0x4d6fb8],
      [0.32, 0x3a5490],
      [0.18, 0xbfd4ff],
    ] as const) {
      const l = PORTA.largura * k;
      const a = PORTA.altura * k;
      const y = 1.35 - a * 0.52;
      for (const s of [-1, 1]) o.caixa([(s * l) / 2, y, -0.145], [0.025, a, 0.004], forca, { m: 'luz' });
      o.caixa([0, y + a, -0.145], [l, 0.025, 0.004], forca, { m: 'luz' }).caixa([0, y, -0.145], [l, 0.02, 0.004], forca, { m: 'luz' });
    }
    porta(o, tema.cor, (f) => {
      folha = f;
    });
    o.caixa([0, 2.86, 0], [1.3, 0.46, 0.06], 0x11162a, { r: 0.02 });
  });
  for (let z = -1.5; z > -c + SALA.fim; z -= 3) o.caixa([0, 0.001, z], [meia * 2, 0.003, 0.02], tema.cor);
  for (const s of [-1, 1] as const) {
    o.caixa([s * 2.7, 0.002, (ATRAS - c) / 2], [0.035, 0.006, c + ATRAS - 1], tema.cor, { m: 'luz' });
    o.caixa([s * (meia - 0.1), altura - 0.12, (ATRAS - c) / 2], [0.09, 0.05, c + ATRAS], tema.cor, { m: 'luz' });
    // Wall between bays.
    let de: number = ATRAS;
    const muro = (ate: number) => {
      if (de - ate > 0.01) o.caixa([s * (meia + 0.12), 0, (de + ate) / 2], [0.24, altura, de - ate], tema.parede);
    };
    for (const b of p.baias.filter((x) => x.lado === s).sort((x, y) => y.z - x.z)) {
      muro(b.z + BAIA / 2);
      de = b.z - BAIA / 2;
    }
    muro(-c);
    if (-SALA.entrada && s === 1) o.em(meia, 0, -1.5, -Math.PI / 2, () => moldura(o, 'cartaz', 0, 1.9, 0.03, 0.8, 1.12, tema.rack));
  }

  // ---- themed bays ----
  for (const b of p.baias) {
    o.em(b.x, 0, b.z, -b.lado * (Math.PI / 2), () => {
      const l = BAIA;
      o.caixa([0, 0, -1.68], [l, altura, 0.12], tema.parede);
      for (const s of [-1, 1])
        o.caixa([s * (l / 2 - 0.03), 0, -0.8], [0.06, altura, 1.65], tema.parede).caixa([s * (l / 2 - 0.05), 0, 0.03], [0.05, 3.42, 0.04], tema.cor, {
          m: 'luz',
        });
      o.caixa([0, 3.42, -0.82], [l, altura - 3.42, 1.68], tema.teto).caixa([0, 3.4, 0.03], [l - 0.05, 0.05, 0.04], tema.cor, { m: 'luz' });
      o.caixa([0, 3.39, -0.9], [l * 0.72, 0.02, 0.14], 0xfff4e6, { m: 'luz' });
      tema.baias[b.n % tema.baias.length]!(o);
    });
  }
  o.em(0, 0, -c + 0.05, 0, () => tema.fim(o));
  if (tema.pendurado) for (let z = -3.2; z > -c + SALA.fim + 1; z -= 6) o.em(0, altura, z, 0, () => tema.pendurado!(o));

  // ---- racks ----
  const placas: Placa[] = [];
  const alvos: Mesh[] = [];
  const indices = new Map<string, number>();
  racks.forEach((r, i) => {
    const { x, z, lado } = p.racks[i]!;
    const ry = -lado * (Math.PI / 2);
    const { largura: l, altura: a, profundidade: f } = RACK;
    const frente = x - lado * (f / 2);
    o.em(frente, 0, z, ry, () => {
      o.caixa([0, 0, -f / 2 - 0.02], [l, a, f - 0.1], tema.rack);
      for (const s of [-1, 1])
        o.caixa([s * (l / 2 - 0.035), 0, -f / 2 + 0.05], [0.07, a, f], tema.rack, { m: 'polido' }).caixa(
          [s * (l / 2 - 0.072), 0.17, 0.03],
          [0.008, a - 0.33, 0.012],
          tema.cor,
          { m: 'luz' },
        );
      o.caixa([0, 0, -f / 2 + 0.05], [l, 0.15, f], tema.rack, { m: 'polido' }).caixa([0, a - 0.13, -f / 2 + 0.05], [l, 0.13, f], tema.rack, { m: 'polido' });
      o.caixa([0, a, -f / 2 + 0.02], [l + 0.02, 0.33, f + 0.06], tema.rack, { r: 0.02, m: 'polido' });
      celulas(r.itens, tema.aspecto).forEach((k, n) => tema.gaveta(o, k, n + i * 41));
    });
    placas.push({ nome: r.nome, cor: tema.cor, x: frente - lado * 0.056, y: a + 0.165, z, ry });
    alvos.push(alvo(r.id, [0.7, a + 0.35, l], x - lado * 0.1, (a + 0.35) / 2, z));
    indices.set(r.id, i);
  });

  if (sala === 'servidores') alvos.push(alvo(ID_DO_PAINEL, [4.4, 2.2, 0.06], 0, 2.55, -c + 0.13));

  const grupo = o.construir();
  const letreiro = placas.length ? criarPlacas(placas, [1.26, 0.27]) : undefined;
  const saida = criarPlacas([{ nome: recepcao, cor: tema.cor, x: 0, y: 3.09, z: ATRAS - 0.238, ry: Math.PI }], [1.2, 0.36]);
  grupo.add(saida.malha);
  alvos.push(alvo(ID_DA_SAIDA, [PORTA.largura + 0.3, 3.35, 0.3], 0, 1.67, ATRAS - 0.2));
  if (letreiro) grupo.add(letreiro.malha);
  return {
    grupo,
    refletir: espelhar(grupo),
    vivos: o.vivos,
    alvos,
    porta: folha,
    planta: p,
    racks: indices,
    longe: tema.longe,
    claridade: tema.claridade,
    cor: tema.cor,
    teto: altura,
    soltar() {
      soltar(grupo);
      letreiro?.soltar();
      saida.soltar();
      for (const x of alvos) x.geometry.dispose();
    },
  };
}
