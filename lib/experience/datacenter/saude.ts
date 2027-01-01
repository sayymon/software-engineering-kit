// SPDX-License-Identifier: MIT
// Health of the providers of the catalog, read by the browser straight from their public status pages. Only providers whose page allows
// the reading (CORS) have a feed; the others say so and point to the official page. Nothing here is estimated.

export type Nivel = 'ok' | 'leve' | 'grave' | 'manutencao';
export interface Incidente {
  nome: string;
  inicio: number;
  /** Absent while the incident is open. */
  fim?: number;
  nivel: Nivel;
}
export interface Saude {
  nivel: Nivel;
  /** Incidents, when the feed of the state brings them. */
  incidentes?: Incidente[];
}
export type Grupo = 'nuvem' | 'servico' | 'monitoramento';
export interface Provedor {
  id: string;
  nome: string;
  grupo: Grupo;
  /** Item of the catalog (note, or `tabela:<id>`). */
  item: string;
  /** Official page, for people. */
  pagina: string;
  /** `statuspage` is the format of Atlassian Statuspage, that other hosts of status pages copy. */
  leitura?: 'statuspage' | 'aws' | 'google';
}

const pagina = (id: string, nome: string, grupo: Grupo, item: string, host: string): Provedor => ({
  id,
  nome,
  grupo,
  item,
  pagina: `https://${host}`,
  leitura: 'statuspage',
});

/** Readings confirmed on 2026-12-31. */
export const PROVEDORES: readonly Provedor[] = [
  { id: 'aws', nome: 'AWS', grupo: 'nuvem', item: 'aws', pagina: 'https://health.aws.amazon.com/health/status', leitura: 'aws' },
  { id: 'google', nome: 'Google Cloud', grupo: 'nuvem', item: 'google_cloud', pagina: 'https://status.cloud.google.com', leitura: 'google' },
  // The feed of Azure does not allow the reading by other sites.
  { id: 'azure', nome: 'Microsoft Azure', grupo: 'nuvem', item: 'tabela:microsoft-azure', pagina: 'https://azure.status.microsoft/status' },
  pagina('cloudflare', 'Cloudflare', 'nuvem', 'cloudflare_workers', 'www.cloudflarestatus.com'),
  pagina('digitalocean', 'DigitalOcean', 'nuvem', 'digitalocean', 'status.digitalocean.com'),
  pagina('vercel', 'Vercel', 'nuvem', 'vercel', 'www.vercel-status.com'),
  pagina('github', 'GitHub', 'servico', 'github', 'www.githubstatus.com'),
  pagina('mongodb', 'MongoDB Atlas', 'servico', 'mongodb_atlas', 'status.mongodb.com'),
  pagina('supabase', 'Supabase', 'servico', 'tabela:supabase-repo', 'status.supabase.com'),
  pagina('openai', 'OpenAI', 'servico', 'tabela:openai-api', 'status.openai.com'),
  pagina('claude', 'Claude', 'servico', 'claude', 'status.claude.com'),
  pagina('jira', 'Jira', 'servico', 'jira', 'jira-software.status.atlassian.com'),
  pagina('new_relic', 'New Relic', 'monitoramento', 'new_relic', 'status.newrelic.com'),
  pagina('sentry', 'Sentry', 'monitoramento', 'sentry', 'status.sentry.io'),
  pagina('grafana', 'Grafana Cloud', 'monitoramento', 'grafana_cloud', 'status.grafana.com'),
  pagina('honeycomb', 'Honeycomb', 'monitoramento', 'tabela:honeycomb', 'status.honeycomb.io'),
  pagina('incident_io', 'incident.io', 'monitoramento', 'tabela:incident-io', 'status.incident.io'),
  pagina('statuspage', 'Atlassian Statuspage', 'monitoramento', 'atlassian_statuspage', 'metastatuspage.com'),
];

/** Categories of the catalog with the tools that watch systems. */
export const CATEGORIAS_DE_MONITORAMENTO = ['status_incidentes', 'observabilidade_apm', 'gestao_incidentes_on_call'] as const;

const FEEDS = { aws: 'https://status.aws.amazon.com/rss/all.rss', google: 'https://status.cloud.google.com/incidents.json' };
export const enderecoDoEstado = (p: Provedor): string => (p.leitura === 'statuspage' ? `${p.pagina}/api/v2/status.json` : FEEDS[p.leitura!]);
/** Incidents come apart only in the Statuspage format. */
export const enderecoDosIncidentes = (p: Provedor): string | undefined => (p.leitura === 'statuspage' ? `${p.pagina}/api/v2/incidents.json` : undefined);

