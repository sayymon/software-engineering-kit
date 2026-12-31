// SPDX-License-Identifier: MIT
// Measures how complete the demand flows are, per demand (spec fluxos-e-casos-de-uso, R1, R2A.6, R3A, R3B).
// Pure: it reads the merged guide document (lib/flows/guide/load) and never changes it.
import type { GuideDoc } from './guide/load';

/** Task questions must stay between these bounds (R2A.2). */
export const PERGUNTAS_MIN = 2;
export const PERGUNTAS_MAX = 5;

export type MedicaoDemanda = {
  demanda: string;
  nos: number;
  tarefas: number;
  gates: number;
  tarefasPublicadas: number;
  /** Tasks whose playbook has a `resumo`, and those whose `resumo` starts with "Objetivo:". */
  comResumo: number;
  comObjetivo: number;
  /** Playbooks of tasks with `fazer` and `evitar`. */
  comFazer: number;
  comEvitar: number;
  /** Questions linked to a task (or to one of its subtasks): tasks outside the 2 to 5 range, and questions without a place to record the answer. */
  perguntas: number;
  tarefasSemPergunta: number;
  tarefasPoucasPerguntas: number;
  tarefasMuitasPerguntas: number;
  perguntasSemRegistro: number;
  perguntasRegistroForaDasSaidas: number;
  subtarefas: number;
  tarefasComSubtarefas: number;
  /** Artifacts, techniques and tool categories seen on the task or on its subtasks. */
  comEntrada: number;
  comSaida: number;
  comTecnica: number;
  comCategoriaDeFerramenta: number;
  /** RACI of tasks: `papel` on the task or on every subtask, plus the optional letters. */
  comPapel: number;
  comApoio: number;
  comConsultado: number;
  comInformado: number;
  /** Gates (bifurcacao) with the fields a decision needs. */
  gatesComApoio: number;
  gatesComConsultado: number;
  gatesComEntrada: number;
  gatesComSaida: number;
  gatesComAprova: number;
  /** Steps a context can skip, and steps no context may skip (spec passos-por-contexto). */
  dispensaveis: number;
  indispensaveis: number;
};

const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const ids = (v: unknown): string[] => lista(v).filter((x): x is string => typeof x === 'string');

/** Measures every demand of the guide, in the order of `demandas`. */
export function medirFluxos(doc: GuideDoc): MedicaoDemanda[] {
  const demandaDaRaia = new Map<string, string>();
  for (const r of lista(doc.raias) as Array<{ id: string; demanda?: string }>) if (r.demanda) demandaDaRaia.set(r.id, r.demanda);
  const playbooks = new Map<string, GuideDoc>((lista(doc.playbooks) as GuideDoc[]).map((p) => [p.id, p]));
  const perguntas = lista(doc.perguntas) as GuideDoc[];
  const nos = lista(doc.decisoes) as GuideDoc[];

  const porDemanda = new Map<string, GuideDoc[]>();
  const publicadas = new Set((lista(doc.demandas) as GuideDoc[]).filter((d) => d.status === 'publicado').map((d) => d.id));
  for (const d of lista(doc.demandas) as Array<{ id: string }>) porDemanda.set(d.id, []);
  for (const n of nos) {
    const d = demandaDaRaia.get(n.raia);
    if (d) porDemanda.get(d)?.push(n);
  }

  return [...porDemanda].map(([demanda, doDemanda]) => {
    const m: MedicaoDemanda = {
      demanda,
      nos: doDemanda.length,
      tarefas: 0,
      gates: 0,
      tarefasPublicadas: 0,
      comResumo: 0,
      comObjetivo: 0,
      comFazer: 0,
      comEvitar: 0,
      perguntas: 0,
      tarefasSemPergunta: 0,
      tarefasPoucasPerguntas: 0,
      tarefasMuitasPerguntas: 0,
      perguntasSemRegistro: 0,
      perguntasRegistroForaDasSaidas: 0,
      subtarefas: 0,
      tarefasComSubtarefas: 0,
      comEntrada: 0,
      comSaida: 0,
      comTecnica: 0,
      comCategoriaDeFerramenta: 0,
      comPapel: 0,
      comApoio: 0,
      comConsultado: 0,
      comInformado: 0,
      gatesComApoio: 0,
      gatesComConsultado: 0,
      gatesComEntrada: 0,
      gatesComSaida: 0,
      gatesComAprova: 0,
      dispensaveis: 0,
      indispensaveis: 0,
    };
    const perguntasDoDemanda = new Map<string, GuideDoc[]>();
    for (const q of perguntas) for (const alvo of ids(q.depende_de)) perguntasDoDemanda.set(alvo, [...(perguntasDoDemanda.get(alvo) ?? []), q]);

    for (const n of doDemanda) {
      if (lista(n.dispensavel_quando).length) m.dispensaveis++;
      if (n.indispensavel) m.indispensaveis++;
      if (n.tipo === 'bifurcacao') {
        m.gates++;
        if (ids(n.apoio).length) m.gatesComApoio++;
        if (ids(n.consultado).length) m.gatesComConsultado++;
        if (ids(n.entradas).length) m.gatesComEntrada++;
        if (ids(n.saidas).length) m.gatesComSaida++;
        if (n.aprova) m.gatesComAprova++;
        continue;
      }
      if (n.tipo !== 'tarefa') continue;
      m.tarefas++;
      if (publicadas.has(demanda)) m.tarefasPublicadas++; // a task has the editorial state of its demand
      const subs = lista(n.subtarefas) as GuideDoc[];
      m.subtarefas += subs.length;
      if (subs.length) m.tarefasComSubtarefas++;
      const partes: GuideDoc[] = [n, ...subs];
      const tem = (campo: string) => partes.some((p) => (Array.isArray(p[campo]) ? p[campo].length > 0 : Boolean(p[campo])));
      if (tem('entradas')) m.comEntrada++;
      if (tem('saidas')) m.comSaida++;
      if (tem('tecnicas')) m.comTecnica++;
      if (tem('categorias_ferramenta')) m.comCategoriaDeFerramenta++;
      if (n.papel || (subs.length > 0 && subs.every((s) => s.papel))) m.comPapel++;
      if (tem('apoio')) m.comApoio++;
      if (tem('consultado')) m.comConsultado++;
      if (tem('informado')) m.comInformado++;

      const pb = playbooks.get(n.playbook);
      if (pb?.resumo) m.comResumo++;
      if (typeof pb?.resumo === 'string' && /^Objetivo:/.test(pb.resumo.trim())) m.comObjetivo++;
      if (lista(pb?.fazer).length) m.comFazer++;
      if (lista(pb?.evitar).length) m.comEvitar++;

      const saidas = new Set(partes.flatMap((p) => ids(p.saidas)));
      const delas = new Map<string, GuideDoc>();
      for (const p of partes) for (const q of perguntasDoDemanda.get(p.id) ?? []) delas.set(q.id, q);
      m.perguntas += delas.size;
      if (delas.size === 0) m.tarefasSemPergunta++;
      else if (delas.size < PERGUNTAS_MIN) m.tarefasPoucasPerguntas++;
      if (delas.size > PERGUNTAS_MAX) m.tarefasMuitasPerguntas++;
      for (const q of delas.values()) {
        const registra = ids(q.registra_em);
        if (registra.length === 0) m.perguntasSemRegistro++;
        else if (!registra.some((a) => saidas.has(a))) m.perguntasRegistroForaDasSaidas++;
      }
    }
    return m;
  });
}

