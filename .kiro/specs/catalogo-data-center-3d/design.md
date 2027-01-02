# Design: catálogo como data center em 3D

Estado do design: proposta de 2026-12-30, ajustada às [decisões do dono](requirements.md#decisões-do-dono-2026-12-30). A fase 1 foi construída no mesmo dia, depois da avaliação do [protótipo](requirements.md#o-que-o-protótipo-mostrou-2026-12-30).

## Revisão de 2026-12-31: a visita em primeira pessoa (decisão 9)

A primeira cena da fase 2, uma maquete vista de cima com rótulos em HTML, foi recusada pelo dono e saiu do código. O que vale agora:

- **Prédio com planta fixa** (`planta.ts`): saguão com balcão, corredor com as 11 portas alternadas dos dois lados e, em cada sala, um corredor de racks com nichos temáticos entre eles e uma peça principal no fundo. A câmera anda na altura dos olhos, por um caminho calculado que não atravessa o balcão nem as paredes (há teste).
- **Só um lugar montado por vez:** o saguão com o corredor, ou uma sala. A troca acontece quando a pessoa passa pela porta.
- **Cenário por código** (`oficina.ts`): cada sala descreve as peças com sólidos simples, e tudo do mesmo material vira uma malha só. O piso reflete a sala com uma cópia dela de cabeça para baixo, sem desenhar a cena numa textura.
- **Telas vivas** (`telas.ts`): chuva de código, terminal, gráficos, câmeras e quadros são desenhados no navegador. Nenhuma imagem é baixada.
- **SEK Bot** (`robo.ts`): o mesmo rosto do ícone do site, com visor que pisca, fala, pensa e sorri. Ele recebe no balcão, acena e vai na frente mostrando o caminho.
- **Conversa no balcão** (`palco.ts` e `procura.ts`): procura racks por nome, descrição e apelido, e itens pelo índice que o SEK AI Bot já usa. O texto não sai do aparelho. O que não é achado vai para o SEK AI Bot, que segue sendo o único assistente do site.
- **O painel do rack e a trilha ficam dentro da cena,** e voltam para a página quando a pessoa prefere a lista. A lista continua abaixo da cena e é o caminho do teclado e do leitor de tela.
- **Nomes dentro da cena:** portas, racks e gavetas têm placas desenhadas, o que substitui a D4. O texto em HTML está na lista, no painel e na conversa.
- **Três níveis de qualidade:** com brilho e reflexo; só com reflexo; e o mais leve, usado também quando não há placa de vídeo. A cena desce de nível sozinha quando os quadros atrasam.
- **Cliques:** porta, rack, gaveta e piso andam. O corpo do bot abre o SEK AI Bot. A antena e as redes neurais (`segredo` em `oficina.ts`) levam a `/ecossistema/`, e só valem quando nada as esconde. São surpresa, então não têm dica; pelo teclado, o Ecossistema segue nos links do SEK AI Bot.
- **Atrás da pessoa:** `avesso.ts` desenha a página inicial com os textos do site num plano visto pelas costas, com circuitos e partículas além do vidro. A porta das salas é a mesma peça das portas do corredor. O giro dá a volta completa.
- **Campainha:** o primeiro toque oferece a visita, com os botões de sim e não, e os dois seguintes mostram impaciência. No quarto, `expulsar` em `renderer-3d.ts` monta o robô segurança (`criarRobo` com outras cores), vira a câmera e atravessa a página inicial. Com menos movimento, a fala aparece e a página troca sem caminhada.
- **Visita pedida de fora:** o painel do SEK AI Bot dispara `sek:visita` no data center, ou abre `/datacenter/?visita`.
- **Painel de saúde:** `lib/experience/datacenter/saude.ts` tem os provedores e a leitura de cada formato (Statuspage, RSS da AWS e JSON do Google Cloud), sem dependências. `site/src/experience/datacenter/saude.ts` desenha o painel e só é baixado no clique, fora do peso inicial. `api/saude.json` traz as ferramentas de monitoramento do catálogo e os links dos provedores, e o build falha se um deles sair do catálogo. A leitura se repete a cada 2 minutos com o painel aberto. Resposta em formato desconhecido vira "Sem resposta", nunca "Sem incidentes".
- **Não medido:** quadros por segundo num celular real (tarefas 0.3 e 5.3).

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
| D4 (revista) | Nomes são **botões HTML** posicionados pela câmera. O WebGL desenha só o cenário | Texto dentro do WebGL | Nitidez, teclado e leitor de tela. É a mesma decisão dos fluxos em 3D |
| D5 | A cena é gerada por código, com a geometria juntada por material | Modelos GLTF baixados | Sem licença de terceiros nem download, e poucas chamadas de desenho |
| D6 | Só a sala atual fica montada | Prédio inteiro na memória | A maior sala tem 41 racks. As 189 categorias somam 192 |
| D7 (fase 3) | O SEK AI Bot avisa o destino por um **evento do documento**, e a cena escuta | O bot importa a cena | O bot está em todas as páginas e não pode carregar o Three.js |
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
| `lib/experience/datacenter/planta.ts` | Planta do prédio, caminhos e gavetas dos racks, calculados e fixos | Navegador e testes |
| `lib/experience/datacenter/procura.ts` | Do que a pessoa pede para salas, racks e itens | Navegador e testes |
| `lib/experience/datacenter/estado.ts` | Lê e escreve o endereço | Navegador e testes |
| `site/src/experience/datacenter/` | `main.ts`, `palco.ts` (conversa, visita e controles), `renderer.ts` (interface), `renderer-3d.ts`, `cenario.ts`, `oficina.ts`, `telas.ts`, `placas.ts`, `robo.ts` e `salas/` (um tema por sala) | Navegador |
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

No balcão, a pergunta "O que você procura no catálogo hoje?" já aparece com um campo e sugestões, sem roubar o foco. Os itens 1 a 3 são da fase 3 e valem para o painel do SEK AI Bot.

## Cena

- **Recepção:** saguão com vista para a cidade, balcão, SEK Bot e a entrada do corredor.
- **Sala:** todas usam o mesmo esqueleto (`cenario.ts`). O que muda é o tema: cores, desenho da gaveta, três ou quatro nichos, o que pende do teto e a peça do fundo.
- **Rack:** até 40 gavetas, uma por item. Parada em frente, a pessoa lê o nome em cada uma e pode clicar.
- **Câmera:** cada caminhada dura até 4,4 segundos, e um clique ou "Pular a caminhada" leva ao fim. Arrastar olha em volta, clicar no piso anda.
- **Celular:** a conversa e o painel sobem de baixo, e a cena ocupa o topo. `lib/experience/datacenter/olhar.ts` calcula, a partir do que o painel e a trilha cobrem, a distância até a estante e o lugar e o tamanho do robô. A pinça muda `camera.zoom` e mantém no lugar o que está entre os dedos.

Ao trocar de lugar, a geometria e as placas são liberadas com `dispose()`. Parada, a cena desenha a 30 quadros por segundo; pausada, fora da tela ou com a aba escondida, não desenha.

## Limites

| Medida | Limite | Referência medida |
|---|---|---|
| JavaScript da página, com gzip | 200 kB | Página inteira: 194 kB, dos quais 146 kB do Three.js |
| `api/datacenter/<sala>.json`, com gzip | 60 kB por sala | Maior: 39 kB (Biblioteca) |
| Chamadas de desenho por quadro | 150 | 134 na recepção, 47 a 99 nas salas |
| Quadros por segundo no celular | 30 | não verificado |

Quando os quadros atrasam, a cena tira o brilho e depois o reflexo, e baixa a resolução. A lista está sempre a um botão.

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
