// SPDX-License-Identifier: MIT
// Page of the journeys context: journeys, competencies and certifications, filtered in place by the jornadas island.
import type { Page } from '@lib/kit';
import { normalizarTexto } from '@lib/common/texto';
import { parseWikilinks, replaceWikilinks } from '@lib/common/wikilinks';
import { idDoGuiaDoPapel } from '@lib/common/papel';
import { renderArea } from '../../common/render/areas';
import { type Html, html, juntar } from '../../common/render/html';
import { NAO_VERIFICADO } from '@lib/common/verificacao';
import { MODALIDADES_DE_FORMACAO, NIVEIS_DE_CARGO, NIVEIS_DE_FORMACAO, TRILHAS_DE_CARGO } from '@lib/kit';
import { rotaDaTrilha } from './carreira';
import { nomeDoCodigo } from './notas';
import { type Ctx, anchor, dl, inline, label, linkList, section, val } from '../../common/render/util';

type RegraInvestimento = Array<{ camada: string; regra: string }>;

/**
 * New UI strings of the Area Jornadas_e_Competencias. The `jornadas.*` keys are not in site/src/common/i18n yet (they are
 * listed for the i18n task): until they land there this helper falls back to the pt-BR/en text, and `t.has` picks the
 * real key the moment it exists, in both locales.
 */
function tx(ctx: Ctx, chave: string, ptBr: string, en: string): string {
  return ctx.t.has(chave) ? ctx.t(chave) : ctx.locale === 'en' ? en : ptBr;
}

/**
 * Searchable text of an item of the Area (Requirement 12.5): nome, descricao and the fields that describe the tipo
 * (aliases and oQueComprova/paraQuem of a certification, etapas of a jornada, itens/estudo of a competency). Normalized
 * (case- and accent-insensitive, the same rule of the Catalogo busca) so the island only needs `includes`.
 */
function textoDeBusca(d: Record<string, unknown>): string {
  const partes: string[] = [String(d.nome ?? ''), String(d.descricao ?? '')];
  for (const a of Array.isArray(d.aliases) ? (d.aliases as unknown[]) : []) partes.push(String(a));
  for (const a of Array.isArray(d.nomesDeMercado) ? (d.nomesDeMercado as unknown[]) : []) partes.push(String(a));
  for (const e of Array.isArray(d.etapas) ? (d.etapas as Array<Record<string, unknown>>) : []) partes.push(String(e.titulo ?? ''), String(e.descricao ?? ''));
  for (const i of Array.isArray(d.itens) ? (d.itens as Array<Record<string, unknown>>) : []) partes.push(String(i.nome ?? ''), String(i.detalhe ?? ''));
  for (const k of ['estudo', 'oQueComprova', 'oQueEstuda', 'paraQuem']) if (d[k]) partes.push(String(d[k]));
  // A [[id|label]] inside the text is searched by its label, never by the markup.
  return normalizarTexto(replaceWikilinks(partes.join('\n'), (l) => l.label ?? l.id));
}

/** Guide ids of the roles a note declares, for the role filter of the island; empty means it is for everyone. */
const papeisDe = (d: Record<string, unknown>): string =>
  (Array.isArray(d.papeis) ? d.papeis : [])
    .map((w) => idDoGuiaDoPapel(parseWikilinks(String(w))[0]?.id ?? ''))
    .filter(Boolean)
    .join(' ');

/**
 * A volatile datum with its Fonte_e_Data (Requirements 14.1, 14.2): the value plus "Verificado em <data>" when the
 * content verified it, the Marcador_Nao_Verificado when the content says `não verificado`, and the value untouched
 * when it already carries its own "não verificado (consulta em ...)" note.
 */
