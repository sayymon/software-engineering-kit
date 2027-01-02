---
id: privacidade_no_ciclo_de_vida_do_dado
tipo: abordagem
nome: "Privacidade no ciclo de vida do dado"
aliases:
  - "pseudonimização"
  - "anonimização"
  - "retenção e descarte"
descricao: "O que fazer com o dado pessoal em cada etapa do caminho: da coleta ao descarte, incluindo as cópias que os pipelines criam."
exemplo: "O relatório de compras só precisa saber se é a mesma pessoa. O pipeline troca o documento por um código, guarda a chave em outro lugar e apaga a tabela bruta em 30 dias."
quando_usar:
  - "Pipeline, relatório ou modelo que lê dado de pessoas"
  - "Cópia de dado de produção para outro ambiente"
quando_evitar:
  - "Dado que não fala de pessoas"
  - "No lugar da avaliação jurídica"
status: publicado
fonte_ids:
  - lgpd_lei_13709
  - owasp_privacy
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - dados
  - privacidade
---
# Privacidade no ciclo de vida do dado

## A ideia
Uma foto emprestada é copiada, colada em álbuns e esquecida em gavetas. Com dado pessoal é igual: **cada cópia precisa de dono e de data para sumir**.

```mermaid
flowchart TD
  C["Coletar só o necessário"]:::foco --> T["Tirar ou trocar o que identifica"]:::foco
  T --> U["Usar com prazo"]:::base
  U --> A["Apagar, com as cópias"]:::bom
  U -. "esqueceu uma cópia?" .-> X["Ela vaza depois"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O que é dado pessoal e as perguntas de partida estão em [[protecao_de_dados_pessoais|Proteção de dados pessoais]].

## Em cada etapa
| Etapa | O que fazer |
|---|---|
| Coletar | Pedir só o necessário e escrever para quê |
| Classificar | Marcar quais colunas são pessoais e quais são sensíveis |
| Transformar | Tirar ou trocar o que a próxima etapa não usa |
| Compartilhar | Registrar quem recebe, por quê e até quando |
| Guardar | Definir o prazo por tabela, e não um só para tudo |
| Apagar | Apagar também cópias, extrações e tabelas derivadas |

## Quatro formas de proteger
- **Mascarar:** esconde parte do valor, como `***.123.456-**`. A parte visível ainda pode identificar.
- **Pseudonimizar:** troca a identidade por um código. Dá para voltar, com a chave guardada à parte.
- **Tokenizar:** troca o valor por um símbolo. Dá para voltar, pelo cofre que guarda o original.
- **Anonimizar:** retira a ligação com a pessoa por meios razoáveis. Não deveria dar para voltar.

Dado pseudonimizado **continua sendo dado pessoal**, porque quem tem a chave volta à pessoa. E tirar o nome não anonimiza: cidade, data de nascimento e profissão juntas podem apontar para alguém.

Como montar o cofre está em [[tokenizacao_pii|Tokenização de dados pessoais]].

## No Brasil
A Lei 13.709 lista em que casos o tratamento é permitido (artigo 7º), quando ele termina (artigo 15) e os direitos da pessoa, como acesso, correção e eliminação (artigo 18). A lei recebeu mudanças depois do texto original: confira a versão atual e a lei de cada país onde você opera.

## Quando a pessoa pede para apagar
1. Ache todas as cópias pela linhagem do dado.
2. Veja com o jurídico o que precisa ser mantido e por quê.
3. Apague ou anonimize o resto, inclusive o que foi derivado.
4. Impeça que uma carga antiga traga o dado de volta.
5. Registre o que foi feito, sem guardar de novo o dado apagado.

## Confira
- [ ] Cada tabela com dado pessoal tem finalidade, prazo e dono?
- [ ] O descarte roda sozinho e tem teste?
- [ ] O reprocessamento respeita quem já pediu para sair?
- [ ] A chave fica longe do dado pseudonimizado?

## Limite desta nota
Ela organiza o trabalho técnico. A base legal e os prazos são decisão de quem cuida do assunto na sua organização.

## Para quem já tem experiência
- O dado que você não coletou não vaza, não precisa de prazo e não aparece no pedido de exclusão.
- Cópia de segurança não se edita linha a linha. Guarde a lista de quem pediu exclusão e reaplique depois de restaurar.
- Uma chave de cifra por pessoa permite "apagar" destruindo a chave, inclusive em cópias. Confirme com o jurídico se isso basta no seu caso.
- Modelo treinado com dado pessoal também é uma cópia. Decida antes do treino.
- Ambiente de teste com dado real costuma ser a cópia menos protegida.

## Próximo passo
Vai trocar o documento por um código? Veja [[tokenizacao_pii|Tokenização de dados pessoais]].
