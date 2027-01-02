---
id: isolamento_de_transacoes
tipo: abordagem
nome: "Isolamento de transações"
descricao: "O quanto uma transação enxerga do que as outras estão fazendo ao mesmo tempo, e quais enganos o banco evita por você."
exemplo: "A regra pede alguém de plantão. Ana e Caio saem ao mesmo tempo: cada transação vê o outro ainda no plantão, as duas passam, e ninguém fica."
quando_usar:
  - "Quando duas pessoas podem mudar o mesmo dado ao mesmo tempo"
  - "Quando um relatório precisa de números que batam entre si"
quando_evitar:
  - "Para compensar uma transação que espera por rede ou por uma pessoa: encurte-a primeiro"
status: publicado
fonte_ids:
  - niveis_de_isolamento
fontes:
  - id: niveis_de_isolamento
    tipo: artigo
    titulo: "Transaction Isolation (PostgreSQL Documentation)"
    link: https://www.postgresql.org/docs/current/transaction-iso.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - banco-de-dados
  - concorrencia
---
# Isolamento de transações

## A ideia
Várias pessoas editam a mesma planilha. Você prefere ver cada mudança **na hora**, ou trabalhar numa **foto** tirada quando começou? O nível de isolamento é essa escolha, e quanto mais forte, mais o banco pode dizer "refaça".

```mermaid
flowchart TD
  A["Ana pergunta: há outra pessoa de plantão?"]:::base --> A2["Sim, o Caio. Ana sai."]:::base
  B["Caio pergunta: há outra pessoa de plantão?"]:::base --> B2["Sim, a Ana. Caio sai."]:::base
  A2 --> X["Ninguém de plantão"]:::ruim
  B2 --> X
  X --> S["No nível serializável, uma delas é recusada e refaz"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Os níveis, do mais fraco ao mais forte
1. **Leitura não confirmada:** pode ver o que o outro ainda nem confirmou. Quase nunca é o que você quer.
2. **Leitura confirmada:** cada consulta vê o que já foi confirmado. É o padrão de muitos bancos. Duas consultas seguidas podem dar respostas diferentes.
3. **Leitura repetível:** o que você já leu não muda até o fim. Em alguns bancos, é uma foto do começo.
4. **Serializável:** o resultado é como se todos tivessem passado um de cada vez.

## Como escolher
- **Mudar uma linha só:** o padrão basta, se a mudança for feita num passo: "diminua 1 se houver".
- **Relatório com várias consultas:** use a foto, para os totais baterem.
- **Regra que depende de várias linhas:** plantão, limite por cliente, reserva de horário. Use serializável, ou trave as linhas de que a regra depende.

## Se o banco recusar
Nos níveis mais fortes, a recusa é normal, e não um defeito. Refaça a transação **inteira**, desde a primeira leitura, com limite de tentativas.

## Erros comuns
- Achar que abrir uma transação já evita todo engano.
- Ler o saldo, calcular na aplicação e gravar o resultado.
- Refazer só o último comando.
- Mandar e-mail dentro da transação. Se ela for refeita, o e-mail sai duas vezes.

## Para quem já tem experiência
- O nome do nível não garante o mesmo comportamento em dois bancos. Leia o que o seu impede de fato.
- O caso do plantão passa pela foto: cada transação grava uma linha diferente, e nenhuma vê conflito.
- Serializável só protege se todas as transações envolvidas o usarem.
- Transação longa segura versões antigas e faz o banco crescer. Vigie a mais velha em aberto.
- Uma restrição do banco, como valor único ou intervalo sem sobreposição, costuma ser mais simples que subir o nível.

## Próximo passo
Quer ver o mesmo problema fora do banco? Abra [[condicao_de_corrida|Condição de corrida]].

Relacionado: [[modelagem_indices_e_transacoes|Modelagem, índices e transações]], [[deadlock|Deadlock]] e [[transactional_outbox|Transactional outbox]].
