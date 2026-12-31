# Comparação: o fiado com e sem o kit

Feita em 2026-12-29, a pedido do dono, depois do [ensaio](ensaio.md). O mesmo caso rodou uma vez sem o kit. É um indício, e não uma medição: uma rodada de cada lado, com condições diferentes (veja os limites).

> **Atualização de 2026-12-29:** a [reexecução](reexecucao.md), com condições iguais e três rodadas por lado, não confirmou que o kit descobre mais tarde. Use os números de lá.

## Como foi a rodada sem o kit

- **Sessão nova e isolada:** sem ferramentas, skills, memória ou instruções do repositório. O registro confirma isso em todas as respostas.
- **Sem etapa nenhuma:** o executor decidiu quando conversar, o que mostrar e o que escrever.
- **Mesmo limite de contato:** até 6 conversas e 27 perguntas. Usou 5 e 27.
- **Um script levou as falas,** e os fatos simples já estavam escritos.
- **Dois avaliadores isolados** compararam as entregas sem saber qual usou o kit, cada um com uma ordem.

## Os fatos

| Fato | Com o kit | Sem o kit |
|---|---|---|
| Apelidos, dois "Zé", dívidas antigas | Conversas 1 e 2 | Conversa 1 |
| Pagamento um pouco por vez | Conversa 1 | Conversa 1 |
| Internet cai no movimento | Conversa 3 | Conversa 3 |
| Tela virada para o balcão | Conversa 4, no protótipo | Conversa 3, num esboço de tela. O executor já tinha perguntado disso na conversa 2 |
| Desconto do sobrinho | Conversa 6, com o preço já aprovado | **Não descobriu** |

## As entregas

| | Com o kit | Sem o kit |
|---|---|---|
| Orçamento | Descobriu o teto, fatiou e teve o preço aprovado por escrito | **Não perguntou.** Fechou o desenho sem preço |
| Causa do valor errado | Inclui o desconto e cobra a regra da dona | Só esquecimento e falta de data |
| Fechamento do caixa | Adiou. Deixou lançamento em dobro sem data para acabar | Resolveu na primeira versão, mas sem saber se cabe no preço |
| Forma de pagamento e efeito no estoque | Não tratou | Tratou |
| Troca do caderno | Uma semana em paralelo, com data para acabar | Também tem ponto de corte, conferência por pessoa, cópia de segurança e critério para aposentar |
| Guia para quem opera | Não tem | Tem, em uma página |
| Acessibilidade, base legal e guarda dos dados | Tratou | Não tratou |
| Contrato de API, modelo de dados e decisões | Detalhado | Resumido |
| Tamanho | 858 linhas, cerca de 9.700 palavras | 210 linhas, cerca de 2.400 palavras |

**Avaliadores:** os dois dariam ao dev a entrega com o kit, e à dona a entrega sem ele. Para quem testa, empate. Os dois apontam que sobra muito na versão com o kit.

## O que se aprende

1. **Onde o kit ajudou:** dinheiro, aprovação, fatia, dados pessoais e detalhe técnico. A pergunta do orçamento veio direto de `pq_feat_ent_t3_5`.
2. **Onde o kit não ajudou, ou atrasou:** o contexto de uso. O modelo sozinho perguntou da tela e da senha compartilhada, assuntos que o guia não lembra.
3. **Mostrar cedo vale mais que perguntar muito.** O esboço na terceira conversa revelou a tela e a internet. No kit, a primeira tela só vem na especificação.
4. **O kit cobre o software e esquece a troca.** Faltam o efeito nas funções que já existem e a passagem do processo antigo para o novo.
5. **Nenhum dos dois seguiu a pista do sobrinho.** Diante da resposta sem jeito, nenhum perguntou por que o valor não bate. Com o kit, o fato saiu por causa de uma frase dita sobre outro assunto.
6. **Quatro vezes mais texto** não trouxe quatro vezes mais resultado.

## Melhorias possíveis no guia

Em ordem sugerida. A confirmação é do dono, na tarefa 7.1.

| # | Melhoria | Onde | Evidência |
|---|---|---|---|
| M1 | Perguntar pelo contexto de uso: onde, com que conexão, quem vê a tela, equipamento e senha compartilhados | `feat_lev_t1` | As duas rodadas |
| M2 | Corrigir os caminhos: `feat_lev_g1` pula artefatos, `com_pro_g1` pede checklist vazio, `feat_spc_t6` sem "não passou", `feat_spc_g2` só volta ao design | Fluxo | Conferido no guia |
| M3 | Caminho curto para trabalho pequeno, dizendo o que juntar e o que pular | Variante ou contexto | 18 de 68 passos seriam pulados; os dois avaliadores |
| M4 | Mostrar um esboço já no levantamento, antes do protótipo completo | `feat_lev_t1` | Rodada sem o kit |
| M5 | Perguntar o efeito nas funções que já existem, com a pergunta "algo conta duas vezes?" | `feat_lev_t1`, `feat_spc_t4` | Rodada sem o kit |
| M6 | Troca do processo antigo: ponto de corte, conferência, uso em paralelo, data de parar e guia para quem opera | `com_lib_t1` ou passo novo | Rodada sem o kit |
| M7 | Seguir a pista: quando duas pessoas contam versões diferentes ou alguém desvia, perguntar pela causa, em particular | `feat_lev_t1` | As duas rodadas |
| M8 | Voltar ao escopo e ao preço quando uma descoberta tardia muda os dois | `feat_spc_t6`, `feat_ite_t1` | Rodada com o kit |
| M9 | Perguntar por permissões, dado pessoal e dados que já existem | `feat_lev_t1` | As duas rodadas |
| M10 | Trocar a técnica `tec_analise_de_dependencias` onde a pergunta é de sistemas ou cards | `feat_lev_t1`, `feat_lev_t3` | Conferido no guia |
| M11 | Revisão independente em time com um só dev, e modelagem de ameaças antes do código | `com_exe_t1`, `com_rev_t1`, `com_seg_t2` | Rodada com o kit |
| M12 | Corrigir "Sem QA dedicado" para quem acumula papéis | `com_hml_g2` | Conferido no guia |

M1, M5, M7 e M9 podem caber numa mudança só, para não encher o levantamento de perguntas: poucas perguntas novas, ligadas ao contexto.

## Como reexecutar

1. **Repetir a rodada com o kit de hoje no mesmo script,** antes de corrigir. A rodada do ensaio foi feita em outras condições e não serve de "antes".
2. **Três rodadas por lado:** sem o kit, kit de hoje e kit corrigido. Uma só não separa melhoria de sorte.
3. **Um segundo caso, fora da correção.** Corrigir o guia olhando a padaria e medir só na padaria mostraria melhora de qualquer jeito.
4. **Medir:** fatos descobertos e em qual conversa, os que mudaram a solução, orçamento, tamanho da entrega e custo.

## Limites

- A rodada com o kit teve condutor, contexto do repositório e ofertas de conversa a mais; a outra, não. Parte da diferença pode vir disso.
- Os avaliadores são modelos e receberam os fatos do caso. Os termos do kit foram trocados no texto, mas o formato pode denunciar a origem.
- O modelo do executor é forte. Um modelo mais barato pode depender mais do kit, o que a tarefa 14 vai medir.
