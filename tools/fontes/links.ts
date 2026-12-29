// SPDX-License-Identifier: MIT
// `npm run fontes:links`: opens the link of every reference of the catalog and writes private/fontes-links.{json,md}.
// `-- --gravar` updates the YAML only for permanent redirects (301, 308); an error page needs a person. Network, so out of `validate`.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse } from 'yaml';

export type Conferida = { id: string; link: string; status: number | 'erro'; destino: string; permanente: boolean; vencida: boolean };
type Registro = { id: string; link: string; proxima_revisao: string };

const REDIRECIONA = new Set([301, 302, 303, 307, 308]);
const PERMANENTE = new Set([301, 308]);
const MAXIMO_DE_SALTOS = 5;
const ESPERA_MS = 1000;

async function pedir(url: string, metodo: 'HEAD' | 'GET'): Promise<Response> {
  return fetch(url, {
    method: metodo,
    redirect: 'manual',
    signal: AbortSignal.timeout(20_000),
    headers: { 'user-agent': 'software-engineering-kit-link-check' },
  });
}

/** Follows up to five redirects. `permanente`: every step of the way was 301 or 308, and the last page answered well. */
export async function conferir(link: string): Promise<Pick<Conferida, 'status' | 'destino' | 'permanente'>> {
  let url = link;
  let permanente = true;
  try {
    for (let salto = 0; salto <= MAXIMO_DE_SALTOS; salto++) {
      let r = await pedir(url, 'HEAD');
      if (!r.ok && !REDIRECIONA.has(r.status)) r = await pedir(url, 'GET');
      await r.body?.cancel();
      const proximo = r.headers.get('location');
      if (!REDIRECIONA.has(r.status) || !proximo) return { status: r.status, destino: url, permanente: permanente && r.ok && url !== link };
      permanente &&= PERMANENTE.has(r.status);
      url = new URL(proximo, url).href;
    }
    return { status: 'erro', destino: url, permanente: false };
  } catch {
    return { status: 'erro', destino: url, permanente: false };
  }
}

/** The record with the new address and the date it was read. Only https enters the catalog. */
export function trocarLink(yaml: string, id: string, de: string, para: string, hoje: string): string {
  if (!para.startsWith('https://')) return yaml;
  const inicio = yaml.indexOf(`  - id: ${id}\n`);
  if (inicio < 0) return yaml;
  const depois = yaml.indexOf('\n  - id: ', inicio + 1);
  const fim = depois < 0 ? yaml.length : depois;
  const bloco = yaml
    .slice(inicio, fim)
    .replace(`    link: ${de}\n`, () => `    link: ${para}\n`)
    .replace(/consultado_em: .*/, () => `consultado_em: ${hoje}`);
  return yaml.slice(0, inicio) + bloco + yaml.slice(fim);
}

export async function conferirTodas(registros: readonly Registro[], hoje: string, esperaMs = ESPERA_MS): Promise<Conferida[]> {
  const ultimo = new Map<string, number>();
  const out: Conferida[] = [];
  for (const r of registros) {
    const host = new URL(r.link).host;
    const falta = (ultimo.get(host) ?? 0) + esperaMs - Date.now();
    if (falta > 0) await new Promise((ok) => setTimeout(ok, falta));
    ultimo.set(host, Date.now());
    out.push({ id: r.id, link: r.link, ...(await conferir(r.link)), vencida: r.proxima_revisao < hoje });
  }
  return out;
}

export function resumo(cs: readonly Conferida[]): string {
  const linha = (c: Conferida) => `| ${c.id} | ${c.status} | ${c.destino === c.link ? '' : c.destino} | ${c.vencida ? 'vencida' : ''} |`;
  const atencao = cs.filter((c) => typeof c.status !== 'number' || c.status >= 400 || c.destino !== c.link || c.vencida);
  return `# Links das referências\n\n${cs.length} conferidas, ${atencao.length} pedem atenção. Um 403 pode ser só recusa a programas: abra no navegador.\n\n| Referência | Resposta | Novo endereço | Revisão |\n|---|---|---|---|\n${atencao.map(linha).join('\n')}\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const raiz = fileURLToPath(new URL('../../', import.meta.url));
  const arquivo = join(raiz, 'content/guide/catalogos/fontes.yaml');
  const hoje = new Date().toISOString().slice(0, 10);
  let yaml = readFileSync(arquivo, 'utf8');
  const cs = await conferirTodas((parse(yaml) as { fontes: Registro[] }).fontes, hoje);
  mkdirSync(join(raiz, 'private'), { recursive: true });
  writeFileSync(join(raiz, 'private/fontes-links.json'), `${JSON.stringify(cs, null, 2)}\n`);
  writeFileSync(join(raiz, 'private/fontes-links.md'), resumo(cs));
  if (process.argv.includes('--gravar')) {
    for (const c of cs.filter((x) => x.permanente)) yaml = trocarLink(yaml, c.id, c.link, c.destino, hoje);
    writeFileSync(arquivo, yaml);
  }
  console.log(resumo(cs));
}
