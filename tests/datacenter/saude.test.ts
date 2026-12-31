// SPDX-License-Identifier: MIT
import { describe, expect, it } from 'vitest';
import { DIA, enderecoDoEstado, lerAws, lerEstado, lerGoogle, lerIncidentes, porDia, PROVEDORES } from '@lib/experience/datacenter/saude';

const item = (titulo: string, data: string, guid: string) =>
  `<item><title><![CDATA[${titulo}]]></title><pubDate>${data}</pubDate><guid isPermaLink="false">https://status.aws.amazon.com/#${guid}</guid></item>`;
const github = PROVEDORES.find((p) => p.id === 'github')!;

describe('leitura das páginas de status', () => {
  it('na AWS, a atualização mais nova de cada serviço e região decide se o evento segue aberto', () => {
    const s = lerAws(
      `<rss>${item('Service disruption: Erros', 'Tue, 15 Sep 2026 03:27:10 PDT', 'ec2-us-east-1_2')}${item('Service impact: Erros', 'Mon, 14 Sep 2026 03:27:10 PDT', 'ec2-us-east-1_1')}${item('Service is operating normally: [RESOLVED] Erros', 'Mon, 14 Sep 2026 05:00:00 PDT', 's3-sa-east-1_4')}${item('Service impact: Erros', 'Mon, 14 Sep 2026 04:00:00 PDT', 's3-sa-east-1_3')}</rss>`,
    );
    expect(s.nivel).toBe('leve');
    expect(s.incidentes!.map((i) => [i.nome, i.fim === undefined])).toEqual([
      ['Service is operating normally: [RESOLVED] Erros (s3-sa-east-1)', false],
      ['Service disruption: Erros (ec2-us-east-1)', true],
    ]);
    expect(s.incidentes![1]!.inicio).toBe(Date.parse('2026-09-14T10:27:10Z'));
    expect(lerAws('<rss><channel></channel></rss>').nivel).toBe('ok');
  });

  it('no Google Cloud, só o incidente sem fim conta', () => {
    const base = { begin: '2026-10-20T06:00:00+00:00', external_desc: 'Erro', status_impact: 'SERVICE_OUTAGE' };
    expect(lerGoogle([{ ...base, end: '2026-10-20T12:08:00+00:00' }]).nivel).toBe('ok');
    expect(lerGoogle([base]).nivel).toBe('grave');
    expect(lerGoogle([{ ...base, status_impact: 'SERVICE_DISRUPTION' }]).nivel).toBe('leve');
  });

  it('formato desconhecido é erro, nunca "sem incidentes"', () => {
    expect(lerEstado(github, '{"status":{"indicator":"none"}}')).toEqual({ nivel: 'ok' });
    expect(() => lerEstado(github, '{}')).toThrow('indicador desconhecido');
    expect(() => lerEstado(github, '<html>')).toThrow();
    expect(() => lerAws('<html></html>')).toThrow('sem RSS');
  });

  it('incidente fechado sem data de fim termina na última atualização', () => {
    const criado = { name: 'x', impact: 'minor', created_at: '2026-12-01T00:00:00Z', updated_at: '2026-12-02T00:00:00Z' };
    const json = {
      incidents: [
        { ...criado, status: 'resolved' },
        { ...criado, status: 'monitoring', resolved_at: null },
      ],
    };
    expect(lerIncidentes(json).map((i) => i.fim)).toEqual([Date.parse('2026-12-02T00:00:00Z'), undefined]);
  });

  it('conta em cada dia os incidentes que estavam abertos', () => {
    const agora = new Date(2026, 11, 31, 12).getTime();
    const dias = porDia(
      [
        { nome: 'a', inicio: agora - 2 * DIA, fim: agora - DIA, nivel: 'leve' },
        { nome: 'b', inicio: agora - 100 * DIA, nivel: 'leve' },
      ],
      agora,
      4,
    );
    expect(dias.map((d) => d.total)).toEqual([1, 2, 2, 1]);
  });

  it('todo endereço lido é https, e os ids não se repetem', () => {
    for (const p of PROVEDORES) if (p.leitura) expect(enderecoDoEstado(p)).toMatch(/^https:\/\//);
    expect(new Set(PROVEDORES.map((p) => p.id)).size).toBe(PROVEDORES.length);
  });
});
