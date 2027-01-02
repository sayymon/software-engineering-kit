---
id: xss
tipo: padrao
nome: Cross-Site Scripting (XSS)
descricao: Conteúdo controlado pelo atacante é interpretado como script no navegador de outra pessoa.
exemplo: "Um comentário com código escondido é salvo numa loja. Cada pessoa que abre o produto executa o código sem perceber, com a própria conta aberta."
problema: "A página mistura conteúdo escrito por terceiros com a própria marcação, e o navegador não distingue os dois."
quando_usar:
  - "A página mostra texto escrito por outras pessoas"
  - "Um valor do endereço aparece na tela"
  - "O código usa um recurso que insere marcação sem tratamento"
quando_evitar:
  - "O texto altera uma consulta no servidor: isso é injeção"
tradeoffs:
  - "Ganha: texto tratado na saída não roda em lugar nenhum; paga: cada lugar da página pede o tratamento certo"
  - "Ganha: a política de conteúdo limita o dano; paga: ajuste de scripts de terceiros"
fonte_ids:
  - owasp_xss
status: publicado
familia: seguranca
fontes:
  - id: owasp_xss
    tipo: artigo
    titulo: "OWASP XSS Prevention"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[input_validation|Validação de entradas]]"
---
# Cross-Site Scripting (XSS)
<!-- padrao:gen -->

## A ideia
Alguém escreve um comentário que, na verdade, é código. A página mostra o comentário, e o navegador de quem lê **executa**.

```mermaid
flowchart TD
  A["Comentário com código escondido"]:::ruim --> P{"Como a página mostra?"}:::foco
  P -- "como parte da página" --> X["Roda no navegador de quem lê"]:::ruim
  P -- "como texto" --> T["Aparece escrito, sem rodar"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Quem sofre não é o servidor: é **a outra pessoa**, com a sessão dela aberta.

## De onde vem o código
- **Guardado:** fica no banco e atinge todos que abrem a página.
- **Refletido:** vem no link, e a página o devolve na hora.
- **No navegador:** o próprio código da página pega um valor do endereço e o insere.

## Erros comuns
- Limpar na entrada e confiar. A proteção certa depende de **onde** o texto vai aparecer.
- Usar o recurso do framework que insere a marcação sem tratar.
- Esquecer o endereço de um link, que também pode carregar código.
- Proteger 99 pontos da tela e deixar um.
- Escrever o próprio limpador de marcação. Use um mantido por quem faz só isso.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: envia conteúdo com marcação ativa"]:::ataque
  A1["Ataque: a página insere o conteúdo sem codificar"]:::ataque
  A2["Ataque: o script roda no navegador da vítima"]:::ataque
  A3["Ataque: age com a sessão da vítima"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: validar entrada e aceitar HTML só quando necessário, sanitizado"):::defesa
  D0 -.-> A0
  D1("Defesa: codificação de saída por contexto, no template"):::defesa
  D1 -.-> A1
  D2("Defesa: Content Security Policy restritiva"):::defesa
  D2 -.-> A2
  D3("Defesa: cookies HttpOnly, Secure e SameSite"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

1. **Envia conteúdo com marcação ativa.** Defesa: validar entrada e aceitar HTML só quando necessário, sanitizado. Veja [[input_validation|Validação de entradas]].
2. **A página insere o conteúdo sem codificar.** Defesa: codificação de saída por contexto, no template. Veja [[input_validation|Validação de entradas]].
3. **O script roda no navegador da vítima.** Defesa: Content Security Policy restritiva. Veja [[security_misconfiguration|Configuração insegura]].
4. **Age com a sessão da vítima.** Defesa: cookies HttpOnly, Secure e SameSite. Veja [[authentication_failure|Falha de autenticação]].

## O que a defesa não cobre
HttpOnly impede ler o cookie, mas o script ainda faz requisições em nome da pessoa.

## Para quem já tem experiência
- Frameworks de tela tratam o texto por padrão. Procure as exceções: é nelas que a falha está.
- Uma política de conteúdo restritiva é a segunda camada, e não a primeira. Comece em modo de relatório.
- Se a pessoa pode formatar texto, aceite uma lista pequena de marcações e limpe perto de mostrar.
- Não guarde o token de acesso onde o código da página consiga ler.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
