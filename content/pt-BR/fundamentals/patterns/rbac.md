---
id: rbac
tipo: padrao
nome: RBAC
aliases:
  - Role-Based Access Control
  - Controle de acesso baseado em papéis
descricao: Autoriza ações a partir de papéis que agrupam permissões, mantendo a decisão de acesso separada da identidade individual.
fonte_ids:
  - nist_rbac
exemplo: Uma API atribui os papéis leitor, operador e administrador e permite apenas as ações previstas para cada papel.
quando_usar:
  - Sistemas com papéis estáveis e responsabilidades bem definidas
  - Organizações que precisam revisar permissões por função
  - Serviços em que o princípio do menor privilégio pode ser expresso por conjuntos de permissões
quando_evitar:
  - Regras que dependem principalmente de atributos dinâmicos do usuário, recurso ou contexto
  - Cenários em que a explosão de papéis torna as permissões difíceis de revisar
status: rascunho
publico: false
fontes:
  - id: nist_rbac
    tipo: artigo
    titulo: A Revised Model for Role-Based Access Control
    link: https://csrc.nist.gov/publications/detail/conference-paper/1996/08/01/a-revised-model-for-role-based-access-control/final
    status_revisao: revisada
    proxima_revisao: 2027-11-22
categorias:
  - "[[autenticacao_autorizacao_libs|Autenticação e autorização]]"
familia: distribuido-arquitetura
subfamilia: Autorização
problema: Permissões atribuídas diretamente a cada pessoa se tornam difíceis de revisar, revogar e manter consistentes.
tradeoffs:
  - "Ganha: administração simples por função; paga: papéis podem crescer demais e acumular permissões"
  - "Ganha: auditoria clara de quem exerce cada função; paga: regras contextuais exigem complemento ou outro modelo"
consequencias:
  - Papéis e permissões precisam de proprietários, revisão periódica e trilha de auditoria
  - A atribuição de papéis deve seguir o menor privilégio e separar funções incompatíveis
sinais:
  compensa:
    - "As permissões seguem a função da pessoa"
    - "A mesma lista de permissões é copiada de usuário para usuário"
  nao_compensa:
    - "A decisão depende do registro, do horário ou do lugar"
    - "O número de papéis já se aproxima do número de pessoas"
padroes:
  - "[[abac|ABAC]]"
  - "[[access_control_list|Access Control List (ACL)]]"
  - "[[middleware|Middleware]]"
  - "[[chain_of_responsibility|Chain of Responsibility]]"
casosDeUso:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
variacoes:
  - Hierarchical RBAC
  - Constrained RBAC
notaCompleta:
  - "[[rbac|RBAC]]"
dataVerificacao: 2026-11-22
tags:
  - padrao
  - seguranca
guia_ids:
  - tec_rbac
---
# RBAC
Padrão de autorização que agrupa permissões em papéis e atribui esses papéis a identidades. O controle continua revisável quando a organização cresce, desde que cada papel tenha escopo claro e revisão periódica.
**Conteúdo completo:** [[rbac|RBAC]]
## Comparação dos modelos de autorização

| Modelo | Unidade da decisão | Administração e auditabilidade | Granularidade e crescimento das regras |
| --- | --- | --- | --- |
| RBAC | Papel atribuído ao sujeito e permissões desse papel | Administração e auditoria claras por função, com revisão das atribuições | Granularidade intermediária; muitos papéis e exceções podem causar explosão de papéis |
| [[abac|ABAC]] | Atributos do sujeito, recurso, ação e contexto avaliados por uma política | Exige governança das fontes, validade e proprietários dos atributos; a decisão precisa registrar os atributos usados | Alta granularidade contextual; políticas e combinações de atributos aumentam o custo de teste e operação |
| [[access_control_list|Access Control List (ACL)]] | Entrada de permissão ou negação para sujeito ou grupo em um recurso | Auditoria direta por recurso e sujeito, mas alterações em massa exigem sincronização e revisão | Granularidade por recurso; listas crescem com a quantidade de sujeitos, grupos e recursos |

Os modelos podem ser compostos. Por exemplo, RBAC pode estabelecer o conjunto base de permissões, [[abac|ABAC]] pode aplicar restrições contextuais e uma ACL pode registrar uma exceção por recurso. Essa composição aumenta a expressividade, mas também exige definir precedência, negações e uma trilha de auditoria única.

## Relacionamentos
- **ABAC:** use autorização baseada em atributos quando a decisão depender do sujeito, recurso, ação ou contexto, em vez de papéis estáveis.
- **[[access_control_list|Access Control List]]:** [[access_control_list|Access Control List (ACL)]] detalha permissões por recurso, sujeito ou grupo, com custo operacional proporcional ao número de entradas.
- **[[middleware|Middleware]]:** [[middleware|Middleware]] pode aplicar a decisão de autorização; [[chain_of_responsibility|Chain of Responsibility]] pode compor a interceptação da requisição, mas nenhum dos dois substitui a decisão de autorização.
