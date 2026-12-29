# Critérios de recomendação

Guia para quem propõe um destaque ("Essencial", "Melhor custo-benefício" ou "Qualidade máxima") a uma ferramenta, linha de tabela ou modelo. Os critérios vivem em `content/data/recomendacao/criterios.yaml`.

Os selos estão fora da tela desde 2026-12-07 (D18). O dado continua no kit, e a volta é por categoria, depois da revisão.

## Regras gerais

- Todo destaque precisa de uma prova que outra pessoa consiga abrir e conferir, com data.
- Quem faz o produto não pode ser a única fonte sobre a qualidade dele. Preço e funcionalidade podem vir da página oficial.
- Estrelas em repositório, nota em loja e menção em rede social não contam. Servem só como sinal de onde olhar.
- No máximo três itens por faixa. Se mais itens passam, vale o desempate escrito no critério.
- Quando a prova mais antiga passa da validade, o destaque volta para a fila de revisão.

## Os critérios

| Id | Quando usar | Exemplo fictício |
|---|---|---|
| `cr_essencial_por_adocao` | A categoria quase nunca se faz sem o item | Uma pesquisa com 20 mil pessoas mostra o item em segundo lugar, com 48%, e a última versão saiu há dois meses |
| `cr_essencial_por_padrao_aberto` | O item é a referência de um padrão aberto | A página da entidade do padrão o indica como implementação de referência |
| `cr_custo_beneficio_por_preco` | O item faz o necessário e custa pouco | Cobre as cinco funcionalidades obrigatórias e custa 8 por pessoa ao mês, com mediana de 12 |
| `cr_custo_beneficio_de_modelo` | O modelo chega perto do melhor e custa menos | Fica a 2 pontos do melhor, com margem declarada de 3, e custa metade da mediana |
| `cr_qualidade_por_avaliacao` | Alguém independente comparou os itens | Um laboratório testou seis itens da categoria e este teve o melhor resultado |
| `cr_qualidade_de_modelo` | Duas avaliações independentes concordam | Primeiro lugar numa avaliação e terceiro em outra, as duas recentes |

Um modelo nunca é "Essencial": a troca de um modelo por outro é rápida, e a posição muda em meses. Padrões, técnicas e abordagens não recebem estes selos.

## Quem revisa

O agente do papel propõe com as provas. O dono do kit aprova no merge. O agente nunca religa um selo.

| Tipo de item | Quem propõe |
|---|---|
| Segurança | `seguranca` |
| Infraestrutura, entrega e pipeline | `devops` |
| Código e análise | `dev` |
| Teste | `qa` |
| Modelo e ferramenta de IA | `engenheiro_de_ia` |
| Dados | `engenheiro_de_dados` |
| Observabilidade e operação | `sre` |
| Arquitetura e padrões | `arquiteto` |
| Técnicas | `tech_lead` |
| Design e prototipação | `designer` |
| Produto e gestão de demandas | `pm` |

Todos têm `atuacao_de_agente: execucao` em `content/guide/catalogos/papeis.yaml`. Suporte, RTE e mentor atuam só como apoio e não propõem.

## Por onde começar

```bash
npm run relatorio:destaques
```

O relatório ordena as categorias pelo uso nos fluxos e mostra as faixas que ficariam vazias se só valesse o destaque com critério. Comece pelas do topo, em lotes de duas ou três categorias.

## Ainda sem decisão

- O destaque citar o critério pelo id e guardar as provas em campos próprios muda o modelo de dados e espera o dono (tarefas 2.3 e 2.4 da spec `recomendacao-e-selos`).
- A margem de empate dos modelos também espera o dono.
