---
id: pull_request
tipo: abordagem
nome: "Pull request"
glossario: true
aliases:
  - "PR"
  - "merge request"
  - "MR"
  - "merge"
descricao: "Pedido para juntar uma mudança ao código principal, com espaço para outra pessoa ler, comentar e aprovar antes."
exemplo: "A pessoa termina a correção no seu ramo e abre um pull request. Outra lê, pede um teste a mais e aprova. Só então a mudança entra."
quando_usar:
  - "Quando mais de uma pessoa ou agente mexe no mesmo código"
  - "Quando a mudança precisa de conferência antes de entrar"
quando_evitar:
  - "Para guardar semanas de trabalho; quanto maior, menos atenção recebe"
status: publicado
fonte_ids:
  - github_pr
  - eng_practices_mudanca_pequena
fontes:
  - id: github_pr
    tipo: artigo
    titulo: "About pull requests"
    link: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - controle-de-versao
---
# Pull request

## A ideia
Antes de publicar um texto, alguém lê. O pull request é esse momento no código: **a mudança fica à vista, outra pessoa comenta e só então ela entra**.

```mermaid
flowchart TD
  M["Mudança pronta no seu ramo"]:::base --> P["Abre o pull request"]:::foco
  P --> V{"Testes e leitura aprovam?"}:::foco
  V -- "não" --> A["Ajusta e envia de novo"]:::base --> P
  V -- "sim" --> J["Entra no código principal"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O nome muda conforme a plataforma, e a ideia é a mesma.

## Um bom pedido
- É pequeno e trata de um assunto só.
- Diz o que muda e por quê.
- Conta como foi testado.
- Passa pelas verificações automáticas antes de pedir a atenção de alguém.

## Merge
É a ação de juntar os dois lados. Se os dois mudaram o mesmo trecho, há um conflito, e uma pessoa escolhe o resultado.

## Para quem já tem experiência
- Um guia público de revisão considera 100 linhas um tamanho razoável e 1.000 quase sempre demais. O assunto importa mais que a conta.
- Separe a arrumação da mudança de comportamento. Juntas, uma esconde a outra.
- Responda logo, mesmo que seja para dizer quando vai ler. Pedido parado gera conflito e trabalho empilhado.
- Código escrito por agente de IA passa pela mesma leitura. Quem abre o pedido responde por ele.
- Comente o que muda o resultado. Estilo fica com a ferramenta.

## Próximo passo
Vai revisar um agora? Siga o guia [[fazer_code_review|Fazer code review]].

Relacionado: [[controle_de_versao|Controle de versão]] e [[tec_code_review|Code review]].
