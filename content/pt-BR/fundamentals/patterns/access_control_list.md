---
id: access_control_list
tipo: padrao
nome: Access Control List (ACL)
aliases:
  - Access Control List
  - ACL de autorização
  - Lista de controle de acesso
descricao: Modelo de autorização que associa permissões ou negações a sujeitos ou grupos para recursos específicos.
fonte_ids:
  - owasp_authorization
exemplo: A lista do documento financeiro permite leitura ao grupo contabilidade, edição ao gerente e nega acesso aos demais sujeitos.
quando_usar:
  - Recursos com regras de acesso específicas e relativamente estáveis
  - Sistemas em que a permissão precisa ser auditada por recurso e sujeito
  - Integrações que já expõem listas de permissões por objeto
quando_evitar:
  - Muitos recursos e sujeitos com regras repetidas difíceis de administrar
  - Políticas que dependem de atributos contextuais ou de relações complexas
status: rascunho
publico: false
categorias:
  - "[[autenticacao_autorizacao_libs|Autenticação e autorização]]"
familia: distribuido-arquitetura
subfamilia: Autorização
problema: Permissões por recurso precisam ser expressas e revisadas sem depender de um papel global que não representa cada exceção.
tradeoffs:
  - "Ganha: controle direto por recurso; paga: listas podem crescer e gerar inconsistência"
  - "Ganha: auditoria objetiva da permissão; paga: alterações em massa exigem governança e automação"
consequencias:
  - Entradas de permissão e negação precisam de proprietário, expiração quando aplicável e revisão
  - A ausência de uma entrada deve ter comportamento definido e seguro pelo sistema
sinais:
  compensa:
    - "Cada recurso tem a sua própria lista de quem acessa, como um documento compartilhado"
    - "São poucos recursos ou o dono de cada um cuida da lista"
  nao_compensa:
    - "A mesma lista se repete em muitos recursos"
    - "É preciso responder rápido a tudo que uma pessoa acessa"
padroes:
  - "[[rbac|RBAC]]"
  - "[[abac|ABAC]]"
  - "[[middleware|Middleware]]"
casosDeUso:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
variacoes: []
notaCompleta:
  - "[[access_control_list|Access Control List (ACL)]]"
dataVerificacao: 2026-11-22
tags:
  - padrao
  - seguranca
guia_ids:
  - tec_access_control_list
---
# Access Control List (ACL)

Access Control List é um modelo de autorização que registra permissões ou negações por recurso, sujeito ou grupo. Nesta nota, ACL significa **Access Control List**. O padrão [[anti_corruption_layer|Anti-Corruption Layer]] também usa a sigla ACL em outro domínio, como camada de tradução entre modelos, e não é um modelo de autorização.

**Conteúdo completo:** [[access_control_list|Access Control List (ACL)]]

## Relacionamentos

- **[[rbac|RBAC]]:** [[rbac|RBAC]] centraliza permissões em papéis; uma ACL detalha o acesso por recurso.
- **[[abac|ABAC]]:** [[abac|ABAC]] calcula a decisão a partir de atributos e contexto, enquanto a ACL consulta entradas associadas ao recurso.
- **Enforcement:** [[middleware|Middleware]] pode consultar ou aplicar a lista, mas não é o modelo de autorização.
