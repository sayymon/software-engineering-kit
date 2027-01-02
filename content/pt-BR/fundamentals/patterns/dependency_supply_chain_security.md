---
id: dependency_supply_chain_security
tipo: padrao
nome: Segurança de dependências e supply chain
descricao: Governa dependências, artefatos, atualizações e integridade do processo de entrega.
exemplo: "Sai a notícia de uma falha grave numa biblioteca de registros. Com o inventário, o time acha os três sistemas afetados em dez minutos."
problema: "A maior parte do código que roda em produção foi escrita por terceiros, e as falhas deles viram suas."
quando_usar:
  - "O sistema usa pacotes, imagens ou ações de terceiros"
  - "Ninguém sabe dizer se uma versão vulnerável está em uso"
quando_evitar:
  - "Como mais uma varredura, quando os avisos atuais já não têm dono"
fonte_ids:
  - nist_ssdf
  - owasp_vdm
status: publicado
familia: seguranca
tradeoffs:
  - "Ganha: vulnerabilidade de terceiro conhecida cedo; paga: fluxo contínuo de atualizações"
  - "Ganha: origem do pacote verificada; paga: build mais lento e exceções para administrar"
sinais:
  compensa:
    - "O sistema publica com pacotes de terceiros"
    - "Ninguém sabe responder se usa uma versão vulnerável"
  nao_compensa:
    - "Os alertas atuais já estão sem dono"
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Segurança de dependências e supply chain
<!-- padrao:gen -->

## A ideia
O seu sistema é uma receita, e a maior parte dos ingredientes vem de fora. Você precisa saber **o que usa, de onde veio e quem troca** quando estraga.

```mermaid
flowchart TD
  N["Sai a notícia de uma falha grave"]:::ruim --> I{"Você tem a lista do que usa?"}:::foco
  I -- "sim" --> M["Sabe em minutos onde corrigir"]:::bom
  I -- "não" --> D["Passa dias procurando"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Por onde começar
1. Trave as versões e guarde o arquivo de trava no repositório.
2. Ligue o aviso automático de falhas conhecidas.
3. Dê um **dono** aos avisos. Sem dono, viram ruído.
4. Atualize um pouco toda semana. Atualizar tudo uma vez por ano é um projeto.

## Chegou um aviso. É urgente?
- O trecho com a falha é usado pelo seu sistema?
- Alguém de fora consegue chegar até ele?
- A falha já está sendo explorada?

Três vezes sim: pare e corrija. Três vezes não: entra na fila normal, **com data**.

## Antes de adicionar mais uma
Ela resolve algo difícil? Alguém cuida dela? Traz quantas outras junto? Às vezes, dez linhas suas custam menos.

## Erros comuns
- Ignorar a lista porque tem 400 avisos. Comece pelos que alguém alcança.
- Esquecer a imagem do contêiner, as ações do pipeline e as ferramentas de build.
- Aceitar atualização automática sem teste.

## Para quem já tem experiência
- Se a falha está numa dependência da sua dependência, atualize a **direta**, que você escolheu. Forçar só a de dentro é saída temporária e pede teste, porque pode quebrar a outra.
- Espere alguns dias antes de adotar versão recém-publicada, com exceção para correção de segurança.
- Gere o inventário a cada publicação e guarde com o artefato. Veja [[sbom_provenance|SBOM e proveniência]].
- Quando o ataque é de propósito, o roteiro é outro: [[supply_chain_compromise|Comprometimento de supply chain]].

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
