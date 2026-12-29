// SPDX-License-Identifier: MIT
// Fields of the axes of variants in the menu of a demand (spec variantes-e-fluxos-3d): one group for the whole demand and, with a lane
// open, one for that lane only. The fields hold no state of their own: they show a selection and give back the one on the screen.
import type { EixoDeVariante, Escolhas, Selecao } from '@lib/flows/variantes';
import { alvosDoDelta } from '@lib/flows/variantes';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { el } from './modal-dom';

type Traduzir = (chave: string, vars?: Record<string, string | number>) => string;
type Completa = Required<Selecao>;

export interface EscolhaDeVariante {
  eixo: EixoDeVariante;
  opcao: string;
  nome: string;
  /** Lane it is limited to. */
  raia?: string;
}

export const SELECAO_VAZIA: Completa = { demanda: {}, etapas: {} };

/** Choices of `grupo`, without the axes left blank. */
function lerGrupo(grupo: ParentNode, eixos: readonly EixoDeVariante[]): Escolhas {
  const escolhas: Record<string, string[]> = {};
  for (const e of eixos) {
    const campo = grupo.querySelector<HTMLElement>(`[data-eixo="${e.id}"]`);
    const lista = campo?.querySelector('select');
    const opcoes = lista ? [lista.value].filter(Boolean) : [...(campo?.querySelectorAll<HTMLInputElement>('input:checked') ?? [])].map((i) => i.value);
    if (opcoes.length) escolhas[e.id] = opcoes;
  }
  return escolhas;
}

function mostrarGrupo(grupo: ParentNode, eixos: readonly EixoDeVariante[], escolhas: Escolhas): void {
  for (const e of eixos) {
    const campo = grupo.querySelector<HTMLElement>(`[data-eixo="${e.id}"]`);
    const lista = campo?.querySelector('select');
    if (lista) lista.value = escolhas[e.id]?.[0] ?? '';
    for (const i of campo?.querySelectorAll('input') ?? []) i.checked = escolhas[e.id]?.includes(i.value) ?? false;
  }
}

/** Without the entry of a lane or axis that became empty. */
function comEtapa(selecao: Selecao, raia: string, escolhas: Escolhas): Completa {
  const { [raia]: _antes, ...resto } = selecao.etapas ?? {};
  return { demanda: selecao.demanda, etapas: Object.keys(escolhas).length ? { ...resto, [raia]: escolhas } : resto };
}

export interface CamposDosEixos {
  mostrar(selecao: Selecao): void;
  /** The selection on the screen, over `antes` (the lanes that are not open keep theirs). */
  ler(antes: Selecao): Completa;
  /** Shows the fields of the open lane: only the axes with a rule for one of its steps. */
  abrirEtapa(raia: string | undefined, selecao: Selecao): void;
  escolhas(selecao: Selecao): EscolhaDeVariante[];
  sem(selecao: Selecao, tirar: { eixo: string; opcao: string; raia?: string }): Completa;
  focar(eixo: string): void;
}

export function montarCampos(
  form: HTMLElement,
  daEtapa: HTMLElement | null,
  eixos: readonly EixoDeVariante[],
  grafo: Pick<ModeloDeGrafo, 'nos' | 'raias'>,
  t: Traduzir,
): CamposDosEixos {
  const raiaDoPasso = new Map(grafo.nos.map((n) => [n.id, n.raia]));
  const raiasDoEixo = new Map(eixos.map((e) => [e.id, new Set(e.opcoes.flatMap((o) => o.deltas.flatMap(alvosDoDelta)).map((id) => raiaDoPasso.get(id)))]));
  let aberta: string | undefined;
  const nomeDaRaia = (id: string): string => grafo.raias.find((r) => r.id === id)?.nome ?? id;

  return {
    mostrar(selecao) {
      mostrarGrupo(form, eixos, selecao.demanda);
      if (daEtapa && aberta) mostrarGrupo(daEtapa, eixos, selecao.etapas?.[aberta] ?? {});
    },
    ler(antes) {
      const selecao = { demanda: lerGrupo(form, eixos), etapas: antes.etapas ?? {} };
      return daEtapa && aberta ? comEtapa(selecao, aberta, lerGrupo(daEtapa, eixos)) : selecao;
    },
    abrirEtapa(raia, selecao) {
      if (!daEtapa || raia === aberta) return;
      aberta = raia;
      const uteis = raia ? eixos.filter((e) => raiasDoEixo.get(e.id)?.has(raia)) : [];
      daEtapa.hidden = !uteis.length;
      if (!raia || !uteis.length) return daEtapa.replaceChildren();
      const doc = form.ownerDocument;
      const bloco = el(doc, 'details');
      const campos = uteis.flatMap((e) => {
        const copia = form.querySelector(`[data-eixo="${e.id}"]`)?.cloneNode(true) as HTMLElement | undefined;
        if (!copia) return [];
        const branco = copia.querySelector('option[value=""]');
        if (branco) branco.textContent = t('flow.variantes.etapa.igual');
        for (const campo of copia.querySelectorAll<HTMLSelectElement | HTMLInputElement>('select, input')) campo.name = `${raia}@${campo.name}`;
        return [copia];
      });
      const quadro = el(doc, 'form');
      quadro.append(...campos);
      bloco.open = Boolean(selecao.etapas?.[raia]);
      bloco.append(
        el(doc, 'summary', undefined, t('flow.variantes.etapa', { nome: nomeDaRaia(raia) })),
        el(doc, 'p', 'muted', t('flow.variantes.etapa.dica')),
        quadro,
      );
      daEtapa.replaceChildren(bloco);
      mostrarGrupo(daEtapa, eixos, selecao.etapas?.[raia] ?? {});
    },
    escolhas(selecao) {
      const de = (escolhas: Escolhas | undefined, raia?: string): EscolhaDeVariante[] =>
        eixos.flatMap((eixo) =>
          eixo.opcoes
            .filter((o) => escolhas?.[eixo.id]?.includes(o.id))
            .map((o) => ({ eixo, opcao: o.id, nome: raia ? `${o.nome} (${nomeDaRaia(raia)})` : o.nome, ...(raia ? { raia } : {}) })),
        );
      return [...de(selecao.demanda), ...grafo.raias.flatMap((r) => de(selecao.etapas?.[r.id], r.id))];
    },
    sem(selecao, { eixo, opcao, raia }) {
      const tirarDe = (escolhas: Escolhas): Escolhas => {
        const { [eixo]: dela = [], ...resto } = escolhas;
        const ficam = dela.filter((o) => o !== opcao);
        return ficam.length ? { ...resto, [eixo]: ficam } : resto;
      };
      return raia ? comEtapa(selecao, raia, tirarDe(selecao.etapas?.[raia] ?? {})) : { demanda: tirarDe(selecao.demanda), etapas: selecao.etapas ?? {} };
    },
    focar(eixo) {
      form.querySelector<HTMLElement>(`[data-eixo="${eixo}"] :is(select, input)`)?.focus();
    },
  };
}
