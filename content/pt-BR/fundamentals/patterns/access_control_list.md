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
status: publicado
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
dataVerificacao: 2027-01-01
tags:
  - padrao
  - seguranca
guia_ids:
  - tec_access_control_list
---
# Access Control List (ACL)
<!-- padrao:gen -->

## A ideia
Cada recurso carrega a sua lista de quem pode o quê. É o "compartilhar" de um documento.

```mermaid
flowchart TD
  P["Caio quer editar o relatório"]:::base --> L["Lista do relatório: Ana edita, Caio lê"]:::foco
  L --> E{"Caio pode editar?"}:::foco
  E -- "a lista permite" --> S["Permite"]:::bom
  E -- "não permite" --> N["Nega"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Caio está na lista, mas só para ler. O pedido de edição é negado.

## Quando é a escolha certa
Quando o dono de cada item decide com quem dividir, e as listas são diferentes entre si. Se quase todas são iguais, use [[rbac|RBAC]]. Se a resposta depende de dados como filial ou horário, use [[abac|ABAC]].

## Erros comuns
- Pôr pessoas em vez de grupos. Quando alguém sai da empresa, você procura em milhares de listas.
- Não combinar o que vale quando a pessoa está em dois grupos, um permitindo e outro negando. O mais seguro é a negação vencer.
- Lista vazia que libera para todos. Vazia deve negar.
- Nunca revisar. Acesso dado "só por hoje" fica para sempre; ponha data de fim.

## Para quem já tem experiência
- "Quem acessa este item?" é fácil. "O que esta pessoa acessa?" exige varrer tudo ou manter um índice inverso.
- Herança de pasta para arquivo ajuda, mas defina o que acontece ao mover o arquivo.
- Mudança em massa pede ferramenta com prévia e registro de quem mudou.

A sigla ACL também é usada para [[anti_corruption_layer|Anti-Corruption Layer]], que traduz modelos entre sistemas e não trata de permissões.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Aplicação:** [[middleware|Middleware]] pode consultar a lista, mas não é o modelo de autorização.
