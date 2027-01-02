---
id: input_validation
tipo: padrao
nome: Validação de entradas
descricao: Verifica entradas conforme o contexto esperado antes de processá-las.
exemplo: "O formulário pede a idade. O servidor recusa \"abc\" pelo formato e \"menos cinco\" pelo sentido, e explica o que esperava."
problema: "Dado fora do combinado entra no sistema, quebra regras lá dentro e é difícil de limpar depois."
quando_usar:
  - "O dado vem de pessoa, arquivo, fila ou outro sistema"
  - "Uma rota nova passa a receber campos"
quando_evitar:
  - "No lugar da consulta com parâmetro ou do tratamento na saída"
fonte_ids:
  - owasp_secure_coding
  - owasp_validacao_de_entrada
status: publicado
familia: seguranca
tradeoffs:
  - "Ganha: entrada malformada para na borda; paga: regras para manter junto com cada contrato"
  - "Ganha: menos caso estranho dentro da regra de negócio; paga: rejeição de entrada legítima quando a regra é estreita"
sinais:
  compensa:
    - "O dado vem de fora: usuário, arquivo, mensagem ou outro sistema"
    - "Erros de formato chegam até o banco"
  nao_compensa:
    - "A validação seria usada no lugar de consulta parametrizada ou de escape na saída"
fontes:
  - id: owasp_validacao_de_entrada
    tipo: guia
    titulo: "OWASP Input Validation Cheat Sheet"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Validação de entradas
<!-- padrao:gen -->

## A ideia
É o porteiro com a lista: só entra o que está **no formato combinado**. Não tenta adivinhar quem é mau; confere quem é esperado.

```mermaid
flowchart TD
  E["Idade: menos cinco"]:::base --> F{"É número?"}:::foco
  F -- "sim" --> S{"Faz sentido, de 0 a 130?"}:::foco
  F -- "não" --> R["Recusa e explica"]:::ruim
  S -- "não" --> R
  S -- "sim" --> A["Segue"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

São duas perguntas: o **formato** está certo? O **valor** faz sentido aqui?

## O que ela não faz
Ela não impede [[injection|injeção]] nem [[xss|XSS]]. O nome "D'Ávila" é válido e tem um apóstrofo. Contra essas falhas, use parâmetro na consulta e trate a saída na tela. A validação é a camada de antes.

## Erros comuns
- Validar só na tela. Qualquer um chama a API sem passar por ela.
- Listar o que é proibido. Diga o que é aceito e recuse o resto.
- Recusar gente de verdade: nome com uma letra, com acento, sem sobrenome.
- Corrigir em silêncio. A pessoa grava uma coisa e encontra outra.
- Esquecer o que vem de fila, arquivo e sistema parceiro.

## Para quem já tem experiência
- Limite o tamanho e a profundidade **antes** de interpretar. Depois é tarde: o interpretador já gastou a memória.
- Transforme a entrada num tipo próprio na borda. Dentro, o código não precisa conferir de novo.
- Recuse campo desconhecido em API sua. Em evento de terceiros, ignore, para não quebrar quando eles evoluírem.
- Cuidado com expressões regulares lentas em texto longo.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
