# Design: catálogo como data center em 3D

Estado do design: proposta de 2026-12-30, ajustada às [decisões do dono](requirements.md#decisões-do-dono-2026-12-30). A fase 1 foi construída no mesmo dia, depois da avaliação do [protótipo](requirements.md#o-que-o-protótipo-mostrou-2026-12-30).

## Revisão de 2026-12-31 (tarefa 0.1b) e o que a fase 2 decidiu

Vieram dos fluxos em 3D o rótulo em HTML sobre a cena, a carga do Three.js só quando há cena e o `movimento.ts`. A câmera daqui é própria (`planta.ts`), porque enquadra uma caixa e não um grafo.

- **A lista continua na página, abaixo da cena.** Ela é o caminho do teclado e do leitor de tela. Os rótulos da cena servem ao ponteiro e ficam fora da ordem de tabulação, o que ajusta a D4.
- **Fileiras em degraus, até 7 por linha** (4 em tela estreita), e racks sem tampa: vistos de cima e no mesmo piso, as unidades e os nomes sumiam.
- **Nome que cobriria outro fica escondido** até o rack acender, pelo ponteiro na cena ou pelo foco no cartão.
- **A cena é composta como dados** (`composicao.ts`), e o `renderer-3d.ts` desenha uma malha instanciada por formato. Medido: 1 a 3 chamadas de desenho e cerca de 155 kB de JavaScript com gzip.
- **Não medido:** quadros por segundo num celular real (tarefa 0.3).

## Ideia em uma frase

Um mapa diz em que sala mora cada item. A cena, a lista de salas e o SEK Bot leem esse mesmo mapa.

## O que já existe e será reusado

| Peça | Onde | O que resolve |
|---|---|---|
| SEK AI Bot | `site/src/journeys/client/guia.ts`, `lib/common/guia/` | Conversa, busca e memória da aba |
| Saudação por página | `lib/common/guia/pagina.ts` | Ganha a página `datacenter` |
| Carga da cena e aviso sem WebGL | `site/src/pages/[locale]/ecossistema.astro`, `site/src/experience/ecosystem/main.ts` | Mesmo padrão de página imersiva |
| Pedido de menos movimento | `site/src/common/scripts/movimento.ts` | Câmera e personagens parados |
| Estado do catálogo no endereço | `site/src/catalog/client/state.ts` | "Ver na lista" abre `catalog/#categorias=<id>` ou `#tipo=<tipo>` |
| Three.js 0.187.0 | dependência instalada | Nenhuma biblioteca nova |
| Câmera e rótulos em HTML sobre a cena | `site/src/flows/client/perspectives/` | O que servir às duas cenas vai para `site/src/common/` |

## Decisões de design

| # | Decisão | Alternativa | Por quê |
|---|---|---|---|
| D1 | Página própria, `/<idioma>/datacenter/` | Modo dentro do catálogo | O catálogo não carrega nada a mais, e a cena usa a tela toda |
| D2 | A sala de uma categoria sai do **grupo**, com exceções por id | Campo `sala` em cada categoria | Categoria nova já nasce com sala, e o conteúdo não passa a depender da cena |
| D3 | O mapa usa o grupo em pt-BR, no build | Resolver no navegador | O nome do grupo é traduzido: na versão en ele seria outro texto |
| D4 | Nomes são **botões HTML** posicionados pela câmera. O WebGL desenha só o cenário | Texto dentro do WebGL | Nitidez, teclado e leitor de tela. É a mesma decisão dos fluxos em 3D |
| D5 | A cena é gerada por código, com peças repetidas em `InstancedMesh` | Modelos GLTF baixados | Sem licença de terceiros nem download, e poucas chamadas de desenho |
| D6 | Só a sala atual fica montada | Prédio inteiro na memória | A maior sala tem 41 racks. As 189 categorias somam 192 |
| D7 | O bot avisa o destino por um **evento do documento**, e a cena escuta | O bot importa a cena | O bot está em todas as páginas e não pode carregar o Three.js |
| D8 | Sem `3d-force-graph` | Reusar o renderizador do Ecossistema | Não há grafo aqui, e aquele pacote com o Three.js pesa 258 kB com gzip |

## Peças

```mermaid
flowchart LR
  subgraph Build
    cat["Itens do catálogo"] --> mapa["lib/experience/datacenter/salas.ts"]
    mapa --> api["api/datacenter/<sala>.json"]
    mapa --> html["Lista de salas em HTML"]
  end
  subgraph Navegador
    api --> main["main.ts: estado e endereço"]
    html --> main
    bot["SEK AI Bot"] -- "evento guia:levar" --> main
    main --> cena["Cena 3D, carregada por último"]
    main --> painel["Painel do rack e do item"]
    cena -- "clique" --> main
  end
```

| Local | Responsabilidade | Roda em |
|---|---|---|
| `lib/experience/datacenter/salas.ts` | Mapa das salas e `lugarDoItem(tipo, categorias)` | Build e navegador |
| `lib/experience/datacenter/payload.ts` | Monta e valida `api/datacenter/<sala>.json` (Zod) | Build |
| `lib/experience/datacenter/planta.ts` | Posição de salas, racks e unidades, calculada e fixa | Navegador e testes |
| `lib/experience/datacenter/estado.ts` | Lê e escreve o endereço | Navegador e testes |
| `site/src/experience/datacenter/` | `main.ts`, `painel.ts`, `rotulos.ts`, `renderer.ts` (interface), `renderer-3d.ts` e `salas/` (um cenário por sala) | Navegador |
| `site/src/pages/[locale]/datacenter.astro` | Página com a lista de salas pronta em HTML | Build |

O contexto é o `experience` (ADR 0008). A página só importa os outros contextos pelo `index.ts` deles.

## Mapa das salas

A regra geral vem do grupo da categoria:

| Sala | Grupos |
|---|---|
| `coworking` | Desenvolvimento e entrega; Frameworks por camada; Bibliotecas |
| `aprendizagem` | Sites úteis; Repositórios GitHub |
| `ia` | Agentes, automação e integrações; IA aplicada; Servidores MCP; Skills; IA no dia a dia |
| `servidores` | SaaS e plataformas de negócio |
| `armazenamento` | Dados e bancos |
| `nuvem` | Nuvem e PaaS |
| `estudio` | Criação e mídia |
| `bancada` | Aplicativos por dispositivo; Dispositivos inteligentes |

Exceções, por id da categoria (31):

| Sala | Categorias que mudam de lugar |
|---|---|
| `redes` | `gateway_api_service_mesh`, `malha_de_servicos`, `mensageria_streaming`, `cdn_distribuicao_conteudo`, `dns_dominios`, `clientes_http_api`, `filas_jobs_background`, `comunicacao_equipe`, `email_transacional_marketing`, `depuracao_de_rede` |
| `armazenamento` | `vector_store`, `objetos_cdn`, `orm_acesso_dados` |
| `nuvem` | `infraestrutura_como_codigo`, `containers_orquestracao`, `ci_cd_deploy` |
| `cofre` | `seguranca_codigo`, `seguranca_nuvem`, `seguranca_ofensiva`, `osint_recon`, `sca_resposta_cve`, `engenharia_reversa_ferramentas`, `deteccao_de_segredos`, `gerenciamento_de_segredos`, `senhas_segredos`, `autenticacao_identidade`, `autenticacao_autorizacao_libs`, `gestao_privacidade`, `skills_seguranca`, `guardrails_seguranca_llm`, `labs_ctf` |

O rack de uma categoria guarda ferramentas, modelos, benchmarks e skills. Os outros tipos têm estante própria, com ou sem categoria:

| Sala | Tipos |
|---|---|
| `biblioteca` | `padrao`, `antipadrao`, `tecnica`, `abordagem`, `algoritmo`, `estrutura-de-dados`, `licenca` (474 notas) |
| `ia` | `modelo`, `benchmark`, `skill`, quando o item não tem categoria |
| `aprendizagem` | `guia-pratico` |
| `coworking` | `stack` |

- **Item com várias categorias:** aparece em cada rack a que pertence. "Me leve até lá" usa a primeira categoria da nota.
- **Laboratório de IA:** com 40 categorias, é dividido em cinco alas, uma por grupo. A pessoa escolhe a ala ao entrar.
- **Biblioteca:** estantes grandes, como técnicas (179) e padrões (122), são separadas por letra inicial.

## Dados

O HTML da página traz as salas e os racks. Cada sala tem o seu arquivo, `api/datacenter/<sala>.json`, com os racks e os itens (id, tipo, nome, endereço e resumo). Ele é baixado uma vez, quando a pessoa abre o primeiro rack da sala.

- **Peso medido em 2026-12-30, com gzip:** de 5 kB (Redes) a 39 kB (Biblioteca). O teste falha acima de 60 kB por sala.
- **Produto sem nota:** vem de `content/data/tabela`, com id `tabela:<id>` e link para o site oficial.
- **Texto sem tradução:** na versão en, sai marcado com `lang="pt-BR"`.

## Endereço

```
/pt-BR/datacenter/#sala=armazenamento&rack=banco_relacional&item=<id>
```

- `sala`, `rack` e `item` são opcionais, nessa ordem de dependência.
- Trocar de nível cria uma entrada no histórico, e Voltar desfaz.
- Id desconhecido cai fora, e a página abre no nível anterior com um aviso.

## SEK Bot

1. `paginaDe` reconhece `datacenter`, com saudação própria e as salas como botões.
2. Na página do data center, cada cartão de resposta ganha o botão "Me leve até lá", se `lugarDoItem` achar um lugar.
3. O clique dispara `guia:levar`, com o id, o tipo e as categorias do item. A cena responde e muda o endereço.
4. O personagem 3D é só a presença do bot na cena. Clicar nele abre o painel que já existe.

A chamada do balcão é um botão com a pergunta "O que você procura?". O painel não abre sozinho nem rouba o foco. Sem a cena, o botão continua na página e o destino abre na lista de salas.

## Cena

- **Recepção:** balcão, bot e as portas em semicírculo, cada uma com nome e ícone.
- **Sala:** cenário próprio e racks em fileiras. Todas as salas usam o mesmo esqueleto, e o que muda são as peças do cenário.
- **Rack:** até 40 unidades, uma por item. A categoria com 76 itens ocupa dois racks.
- **Rótulos:** só os da sala atual. Os distantes somem da vista, mas ficam na lista de salas para teclado e leitor de tela.
- **Câmera:** vai ao destino em até 1 segundo. Arrastar gira dentro de um limite, e "Recentrar" volta ao enquadramento.
- **Celular:** a lista de salas e o painel sobem de baixo, e a cena ocupa o topo.

O clique num rack usa o `Raycaster`, que informa qual instância foi atingida (`instanceId`). Ao trocar de sala, geometrias, materiais e instâncias são liberados com `dispose()`.

## Limites

| Medida | Limite | Referência medida |
|---|---|---|
| JavaScript da página, com gzip | 200 kB | Three.js: 145 kB |
| `api/datacenter/<sala>.json`, com gzip | 60 kB por sala | Maior: 39 kB (Biblioteca) |
| Chamadas de desenho por quadro | 150 | não verificado |
| Quadros por segundo no celular | 30 | não verificado |

Se o celular não chegar a 30 quadros por segundo, a cena baixa a resolução, depois tira sombras e por fim para os personagens. Se ainda assim não chegar, a página sugere a lista de salas.

## Como verificar

- **Mapa:** toda categoria com itens tem uma sala, toda exceção aponta para uma categoria que existe e grupo sem sala falha (teste e `npm run validate`).
- **Planta:** nenhum rack em cima de outro, em todas as salas (teste sem navegador).
- **Paridade:** a lista de salas e a cena mostram os mesmos racks e itens.
- **Navegador:** chegar a um item pelo bot, pela porta e pela lista; usar só o teclado; abrir um link pronto; voltar; ficar sem WebGL; pedir menos movimento.
- **Acessibilidade:** axe na recepção, em uma sala e com o painel aberto, no computador e em 320 px.
- **Peso:** o build falha se passar dos limites de JavaScript e de dados.
- **Outras páginas:** nenhuma delas pede o módulo da cena.

Os testes entram na área `experience` de `tests/areas.ts`.

## Riscos

| Risco | O que fazer |
|---|---|
| Ser bonito e mais lento que a busca | Medir no protótipo: achar um item pelo bot em até três ações |
| Cenários demais para manter | Um esqueleto único e poucas peças por sala. A entrega é sala a sala |
| Celular fraco | Níveis de qualidade e a lista de salas sempre à mão |
| Bot e cena disputarem a tela | O painel fica de um lado, e a câmera enquadra o espaço livre |
| Três experiências 3D confundirem (Home, Ecossistema e data center) | Textos claros: o Ecossistema mostra relações, e o data center mostra onde achar |
