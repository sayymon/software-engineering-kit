// SPDX-License-Identifier: MIT
// Variants of a demand (spec variantes-e-fluxos-3d): applies the deltas of the chosen options to the flow of the guide and tells which
// steps stay, leave, gain something or change. Pure and without imports: the site, the validator and sek-mcp run this same file.

export type Lista = string | readonly string[];
interface Motivo {
  motivo: string;
  fontes: readonly string[];
}
/** Picks the exit of a gateway. What only the other exits reach leaves the flow. */
export interface Responde extends Motivo {
  responde: string;
  segue_por: string;
}
/** Takes a step out. `no_lugar` says what replaces each artifact that someone still reads. */
export interface Remove extends Motivo {
  remove: string;
  segue_por?: string;
  no_lugar?: ReadonlyArray<{ artefato: string; texto: string }>;
}
/** Keeps steps that another option would take out. */
export interface Precisa extends Motivo {
  precisa: Lista;
}
export interface Complementa extends Motivo {
  complementa: Lista;
  item: 'artefato' | 'tecnica' | 'ferramenta' | 'rito';
  texto: string;
}
/** Changes who does or approves the step (`item: papel`) or how it is done. */
export interface Muda extends Motivo {
  muda: Lista;
  item: 'papel' | 'tecnica' | 'passo';
  texto: string;
  papel?: string;
  aprova?: string;
}
export type Delta = Responde | Remove | Precisa | Complementa | Muda;

export interface OpcaoDeVariante {
  id: string;
  nome: string;
  descricao: string;
  preenche?: Readonly<Record<string, string>>;
  deltas: readonly Delta[];
}
export interface EixoDeVariante {
  id: string;
  nome: string;
  pergunta: string;
  selecao: 'uma' | 'varias';
  opcoes: readonly OpcaoDeVariante[];
}
/** What holds when two options change who does the same step, or one cuts a step the other uses. Options are written `eixo:opcao`. */
export interface RegraDeConflito extends Motivo {
  id: string;
  opcoes: readonly string[];
  passo: string;
  texto: string;
  papel?: string;
  aprova?: string;
}

export interface NoDoFluxo {
  id: string;
  raia: string;
  tipo: string;
  proximo?: ReadonlyArray<{ para: string; condicao?: string }>;
  raia_chamada?: string;
  retorno?: string;
  indispensavel?: string;
}
export interface FluxoBase {
  raias: ReadonlyArray<{ id: string; demanda: string; orquestradora?: boolean }>;
  decisoes: readonly NoDoFluxo[];
}

/** Options per axis. */
export type Escolhas = Readonly<Record<string, readonly string[]>>;
export interface Selecao {
  demanda: Escolhas;
  /** Options that replace the ones of the demand, only for the steps of a lane. */
  etapas?: Readonly<Record<string, Escolhas>>;
}

export interface Item extends Motivo {
  item: string;
  texto: string;
  papel?: string;
  aprova?: string;
  /** Options it came from, as `eixo:opcao`. */
  origens: string[];
}
export interface Resposta {
  segue_por: string;
  motivo: string;
  origens: string[];
}
export interface Razao {
  motivo: string;
  origens: string[];
}
export interface Conflito {
  passo: string;
  opcoes: string[];
  /** `resposta`: two options answer the gateway differently. `mantido`: the first removes the step and the others need it, so it stays.
   *  `corte`: one cuts a step the other uses. `papel`: both change who does it. */
  tipo: 'resposta' | 'mantido' | 'corte' | 'papel';
  /** Text of the rule that applies, when there is one. */
  regra?: string;
}
export interface Resultado {
  /** Every step of the demand without variants. */
  base: Set<string>;
  ficam: Set<string>;
  /** End nodes the flow can still reach. */
  fins: Set<string>;
  /** Steps that left, with the options that take them out. */
  saem: Map<string, string[]>;
  /** Why each step left: the answers and removals that take it out on their own. Without an entry, only the set of choices does. */
  razoes: Map<string, Razao[]>;
  /** Where the flow goes instead of each removed step. */
  desvios: Map<string, string>;
  respostas: Map<string, Resposta>;
  complementos: Map<string, Item[]>;
  mudancas: Map<string, Item[]>;
  /** Replacements declared for artifacts of removed steps. */
  noLugar: Map<string, string>;
  conflitos: Conflito[];
  /** Variables the options of the demand fill. */
  preenchidas: Record<string, string>;
}

const lista = (v: Lista): readonly string[] => (typeof v === 'string' ? [v] : v);
const BORDAS = new Set(['inicio', 'fim']);

