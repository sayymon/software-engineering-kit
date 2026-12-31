# Exploração dos mecanismos de preço

Data: 2026-12-29. Fase 0 da spec `.kiro/specs/precos-revisao-dos-mecanismos`. Nada mudou no dado nem no site. Este registro mede o problema, confere 30 produtos na página oficial e propõe a resposta das decisões 1, 4 e 6 para a revisão do dono.

## 1. Números

`npm run relatorio:precos -- --mecanismos` (com `--json` para comparar antes e depois). A linha de base foi medida em 2026-12-04, e o dado cresceu desde então.

| Medida | 2026-12-04 | 2026-12-29 |
|---|---|---|
| Produtos com preço | 1241 | 1247 |
| Planos | 1536 | 1556 |
| Planos em `mes` | 170 | 178 |
| Em `mes`, sem observação | 56 | 56 |
| Em `mes`, com outra medida na observação | 22 planos | 17 planos de 11 produtos |
| Produtos com um plano só | 1133 | 1131 |
| Com um único plano, pago | 136 | 136 |
| Só gratuito e com contratação paga declarada | 35 | 35 |
| Sem plano e "gratuito" na faceta | 21 | 26 |
| Categorias com dois ou mais itens "por mês" | 20 | 22 |
| Grupos de um item só | 80 | 91 |
| Produtos pagos na faceta | 247 | 251 |
| Na faceta, com unidade que não é período | 51 | 55 |
| Produtos com planos pagos em mais de uma unidade | 16 | 16 |
| Planos com custo à parte na observação | 18 | 16 |

Duas contagens caíram porque a leitura ficou mais estrita: "100 créditos por mês" é cota incluída, e não a unidade cobrada, e "serviço gerenciado à parte" é outro produto, e não custo do plano.

Quatro categorias ordenam medidas diferentes como se fossem iguais: `infraestrutura_como_codigo` (por recurso contra por conta), `observabilidade_apm` (por host contra o que não diz), `seguranca_codigo` (por recurso contra por conta) e `gestao_privacidade` (por site contra por conta).

## 2. Amostra de 30 produtos

São os 13 com medida escondida na observação, os da avaliação de DevOps, `dynatrace`, `databricks`, `snowflake` e os freemium mais citados pelas notas. `aws` e `llama` ficaram fora da lista de freemium: o primeiro é a nuvem inteira, e o segundo é um modelo sem página de preço própria. No lugar entraram os seguintes da ordem.

Lido na página oficial em 2026-12-29, por programa. "Falta" é o que a página publica e o kit não tem.

