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
exemplo: Uma política permite que uma pessoa do time financeiro aprove uma transação apenas durante o expediente e quando o valor estiver dentro do limite do seu departamento.
quando_usar:
  - Regras que dependem de atributos dinâmicos do sujeito, recurso, ação ou contexto
  - Ambientes multi-tenant ou com requisitos de segregação contextual
  - Políticas que precisam evitar a explosão de papéis do RBAC
quando_evitar:
  - Sistemas pequenos com papéis estáveis e regras simples
  - Políticas sem atributos confiáveis, atualizados e auditáveis
status: rascunho
publico: false
fontes:
  - id: nist_abac
    tipo: artigo
    titulo: Guide to Attribute Based Access Control (ABAC) Definition and Considerations
    link: https://csrc.nist.gov/pubs/special-publication/800/162/final
    status_revisao: revisada
    proxima_revisao: 2027-11-22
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
notaCompleta:
  - "[[abac|ABAC]]"
dataVerificacao: 2026-11-22
tags:
  - padrao
  - seguranca
guia_ids:
  - tec_abac
---
# ABAC

Modelo de autorização que avalia atributos do sujeito, do recurso, da ação e do contexto contra uma política. É mais granular que uma regra baseada apenas em papéis, mas exige governança dos atributos e das políticas.

**Conteúdo completo:** [[abac|ABAC]]

## Relacionamentos

- **[[rbac|RBAC]]:** [[rbac|RBAC]] agrupa permissões por papéis estáveis; ABAC é adequado quando a decisão depende de atributos e contexto.
- **[[access_control_list|Access Control List]]:** [[access_control_list|Access Control List]] associa permissões a sujeitos ou grupos por recurso.
- **Enforcement:** [[middleware|Middleware]] pode aplicar a decisão da política, mas não é o modelo de autorização.
