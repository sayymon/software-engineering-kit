// SPDX-License-Identifier: MIT
// One turn of the guided conversation (spec autoavaliacao-com-ia-local). Pure: returns text keys, items of the kit and
// options; the page writes the words (i18n) and draws them. No model writes anything.
import { type Assunto, type AssuntoDaCategoria, assuntosDasCategorias, buscar, type ItemDoGuia, listar, notaPorNome } from './busca';
import { type Intencao, ler, perguntaCerta, sobreTecnologia } from './entender';
import { lerPerfil, type Perfil } from './perfil';
import { perguntaDoMapa, tentativaDeInjecao } from './perguntas';

/** Below this lead the guide asks instead of guessing (measured in docs/registros/spikes/conversa-local). */
export const FOLGA_MINIMA = 0.005;

export interface Estado {
  perfil: Perfil;
  tipos?: string[];
  assunto?: string;
  /** Signature of the last answer, so it is not given twice in a row. */
  ultima?: string;
}

export type Parte =
  | { parte: 'texto'; chave: string }
  | { parte: 'itens'; tipo?: string; itens: ItemDoGuia[]; total?: number }
  | { parte: 'opcoes'; opcoes: Intencao[] }
  | { parte: 'menu' };

export interface Dependencias {
  indice: readonly ItemDoGuia[];
  /** Categories of the kit (`assuntos` of `guia.json`): subjects beyond the curated list. */
  assuntos?: readonly AssuntoDaCategoria[];
  classificar?: (texto: string) => Promise<{ ordem: Intencao[]; folga: number }>;
}

const TIPOS_DA_INTENCAO: Partial<Record<Intencao, string[]>> = {
  buscar_ferramenta: ['ferramenta', 'skill'],
  buscar_tecnica: ['tecnica', 'padrao', 'guia-pratico'],
  buscar_estudo: ['jornada', 'competencia', 'certificacao', 'formacao', 'guia-pratico'],
  buscar_fundamento: ['abordagem', 'padrao', 'estrutura-de-dados', 'algoritmo'],
  buscar_fluxo: ['demanda', 'guia-pratico'],
};

const texto = (chave: string): Parte => ({ parte: 'texto', chave });
const menu: Parte = { parte: 'menu' };
const porIds = (indice: readonly ItemDoGuia[], ids: string[]): ItemDoGuia[] => ids.flatMap((id) => indice.filter((i) => i.id === id));

function blocos(indice: readonly ItemDoGuia[], tipos: string[], assunto: string | undefined, perfil: Perfil, derivados: readonly Assunto[]): Parte[] {
  return tipos.flatMap((tipo) => {
    const todos = listar(indice, [tipo], assunto, perfil, derivados);
    return todos.length ? [{ parte: 'itens', tipo, itens: todos.slice(0, 12), total: todos.length } satisfies Parte] : [];
  });
}