/** Steps a delta points to. */
export function alvosDoDelta(d: Delta): readonly string[] {
  if ('responde' in d) return [d.responde];
  if ('remove' in d) return [d.remove];
  if ('precisa' in d) return lista(d.precisa);
  return lista('complementa' in d ? d.complementa : d.muda);
}

interface Ativo {
  alvo: string;
  delta: Delta;
  origem: string;
}

/** Nodes reached from the start of the demand, entering the called lanes and coming back by the returns that are reachable. */
function alcancar(
  porId: Map<string, NoDoFluxo>,
  inicioDaRaia: Map<string, string>,
  partida: string,
  saidas: Map<string, Set<string>>,
  fora: Map<string, string>,
) {
  const vistos = new Set<string>();
  const fila: string[] = [];
  const retornos = new Map<string, Set<string>>();
  const chamadores = new Map<string, NoDoFluxo[]>();
  const ir = (id: string | undefined): void => {
    const passados = new Set<string>();
    while (id !== undefined && fora.has(id) && !passados.has(id)) {
      passados.add(id);
      id = fora.get(id);
    }
    if (id === undefined || fora.has(id) || vistos.has(id) || !porId.has(id)) return;
    vistos.add(id);
    fila.push(id);
  };
  const voltar = (chamada: NoDoFluxo, retorno: string | undefined): void => {
    for (const p of chamada.proximo ?? []) if (p.condicao === retorno) ir(p.para);
  };
  ir(partida);
  for (let id = fila.shift(); id !== undefined; id = fila.shift()) {
    const no = porId.get(id) as NoDoFluxo;
    if (no.tipo === 'chamada' && no.raia_chamada) {
      chamadores.set(no.raia_chamada, [...(chamadores.get(no.raia_chamada) ?? []), no]);
      ir(inicioDaRaia.get(no.raia_chamada));
      for (const r of retornos.get(no.raia_chamada) ?? []) voltar(no, r);
    } else if (no.tipo === 'fim') {
      const r = no.retorno ?? '';
      retornos.set(no.raia, (retornos.get(no.raia) ?? new Set()).add(r));
      for (const c of chamadores.get(no.raia) ?? []) voltar(c, r);
    } else {
      const escolhidas = saidas.get(id);
      for (const p of no.proximo ?? []) if (!escolhidas || escolhidas.has(p.para)) ir(p.para);
    }
  }
  return vistos;
}

/** Joins the same item asked by several options, keeping every origin. */
function juntar(mapa: Map<string, Item[]>, passo: string, novo: Item): void {
  const itens = mapa.get(passo) ?? [];
  const igual = itens.find((i) => i.item === novo.item && i.texto === novo.texto);
  if (igual) igual.origens = [...new Set([...igual.origens, ...novo.origens])];
  else itens.push(novo);
  mapa.set(passo, itens);
}

/**
 * The flow of `demanda` with the chosen options. The result does not depend on the order of the choices: options are read in the
 * order of the axes, and a step that some option needs wins over the option that takes it out.
 */
