// SPDX-License-Identifier: MIT
// Role lens of the Catalogo island (spec experiencia-por-papel, Requirement 5): the selector in the bar is a shortcut of the
// `papeis` facet, and the reasons published on the categories say in how many steps of the role each item is used.
import { papeisDasCategorias } from '@lib/catalog/papeis-derivados';
import { idDoGuiaDoPapel, lerSelecao } from '@lib/common/papel';
import type { ItemDoCatalogo } from '../render/catalog-api';
import { lerPapel } from '../../common/scripts/preferencias';
import type { BaseDaIlha } from './base';
import type { EngineDoCatalogo } from './contexto';
import { el } from './dom';
import type { EstadoDoCatalogo } from './state';

export const CAMPO_DO_PAPEL = 'papeis';
/** Value of the option that only appears when the filter menu selected more than one role. */
const VARIOS = '+';

/** Roles that use an item, with the steps, through its categories. */
export function quemUsaOItem(engine: EngineDoCatalogo, item: ItemDoCatalogo) {
  // A skill declares its roles: nothing is derived for it.
  if (item.tipo === 'skill') return [];
  const categorias = item.tipo === 'categoria' ? [item.id] : (item.facetas.categorias ?? []);
  return item.facetas[CAMPO_DO_PAPEL] ? papeisDasCategorias(categorias, (id) => engine.itens.get(id)?.motivosPapel) : [];
}

/** Items used in the steps of the selected roles, tools first and, in each part, the ones in more steps. */
export function usadasNosPassos(engine: EngineDoCatalogo, ids: readonly string[], papeis: readonly string[]): string[] {
  const selecionados = new Set(papeis);
  const comPassos = ids.flatMap((id) => {
    const item = engine.itens.get(id);
    if (!item) return [];
    const passos = new Set(
      quemUsaOItem(engine, item)
        .filter((p) => selecionados.has(p.papel))
        .flatMap((p) => p.passos.map((x) => x.passo)),
    );
    return passos.size ? [{ id, n: passos.size, ferramenta: item.tipo === 'ferramenta' ? 0 : 1 }] : [];
  });
  return comPassos.sort((a, b) => a.ferramenta - b.ferramenta || b.n - a.n).map((x) => x.id);
}

/**
 * The stored role filters the Catalogo only when it opens without any filter: a link that already carries filters (the shortcuts
 * of other pages promise a number of items) shows what it promised.
 */
export function comPapelGuardado(engine: EngineDoCatalogo, estado: EstadoDoCatalogo, win: Window): EstadoDoCatalogo {
  if (estado.busca || Object.keys(estado.facetas).length) return estado;
  const valores = engine.modelo.facetas.find((f) => f.campo === CAMPO_DO_PAPEL)?.valores ?? [];
  const guardado = lerSelecao(lerPapel(win)).flatMap((id) => valores.find((v) => idDoGuiaDoPapel(v) === id) ?? [])[0];
  return guardado ? { ...estado, facetas: { [CAMPO_DO_PAPEL]: [guardado] } } : estado;
}

export interface SeletorDePapel {
  readonly elemento: HTMLElement;
  desenhar(estado: EstadoDoCatalogo): void;
  destruir(): void;
}

export function criarSeletorDePapel(base: BaseDaIlha, escolher: (papel: string | undefined) => void): SeletorDePapel {
  const { doc, t, engine, rotulos, locale } = base;
  const valores = engine.modelo.facetas.find((f) => f.campo === CAMPO_DO_PAPEL)?.valores ?? [];
  const elemento = el(doc, 'label', 'catalog-papel');
  elemento.hidden = valores.length === 0;
  const select = doc.createElement('select');
  select.dataset.catalogPapel = '';
  const opcao = (valor: string, texto: string): HTMLOptionElement => {
    const o = doc.createElement('option');
    o.value = valor;
    o.textContent = texto;
    return o;
  };
  const varios = opcao(VARIOS, '');
  varios.hidden = true;
  varios.disabled = true;
  select.append(
    opcao('', t('catalog.role.all')),
    varios,
    ...valores
      .map((v) => ({ v, nome: rotulos.valor(CAMPO_DO_PAPEL, v) }))
      .sort((a, b) => a.nome.localeCompare(b.nome, locale))
      .map(({ v, nome }) => opcao(v, nome)),
  );
  elemento.append(el(doc, 'span', undefined, t('catalog.role.label')), select);
  const aoMudar = (): void => escolher(select.value || undefined);
  select.addEventListener('change', aoMudar);
  return {
    elemento,
    desenhar(estado) {
      const papeis = estado.facetas[CAMPO_DO_PAPEL] ?? [];
      varios.hidden = papeis.length < 2;
      varios.textContent = t('catalog.role.several', { n: papeis.length });
      select.value = papeis.length > 1 ? VARIOS : (papeis[0] ?? '');
    },
    destruir: () => select.removeEventListener('change', aoMudar),
  };
}