const NIVEIS: Record<string, Nivel> = { none: 'ok', minor: 'leve', major: 'grave', critical: 'grave', maintenance: 'manutencao' };
const doStatuspage = (indicador: unknown): Nivel => {
  const n = NIVEIS[String(indicador)];
  if (!n) throw new Error(`indicador desconhecido: ${String(indicador)}`);
  return n;
};
const data = (v: unknown): number | undefined => {
  const n = typeof v === 'string' ? Date.parse(v) : Number.NaN;
  return Number.isNaN(n) ? undefined : n;
};
const recentes = (l: Incidente[]): Incidente[] => l.sort((a, b) => b.inicio - a.inicio);

export function lerIncidentes(json: unknown): Incidente[] {
  const { incidents } = json as { incidents: Array<Record<string, unknown>> };
  return recentes(
    incidents.flatMap((i) => {
      const inicio = data(i.started_at) ?? data(i.created_at);
      if (inicio === undefined) return [];
      // A closed incident without the date of its end lasts until its last update.
      const fechado = i.status === 'resolved' || i.status === 'postmortem';
      const fim = data(i.resolved_at) ?? (fechado ? (data(i.updated_at) ?? inicio) : undefined);
      return [{ nome: String(i.name), inicio, ...(fim === undefined ? {} : { fim }), nivel: NIVEIS[String(i.impact)] ?? 'leve' }];
    }),
  );
}

/** The feed has one entry per update. Entries of one event share the service and the region in the guid, and the newest one has its state. */
export function lerAws(xml: string): Saude {
  const campo = (item: string, nome: string) => new RegExp(`<${nome}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${nome}>`).exec(item)?.[1]?.trim() ?? '';
  if (!/<rss/.test(xml)) throw new Error('feed da AWS sem RSS');
  const eventos = new Map<string, Array<{ titulo: string; quando: number }>>();
  for (const [item] of xml.matchAll(/<item>[\s\S]*?<\/item>/g)) {
    const servico = /#(.+)_\d+$/.exec(campo(item, 'guid'))?.[1];
    const quando = data(campo(item, 'pubDate'));
    if (servico && quando !== undefined) eventos.set(servico, [...(eventos.get(servico) ?? []), { titulo: campo(item, 'title'), quando }]);
  }
  const incidentes = recentes(
    [...eventos].map(([servico, l]) => {
      l.sort((a, b) => b.quando - a.quando);
      const { titulo, quando } = l[0]!;
      const fechado = /\[resolved\]|operating normally/i.test(titulo);
      return { nome: `${titulo} (${servico})`, inicio: l.at(-1)!.quando, ...(fechado ? { fim: quando } : {}), nivel: 'leve' as const };
    }),
  );
  // Each event is of one region, so the cloud as a whole is never shown as down.
  return { nivel: incidentes.some((i) => i.fim === undefined) ? 'leve' : 'ok', incidentes };
}

export function lerGoogle(json: unknown): Saude {
  const incidentes = recentes(
    (json as Array<Record<string, unknown>>).flatMap((i) => {
      const inicio = data(i.begin);
      const fim = data(i.end);
      if (inicio === undefined) return [];
      return [
        {
          nome: String(i.external_desc).split('\n')[0]!,
          inicio,
          ...(fim === undefined ? {} : { fim }),
          nivel: i.status_impact === 'SERVICE_OUTAGE' ? ('grave' as const) : ('leve' as const),
        },
      ];
    }),
  );
  const abertos = incidentes.filter((i) => i.fim === undefined);
  return { nivel: abertos.some((i) => i.nivel === 'grave') ? 'grave' : abertos.length ? 'leve' : 'ok', incidentes };
}

/** State from the answer of `enderecoDoEstado`. Throws when the format is not the expected one, so a change is never shown as "ok". */
export function lerEstado(p: Provedor, corpo: string): Saude {
  if (p.leitura === 'aws') return lerAws(corpo);
  const json: unknown = JSON.parse(corpo);
  if (p.leitura === 'google') return lerGoogle(json);
  return { nivel: doStatuspage((json as { status?: { indicator?: unknown } }).status?.indicator) };
}

export const DIA = 86_400_000;
/** How many incidents were open on each of the last `dias` days, the oldest first. */
export function porDia(incidentes: readonly Incidente[], agora: number, dias = 30): Array<{ dia: number; total: number }> {
  const hoje = new Date(agora).setHours(0, 0, 0, 0);
  return Array.from({ length: dias }, (_v, i) => {
    const d = new Date(hoje);
    d.setDate(d.getDate() - (dias - 1 - i));
    const dia = d.getTime();
    const fim = d.setDate(d.getDate() + 1);
    return { dia, total: incidentes.filter((x) => x.inicio < fim && (x.fim ?? agora) >= dia).length };
  });
}
