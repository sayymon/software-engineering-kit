# Levantamento: variáveis que podem virar eixo ou variante

Feito em 2026-12-27, sobre as 90 variáveis do guia. Para cada uma: quem define, que condições leem e onde o código a cita.

## Resultado

| Grupo | Variáveis | O que fazer |
|---|---|---|
| Viram opção de eixo | 10 | A opção preenche a variável, que continua existindo |
| Precisam de junção | 6 | Têm a mesma ideia de um eixo, com valores que se misturam |
| Candidatas ao eixo Operação | 8 | Avaliar junto da análise de incidente |
| Continuam contexto | 5 | Porte, jurisdição, relação com o cliente, complexidade e impacto |
| Candidatas a contexto | 3 | Nível de incerteza, origem da demanda e tipo de contexto do negócio |
| Ficam como estão | 58 | São resultado do trabalho (severidade, tentativas, causa), e não escolha de quem começa |

## A proposta: a opção preenche a variável

Cada opção de eixo declara os valores que preenche. Por exemplo, "Com IA aplicada" preenche `usa_ia: sim`.

- **As condições do guia não mudam,** porque continuam lendo a mesma variável.
- **O passo que hoje define a variável passa a confirmar.** Se o design descobre uma integração que ninguém previu, o valor muda ali e a página avisa que a configuração mudou.
- **Já existe um precedente:** `tipo_de_feature` foi criada para pré-preencher variáveis, mas isso está só na descrição dela, e nenhuma regra faz o preenchimento.

## Viram opção de eixo

"Condições" conta as condições do guia que leem a variável.

| Variável | Eixo | Opção | Condições |
|---|---|---|---|
| `usa_ia` | IA no produto | Com IA aplicada, Sem IA | 6 |
| `tem_integracao` | Requisitos funcionais | Integração externa | 3 |
| `precisa_de_experimento` | Natureza da mudança (novo) | Experimento | 2 |
| `altera_comportamento_existente` | Natureza da mudança (novo) | Melhoria | 1 |
| `tem_requisito_de_acessibilidade` | Requisitos não funcionais | Acessibilidade | 1 |
| `exige_seguranca_reforcada` | Segurança | Autenticação e acesso, Pagamento, Dado regulado | 1 |
| `expoe_interface_externa` | Segurança | Exposta na internet | 1 |
| `tem_requisito_de_performance` | Requisitos não funcionais | Desempenho | 0 |
| `ponto_de_partida` | Ponto de partida | Projeto novo, Projeto existente | 0 |
| `cadencia_do_time` | Método e cadência | Scrum e Scrumban (iterações), Kanban (fluxo contínuo) | 0 |

**O eixo novo, Natureza da mudança:** função nova, melhoria ou experimento. Não é o mesmo que Ponto de partida: uma função nova pode nascer num projeto existente.

## Precisam de junção

| Variável | Situação | Proposta | Impacto |
|---|---|---|---|
| `tipo_de_feature` | Nenhuma condição lê. Mistura quatro eixos numa lista só, então uma feature não pode ser de integração e de performance ao mesmo tempo | Sai do fluxo, e os valores viram opções de eixos | Baixo: 5 citações na feature |
| `estrutura_do_time` | Mistura quantas pessoas há com como os agentes participam | Os dois valores de agentes passam para Modo de trabalho com IA; os outros três ficam | Médio: 3 condições usam esses valores, e o perfil salvo do sek-mcp também |
| `tipo_alocacao` | Resumo de quem faz as tarefas: agente, pessoa ou os dois | Continua calculada no setup, e o eixo dá o valor inicial | Baixo: 2 condições |
| `modelo_de_trabalho` | Diz o tipo de time (produto, plataforma, squad) | Entra no bloco Modelo de trabalho da tela | Baixo: 2 condições, só na feature |
| `modelo_de_trabalho_complementar` | Segundo tipo de time | Vira a segunda escolha do mesmo campo | Baixo: 1 condição, só na feature |
| `atua_em_programa` | Vários times planejando juntos | Opção Vários times do eixo Time e competências | Baixo: 1 condição |

### Para onde vai cada valor de `tipo_de_feature`

| Valor de hoje | Eixo | Opção |
|---|---|---|
| nova_funcionalidade | Natureza da mudança | Função nova |
| melhoria_funcional | Natureza da mudança | Melhoria |
| experimento | Natureza da mudança | Experimento |
| performance | Requisitos não funcionais | Desempenho |
| acessibilidade | Requisitos não funcionais | Acessibilidade |
| seguranca | Segurança | Autenticação e acesso |
| integracao | Requisitos funcionais | Integração externa |

## Candidatas ao eixo Operação

`tem_oncall`, `tem_slo`, `tem_sla`, `estrutura_time`, `tem_qa_dedicado`, `tem_ambiente_efemero`, `tem_ambiente_de_qa` e `tem_ambiente_de_dr`.

Dizem o que a organização já tem para operar o software. Quase todas aparecem no incidente e nas raias comuns, então a decisão fica para a análise dessas demandas.

## Perguntas que ninguém faz hoje

Sete variáveis não são definidas por nenhum passo do fluxo:

- **Lidas por alguma condição (5):** `tem_ambiente_efemero`, `tem_ambiente_de_qa`, `tem_ambiente_de_dr`, `atua_em_programa` e `corrige_defeito`.
- **Sem condição que as leia (2):** `cadencia_do_time` e `tem_qa_dedicado`.

Os eixos resolvem parte disso, porque a tela passa a fazer a pergunta. `corrige_defeito` não vira eixo: a própria demanda responde (no bug, é sempre sim).

## Impacto

| Onde | O que acontece | Cuidado |
|---|---|---|
| Ids publicados | O `validate` não deixa apagar um id travado em `content/ids.lock.json` | `tipo_de_feature` sai do fluxo, mas a variável e a página ficam, com o aviso de que foi substituída |
| Condições do guia | Nenhuma muda nas dez variáveis do primeiro grupo | Só as 3 condições com os valores de agentes são reescritas |
| sek-mcp | O perfil salvo guarda `estrutura_do_time`, que pode ter um valor de agentes | Aceitar o valor antigo e traduzir para o eixo novo; a `guide_demand` ganha os eixos |
| Site | `site/src/flows/render/contexto.ts` lista cinco variáveis fixas no código | A lista passa a vir do guia, para eixo novo não exigir código |
| Textos pt-BR e en | Os nomes dos valores são chaves de interface | Cada opção nova precisa dos dois idiomas |
| Outras demandas | `estrutura_do_time` aparece em 12 grupos de fluxo | Só duas das 3 condições afetadas ficam fora da feature: uma na raia comum de testes integrados e uma em formação de time |
| Testes | Os arquivos esperados do guia mudam | Regerar com `npm run guide:expected` e revisar o diff |

## Ordem sugerida

1. **Junto do menu lateral:** nada muda nas variáveis.
2. **Com os eixos:** as dez variáveis do primeiro grupo e a saída de `tipo_de_feature`.
3. **Depois:** `estrutura_do_time`, com a tradução do perfil salvo.
4. **Na análise de incidente:** o eixo Operação.
