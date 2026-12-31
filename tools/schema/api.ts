// SPDX-License-Identifier: MIT
// Endpoints of the static API (ADR 0005): name, version, path under `/{locale}/api/` and the Zod schema that is the
// contract, owned by each context. The list lives in tools, above lib/experience, because the Ecossistema uses lib/kit:
// a registry in lib/kit would close a cycle (kit -> experience -> kit). `npm run schema:gen` writes schema/api/<nome>.v<versao>.json,
// and the smoke validates every JSON of the build against the schema of its endpoint.
import { GlossarioApiSchema } from '@lib/common/glossario/api';
import { GuiaApiSchema } from '@lib/common/guia/indice';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { CatalogoApiSchema, CategoriasApiSchema, FacetasApiSchema, ModelosApiSchema } from '@lib/catalog/api';
import { GraphApiSchema, IndexApiSchema } from '@lib/common/api';
import { SalaSchema } from '@lib/experience/datacenter/payload';
import { SaudeSchema } from '@lib/experience/datacenter/saude-api';
import { FatosSchema } from '@lib/experience/ecosystem/fatos';
import { PayloadSchema, ShardSchema } from '@lib/experience/ecosystem/payload';
import { ModeloDeGrafo } from '@lib/flows';
import { FluxoApiSchema, MARCA_DO_GUIA } from '@lib/flows/api';

export interface EndpointDaApi {
  nome: string;
  versao: number;
  /** Path under `/{locale}/api/`; `*` stands for one path segment (an id). */
  caminho: string;
  /** The contract. */
  schema: z.ZodType;
}

/** In matching order: the first endpoint whose path matches a file owns it (`flows/*.graph.json` before `flows/*.json`). */
export const ENDPOINTS_DA_API: readonly EndpointDaApi[] = [
  { nome: 'index', versao: 1, caminho: 'index.json', schema: IndexApiSchema },
  { nome: 'graph', versao: 1, caminho: 'graph.json', schema: GraphApiSchema },
  { nome: 'catalog', versao: 1, caminho: 'catalog.json', schema: CatalogoApiSchema },
  { nome: 'facets', versao: 1, caminho: 'facets.json', schema: FacetasApiSchema },
  { nome: 'categorias', versao: 1, caminho: 'categorias.json', schema: CategoriasApiSchema },
  { nome: 'modelos', versao: 1, caminho: 'ai/modelos.json', schema: ModelosApiSchema },
  { nome: 'guia', versao: 1, caminho: 'guia.json', schema: GuiaApiSchema },
  { nome: 'glossario', versao: 1, caminho: 'glossario.json', schema: GlossarioApiSchema },
  { nome: 'flow-graph', versao: 1, caminho: 'flows/*.graph.json', schema: ModeloDeGrafo },
  { nome: 'flow', versao: 1, caminho: 'flows/*.json', schema: FluxoApiSchema },
  { nome: 'ecossistema', versao: 1, caminho: 'ecossistema/index.json', schema: PayloadSchema },
  { nome: 'ecossistema-detalhe', versao: 1, caminho: 'ecossistema/detalhe/*.json', schema: ShardSchema },
  { nome: 'ecossistema-fatos', versao: 1, caminho: 'ecossistema/fatos/*.json', schema: FatosSchema },
  { nome: 'datacenter', versao: 1, caminho: 'datacenter/*.json', schema: SalaSchema },
  { nome: 'saude', versao: 1, caminho: 'saude.json', schema: SaudeSchema },
];

/** `flows/*.json` -> /^flows\/[^/]+\.json$/: every regex metacharacter of the path is escaped, and `*` is one segment. */
const padrao = (caminho: string): RegExp =>
  new RegExp(
    `^${caminho
      .split('*')
      .map((parte) => parte.replace(/[\\^$.*+?()[\]{}|/]/g, '\\$&'))
      .join('[^/]+')}$`,
  );

/** The endpoint that owns a path under `/{locale}/api/`, or undefined when no endpoint declares it. */
export function endpointDoCaminho(caminho: string): EndpointDaApi | undefined {
  return ENDPOINTS_DA_API.find((e) => padrao(e.caminho).test(caminho));
}

/** File name of the JSON Schema of an endpoint, in schema/api/. */
export const arquivoDoSchema = (e: EndpointDaApi): string => `${e.nome}.v${e.versao}.json`;

/**
 * JSON Schema (draft 2020-12) of an endpoint. Generated for the output of the build (`io: 'output'`), so every object is
 * closed (`additionalProperties: false`): a field the schema does not declare fails the smoke.
 */
export function jsonSchemaDoEndpoint(e: EndpointDaApi): Record<string, unknown> {
  const schema = z.toJSONSchema(e.schema, { io: 'output', unrepresentable: 'any' }) as Record<string, unknown>;
  return { title: `api/${e.caminho} v${e.versao}`, ...(refsDoGuia(schema) as Record<string, unknown>) };
}

/** The guide schema (schema/flows.schema.json): raw guide items of the API point at its `$defs`. */
export const SCHEMA_DO_GUIA = fileURLToPath(new URL('../../schema/flows.schema.json', import.meta.url));
const idDoGuia = (): string => (JSON.parse(readFileSync(SCHEMA_DO_GUIA, 'utf8')) as { $id: string }).$id;

/** Replaces every node marked with MARCA_DO_GUIA (lib/flows/api.ts) by a `$ref` to that `$defs` entry of the guide schema. */
function refsDoGuia(no: unknown): unknown {
  if (Array.isArray(no)) return no.map(refsDoGuia);
  if (!no || typeof no !== 'object') return no;
  const def = (no as Record<string, unknown>)[MARCA_DO_GUIA];
  if (typeof def === 'string') return { $ref: `${idDoGuia()}#/$defs/${def}` };
  return Object.fromEntries(Object.entries(no).map(([k, v]) => [k, refsDoGuia(v)]));
}
