---
id: broken_access_control
tipo: padrao
nome: Falha de controle de acesso
descricao: A aplicação permite uma ação ou recurso além da autorização efetiva do sujeito.
exemplo: "Ana troca o número do pedido no endereço da página e vê o pedido de Caio, porque o servidor só conferiu que ela estava com a sessão aberta."
problema: "O sistema confere quem é a pessoa, mas não se ela pode acessar aquele registro ou aquela função."
quando_usar:
  - "Existe rota que recebe o identificador de um registro"
  - "Pessoas com papéis diferentes usam o mesmo sistema"
  - "Vários clientes dividem o mesmo banco"
quando_evitar:
  - "Alguém entrou com a senha de outra pessoa: isso é falha de autenticação"
tradeoffs:
  - "Ganha: cada um só alcança o que é seu; paga: a regra de dono presente em toda consulta"
  - "Ganha: negar por padrão pega o esquecimento; paga: rota nova não funciona até alguém declarar quem pode"
fonte_ids:
  - owasp_authorization
  - owasp_top10
  - owasp_a01_2025
status: publicado
familia: seguranca
fontes:
  - id: owasp_a01_2025
    tipo: guia
    titulo: "OWASP Top 10:2025, A01 Broken Access Control"
    link: https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
  - "[[owasp_top_10_2025|OWASP Top 10]]"
---
# Falha de controle de acesso
<!-- padrao:gen -->

## A ideia
A pessoa entrou com a conta dela, mas consegue ver ou mudar o que é de outra. O sistema conferiu **quem é** e esqueceu de conferir **se pode**.

```mermaid
flowchart TD
  A["Ana abre o pedido 101, que é dela"]:::base --> T["Troca o número no endereço para 102"]:::foco
  T --> C{"O servidor confere o dono?"}:::foco
  C -- "não" --> V["Vê o pedido de Caio"]:::ruim
  C -- "sim" --> N["Recebe não encontrado"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

É o primeiro item do [[owasp_top_10_2025|OWASP Top 10]] de 2025.

## Teste no seu sistema
Entre com duas contas. Copie o endereço de um registro da primeira e abra com a segunda. Repita para editar e apagar. Transforme isso em teste automático. Faça só em sistema seu ou com autorização.

## Erros comuns
- Esconder o botão e achar que protegeu. A chamada continua aceitando.
- Conferir o papel e esquecer o dono. "É cliente" não quer dizer "é o cliente deste pedido".
- Usar um identificador difícil de adivinhar como proteção. Ele aparece em e-mail, registro e link compartilhado.
- Conferir ao ler e esquecer ao exportar, editar ou apagar.
- Aceitar no corpo da chamada campos que a pessoa não poderia mudar, como o papel dela.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: autentica como usuário comum"]:::ataque
  A1["Ataque: troca o identificador de um objeto ou chama rota de outro papel"]:::ataque
  A2["Ataque: a API devolve ou altera dados de outra pessoa"]:::ataque
  A3["Ataque: percorre muitos identificadores"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: autenticação forte e sessão curta"):::defesa
  D0 -.-> A0
  D1("Defesa: autorizar cada objeto e função no servidor, negando por padrão"):::defesa
  D1 -.-> A1
  D2("Defesa: filtrar por dono ou tenant na própria consulta e limitar campos aceitos e devolvidos"):::defesa
  D2 -.-> A2
  D3("Defesa: limite de taxa e alerta de acesso negado repetido"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

1. **Autentica como usuário comum.** Defesa: autenticação forte e sessão curta. Veja [[authentication_failure|Falha de autenticação]].
2. **Troca o identificador de um objeto ou chama rota de outro papel.** Defesa: autorizar cada objeto e função no servidor, negando por padrão. Veja [[rbac|RBAC]], [[abac|ABAC]] e [[middleware|Middleware]].
3. **A API devolve ou altera dados de outra pessoa.** Defesa: filtrar por dono ou tenant na própria consulta e limitar campos aceitos e devolvidos. Veja [[least_privilege|Menor privilégio]].
4. **Percorre muitos identificadores.** Defesa: limite de taxa e alerta de acesso negado repetido. Veja [[rate_limiting|Rate Limiting]] e [[security_logging_monitoring|Logging e monitoramento de segurança]].

## O que a defesa não cobre
Gateway e identificador difícil de adivinhar não substituem a checagem por objeto.

## Para quem já tem experiência
- Ponha o dono ou o cliente na própria consulta. Esquecer a conferência passa a devolver vazio, e não o dado alheio.
- Regra nova nasce negada. Um teste percorre todas as rotas e falha se alguma não declarar quem pode.
- Responder "não encontrado" no lugar de "proibido" evita contar que o registro existe.
- Veja [[rbac|RBAC]] e [[abac|ABAC]] para modelar as regras, e aplique num ponto só.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
