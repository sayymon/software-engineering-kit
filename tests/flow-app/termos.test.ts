// SPDX-License-Identifier: MIT
// @vitest-environment jsdom
// Links to the glossary inside the task panel (spec glossario-de-engenharia, Requirement 6).
import { describe, expect, it } from 'vitest';
import { criarLigador, type Termo } from '@lib/common/glossario';
import { ligarTermos } from '../../site/src/flows/client/termos';

const termos: Termo[] = [
  { id: 'sla', nome: 'SLA', aliases: [], descricao: 'Prazo combinado.', url: '/sla/' },
  { id: 'matriz_raci', nome: 'Matriz RACI', aliases: ['RACI'], descricao: 'Quem faz o quê.', url: '/raci/' },
];

describe('ligarTermos', () => {
  const painel = document.createElement('div');
  painel.innerHTML = `
    <section data-flow-secao="papeis"><a data-termo="matriz_raci" hidden>Ver</a></section>
    <section data-flow-secao="resumo"><h3>SLA</h3><p>Combine o SLA. O SLA vale para todos.</p></section>
    <section data-flow-secao="produtores"><span data-externo>Definir a RACI</span><a href="/passo/">Abrir</a></section>`;
  ligarTermos(painel, { ligador: criarLigador(termos), porId: new Map(termos.map((t) => [t.id, t])) });

  it('links the first mention in the prose, once, and not in the heading', () => {
    expect([...painel.querySelectorAll('a.termo')].map((a) => `${a.parentElement?.tagName}:${a.getAttribute('href')}`)).toEqual(['P:/sla/']);
    expect(painel.querySelector('p')?.textContent).toBe('Combine o SLA. O SLA vale para todos.');
  });
  it('leaves the name of a step as it is', () => {
    expect(painel.querySelectorAll('[data-flow-secao="produtores"] a')).toHaveLength(1);
  });
  it('gives the address to a link that names a term', () => {
    const a = painel.querySelector<HTMLAnchorElement>('a[data-termo]')!;
    expect(a.getAttribute('href')).toBe('/raci/');
    expect(a.hidden).toBe(false);
  });
});
