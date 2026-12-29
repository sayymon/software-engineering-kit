# Ensaio manual: o fiado da padaria

Feito em 2026-12-29, a pedido do dono, para testar o método antes de escrever o motor. Uma rodada, só com o guia. Nada foi construído: software, preços, prazos e pessoas são fictícios.

## Como foi

- **Caso:** padaria de bairro, demanda `feature`, com o pedido "Queria anotar o fiado no sistema, que o caderninho tá uma bagunça".
- **Quem fez o quê:** um agente executou os passos, lendo só o texto do guia recortado em sete pacotes. Outros dois fizeram a dona e o sobrinho, cada um com os próprios fatos. Um condutor levou as falas de um lado ao outro.
- **Fatos:** cinco, escritos antes de reler o fluxo.
- **Auditoria:** o histórico mostra que o executor abriu só os sete pacotes e os próprios artefatos.

## Os cinco fatos

| Fato | Quando apareceu | O que puxou | Mudou a solução? |
|---|---|---|---|
| Fregueses por apelido, dois "Zé" e dívidas antigas | Levantamento | Pergunta do kit nos apelidos; do modelo nas dívidas antigas | Sim |
| Pagamento um pouco por vez | Levantamento | Tema do kit, assunto do modelo | Sim |
| Internet cai no horário de movimento | Última pergunta do levantamento | Observação do trabalho, pedida pelo kit, com foco do modelo | Sim, funciona sem conexão |
| Tela virada para o balcão | Teste do protótipo | Reação da dona ao ver a tela; nenhuma pergunta chegou lá | Sim, na segunda versão |
| Sobrinho dá desconto sem avisar | Depois da spec e do preço aprovados | Conversa a mais, por iniciativa do executor | Em parte: a regra ficou pendente |

Todos apareceram, mas dois chegaram tarde. Das 18 perguntas do levantamento, 3 vieram só do kit, 9 do kit com assunto trazido pelo modelo e 6 só do modelo.

## Lacunas do guia

**Conferidas no guia inteiro:**

1. **O levantamento não pergunta pelo contexto de uso.** Nenhuma pergunta-chave de entendimento, levantamento, classificação e especificação da feature trata de conexão, tela à vista, equipamento compartilhado, permissões, dado pessoal ou dados que já existem fora do sistema.
2. **`feat_spc_t6` não tem saída para o teste reprovado.** Pede validar com quem usa, mas só segue para `feat_spc_t2`.
3. **`feat_spc_g2` só volta para o design.** O "não" leva a `feat_spc_t4`, mesmo quando o problema é de requisito ou de protótipo. Também falta a aprovação com condição.
4. **`feat_lev_g1` pula artefatos.** O "sim" vai direto a `feat_lev_t3`, que recebe histórias, critérios de aceite e Definition of Done. Na etapa, só `feat_lev_t2`, o passo do "não", produz os três.
5. **`com_pro_g1` pede o checklist de prontidão antes do passo que o preenche,** `com_pro_t1`.
6. **Técnica trocada.** `tec_analise_de_dependencias` verifica bibliotecas, mas está ligada a "Quantos sistemas dependem desta mudança?" e às dependências entre cards, em `feat_lev_t1` e `feat_lev_t3`.
7. **"Sem QA dedicado" aplicado a `papeis_acumulados`.** O time do caso acumula papéis e tem QA.

**Apontadas pelo executor, a confirmar por uma pessoa:**

- Nenhum passo manda voltar quando uma descoberta chega fora de uma reprovação. Escopo, preço e spec mudaram três vezes por iniciativa do executor.
- O guia não trata de revisão independente quando o único dev é o autor, quem revisa e quem cuida da segurança.
- A modelagem de ameaças só vem com o código pronto, mesmo com dinheiro e dado pessoal.
- `feat_cls_g1` decide se cabe numa entrega antes de haver estimativa.
- Falta orientação para trocar o processo antigo: passar os dados, usar os dois em paralelo e marcar a data de parar.
- Falta orientação para uma informação sensível contada em confiança por um usuário.

## Peso do processo

Nos pacotes de preparo, execução, validação, entrega e iteração, o executor disse o que um time de três pessoas faria num trabalho de umas 20 horas. É opinião de um modelo, não medição.

| Etapas | Faria | Mais curto | Pularia | Passos |
|---|---|---|---|---|
| Preparo e execução | 3 | 7 | 11 | 21 |
| Validação e revisão | 6 | 12 | 2 | 20 |
| Entrega e iteração | 8 | 14 | 5 | 27 |
| **Total** | **17** | **33** | **18** | **68** |

## O que ajudou

- **`feat_spc_t6`:** testar o protótipo com quem usa pegou a dívida exposta e o botão que a dona não achou.
- **`feat_lev_t1`:** perguntar o que se faz hoje e observar o trabalho levou ao sobrinho e à internet.
- **`feat_cls_g1` com `feat_cls_t2`:** fatiar fez a entrega caber no orçamento.

## O que muda no método

1. **O ator não dá nota.** A dona registrou como alcançado um fato que só o sobrinho conhecia, e como ignorada a queda de internet, que o protótipo já tratava. A conferência fica com o motor e o avaliador.
2. **Guardar o momento, e não só se o fato apareceu.** Descobrir depois do preço aprovado é diferente de descobrir no levantamento.
3. **Um fato pode ter versões.** A dona sabe que a conta não bate; só o sobrinho sabe por quê.
4. **Reação também revela.** O ator precisa ver a tela, e não só responder perguntas.
5. **O caso traz os fatos simples desde o começo.** Aqui alguns foram escritos depois de ver a pergunta.
6. **Conferir candidato a defeito antes de contar.** A busca automática por gates com entrada faltando trouxe quatro falsos em outras demandas.
7. **Isolar o executor.** Ele recebeu as instruções do repositório e sabia que o guia estava sendo medido.

## Limites

- Uma rodada, um caso e um modelo no executor. Não há medida de variação.
- Sem a comparação sem o kit, não dá para dizer quanto do resultado veio dele.
- O condutor escreveu os fatos, conduziu e avaliou.
- O condutor corrigiu o impacto de médio para alto, contou que o sobrinho podia responder e ofereceu conversas a mais. Isso pode ter ajudado o executor.
- Em dois fatos, a internet e o desconto, a pergunta tocou no assunto só de lado. Com regra mais dura, eles teriam ficado escondidos.
