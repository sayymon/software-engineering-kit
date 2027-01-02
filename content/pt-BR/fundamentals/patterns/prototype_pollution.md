---
id: prototype_pollution
tipo: padrao
nome: Poluição de protótipo
descricao: Entrada controlada altera o protótipo compartilhado de objetos e muda o comportamento da aplicação.
exemplo: "Um serviço junta as preferências enviadas pela pessoa com as padrão. Um campo especial altera o molde, e todas as contas passam a parecer de administrador."
problema: "Objetos herdam de um molde compartilhado, e uma cópia descuidada deixa o dado de fora alterar esse molde."
quando_usar:
  - "O código é de uma linguagem com herança por protótipo"
  - "Dados de fora são juntados a objetos em vários níveis"
  - "Uma biblioteca de cópia ou junção está desatualizada"
quando_evitar:
  - "A linguagem não usa protótipo: o risco parecido é aceitar campos demais na entrada"
tradeoffs:
  - "Ganha: estrutura de mapa evita o problema na origem; paga: mudar código que trata tudo como objeto"
  - "Ganha: congelar o molde protege o sistema todo; paga: biblioteca antiga pode parar de funcionar"
fonte_ids:
  - owasp_proto
status: publicado
familia: seguranca
fontes:
  - id: owasp_proto
    tipo: artigo
    titulo: OWASP Prototype Pollution Prevention
    link: https://cheatsheetseries.owasp.org/cheatsheets/Prototype_Pollution_Prevention_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:ataque
  - seguranca
padroes:
  - '[[input_validation|Validação de entradas]]'
  - '[[dependency_supply_chain_security|Segurança de dependências e supply chain]]'
---
# Poluição de protótipo
<!-- padrao:gen -->

## A ideia
Em algumas linguagens, todos os objetos copiam um **molde comum**. Se alguém consegue escrever no molde, muda todos de uma vez.

```mermaid
flowchart TD
  E["Dado de fora com um nome de campo especial"]:::ruim --> M["O código junta o dado com um objeto"]:::foco
  M --> P{"O campo especial é recusado?"}:::foco
  P -- "não" --> X["O molde muda: todo objeto novo nasce alterado"]:::ruim
  P -- "sim" --> B["Só o objeto certo muda"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Exemplo do estrago: o molde passa a dizer "é administrador", e a conferência que só lê esse campo aceita qualquer pessoa.

## Onde costuma aparecer
Funções que juntam configurações em vários níveis, que copiam objetos por completo ou que gravam um valor a partir de um caminho em texto.

## Erros comuns
- Achar que não usa a função perigosa. Ela costuma estar dentro de uma biblioteca.
- Recusar um nome de campo e esquecer os outros que chegam ao mesmo molde.
- Ler uma permissão sem conferir se o campo é mesmo do objeto.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.

```mermaid
flowchart TD
  A0["Ataque: envia estrutura com chaves que alcançam o protótipo"]:::ataque
  A1["Ataque: uma mesclagem ou atribuição profunda copia as chaves"]:::ataque
  A2["Ataque: propriedades herdadas mudam decisões ou execução"]:::ataque
  A0 --> A1 --> A2
  D0("Defesa: validar por esquema e rejeitar chaves não previstas"):::defesa
  D0 -.-> A0
  D1("Defesa: usar estruturas sem protótipo e mesclagem segura; manter a biblioteca atualizada"):::defesa
  D1 -.-> A1
  D2("Defesa: não decidir segurança por propriedade herdada; negar por padrão"):::defesa
  D2 -.-> A2
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

1. **Envia estrutura com chaves que alcançam o protótipo.** Defesa: validar por esquema e rejeitar chaves não previstas. Veja [[input_validation|Validação de entradas]].
2. **Uma mesclagem ou atribuição profunda copia as chaves.** Defesa: usar estruturas sem protótipo e mesclagem segura; manter a biblioteca atualizada. Veja [[dependency_supply_chain_security|Segurança de dependências e supply chain]].
3. **Propriedades herdadas mudam decisões ou execução.** Defesa: não decidir segurança por propriedade herdada; negar por padrão. Veja [[fail_secure|Falhar fechado]] e [[security_testing|Testes de segurança]].

## O que a defesa não cobre
Atinge linguagens com herança por protótipo. Congelar protótipos pode quebrar bibliotecas.

## Para quem já tem experiência
- Para dicionário com chave vinda de fora, use a estrutura própria de mapa da linguagem, e não um objeto comum.
- Congele os moldes na subida do sistema, depois de testar: biblioteca que os altera quebra. Selar não basta, porque os valores continuam mudando.
- Um esquema que recusa campo desconhecido corta o ataque antes da junção.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
