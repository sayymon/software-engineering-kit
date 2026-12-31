// SPDX-License-Identifier: MIT
// Rules of the variants (spec variantes-e-fluxos-3d): every delta points to something that exists, and each option alone and each pair
// of options keeps the flow whole: it reaches the main outcome, keeps the protected steps, loses no artifact and has no open conflict.
import {
  alvosDoDelta,
  aplicarVariantes,
  type EixoDeVariante,
  type Escolhas,
  type FluxoBase,
  type RegraDeConflito,
  type Remove,
  type Resultado,
} from '../../variantes';
import type { GuideDoc } from '../index';
import type { AddIssue } from './dados';

type No = FluxoBase['decisoes'][number] & { entradas?: string[]; saidas?: string[]; subtarefas?: Array<{ entradas?: string[]; saidas?: string[] }> };

/** Artifacts each side reads or writes in the given steps, subtasks included. */
const ligados = (nos: readonly No[], campo: 'entradas' | 'saidas'): Set<string> =>
  new Set(nos.flatMap((n) => [n, ...(n.subtarefas ?? [])].flatMap((x) => x[campo] ?? [])));

export function checarVariantes(doc: GuideDoc, add: AddIssue): void {
  const eixos = (doc.eixos_de_variante ?? []) as EixoDeVariante[];
  const regras = (doc.conflitos_de_variantes ?? []) as RegraDeConflito[];
  if (!eixos.length && !regras.length && !(doc.demandas as GuideDoc[]).some((d) => d.eixos_aceitos?.length)) return;
  const nos = new Map((doc.decisoes as No[]).map((n) => [n.id, n]));
  const papeis = new Set(((doc.papeis ?? []) as Array<{ id: string }>).map((p) => p.id));
  const variaveis = new Map(((doc.variaveis ?? []) as Array<{ id: string; tipo: string; valores?: string[] }>).map((v) => [v.id, v]));
  const artefatos = new Set(((doc.artefatos ?? []) as Array<{ id: string }>).map((a) => a.id));
  let quebrado = false;
  const erro = (codigo: string, path: string, mensagem: string, dono: string): void => {
    quebrado = true;
    add(codigo, path, mensagem, dono);
  };
  const ref = (path: string, alvo: string, colecao: string, dono: string): void =>
    erro('REF_QUEBRADA', path, `'${dono}' referencia id inexistente '${alvo}' (esperado em ${colecao})`, dono);

  const opcoes = new Set<string>();
  const idsDeEixo = new Set<string>();
  eixos.forEach((eixo, i) => {
    if (idsDeEixo.has(eixo.id)) erro('ID_DUPLICADO', `eixos_de_variante[${i}].id`, `id '${eixo.id}' duplicado em eixos_de_variante`, eixo.id);
    idsDeEixo.add(eixo.id);
    eixo.opcoes.forEach((opcao, j) => {
      const base = `eixos_de_variante[${i}].opcoes[${j}]`;
      const chave = `${eixo.id}:${opcao.id}`;
      if (opcoes.has(chave)) erro('ID_DUPLICADO', `${base}.id`, `opção '${chave}' duplicada`, eixo.id);
      opcoes.add(chave);
      for (const [id, valor] of Object.entries(opcao.preenche ?? {})) {
        const v = variaveis.get(id);
        const aceitos = v?.tipo === 'booleano' ? ['sim', 'nao'] : v?.valores;
        if (!v) ref(`${base}.preenche.${id}`, id, 'variaveis', eixo.id);
        else if (!aceitos?.includes(valor))
          erro('VARIANTE_VALOR_INVALIDO', `${base}.preenche.${id}`, `'${chave}' preenche '${id}' com '${valor}', fora dos valores da variável`, eixo.id);
      }
      opcao.deltas.forEach((delta, k) => {
        const path = `${base}.deltas[${k}]`;
        const ausentes = alvosDoDelta(delta).filter((a) => !nos.has(a));
        for (const a of ausentes) ref(path, a, 'decisoes', eixo.id);
        if ('muda' in delta)
          for (const campo of ['papel', 'aprova'] as const)
            if (delta[campo] && !papeis.has(delta[campo])) ref(`${path}.${campo}`, delta[campo], 'papeis', eixo.id);
        if (ausentes.length || !('responde' in delta || 'remove' in delta)) return;
        const no = nos.get(alvosDoDelta(delta)[0]) as No;
        const destinos = (no.proximo ?? []).map((p) => p.para);
        if ('responde' in delta && no.tipo !== 'bifurcacao') erro('VARIANTE_OPERACAO', path, `'${chave}' responde '${no.id}', que não é um gateway`, eixo.id);
        if ('remove' in delta && (no.tipo === 'inicio' || no.tipo === 'fim'))
          erro('VARIANTE_OPERACAO', path, `'${chave}' remove '${no.id}', que é início ou fim de etapa`, eixo.id);
        if (delta.segue_por === undefined ? destinos.length !== 1 : !destinos.includes(delta.segue_por))
          erro('VARIANTE_SEM_SAIDA', `${path}.segue_por`, `'${no.id}' precisa seguir por uma das suas saídas: ${destinos.join(', ')}`, eixo.id);
        if ('remove' in delta)
          for (const [n, { artefato }] of ((delta as Remove).no_lugar ?? []).entries())
            if (!artefatos.has(artefato)) ref(`${path}.no_lugar[${n}].artefato`, artefato, 'artefatos', eixo.id);
      });
    });
  });
  regras.forEach((r, i) => {
    r.opcoes.forEach((o, k) => {
      if (!opcoes.has(o)) ref(`conflitos_de_variantes[${i}].opcoes[${k}]`, o, 'eixos_de_variante', r.id);
    });
    if (!nos.has(r.passo)) ref(`conflitos_de_variantes[${i}].passo`, r.passo, 'decisoes', r.id);
    for (const campo of ['papel', 'aprova'] as const)
      if (r[campo] && !papeis.has(r[campo])) ref(`conflitos_de_variantes[${i}].${campo}`, r[campo], 'papeis', r.id);
  });
  (doc.demandas as GuideDoc[]).forEach((d, i) => {
    ((d.eixos_aceitos ?? []) as string[]).forEach((id, k) => {
      if (!idsDeEixo.has(id)) ref(`demandas[${i}].eixos_aceitos[${k}]`, id, 'eixos_de_variante', d.id);
    });
  });
  if (quebrado) return;

  (doc.demandas as GuideDoc[]).forEach((d, i) => {
    const aceitos = ((d.eixos_aceitos ?? []) as string[]).flatMap((id) => eixos.filter((e) => e.id === id));
    if (!aceitos.length) return;
    const path = `demandas[${i}].eixos_aceitos`;
    const todas = aceitos.flatMap((e) => e.opcoes.map((o) => ({ eixo: e, opcao: o.id })));
    const vistos = new Set<string>();
    const avisar = (codigo: string, chave: string, mensagem: string): void => {
      if (vistos.has(`${codigo} ${chave}`)) return;
      vistos.add(`${codigo} ${chave}`);
      add(codigo, path, mensagem, d.id);
    };
    const conferir = (escolhidas: typeof todas): void => {
      const demanda: Record<string, string[]> = {};
      for (const { eixo, opcao } of escolhidas) demanda[eixo.id] = [...(demanda[eixo.id] ?? []), opcao];
      const nome = escolhidas.map(({ eixo, opcao }) => `${eixo.id}:${opcao}`).join(' com ');
      const r = aplicarVariantes(doc as unknown as FluxoBase, d.id, aceitos, regras, { demanda: demanda as Escolhas });
      for (const [id, origens] of r.saem) {
        const protecao = nos.get(id)?.indispensavel;
        if (protecao) avisar('VARIANTE_DE_INDISPENSAVEL', `${id} ${origens}`, `${nome} tira '${id}', que é indispensável`);
      }
      if (d.desfecho_principal && !r.fins.has(d.desfecho_principal))
        avisar('VARIANTE_SEM_FIM', nome, `com ${nome}, a demanda '${d.id}' não chega a '${d.desfecho_principal}'`);
      for (const c of r.conflitos)
        if (c.regra === undefined)
          avisar('VARIANTE_CONFLITO_SEM_REGRA', `${c.passo} ${c.opcoes}`, `${nome}: conflito de ${c.tipo} em '${c.passo}' sem regra em conflitos_de_variantes`);
      for (const [a, leitor] of semOrigem(r))
        avisar('VARIANTE_ARTEFATO_SEM_ORIGEM', `${a} ${leitor}`, `${nome}: '${leitor}' lê '${a}', que ninguém mais produz; diga o que entra em \`no_lugar\``);
    };
    /** Artifacts read by a step that stays, produced in the base only by steps that a `remove` took out. A gateway answer needs nothing: that path is already in the base. */
    const semOrigem = (r: Resultado): Array<[string, string]> => {
      const tirados = [...r.saem.keys()].filter((id) =>
        todas.some(({ eixo, opcao }) => eixo.opcoes.find((o) => o.id === opcao)?.deltas.some((x) => 'remove' in x && x.remove === id)),
      );
      if (!tirados.length) return [];
      const doConjunto = (ids: Iterable<string>): No[] => [...ids].map((id) => nos.get(id) as No);
      const ainda = ligados(doConjunto(r.ficam), 'saidas');
      const perdidos = [...ligados(doConjunto(tirados), 'saidas')].filter((a) => artefatos.has(a) && !ainda.has(a) && !r.noLugar.has(a));
      return perdidos.flatMap((a) => doConjunto(r.ficam).flatMap((n) => (ligados([n], 'entradas').has(a) ? [[a, n.id] as [string, string]] : [])));
    };
    todas.forEach((a, x) => {
      conferir([a]);
      for (const b of todas.slice(x + 1)) if (a.eixo !== b.eixo || a.eixo.selecao === 'varias') conferir([a, b]);
    });
  });
}