export function aplicarVariantes(
  fluxo: FluxoBase,
  demanda: string,
  eixos: readonly EixoDeVariante[],
  regras: readonly RegraDeConflito[],
  selecao: Selecao,
): Resultado {
  const porId = new Map(fluxo.decisoes.map((n) => [n.id, n]));
  const inicioDaRaia = new Map<string, string>();
  for (const n of fluxo.decisoes) if (n.tipo === 'inicio' && !inicioDaRaia.has(n.raia)) inicioDaRaia.set(n.raia, n.id);
  const orquestradora = fluxo.raias.find((r) => r.demanda === demanda && r.orquestradora);
  const partida = (orquestradora && inicioDaRaia.get(orquestradora.id)) ?? '';
  const andar = (saidas: Map<string, Set<string>>, fora: Map<string, string>): Set<string> => alcancar(porId, inicioDaRaia, partida, saidas, fora);
  const passos = (vistos: Set<string>): Set<string> => new Set([...vistos].filter((id) => !BORDAS.has(porId.get(id)?.tipo ?? '')));

  const tudo = andar(new Map(), new Map());
  const base = passos(tudo);

  const ativos: Ativo[] = [];
  const preenchidas: Record<string, string> = {};
  for (const eixo of eixos)
    for (const opcao of eixo.opcoes) {
      const origem = `${eixo.id}:${opcao.id}`;
      if (selecao.demanda[eixo.id]?.includes(opcao.id)) Object.assign(preenchidas, opcao.preenche);
      for (const delta of opcao.deltas)
        for (const alvo of alvosDoDelta(delta)) {
          if (!base.has(alvo)) continue;
          const daEtapa = selecao.etapas?.[porId.get(alvo)?.raia ?? '']?.[eixo.id];
          if ((daEtapa ?? selecao.demanda[eixo.id])?.includes(opcao.id)) ativos.push({ alvo, delta, origem });
        }
    }

  const usadoPor = new Map<string, Set<string>>();
  for (const { alvo, delta, origem } of ativos)
    if ('precisa' in delta || 'complementa' in delta || 'muda' in delta) usadoPor.set(alvo, (usadoPor.get(alvo) ?? new Set()).add(origem));
  const necessario = (id: string): boolean => usadoPor.has(id) || Boolean(porId.get(id)?.indispensavel);
  const necessarios = [...base].filter(necessario);

  // Answers of the gateways. Different answers: the exit that loses no needed step wins; without one, the question stays open.
  const pedidas = new Map<string, Map<string, Ativo[]>>();
  for (const a of ativos)
    if ('responde' in a.delta) {
      const porSaida = pedidas.get(a.alvo) ?? new Map<string, Ativo[]>();
      porSaida.set(a.delta.segue_por, [...(porSaida.get(a.delta.segue_por) ?? []), a]);
      pedidas.set(a.alvo, porSaida);
    }
  const conflitos: Conflito[] = [];
  const saidas = new Map<string, Set<string>>();
  for (const [gate, porSaida] of pedidas) if (porSaida.size === 1) saidas.set(gate, new Set(porSaida.keys()));
  const disputadas = new Map<string, string>();
  for (const [gate, porSaida] of pedidas) {
    if (porSaida.size === 1) continue;
    const semPerda = [...porSaida.keys()].filter((saida) => {
      const com = andar(new Map([...saidas, [gate, new Set([saida])]]), new Map());
      return necessarios.every((id) => com.has(id));
    });
    const vence = semPerda.length === 1 ? semPerda[0] : undefined;
    if (vence !== undefined) disputadas.set(gate, vence);
    const opcoes = [...porSaida.values()].flat().map((a) => a.origem);
    conflitos.push({ passo: gate, tipo: 'resposta', opcoes, ...(vence === undefined ? {} : { regra: 'necessario' }) });
  }
  for (const [gate, saida] of disputadas) saidas.set(gate, new Set([saida]));

  const fora = new Map<string, string>();
  const noLugar = new Map<string, string>();
  for (const { alvo, delta, origem } of ativos) {
    if (!('remove' in delta)) continue;
    if (necessario(alvo)) {
      const usam = [...(usadoPor.get(alvo) ?? [])].filter((o) => o !== origem);
      if (usam.length) conflitos.push({ passo: alvo, tipo: 'mantido', opcoes: [origem, ...usam], regra: 'necessario' });
      continue;
    }
    fora.set(alvo, delta.segue_por ?? porId.get(alvo)?.proximo?.[0]?.para ?? '');
    for (const n of delta.no_lugar ?? []) noLugar.set(n.artefato, n.texto);
  }

  const alcance = andar(saidas, fora);
  const ficam = passos(alcance);
  const fins = new Set([...alcance].filter((id) => porId.get(id)?.tipo === 'fim'));
  const saem = new Map<string, string[]>([...base].filter((id) => !ficam.has(id)).map((id) => [id, []]));
  // The options to blame: those that take the step out on their own, or all that answer or remove when only the set does it.
  const cortes = ativos.filter(({ alvo, delta }) => ('responde' in delta && saidas.get(alvo)?.has(delta.segue_por)) || ('remove' in delta && fora.has(alvo)));
  const autores = [...new Set(cortes.map((a) => a.origem))];
  const soCom = (escolhidos: readonly Ativo[]): Set<string> =>
    andar(
      new Map(escolhidos.flatMap(({ alvo, delta }) => ('responde' in delta ? [[alvo, new Set([delta.segue_por])] as [string, Set<string>]] : []))),
      new Map(escolhidos.flatMap(({ alvo, delta }) => ('remove' in delta ? [[alvo, fora.get(alvo) ?? ''] as [string, string]] : []))),
    );
  const mesmaEscolha = (a: string, b: string): boolean => eixos.some((e) => e.selecao === 'uma' && a.startsWith(`${e.id}:`) && b.startsWith(`${e.id}:`));
  const razoes = new Map<string, Razao[]>();
  if (saem.size) {
    for (const autor of autores) {
      const sozinho = soCom(cortes.filter((a) => a.origem === autor));
      for (const [id, origens] of saem) if (!sozinho.has(id)) origens.push(autor);
    }
    for (const corte of cortes) {
      const sozinho = soCom([corte]);
      for (const id of saem.keys()) {
        if (sozinho.has(id)) continue;
        const suas = razoes.get(id) ?? [];
        const igual = suas.find((r) => r.motivo === corte.delta.motivo);
        if (!igual) suas.push({ motivo: corte.delta.motivo, origens: [corte.origem] });
        else if (!igual.origens.includes(corte.origem)) igual.origens.push(corte.origem);
        razoes.set(id, suas);
      }
    }
  }
  for (const [id, origens] of saem) {
    if (!origens.length) origens.push(...autores);
    // Two options of a single choice only meet when a lane has its own: the choice of the lane wins, so there is nothing to decide.
    const usam = [...(usadoPor.get(id) ?? [])].filter((o) => !origens.includes(o) && !origens.some((c) => mesmaEscolha(c, o)));
    const semRegra: string[] = [];
    for (const quem of usam) {
      const regra = regras.find((r) => r.passo === id && r.opcoes.includes(quem) && r.opcoes.some((o) => origens.includes(o)));
      if (regra) conflitos.push({ passo: id, tipo: 'corte', opcoes: [...origens, quem], regra: regra.id });
      else semRegra.push(quem);
    }
    if (semRegra.length) conflitos.push({ passo: id, tipo: 'corte', opcoes: [...origens, ...semRegra] });
  }

  const respostas = new Map<string, Resposta>();
  for (const [gate, porSaida] of pedidas) {
    const saida = [...(saidas.get(gate) ?? [])][0];
    const donos = saida === undefined ? undefined : porSaida.get(saida);
    if (donos && ficam.has(gate)) respostas.set(gate, { segue_por: saida, motivo: donos[0].delta.motivo, origens: donos.map((a) => a.origem) });
  }

  const complementos = new Map<string, Item[]>();
  const mudancas = new Map<string, Item[]>();
  for (const { alvo, delta, origem } of ativos) {
    if (!ficam.has(alvo) || !('complementa' in delta || 'muda' in delta)) continue;
    const { item, texto, motivo, fontes } = delta;
    if ('complementa' in delta) juntar(complementos, alvo, { item, texto, motivo, fontes, origens: [origem] });
    else {
      const quem = { ...(delta.papel ? { papel: delta.papel } : {}), ...(delta.aprova ? { aprova: delta.aprova } : {}) };
      juntar(mudancas, alvo, { item, texto, motivo, fontes, ...quem, origens: [origem] });
    }
  }
  // Two options that change who does the step: the rule of each pair replaces their texts.
  for (const [passo, itens] of mudancas) {
    const papeis = itens.filter((i) => i.item === 'papel');
    if (papeis.length < 2) continue;
    const resolvidos = new Set<Item>();
    for (const [i, a] of papeis.entries())
      for (const b of papeis.slice(i + 1)) {
        const opcoes = [...a.origens, ...b.origens];
        const regra = regras.find((r) => r.passo === passo && r.opcoes.some((o) => a.origens.includes(o)) && r.opcoes.some((o) => b.origens.includes(o)));
        conflitos.push({ passo, tipo: 'papel', opcoes, ...(regra ? { regra: regra.id } : {}) });
        if (!regra) continue;
        resolvidos.add(a).add(b);
        const quem = { ...(regra.papel ? { papel: regra.papel } : {}), ...(regra.aprova ? { aprova: regra.aprova } : {}) };
        juntar(mudancas, passo, { item: 'papel', texto: regra.texto, motivo: regra.motivo, fontes: regra.fontes, ...quem, origens: opcoes });
      }
    mudancas.set(
      passo,
      (mudancas.get(passo) ?? []).filter((i) => !resolvidos.has(i)),
    );
  }

  return { base, ficam, fins, saem, razoes, desvios: fora, respostas, complementos, mudancas, noLugar, conflitos, preenchidas };
}

export interface ContagemDaEtapa {
  mais: number;
  menos: number;
  /** Steps that only changed how or by whom they are done. */
  mudam: number;
}

/** What each lane gained and lost. Lanes the options do not touch are left out. */
export function contarVariantes(fluxo: Pick<FluxoBase, 'decisoes'>, r: Resultado): Map<string, ContagemDaEtapa> {
  const total = new Map<string, ContagemDaEtapa>();
  for (const { id, raia } of fluxo.decisoes) {
    const mais = r.complementos.get(id)?.length ?? 0;
    const menos = r.saem.has(id) ? 1 : 0;
    const mudam = r.mudancas.has(id) ? 1 : 0;
    if (!mais && !menos && !mudam) continue;
    const t = total.get(raia) ?? { mais: 0, menos: 0, mudam: 0 };
    total.set(raia, { mais: t.mais + mais, menos: t.menos + menos, mudam: t.mudam + mudam });
  }
  return total;
}
