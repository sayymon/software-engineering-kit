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
  - owasp_authorization
exemplo: Uma API atribui os papéis leitor, operador e administrador e permite apenas as ações previstas para cada papel.
quando_usar:
  - Sistemas com papéis estáveis e responsabilidades bem definidas
  - Organizações que precisam revisar permissões por função
  - Serviços em que o princípio do menor privilégio pode ser expresso por conjuntos de permissões
quando_evitar:
  - Regras que dependem principalmente de atributos dinâmicos do usuário, recurso ou contexto
  - Cenários em que a explosão de papéis torna as permissões difíceis de revisar
status: publicado
fontes:
  - id: nist_rbac
    tipo: artigo
    titulo: Role Based Access Control (NIST, projeto arquivado)
    link: https://csrc.nist.gov/projects/role-based-access-control
    status_revisao: revisada
    proxima_revisao: 2028-01-01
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
dataVerificacao: 2027-01-01
tags:
  - padrao
  - seguranca
guia_ids:
  - tec_rbac
---
# RBAC
<!-- padrao:gen -->

## A ideia
Você não dá permissão para cada pessoa. Dá para um **papel**, como "atendente", e liga a pessoa ao papel.

```mermaid
flowchart TD
  A["Ana"]:::base --> P1["Papel: atendente"]:::foco
  B["Caio"]:::base --> P1
  B --> P2["Papel: gerente"]:::foco
  P1 --> L["Ver pedidos"]:::bom
  P2 --> E["Estornar pagamento"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Ana mudou de área? Troque o papel dela. Nenhuma permissão precisa ser refeita.

## Se você está começando
1. Liste as ações do sistema: ver pedido, cancelar, estornar.
2. Agrupe por função de trabalho. Três a cinco papéis resolvem muitos sistemas.
3. No código, pergunte pela **permissão** ("pode estornar?"), e não pelo papel ("é gerente?"). Assim você muda os papéis sem mexer no código.
4. Na dúvida, negue.

## Qual modelo escolher
| Decide por | Boa para | Cuidado |
|---|---|---|
| **RBAC:** papel da pessoa | Funções estáveis | Papéis demais |
| **[[access_control_list|ACL]]:** lista em cada recurso | Documento dividido com alguns | Difícil saber tudo que alguém acessa |
| **[[abac|ABAC]]:** dados da situação | "Só os da minha filial" | Mais difícil de testar |

Dá para combinar: o papel abre a porta, e um atributo limita quais registros.

## Erros comuns
- Parar no papel. "Atendente vê pedidos" não diz **quais**. Sem conferir o dono, Ana vê o pedido de qualquer cliente trocando o número no endereço.
- Um papel novo para cada exceção. Quando os papéis se aproximam do número de pessoas, o modelo não serve mais.
- Acumular papéis antigos a cada mudança de área.
- Conferir só na tela. O botão escondido não impede a chamada direta.

## Para quem já tem experiência
- Separe funções que não podem se juntar, como pedir e aprovar o mesmo pagamento.
- Revise as ligações entre pessoas e papéis com data marcada, e tire as sem uso.
- Vários clientes no mesmo sistema pedem mais que papel. A OWASP recomenda preferir atributos ou relações nesse caso.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Aplicação:** [[middleware|Middleware]] pode aplicar a decisão, mas não é o modelo de autorização.
