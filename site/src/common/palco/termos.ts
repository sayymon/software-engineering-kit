// SPDX-License-Identifier: MIT
// Floating catalog terms: techniques, tools, roles, patterns, algorithms and more, drawn at random from the catalog at every
// visit and renewed while the page stays open. Each one is a real link to its page. They live in two bands, above and below
// the text of the active scene, so they never pass behind the title, the text or the search. The first scene shows all of
// them; the other scenes keep a smaller share. A decorative layer (links with tabindex -1): the same pages are reachable from
// the lists and from the search.
import type * as THREE from 'three';
import { corDe } from '@lib/experience/ecosystem/camadas';

/** Catalog types worth showing: concepts, tools and roles people recognize. */
const TIPOS = [
  'tecnica',
  'ferramenta',
  'papel',
  'padrao',
  'antipadrao',
  'algoritmo',
  'estrutura-de-dados',
  'stack',
  'modelo',
  'rito',
  'certificacao',
  'guia-pratico',
  'artefato',
  'categoria',
  'caso-de-uso',
  'abordagem',
  'estrategia',
];
/** Share of the terms that stay on screen in scenes 2 to 4. */
const FRACAO_NAS_OUTRAS_CENAS = 0.4;
const MARGEM = 30;
const ALTURA_MINIMA = 44;
/** Packing of the bands: row height, the least gap between two terms and how far a term drifts (px). */
const ALTURA_DA_FILA = 36;
const VAO = 16;
const DERIVA_X = 5;
const DERIVA_Y = 3;

interface Item {
  id: string;
  tipo: string;
  nome: string;
  url: string;
}

interface Termo {
  el: HTMLAnchorElement;
  banda: 0 | 1;
  /** Position of the term inside its band (0, 1, 2...). */
  j: number;
  fx: number;
  fy: number;
  fase: number;
  prof: number;
  x: number;
  y: number;
  item: Item;
}

export interface Termos {
  /**
   * `opacidadeCena0`: 1 on the first scene, falling to 0 as the story moves on. `texto`: box of the active scene text.
   * `topo`: bottom of a header the terms must stay below (the Fluxos Area keeps the site header on top).
   */
  atualizar(tempo: number, camera: THREE.PerspectiveCamera, opacidadeCena0: number, texto: DOMRect | null, topo?: number): void;
  destruir(): void;
}