| Produto | Medida real | Planos na página | Falta ou mudou | À parte |
|---|---|---|---|---|
| [aws_waf](https://aws.amazon.com/waf/pricing/) | web ACL por mês | tabela por componente | a partir de 2027-02-01 cobra por recurso protegido (US$ 0,01 por hora) e a web ACL deixa de ser cobrada | requisições, proteções premium |
| [aws_kms](https://aws.amazon.com/kms/pricing/) | chave por mês | US$ 1 por chave | nada | requisições acima de 20 mil por mês |
| [cartesia](https://www.cartesia.ai/pricing) | conta por mês | Free, 5, 49, 299, Enterprise | Enterprise sob consulta | minutos de agente acima da cota |
| [datadog](https://www.datadoghq.com/pricing/) | host por mês | Basic sob consulta, Pro 15, Enterprise 23 | Basic sob consulta | os outros produtos, cada um com tabela |
| [firecrawl](https://www.firecrawl.dev/pricing) | conta por mês | Free, quatro pagos, Enterprise | um plano pago e o Enterprise; valor em dólar não verificado, a página mostrou reais | créditos extras |
| [gitbook](https://www.gitbook.com/pricing) | site por mês | Free, Premium 125, Ultimate 250, Enterprise | o Essential de US$ 65 saiu e entrou o Premium de US$ 125; Enterprise | US$ 12 por usuário |
| [glitchtip](https://glitchtip.com/pricing) | conta por mês | Free, 15, 50, 250 | nada | nada declarado |
| [hcp_terraform](https://www.hashicorp.com/en/pricing) | recurso por mês | Essentials 0,10, Standard 0,47, Premium 0,99, dois sob consulta | Essentials e os sob consulta | nada declarado |
| [honeycomb](https://www.honeycomb.io/pricing) | conta por mês, por faixa de eventos | Free, Pro a partir de 150, Enterprise | Enterprise | volume por GB a partir de US$ 0,10 |
| [iubenda](https://www.iubenda.com/en/pricing/) | site por mês | gratuito, 4,99, 19,99, 79,99 em euro, sob medida | o gratuito; valor em dólar não verificado, a página abriu em euro | visitas e consentimentos extras |
| [pipedream](https://pipedream.com/pricing) | conta por mês | Free, Startup 99, Business | Business sob consulta | US$ 2 por usuário externo e créditos extras |
| [runway](https://runway.com/pricing) | conta por mês | Free, 15, 35, 95, Enterprise | Enterprise | nada declarado |
| [termly](https://termly.io/pricing/) | site por mês, cobrança anual | Free, 10, 15, sob medida | o sob medida | nada declarado |
| [pulumi](https://www.pulumi.com/pricing/) | conta por mês | Free, Essentials 40, Pro 400, Enterprise | Free, Pro e Enterprise | uso acima dos créditos do plano |
| [spacelift](https://spacelift.io/pricing) | conta por mês | Free, Starter a partir de 399, Business, Enterprise | Free, Business e Enterprise | nada declarado |
| [github_actions](https://docs.github.com/en/billing/reference/actions-runner-pricing) | minuto de execução, por tipo de máquina | cota gratuita e tabela por minuto (Linux de 2 núcleos, US$ 0,006) | toda a parte paga | armazenamento: não verificado |
| [dynatrace](https://www.dynatrace.com/pricing/) | host por mês | 7, 29 e 58 (este por host de 8 GiB), e mais por contêiner e banco | cinco linhas pagas; a medida não está gravada | ingestão, retenção e consulta de logs |
| [databricks](https://www.databricks.com/product/pricing) | DBU | a partir de 0,15, 0,22, 0,40 e 0,07; banco a 0,069 por CU | banco operacional e plataforma de clientes | máquinas do provedor de nuvem |
| [snowflake](https://www.snowflake.com/en/pricing-options/) | crédito | não verificado: a página recusou a leitura por programa | não verificado | armazenamento, já na observação |
| [opencode](https://opencode.ai/console/models) | token, no serviço hospedado | software livre e modelos por milhão de tokens | a parte paga | nada declarado |
| [langgraph](https://www.langchain.com/pricing) | assento por mês, na plataforma do mesmo autor | gratuito, 39, Enterprise | a parte paga | registros de execução extras e servidores |
| [harness](https://www.harness.io/pricing) | unidade de trabalho | gratuito e Enterprise | Enterprise sob consulta | nada declarado |
| [llamaindex](https://www.llamaindex.ai/pricing) | conta por mês, na plataforma do mesmo autor | gratuito com 10 mil créditos, 500, Enterprise | 500 e Enterprise | US$ 1,25 ou US$ 1 por mil créditos extras |
| [promptfoo](https://www.promptfoo.dev/pricing/) | não publicada | gratuito, Enterprise, Enterprise próprio | os dois sob consulta | nada declarado |
| [qwen](https://www.alibabacloud.com/help/en/model-studio/model-pricing) | milhão de tokens | cota gratuita só em Singapura e tabela por modelo | a parte paga | nada declarado |
| [crewai](https://crewai.com/pricing) | não publicada | gratuito com 50 execuções por mês, Enterprise | Enterprise sob consulta | nada declarado |
| [deepseek](https://api-docs.deepseek.com/quick_start/pricing/) | milhão de tokens, com horário de pico | tabela por modelo | a parte paga | busca, leitura de arquivos e voz |
| [confluent_cloud](https://www.confluent.io/pricing/) | conta por mês mais unidade de capacidade | a partir de 0, 385, 895 e 2.300 | a parte paga | transferência e armazenamento por GB |
| [kong_gateway](https://konghq.com/pricing) | plano de controle por mês | a partir de 25 mais uso, Enterprise | a parte paga | transferência e requisições extras |
| [motherduck](https://motherduck.com/product/pricing/) | organização por mês mais uso | gratuito, 250, Enterprise | 250 e Enterprise | armazenamento e computação |

O que a amostra mostra:

- 27 dos 30 têm a lista de planos incompleta no kit, mudaram ou têm mudança anunciada. Só `aws_kms` e `glitchtip` batem. `snowflake` não pôde ser lido.
- 19 dos 30 publicam um plano sob consulta, que hoje não tem como ser gravado.
- Os 12 freemium (os 11 da lista e `github_actions`) têm oferta paga. Nenhum é só gratuito.
- 19 cobram algo além do plano, e em bancos, mensageria, gateways e observabilidade isso é a regra.
- Preço muda rápido: `gitbook` trocou de plano em menos de um mês, e `aws_waf` já anuncia outra cobrança para fevereiro.

## 3. Propostas para a revisão do dono

**Decisão 1, unidade.** A lista `<medida>-<periodo>` cobre a amostra. Entram `conta-mes`, `conta-ano`, `site-mes`, `host-mes`, `recurso-mes` (também para chave e web ACL) e `controle-mes`. As unidades de uso atuais ficam. `mes` e `ano` sozinhos saem.

**Decisão 4, completude.** Exigir todos os planos públicos dos produtos pagos e freemium que um fluxo ou uma stack cita, e marcar os outros como "lista parcial". Pedir para todos travaria o `validate` por meses: na amostra, quase nenhum produto está completo.

**Decisão 6, custo à parte obrigatório.** `warehouse_lakehouse`, `banco_relacional`, `banco_documentos`, `chave_valor_cache`, `mensageria_streaming`, `objetos_cdn`, `cdn_distribuicao_conteudo`, `serverless_edge`, `edge_computing`, `gateway_api_service_mesh` e `observabilidade_apm`. Onde não houver leitura, a página diz "não verificado".

As correções de preço achadas aqui não foram gravadas: a troca da unidade vem antes, para não reescrever os mesmos arquivos duas vezes.