/** Sums the measures of every demand. */
export function somarMedicao(linhas: MedicaoDemanda[]): MedicaoDemanda {
  const total = { ...linhas[0], demanda: 'total' } as MedicaoDemanda;
  for (const k of Object.keys(total) as Array<keyof MedicaoDemanda>) {
    if (k === 'demanda') continue;
    (total[k] as number) = linhas.reduce((s, l) => s + (l[k] as number), 0);
  }
  return total;
}

/** A step that hands work over to another demand only in its text, with no `ligacoes` (spec lacunas-por-papel, area of scale, E7). */
export type PassagemSemLigacao = { no: string; texto: string; destino: string };

const DESTINOS_NO_TEXTO: Array<[string, RegExp]> = [
  ['feature', /\b(demanda de feature|como feature|abrir feature)\b/iu],
  ['divida_tecnica', /\b(abrir|registrar|encaminhar|vincular)\b[^.;]*(?<!\p{L})dívida técnica(?!\p{L})/iu],
  ['incidente', /\babrir o incidente\b|\bfluxo de incidente\b/iu],
  ['bug', /\babrir o bug\b|\bcomo bug\b/iu],
];

/** Only labels and conditions count. The step passes when it, the step before or the step after links to the demand it names. */
export function passagensSemLigacao(doc: GuideDoc): PassagemSemLigacao[] {
  type No = {
    id: string;
    raia?: string;
    rotulo?: string;
    condicao?: string;
    proximo?: Array<{ para: string; condicao?: string }>;
    subtarefas?: Array<{ rotulo?: string }>;
    ligacoes?: Array<{ demanda_destino: string }>;
  };
  const nos = (doc.decisoes ?? []) as No[];
  const demandaDaRaia = new Map(((doc.raias ?? []) as Array<{ id: string; demanda: string }>).map((r) => [r.id, r.demanda]));
  const liga = (n: No | undefined, destino: string): boolean => !!n?.ligacoes?.some((l) => l.demanda_destino === destino);
  const porId = new Map(nos.map((n) => [n.id, n]));
  const antes = new Map<string, No[]>();
  for (const n of nos) for (const p of n.proximo ?? []) antes.set(p.para, [...(antes.get(p.para) ?? []), n]);
  return nos.flatMap((n) => {
    const textos = [n.rotulo, n.condicao, ...(n.proximo ?? []).map((p) => p.condicao), ...(n.subtarefas ?? []).map((s) => s.rotulo)].filter(
      (t): t is string => !!t,
    );
    const vizinhos = [n, ...(n.proximo ?? []).map((p) => porId.get(p.para)), ...(antes.get(n.id) ?? [])];
    return DESTINOS_NO_TEXTO.flatMap(([destino, padrao]) => {
      if (demandaDaRaia.get(n.raia ?? '') === destino) return [];
      const texto = textos.find((t) => padrao.test(t));
      return texto && !vizinhos.some((v) => liga(v, destino)) ? [{ no: n.id, texto, destino }] : [];
    });
  });
}
