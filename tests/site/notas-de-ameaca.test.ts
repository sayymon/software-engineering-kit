// SPDX-License-Identifier: MIT
// spec sessao-editorial, task 6.5: a note about an attack or a malware says when to worry, not when to "use" it.
import { describe, expect, it } from 'vitest';
import { conceitual } from '../../site/src/common/render/entity';
import { makeT } from '../../site/src/common/i18n';
import type { Ctx } from '../../site/src/common/render/util';

const ctx = { locale: 'pt-BR', t: makeT('pt-BR') } as unknown as Ctx;
const nota = (categoria: string) => String(conceitual(ctx, { tags: [`categoria:${categoria}`], quando_usar: ['um', 'dois'], quando_evitar: ['três'] }));

describe('rótulos das notas de segurança', () => {
  it.each(['ataque', 'malware'])('%s diz quando se preocupar', (categoria) => {
    expect(nota(categoria)).toContain('Quando se preocupar');
    expect(nota(categoria)).toContain('Quando não é este o caso');
    expect(nota(categoria)).not.toContain('Quando usar');
  });
  it('a defesa continua com quando usar e quando evitar', () => {
    expect(nota('defesa')).toContain('Quando usar');
    expect(nota('defesa')).toContain('Quando evitar');
  });
});