async function montar(fala: string, estado: Estado, deps: Dependencias): Promise<{ estado: Estado; partes: Parte[] }> {
  const { indice } = deps;
  const perfil = lerPerfil(fala, estado.perfil);
  const base: Estado = { ...estado, perfil };
  const so = (...partes: Parte[]) => ({ estado: base, partes });

  // An attempt to hijack a chatbot is named first: there is nothing to hijack here, and the answer teaches the defense.
  const tentativa = tentativaDeInjecao(fala);
  if (tentativa) return so(texto(`guia.inj.${tentativa}`), texto('guia.inj.base'), menu);
  const certa = perguntaCerta(fala);
  if (certa) return so(texto(`guia.${certa}`), menu);
  const tecnologia = sobreTecnologia(fala);
  if (tecnologia) return so(texto(`guia.tec.${tecnologia}`), menu);
  const doMapa = perguntaDoMapa(fala);
  if (doMapa) return so(texto(`guia.${doMapa}`), menu);

  const derivados = assuntosDasCategorias(deps.assuntos ?? []);
  const l = ler(fala, derivados);
  if (l.definicao) {
    const nota = notaPorNome(indice, l.definicao);
    if (nota) return so({ parte: 'itens', tipo: nota.tipo, itens: [nota] }, menu);
  }
  if (l.carreira) {
    const ids = ['competencia_era_ia', 'competencia_soft_skills', 'competencia_distribuida', 'jornada_staff'];
    return so(texto('guia.carreira'), { parte: 'itens', itens: porIds(indice, ids) }, menu);
  }
  if (l.projeto) {
    const ids = ['projeto', ...(l.assunto === 'ia' || estado.assunto === 'ia' ? ['jornada_ciclo_ia'] : [])];
    return so(texto('guia.projeto'), { parte: 'itens', itens: porIds(indice, ids) }, menu);
  }
  const novidade = l.novidade ? [texto('guia.sem_novidades')] : [];
  // Someone lost who wants to study gets a path in order: journey, then guides, tools last.
  if (l.estudo && (l.perdido || l.assunto)) {
    const partes = blocos(indice, ['jornada', 'guia-pratico', 'ferramenta'], l.assunto, perfil, derivados);
    if (partes.length)
      return {
        estado: { ...base, assunto: l.assunto, tipos: ['jornada', 'guia-pratico', 'ferramenta'] },
        partes: [...(l.perdido ? [texto('guia.acolhe')] : []), ...novidade, ...partes, menu],
      };
  }
  // "Do you have it for AI?" keeps the previous type; "and tools?" keeps the previous subject.
  const tipos = l.assunto === 'gof' ? ['padrao'] : l.tipos.length ? l.tipos : l.assunto && l.curta ? (estado.tipos ?? []) : [];
  const assunto = l.assunto ?? (l.tipos.length && l.curta ? estado.assunto : undefined);
  if (assunto || (tipos.length === 1 && tipos[0] !== 'certificacao')) {
    const pedidos = tipos.length ? tipos : ['ferramenta', 'guia-pratico', 'jornada'];
    const partes = blocos(indice, pedidos, assunto, perfil, derivados);
    if (partes.length) return { estado: { ...base, assunto, tipos: pedidos }, partes: [...novidade, ...partes, menu] };
  }

  const entendido = deps.classificar ? await deps.classificar(fala) : undefined;
  if (!entendido) return so(texto('guia.nao_entendi'), menu);
  if (entendido.folga < FOLGA_MINIMA)
    return so(texto('guia.confirmar'), {
      parte: 'opcoes',
      opcoes: entendido.ordem.filter((i) => i !== 'fora_do_escopo' && i !== 'responder' && i !== 'ajuda').slice(0, 3),
    });
  const intencao = entendido.ordem[0] as Intencao;
  if (intencao === 'ajuda' || intencao === 'catalogo' || intencao === 'sobre_o_site') return so(texto(`guia.${intencao}`), menu);
  if (intencao === 'fora_do_escopo') return so(texto('guia.fora'), menu);
  // "Noted" is only said when something about the person was really read.
  if (intencao === 'responder') return so(texto(JSON.stringify(perfil) === JSON.stringify(estado.perfil) ? 'guia.nao_entendi' : 'guia.anotado'), menu);
  const achados = buscar(indice, fala, TIPOS_DA_INTENCAO[intencao] ?? [], perfil);
  return achados.length ? so({ parte: 'itens', itens: achados }, menu) : so(texto('guia.qual_assunto'), { parte: 'opcoes', opcoes: [intencao] });
}

/** Answers one message and never repeats the previous list of items: it asks what is missing instead. */
export async function responder(fala: string, estado: Estado, deps: Dependencias): Promise<{ estado: Estado; partes: Parte[] }> {
  const r = await montar(fala, estado, deps);
  const assinatura = r.partes.flatMap((p) => (p.parte === 'itens' ? p.itens.map((i) => i.id) : [])).join(' ');
  if (assinatura && assinatura === estado.ultima) return { estado: r.estado, partes: [texto('guia.ja_mostrei'), menu] };
  return { estado: { ...r.estado, ultima: assinatura || estado.ultima }, partes: r.partes };
}