function embaralhar<T>(lista: T[], r: () => number): T[] {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const frac = (v: number) => v - Math.floor(v);

/**
 * Where the terms float: `faixas`, the bands above and below `texto` (Home); `lados`, the two gutters beside it (full
 * notes); `livre`, the whole screen below `topo` except around `texto` (Fluxos Area, whose text sits on one side).
 */
export type Disposicao = 'faixas' | 'lados' | 'livre';

/** `tipos`: the types drawn (the Fluxos Area draws only its structure, roles and rites). */
export async function criarTermos(
  base: string,
  locale: string,
  quantidade: number,
  rotulos: Record<string, string>,
  disposicao: Disposicao = 'faixas',
  tipos: readonly string[] = TIPOS,
): Promise<Termos | null> {
  let itens: Item[];
  try {
    const r = await fetch(`${base}/${locale}/api/index.json`);
    if (!r.ok) return null;
    const dados = (await r.json()) as { items: Array<Item & { layer: string }> };
    itens = dados.items.filter((i) => tipos.includes(i.tipo) && i.nome.length <= 30 && !/^hub_/.test(i.id));
  } catch {
    return null;
  }
  // A new draw on every visit: Math.random is the point here, the stage itself stays deterministic.
  const r = () => Math.random();
  const porTipo = new Map<string, Item[]>();
  for (const i of itens) (porTipo.get(i.tipo) ?? porTipo.set(i.tipo, []).get(i.tipo)!).push(i);
  const pool = new Map([...porTipo].map(([t, l]) => [t, embaralhar(l, r)]));
  const usados = new Set<string>();
  /** Takes the next unused item, rotating over the types so the mix stays varied. */
  let ciclo = embaralhar([...pool.keys()], r);
  let cursor = 0;
  function proximo(): Item {
    for (let tentativas = 0; tentativas < 80; tentativas++) {
      if (cursor >= ciclo.length) {
        ciclo = embaralhar([...pool.keys()], r);
        cursor = 0;
      }
      const lista = pool.get(ciclo[cursor++])!;
      const item = lista[Math.floor(r() * lista.length)];
      // By name: a technique and an artifact may share a name, and the screen would show it twice.
      if (!usados.has(item.nome)) {
        usados.add(item.nome);
        return item;
      }
    }
    return itens[Math.floor(r() * itens.length)];
  }

  const raiz = document.createElement('div');
  raiz.id = 'termos';
  raiz.setAttribute('aria-hidden', 'true');
  document.body.prepend(raiz);

  function preencher(t: Termo, item: Item): void {
    t.item = item;
    t.el.textContent = item.nome;
    t.el.href = item.url;
    t.el.dataset.tipo = rotulos[`tipo.${item.tipo}`] ?? item.tipo;
    t.el.style.setProperty('--cor', corDe(item.tipo));
  }

  // Alternate the terms between the upper and the lower band. Low-discrepancy sequences spread them evenly inside each band.
  const termos: Termo[] = Array.from({ length: quantidade }, (_, k) => {
    const banda = (k % 2) as 0 | 1;
    const j = Math.floor(k / 2);
    const el = document.createElement('a');
    el.className = 'termo-voador';
    el.tabIndex = -1;
    raiz.append(el);
    const t: Termo = {
      el,
      banda,
      j,
      fx: frac(0.5 + j * 0.618034 + r() * 0.05),
      fy: frac(0.5 + j * 0.754878 + r() * 0.05),
      fase: r() * 40,
      prof: 0.55 + r() * 0.6,
      x: -999,
      y: -999,
      item: proximo(),
    };
    preencher(t, t.item);
    return t;
  });
  const reduzidos = Math.max(4, Math.round(quantidade * FRACAO_NAS_OUTRAS_CENAS));

  // Renewal: every few seconds one term fades out, changes and comes back.
  const temporizador = window.setInterval(() => {
    if (document.hidden) return;
    const t = termos[Math.floor(r() * termos.length)];
    if (!t || t.el.matches(':hover')) return;
    t.el.classList.add('trocando');
    window.setTimeout(() => {
      preencher(t, proximo());
      t.el.classList.remove('trocando');
    }, 700);
  }, 2200);

  return {
    atualizar(tempo, camera, opacidadeCena0, texto, topo = 0) {
      const w = innerWidth;
      const h = innerHeight;
      if (disposicao === 'livre') {
        // A jittered grid over the free screen: cells around the text are left out and the terms take the others evenly,
        // so they spread instead of piling in two bands.
        const ini = Math.max(h * 0.065, topo + MARGEM / 2);
        const fim = h * 0.955;
        const filas = Math.max(1, Math.floor((fim - ini) / 46));
        const colunas = Math.max(1, Math.floor(w / 190));
        const livres: Array<[number, number]> = [];
        for (let f = 0; f < filas; f++)
          for (let c = 0; c < colunas; c++) {
            const cx = ((c + 0.5) / colunas) * w;
            const cy = ini + ((f + 0.5) / filas) * (fim - ini);
            const dentro = texto && cx > texto.left - MARGEM * 3 && cx < texto.right + MARGEM && cy > texto.top - MARGEM && cy < texto.bottom + MARGEM;
            if (!dentro) livres.push([c, f]);
          }
        for (let k = 0; k < termos.length; k++) {
          const t = termos[k];
          const celula = livres.length ? livres[Math.floor(((t.banda === 0 ? t.j * 2 : t.j * 2 + 1) * livres.length) / termos.length) % livres.length] : null;
          if (!celula) {
            t.el.style.setProperty('--o', '0');
            t.el.style.pointerEvents = 'none';
            continue;
          }
          const [c, f] = celula;
          // The whole label stays on screen.
          const meio = (t.el.offsetWidth * t.prof) / 2 + 8;
          const xLivre = ((c + 0.5 + (t.fx - 0.5) * 0.5) / colunas) * w + Math.cos(tempo * 0.16 + t.fase) * 10 - camera.position.x * 14;
          const x = Math.min(w - meio, Math.max(meio, xLivre));
          const y = ini + ((f + 0.5 + (t.fy - 0.5) * 0.4) / filas) * (fim - ini) + Math.sin(tempo * 0.22 + t.fase * 1.3) * 6 - camera.position.y * 10;
          const op = opacidadeCena0 * (0.42 + (0.4 * (t.prof - 0.55)) / 0.6);
          t.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${t.prof.toFixed(3)})`;
          t.el.style.setProperty('--o', op.toFixed(3));
          t.el.style.pointerEvents = op < 0.05 ? 'none' : 'auto';
        }
        return;
      }
      if (disposicao === 'lados') {
        const calha = texto ? Math.min(texto.left, w - texto.right) : 0;
        const porLado = Math.ceil(termos.length / 2);
        // Below the header while it is on screen; the full height once the note is scrolled.
        const ini = Math.max(h * 0.06, Math.min(texto?.top ?? 0, h * 0.4));
        for (const t of termos) {
          // The whole label stays inside the gutter, so a term never covers the note.
          const meio = (t.el.offsetWidth * t.prof) / 2 + 8;
          const folga = calha - meio * 2 - 12;
          const recuo = meio + t.fx * Math.max(0, folga);
          const x = (t.banda === 0 ? recuo : w - recuo) + Math.cos(tempo * 0.16 + t.fase) * 8;
          const y = ini + ((t.j + 0.5 + (t.fy - 0.5) * 0.5) / porLado) * (h * 0.94 - ini) + Math.sin(tempo * 0.22 + t.fase * 1.3) * 10;
          const op = folga >= 0 ? 0.42 + (0.4 * (t.prof - 0.55)) / 0.6 : 0;
          t.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${t.prof.toFixed(3)})`;
          t.el.style.setProperty('--o', op.toFixed(3));
          t.el.style.pointerEvents = op < 0.05 ? 'none' : 'auto';
        }
        return;
      }
      // Free bands: above and below the text of the active scene, with a margin, below `topo` (the lang switch on the Home).
      // Each band is packed in rows: a term enters a row only where its whole width fits, and the drift stays inside the gap
      // to its neighbours, so terms never cover one another (correcoes-da-avaliacao D18). The ones that do not fit stay hidden.
      const topoFim = Math.min(texto ? texto.top - MARGEM : h * 0.3, h * 0.34);
      const baseIni = Math.max(texto ? texto.bottom + MARGEM : h * 0.7, h * 0.66);
      const faixas: Array<[number, number, number, number]> = [
        [Math.max(h * 0.065, topo + MARGEM / 2), topoFim, 0.03, 0.86],
        [baseIni, h * 0.955, 0.2, 0.95],
      ];
      for (const banda of [0, 1] as const) {
        const [ini, fim, x0, x1] = faixas[banda];
        const daBanda = termos.filter((t) => t.banda === banda);
        const filas = fim - ini >= ALTURA_MINIMA ? Math.max(1, Math.floor((fim - ini) / ALTURA_DA_FILA)) : 0;
        const porFila = Math.ceil(daBanda.length / Math.max(1, filas));
        const visiveis = new Set<Termo>();
        for (let f = 0; f < filas; f++) {
          const fila = daBanda.slice(f * porFila, (f + 1) * porFila);
          const larguras = fila.map((t) => t.el.offsetWidth * t.prof);
          let n = fila.length;
          const ocupada = (m: number) => larguras.slice(0, m).reduce((a, b) => a + b, 0) + VAO * (m + 1);
          while (n > 0 && ocupada(n) > (x1 - x0) * w) n--;
          const folga = ((x1 - x0) * w - ocupada(n)) / (n + 1) + VAO;
          const deriva = Math.max(0, folga - VAO - 2 * DERIVA_X) / 2;
          const alvoY = ini + ((f + 0.5) / filas) * (fim - ini);
          let cursor = x0 * w;
          for (let k = 0; k < n; k++) {
            const t = fila[k];
            cursor += folga;
            const alvoX = cursor + larguras[k] / 2 + (t.fx - 0.5) * deriva;
            cursor += larguras[k];
            const derivaY = Math.max(0, ALTURA_DA_FILA - t.el.offsetHeight * t.prof - VAO / 2 - 2 * DERIVA_Y) / 2;
            const y = alvoY + (t.fy - 0.5) * derivaY;
            t.x = t.x < -900 ? alvoX : t.x + (alvoX - t.x) * 0.12;
            t.y = t.y < -900 ? y : t.y + (y - t.y) * 0.12;
            visiveis.add(t);
          }
        }
        for (const t of daBanda) {
          const k = termos.indexOf(t);
          const x = t.x + Math.cos(tempo * 0.16 + t.fase) * DERIVA_X - camera.position.x * 14;
          const y = t.y + Math.sin(tempo * 0.22 + t.fase * 1.3) * DERIVA_Y - camera.position.y * 10;
          const presenca = k < reduzidos ? 1 : opacidadeCena0;
          const op = visiveis.has(t) ? presenca * (0.42 + (0.4 * (t.prof - 0.55)) / 0.6) : 0;
          t.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${t.prof.toFixed(3)})`;
          t.el.style.setProperty('--o', op.toFixed(3));
          t.el.style.pointerEvents = op < 0.05 ? 'none' : 'auto';
        }
      }
    },
    destruir() {
      window.clearInterval(temporizador);
      raiz.remove();
    },
  };
}
