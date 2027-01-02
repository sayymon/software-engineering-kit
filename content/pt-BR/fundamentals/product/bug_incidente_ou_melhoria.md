---
id: bug_incidente_ou_melhoria
tipo: abordagem
nome: "Bug, incidente ou pedido de melhoria"
descricao: "Como ouvir o que o cliente diz e saber quem chamar: plantão, time do produto, segurança ou só uma boa explicação."
exemplo: "Dez clientes dizem que não conseguem pagar agora. Isso é incidente: o suporte junta os relatos e chama o plantão."
quando_usar:
  - "Quando chega um relato e não está claro para quem vai"
  - "Ao treinar quem começa no atendimento"
quando_evitar:
  - "Como decisão final: o time confirma no fluxo"
status: publicado
fonte_ids:
  - sre_managing_incidents
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - produto
---
# Bug, incidente ou pedido de melhoria

## A ideia
O cliente não diz "é um incidente". Ele diz o que sente. Três perguntas ajudam a traduzir: **expõe alguém?**, **é grave agora?** e **funciona como foi combinado?**

```mermaid
flowchart TD
  R["Chega um relato"]:::base --> S{"Envolve dado de outra pessoa ou conta invadida?"}:::foco
  S -- "sim" --> SG["Segurança, na hora"]:::ruim
  S -- "não" --> G{"Muita gente parada, ou dinheiro errado?"}:::foco
  G -- "sim" --> I["Incidente: chame o plantão"]:::ruim
  G -- "não" --> C{"Funciona como foi combinado?"}:::foco
  C -- "não" --> B["Bug"]:::base
  C -- "sim" --> M["Dúvida ou melhoria"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Como traduzir
- **"Parou de funcionar para muita gente, agora."** Incidente. Junte os relatos e chame o plantão na hora. Quem confirma: [[incidente|Incidente]], no passo "Impacto real no cliente?".
- **"Comigo não funciona como deveria."** Bug. Colete o relato e abra o registro. Quem confirma: [[bug|Bug]], na triagem.
- **"Funciona, mas achei que fazia outra coisa."** Dúvida. Explique a regra e anote se ela se repete.
- **"Queria que fizesse também isto."** Pedido de melhoria. Registre quem pediu e por quê. Segue para [[feature|Feature]].
- **"Estou vendo dados de outra pessoa" ou "entraram na minha conta".** Segurança. Chame na hora, sem pedir prova: [[seguranca|Segurança]].

## Quando um bug vira incidente
- Cobrança ou pagamento errado.
- Dados que sumiram ou foram trocados.
- Muitos clientes ao mesmo tempo.
- Problema que piora e não tem outro jeito de fazer.
- Data importante para o negócio.

## O que o atendimento decide
Você classifica para saber quem chamar e o que dizer ao cliente. A classificação final é do time, dentro do fluxo. Na dúvida entre bug e incidente, trate como incidente.

## Para quem já tem experiência
- Escreva as condições de incidente antes de precisar delas. Um exemplo usado em confiabilidade: o cliente percebe, precisa de um segundo time, ou uma hora de análise não resolveu.
- Abrir cedo e fechar rápido custa menos do que organizar a resposta horas depois.
- Meça quantos relatos mudaram de tipo. Muitos mostram que as perguntas de entrada estão ruins.
- Dúvida que se repete é defeito de produto: a tela não explica.

## Próximo passo
Está com um problema agora? Abra [[incidente|Incidente]]. Não é urgente? Comece por [[bug|Bug]].

Relacionado: [[tec_coleta_de_relato|Coleta de relato com o cliente]] e [[tec_comunicacao_incidente|Comunicação de incidente]].
