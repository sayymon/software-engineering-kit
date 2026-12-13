// SPDX-License-Identifier: MIT
// Cross-checks of the notes "AI at work of a role" (spec ia-e-carreira-por-papel, R5 and R9).
import { describe, expect, it } from 'vitest';
import { IaNoPapel } from '@lib/journeys/schema';
import { type NotaIaNoPapel, problemasDeReferencia, vencidas } from '@lib/journeys/ia-no-papel';
import { valid } from '../schema/fixtures';

const papeis = new Set(['dev', 'qa']);
const subtarefas = new Map([
  ['bug_rep_t1_st2', new Set(['dev', 'sre'])],
  ['bug_rep_t1_st1', new Set(['suporte'])],
]);
const nota = (extra: Partial<NotaIaNoPapel> = {}): NotaIaNoPapel => ({ id: 'ia_no_dev', papel: 'dev', verificado_em: '2026-12-08', ...extra });

describe('referências ao guia', () => {
  it('aceita papel e tarefa que existem, também como apoio', () => {
    const n = nota({ tarefas: [{ subtarefa: 'bug_rep_t1_st2', verificado_em: '2026-12-08' }] });
    expect(problemasDeReferencia([n], papeis, subtarefas)).toEqual([]);
  });
  it('recusa papel fora do guia, tarefa inexistente, tarefa de outro papel, marca repetida e dois papéis iguais', () => {
    const n = nota({
      papel: 'dev',
      tarefas: [
        { subtarefa: 'nao_existe', verificado_em: '2026-12-08' },
        { subtarefa: 'bug_rep_t1_st1', verificado_em: '2026-12-08' },
        { subtarefa: 'bug_rep_t1_st2', verificado_em: '2026-12-08' },
        { subtarefa: 'bug_rep_t1_st2', verificado_em: '2026-12-08' },
      ],
    });
    const p = problemasDeReferencia([n, nota({ id: 'outra' }), nota({ id: 'x', papel: 'mago' })], papeis, subtarefas).join('\n');
    expect(p).toContain('step "nao_existe" does not exist');
    expect(p).toContain('takes no part in step "bug_rep_t1_st1"');
    expect(p).toContain('marked twice');
    expect(p).toContain('already has the note');
    expect(p).toContain('role "mago" is not in the guide');
  });
});

describe('prazo de revisão', () => {
  it('aponta o que passou de 6 meses e deixa o resto', () => {
    const n = nota({ tarefas: [{ subtarefa: 'a', verificado_em: '2026-01-01' }] });
    const avisos = vencidas([n], new Date('2026-12-10T00:00:00Z'));
    expect(avisos).toHaveLength(1);
    expect(avisos[0]).toContain('tarefas[0]');
  });
});

describe('esquema', () => {
  const base = valid.ia_no_papel as Record<string, any>;
  const risco = (leitura: object) => ({ ...base, riscos: [{ texto: 'x', leituras: [leitura], verificado_em: '2026-12-08' }] });
  it('projeção pede método e fonte lida só pela imprensa não entra', () => {
    const fonte = { fonte: 'F', url: 'https://example.org/f', recorte: 'Brasil, 2026' };
    expect(IaNoPapel.safeParse(risco({ nivel_de_evidencia: 'projecao', ...fonte })).success).toBe(false);
    expect(IaNoPapel.safeParse(risco({ nivel_de_evidencia: 'projecao', metodo: 'pesquisa com empregadores', ...fonte })).success).toBe(true);
    expect(IaNoPapel.safeParse(risco({ nivel_de_evidencia: 'medido', fonte_secundaria: true, ...fonte })).success).toBe(false);
  });
});
