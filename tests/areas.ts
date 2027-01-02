// SPDX-License-Identifier: MIT
// Test areas (spec testes-por-area): which unit tests (Vitest) and browser specs (Playwright) cover each part of the site.
// `npm run test:area -- <área>` runs one area; playwright.config.ts makes one project per area; tests/areas.test.ts fails
// when a test file belongs to no area or to more than one.
//
// `unit`: Vitest filters, a file path or a folder ending in `/` (the filter is a substring of the path).
// `browser`: file names under tests/browser.
// The areas follow the code contexts (ADR 0008, task 4.5b): experience, catalog, flows, journeys and common, plus
// arquitetura and conteudo, which cover the repository and the content rather than a context.

export interface AreaDeTeste {
  descricao: string;
  unit: readonly string[];
  browser: readonly string[];
}

export const AREAS_DE_TESTE = {
  experience: {
    descricao: 'Contexto experience: Home imersiva, Ecossistema 3D e data center do catálogo',
    unit: ['tests/home/', 'tests/ecossistema/', 'tests/datacenter/'],
    browser: ['home.spec.ts', 'preferencias.spec.ts', 'ecossistema.spec.ts', 'datacenter.spec.ts'],
  },
  catalog: {
    descricao: 'Contexto catalog: ilha do Catálogo, facetas, API do catálogo e decisor',
    unit: [
      'tests/catalog-app/',
      'tests/facets/',
      'tests/catalog/',
      'tests/site/antipadroes.test.ts',
      'tests/site/catalog-api.test.ts',
      'tests/decisor.test.ts',
    ],
    browser: ['catalogo-area.spec.ts', 'atalho.spec.ts', 'comparar-modelos.spec.ts'],
  },
  flows: {
    descricao: 'Contexto flows: cena, página de demanda, diagrama, modal de playbook e Mermaid',
    unit: [
      'tests/flow-app/',
      'tests/flow-graph/',
      'tests/flows/',
      'tests/site/ciclo-do-programa.test.ts',
      'tests/mermaid-parity/',
      'tests/vendor/',
      'tests/site/flow-api.test.ts',
      'tests/site/mermaid-esm.test.ts',
      'tests/site/guia-biblioteca.test.ts',
      'tests/site/fluxos-cena.test.ts',
      'tests/site/hierarquia.test.ts',
    ],
    browser: [
      'fluxos-cena.spec.ts',
      'demanda.spec.ts',
      'flow-ilha.spec.ts',
      'contexto.spec.ts',
      'plantao.spec.ts',
      'fluxo-3d.spec.ts',
      'link-da-configuracao.spec.ts',
      'menu-da-demanda.spec.ts',
      'variantes.spec.ts',
      'lente-papel.spec.ts',
      'demanda-troca.spec.ts',
      'diagrama-ids.spec.ts',
      'diagrama-interacao.spec.ts',
      'entradas-saidas.spec.ts',
      'expansao-progressiva.spec.ts',
      'experiencia-fluxo.spec.ts',
      'label-overlap.spec.ts',
      'mermaid-carga.spec.ts',
      'rotulo-inteiro.spec.ts',
      'modal-playbook.spec.ts',
      'nucleo-engenheiro.spec.ts',
      'ordem-views.spec.ts',
      'perspectiva.spec.ts',
      'subtarefas.spec.ts',
    ],
  },
  journeys: {
    descricao: 'Contexto journeys: ilha de Jornadas, cartões e certificações',
    unit: ['tests/guia-conversa/', 'tests/jornadas-app/', 'tests/site/jornadas.test.ts'],
    browser: ['jornadas-papel.spec.ts', 'guia-do-kit.spec.ts', 'jornadas.spec.ts'],
  },
  common: {
    descricao: 'Partes comuns do site: menu das Áreas, rotas, listagens, mapas, 404, nota, telas largas e som',
    unit: [
      'tests/site/areas.test.ts',
      'tests/site/contraste.test.ts',
      'tests/site/busca-relevancia.test.ts',
      'tests/site/glossario.test.ts',
      'tests/site/rotas.test.ts',
      'tests/site/seo.test.ts',
      'tests/site/listagens.test.ts',
      'tests/site/temas.test.ts',
      'tests/site/notas-diagrama.test.ts',
      'tests/site/notas-de-ameaca.test.ts',
      'tests/site/html.test.ts',
      'tests/site/icones.test.ts',
      'tests/telas-largas/',
    ],
    browser: ['areas-menu.spec.ts', 'busca.spec.ts', 'fontes.spec.ts', 'glossario.spec.ts', 'idioma.spec.ts', 'listagens.spec.ts', 'telas-largas.spec.ts'],
  },
  mcp: {
    descricao: 'Servidor MCP sek-mcp (pasta mcp/): cache, opções, ferramentas e protocolo',
    unit: ['tests/mcp/'],
    browser: ['mcp-pagina.spec.ts'],
  },
  plugin: {
    descricao: 'Plugin sek para agentes de código (pasta plugins/): skills, configuração e casos de eval',
    unit: ['tests/plugin/'],
    browser: [],
  },
  arquitetura: {
    descricao: 'Organização do repositório: índice das specs e regras de arquitetura',
    unit: ['tests/arquitetura/'],
    browser: [],
  },
  conteudo: {
    descricao: 'Conteúdo, esquemas, ids, guia, governança, licenças, termos, i18n e validate',
    unit: [
      'tests/content/',
      'tests/schema/',
      'tests/ids/',
      'tests/guide/',
      'tests/governance/',
      'tests/licenses/',
      'tests/terms/',
      'tests/wikilinks/',
      'tests/i18n/',
      'tests/validate.test.ts',
      'tests/nivel.test.ts',
      'tests/areas.test.ts',
      'private/tests/',
    ],
    browser: [],
  },
} as const satisfies Record<string, AreaDeTeste>;

export type NomeDaArea = keyof typeof AREAS_DE_TESTE;

/** Area names before task 4.5b, still accepted by `npm run test:area` (specs and notes written before the rename use them). */
export const NOMES_ANTIGOS: Readonly<Record<string, NomeDaArea>> = {
  home: 'experience',
  catalogo: 'catalog',
  fluxos: 'flows',
  jornadas: 'journeys',
  navegacao: 'common',
  'telas-largas': 'common',
};

/**
 * Measurement specs, out of the default run: the spikes need packages installed outside the repository and
 * performance.spec.ts rewrites docs/registros/spikes/fluxos/baseline.json. `KIT_MEDIR=1` adds them as the `medicao` project.
 */
export const MEDICAO: readonly string[] = ['spike/*.spec.ts', 'performance.spec.ts', 'medicao-papel.spec.ts'];