function dadoComFonte(ctx: Ctx, valor: unknown, dataVerificacao: unknown, chave: string): Html {
  const bruto = valor === null || valor === undefined ? '' : String(valor).trim();
  const marcador = normalizarTexto(bruto) === normalizarTexto(NAO_VERIFICADO);
  if (!bruto || marcador) return html`<span class="badge">${ctx.t('unverified')}</span>`;
  const auto = normalizarTexto(bruto).includes(normalizarTexto(NAO_VERIFICADO));
  const corpo = chave === 'custoUSD' ? val(ctx, valor, chave) : inline(ctx, bruto);
  const data = !auto && !!dataVerificacao && html` <span class="muted">· ${ctx.t('f.dataVerificacao')}: ${String(dataVerificacao)}</span>`;
  return html`${corpo}${data}`;
}

/** Jornadas e competências que citam a certificação: the inverse relation of Requirement 12.4. */
function citadasPor(ctx: Ctx, cert: Page): Page[] {
  return ctx.index
    .inbound(cert.id)
    .map((i) => i.page)
    .filter((p) => p.tipo === 'jornada' || p.tipo === 'competencia');
}

/** A relation block of a jornada/competência, only when the content declares it (Requirements 12.2, 12.4). */
function relDaEntidade(ctx: Ctx, d: Record<string, unknown>, chave: string): Html {
  const lista = linkList(ctx, d[chave]);
  return lista.__html ? html`<h4>${label(ctx, chave)}</h4>${lista}` : html``;
}

/**
 * Area Jornadas_e_Competencias (Requirements 12.1 to 12.8). On top of the Area header and group totals of
 * renderArea, the page lists the three groups with their totals: each jornada with its etapas in the declared order
 * (wikilinks of an etapa become links to the Pagina_Canonica), each competência with meia-vida, orientação de
 * estudo and itens, and the certifications with custo and validade each followed by its Fonte_e_Data (or the
 * Marcador_Nao_Verificado), plus the inverse relation: the jornadas/competências that cite the certification, or
 * the "sem jornada" marker when none does. The static lists are the no-JavaScript fallback; the island
 * `data-island="jornadas"` (jornadas-app) filters them in place with the state in the URL fragment.
 */
