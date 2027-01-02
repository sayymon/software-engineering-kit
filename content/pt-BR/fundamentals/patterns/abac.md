---
id: abac
tipo: padrao
nome: ABAC
aliases:
  - Attribute-Based Access Control
  - Controle de acesso baseado em atributos
descricao: Modelo de autorização que decide o acesso avaliando atributos do sujeito, recurso, ação e contexto contra uma política.
fonte_ids:
  - nist_abac
  - owasp_authorization
exemplo: Uma política permite que uma pessoa do time financeiro aprove uma transação apenas durante o expediente e quando o valor estiver dentro do limite do seu departamento.
quando_usar:
  - Regras que dependem de atributos dinâmicos do sujeito, recurso, ação ou contexto
  - Ambientes multi-tenant ou com requisitos de segregação contextual
  - Políticas que precisam evitar a explosão de papéis do RBAC
quando_evitar:
  - Sistemas pequenos com papéis estáveis e regras simples
  - Políticas sem atributos confiáveis, atualizados e auditáveis
status: publicado
fontes:
  - id: nist_abac
    tipo: artigo
    titulo: Guide to Attribute Based Access Control (ABAC) Definition and Considerations
    link: https://csrc.nist.gov/pubs/sp/800/162/upd2/final
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[autenticacao_autorizacao_libs|Autenticação e autorização]]"
familia: distribuido-arquitetura
subfamilia: Autorização
problema: Papéis estáticos não expressam sozinhos regras que dependem do recurso, do contexto ou de atributos que mudam.
tradeoffs:
  - "Ganha: expressividade e granularidade contextual; paga: políticas e atributos são mais difíceis de governar"
  - "Ganha: menos explosão de papéis; paga: dependência de fontes de atributos confiáveis e disponíveis"
consequencias:
  - Políticas precisam declarar quais atributos são confiáveis, sua validade e seu proprietário
  - Testes devem cobrir combinações permitidas e negadas de sujeito, recurso, ação e contexto
sinais:
  compensa:
    - "O acesso depende de atributos, como filial, dono do registro ou horário"
    - "Criar um papel para cada combinação virou rotina"
  nao_compensa:
    - "Poucos papéis fixos explicam todos os acessos"
    - "Ninguém consegue manter os atributos corretos na origem"
padroes:
  - "[[rbac|RBAC]]"
  - "[[access_control_list|Access Control List (ACL)]]"
  - "[[middleware|Middleware]]"
casosDeUso:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
variacoes: []
dataVerificacao: 2027-01-01
tags:
  - padrao
  - seguranca
guia_ids:
  - tec_abac
---
# ABAC
<!-- padrao:gen -->

## A ideia
A decisão sai de uma regra que olha os dados da situação: quem pede, o que pede, para fazer o quê e em que momento.

```mermaid
flowchart TD
  Q["Quem: Ana, filial Recife"]:::base --> R
  O["O quê: aprovar 300, pedido de Recife"]:::base --> R
  M["Quando: 10 h de uma terça"]:::base --> R
  R{"Regra: mesma filial, até 500, no expediente"}:::foco
  R -- "tudo bate" --> S["Permite"]:::bom
  R -- "algo não bate" --> N["Nega"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Com papéis, você criaria "aprovador Recife até 500", "aprovador Olinda até 500" e assim por diante. Aqui é uma regra só.

## Por onde começar
Mantenha o [[rbac|RBAC]] para o grosso e acrescente um atributo por vez. O primeiro costuma ser o dono do registro: "só os pedidos da minha filial".

## Erros comuns
- Acreditar em dado que veio do cliente. A filial sai do cadastro, e não do que o navegador mandou.
- Dado velho na origem. Quem mudou de filial continua aprovando na antiga.
- Permitir quando falta um dado. Sem resposta, negue.
- Testar só o que deve passar. Teste também cada motivo de recusa.

## Para quem já tem experiência
- Escolha entre decidir num lugar central ou dentro de cada serviço. O central facilita a revisão; o local evita uma chamada a mais.
- Registre a decisão com os dados usados. Sem isso, ninguém explica uma recusa de ontem.
- Listar é diferente de conferir um: transforme a regra em filtro da consulta, em vez de testar registro por registro.
- Se a regra é "amigo de", "membro de" ou "dono da pasta que contém", veja os modelos baseados em relação.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Aplicação:** [[middleware|Middleware]] pode aplicar a decisão, mas não é o modelo de autorização.