export function renderJourneys(ctx: Ctx): Html {
  const jornadas = ctx.index.ofTipo('jornada').sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale));
  const competencias = ctx.index.ofTipo('competencia').sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale));
  const certificacoes = ctx.index.ofTipo('certificacao').sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale));
  const cargos = ctx.index.ofTipo('cargo');
  const rotulo = (grupo: string, v: unknown): string => (ctx.t.has(`cargo.${grupo}.${String(v)}`) ? ctx.t(`cargo.${grupo}.${String(v)}`) : String(v));
  // Order inside a track: by the first level of the cargo on the kit scale (intern first), then by name.
  const primeiroNivel = (p: Page): number => {
    const n = (p.entity.data.niveis as Array<{ nivel: string }> | undefined)?.[0]?.nivel ?? '';
    const i = (NIVEIS_DE_CARGO as readonly string[]).indexOf(n);
    return i < 0 ? 99 : i;
  };
  const cargosHtml = TRILHAS_DE_CARGO.map((trilha) => {
    const daTrilha = cargos
      .filter((c) => c.entity.data.trilha === trilha)
      .sort((a, b) => primeiroNivel(a) - primeiroNivel(b) || a.nome.localeCompare(b.nome, ctx.locale));
    if (daTrilha.length === 0) return html``;
    const itens = daTrilha.map((c) => {
      const d = c.entity.data;
      const niveis = (d.niveis as Array<{ nivel: string }> | undefined) ?? [];
      const [de, ate] = [niveis[0]?.nivel, niveis[niveis.length - 1]?.nivel];
      const faixa = de ? (de === ate ? rotulo('nivel', de) : `${rotulo('nivel', de)} ${ctx.locale === 'en' ? 'to' : 'a'} ${rotulo('nivel', ate)}`) : '';
      return html`<li data-jornadas-item data-tipo="cargo" data-trilha="${trilha}" data-papeis="${papeisDe(d)}" data-q="${textoDeBusca(d)}">${anchor(ctx, c)}${
        faixa ? html`<span class="muted">${faixa}</span>` : null
      }${d.verificacao === 'nao_verificado' ? html`<span class="badge">${ctx.t('unverified')}</span>` : null}</li>`;
    });
    return html`<h3><a href="${ctx.href(rotaDaTrilha(trilha))}">${rotulo('trilha', trilha)}</a> <span class="count">${daTrilha.length}</span></h3><ul class="cards jornadas-cargos">${itens}</ul>`;
  });
  const etapas = ctx.index.ofTipo('etapa_de_selecao').sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale));
  const etapasHtml = etapas.map((e) => {
    const d = e.entity.data;
    return html`<li data-jornadas-item data-tipo="etapa_de_selecao" data-q="${textoDeBusca(d)}">${anchor(ctx, e)}<span class="badge">${ctx.t(
      `selecao.modalidade.${String(d.modalidade)}`,
    )}</span><span class="muted">${String(d.duracaoUsual ?? '')}</span></li>`;
  });
  const iaNoPapel = ctx.index.ofTipo('ia_no_papel').sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale));
  const iaNoPapelHtml = iaNoPapel.map(
    (n) =>
      html`<li data-jornadas-item data-tipo="ia_no_papel" data-q="${textoDeBusca(n.entity.data)}">${anchor(ctx, n)}<span class="muted">${String(n.entity.data.descricao ?? '')}</span></li>`,
  );
  const comp = ctx.data<{ regraInvestimento?: RegraInvestimento }>('competencias.json');

  const jornadaHtml = jornadas.map((j) => {
    const d = j.entity.data;
    const etapas = Array.isArray(d.etapas) ? (d.etapas as Array<Record<string, unknown>>) : [];
    const passos = etapas.map(
      (e) =>
        html`<li><strong>${String(e.titulo)}</strong>${e.descricao ? html`<p>${inline(ctx, String(e.descricao))}</p>` : null}${
          Array.isArray(e.itens) && e.itens.length > 0 && linkList(ctx, e.itens)
        }</li>`,
    );
    return html`<article class="variant jornada-card" data-jornadas-item data-tipo="jornada" data-papeis="${papeisDe(d)}" data-q="${textoDeBusca(d)}"><h3>${anchor(ctx, j)}</h3>${
      d.descricao ? html`<p>${inline(ctx, String(d.descricao))}</p>` : null
    }${
      passos.length > 0 &&
      html`<details class="jornada-mais"><summary>${label(ctx, 'etapas')} <span class="count">${etapas.length}</span></summary><ol class="steps">${passos}</ol></details>`
    }${relDaEntidade(ctx, d, 'certificacoes')}${relDaEntidade(ctx, d, 'competencias')}</article>`;
  });

  const competenciaHtml = competencias.map((c) => {
    const d = c.entity.data;
    const itens = Array.isArray(d.itens) ? (d.itens as Array<Record<string, string>>) : [];
    return html`<article class="variant jornada-card" data-jornadas-item data-tipo="competencia" data-area="${String(d.area ?? '')}" data-q="${textoDeBusca(d)}"><h3>${anchor(ctx, c)}</h3>${
      d.descricao ? html`<p>${inline(ctx, String(d.descricao))}</p>` : null
    }${dl([
      [label(ctx, 'area'), html`${String(d.area ?? '')}`],
      [label(ctx, 'meiaVida'), html`${String(d.meiaVida ?? '')}`],
      [label(ctx, 'estudo'), d.estudo ? inline(ctx, String(d.estudo)) : html``],
    ])}${
      itens.length > 0 &&
      html`<details class="jornada-mais"><summary>${label(ctx, 'itens')} <span class="count">${itens.length}</span></summary><ul class="links">${itens.map(
        (i) => html`<li><strong>${String(i.nome)}</strong>${i.detalhe && html`: ${i.detalhe}`}</li>`,
      )}</ul></details>`
    }${relDaEntidade(ctx, d, 'habilidades')}${relDaEntidade(ctx, d, 'certificacoes')}</article>`;
  });

  const citadas = new Map(certificacoes.map((c) => [c.id, citadasPor(ctx, c)]));
  // Today no journey or competency cites a certification (the explicit relation fields are a future specification):
  // the page says so instead of inventing links, and the note disappears on its own when the content declares them.
  const semRelacoes = certificacoes.every((c) => (citadas.get(c.id) ?? []).length === 0);
  const notaPendencia =
    semRelacoes &&
    html`<p class="muted">${tx(
      ctx,
      'jornadas.relFuturas',
      'Nenhuma certificação é citada por uma jornada ou competência hoje: as ligações explícitas entre elas ainda não foram declaradas no conteúdo (relação futura), por isso todas aparecem com o marcador abaixo.',
      'No certification is cited by a journey or competency today: the explicit links between them are not declared in the content yet (future relation), so all of them show the marker below.',
    )}</p>`;
  const certHtml = certificacoes.map((c) => {
    const d = c.entity.data;
    const quem = citadas.get(c.id) ?? [];
    const status = String(d.status ?? '');
    return html`<li data-jornadas-item data-tipo="certificacao" data-papeis="${papeisDe(d)}" data-emissor="${String(d.emissor ?? '')}" data-q="${textoDeBusca(d)}">${anchor(ctx, c)}${
      d.area ? html`<span class="badge">${String(d.area)}</span>` : null
    }${status && html`<span class="badge${status === 'ativa' ? '' : ' badge-strong'}">${status}</span>`}${
      d.emissor ? html`<span class="muted">${String(d.emissor)}</span>` : null
    }<span class="muted">${label(ctx, 'custoUSD')}: ${dadoComFonte(ctx, d.custoUSD, d.dataVerificacao, 'custoUSD')}</span><span class="muted">${label(ctx, 'validade')}: ${dadoComFonte(
      ctx,
      d.validade,
      d.dataVerificacao,
      'validade',
    )}</span>${
      quem.length
        ? html`<span class="muted">${tx(ctx, 'jornadas.citadaPor', 'Citada por', 'Cited by')}: ${juntar(
            quem.map((p) => anchor(ctx, p)),
            ', ',
          )}</span>`
        : html`<span class="badge">${tx(ctx, 'jornadas.semJornada', 'sem jornada', 'no journey')}</span>`
    }</li>`;
  });

  const formacoes = ctx.index.ofTipo('formacao').sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale));
  const modalidadesDe = (p: Page): string[] => (Array.isArray(p.entity.data.modalidade) ? (p.entity.data.modalidade as string[]) : []);
  const formacaoHtml = NIVEIS_DE_FORMACAO.map((nivel) => {
    const doNivel = formacoes.filter((f) => f.entity.data.nivel === nivel);
    if (doNivel.length === 0) return html``;
    const itens = doNivel.map((f) => {
      const d = f.entity.data;
      return html`<li data-jornadas-item data-tipo="formacao" data-nivel="${nivel}" data-pais="${String(d.pais)}" data-modalidade="${modalidadesDe(f).join(' ')}" data-papeis="${papeisDe(d)}" data-q="${textoDeBusca(d)}">${anchor(ctx, f)}<span class="muted">${inline(ctx, String(d.instituicao))}, ${nomeDoCodigo(ctx, 'region', String(d.pais))}</span>${modalidadesDe(
        f,
      ).map(
        (m) => html`<span class="badge">${ctx.t(`v.modalidade.${m}`)}</span>`,
      )}<span class="muted">${label(ctx, 'duracao')}: ${dadoComFonte(ctx, d.duracao, d.dataVerificacao, 'duracao')}</span></li>`;
    });
    return html`<h3>${ctx.t(`v.nivel.${nivel}`)} <span class="count">${doNivel.length}</span></h3><ul class="cards jornadas-cargos">${itens}</ul>`;
  });
  // Options of the filters of this group, with the label of each value, in the order they show.
  const opcoesDeFormacao = {
    nivel: NIVEIS_DE_FORMACAO.filter((n) => formacoes.some((f) => f.entity.data.nivel === n)).map((id) => ({ id, nome: ctx.t(`v.nivel.${id}`) })),
    pais: [...new Set(formacoes.map((f) => String(f.entity.data.pais)))]
      .map((id) => ({ id, nome: nomeDoCodigo(ctx, 'region', id) }))
      .sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale)),
    modalidade: MODALIDADES_DE_FORMACAO.filter((m) => formacoes.some((f) => modalidadesDe(f).includes(m))).map((id) => ({
      id,
      nome: ctx.t(`v.modalidade.${id}`),
    })),
  };

  const secao = (id: string, titulo: string, total: number, corpo: Html): Html =>
    html`<section class="block" id="jc-${id}" data-jornadas-secao="${id}" data-jornadas-total="${total}"><h2>${titulo} <span class="count" data-jornadas-count>${ctx.t(
      'count.items',
      { n: total },
    )}</span></h2>${corpo}</section>`;

  // Mount point of the Filtros island (Requirements 12.5, 12.6). Hidden and empty without JavaScript: the static
  // lists below are the fallback.
  const usados = new Set([...jornadas, ...certificacoes, ...formacoes, ...cargos].flatMap((p) => papeisDe(p.entity.data).split(' ')));
  const papeis = ctx.index
    .ofTipo('papel')
    .map((p) => ({ id: idDoGuiaDoPapel(p.id), nome: p.nome }))
    .filter((p) => usados.has(p.id))
    .sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale));
  const ilha = html`<div data-island="jornadas" data-jornadas-root data-papeis-opcoes="${JSON.stringify(papeis)}" data-formacao-opcoes="${JSON.stringify(opcoesDeFormacao)}" hidden></div>`;

  const rules = (comp.regraInvestimento ?? []).map((r) => html`<li><strong>${r.camada}</strong>: ${r.regra}</li>`);
  return renderArea(ctx, 'journeys', {
    inline: false,
    // The page lists its own sections; the Area summary above them repeated the same totals (owner, 2026-12-08).
    grupos: false,
    extra: html`${ilha}${secao('jornadas', ctx.t('s.journeys'), jornadas.length, html`<div class="jornadas-grade">${jornadaHtml}</div>`)}${secao(
      'competencias',
      ctx.t('s.competencies'),
      competencias.length,
      html`<div class="jornadas-grade">${competenciaHtml}</div>`,
    )}${secao('cargos', ctx.t('s.cargos'), cargos.length, juntar(cargosHtml))}${secao(
      'selecao',
      ctx.t('s.selecao'),
      etapas.length,
      html`<p class="muted">${ctx.t('selecao.lede')}</p><ul class="cards jornadas-cargos">${etapasHtml}</ul>`,
    )}${iaNoPapel.length > 0 ? secao('ia_no_papel', ctx.t('s.ia_no_papel'), iaNoPapel.length, html`<p class="muted">${ctx.t('ia_no_papel.lede')}</p><ul class="cards jornadas-cargos">${iaNoPapelHtml}</ul>`) : null}${secao('certificacoes', label(ctx, 'certificacoes'), certificacoes.length, html`${notaPendencia}<ul class="cards jornadas-certs">${certHtml}</ul>`)}${formacoes.length > 0 ? secao('formacao', ctx.t('s.formacao'), formacoes.length, html`<p class="muted">${ctx.t('formacao.lede')}</p>${formacaoHtml}`) : null}${section(
      ctx.t('s.investmentRule'),
      rules.length ? html`<ul class="links">${rules}</ul>` : html``,
    )}`,
  });
}
