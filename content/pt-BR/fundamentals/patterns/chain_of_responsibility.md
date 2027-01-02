---
id: chain_of_responsibility
tipo: padrao
nome: Chain of Responsibility
aliases:
  - Cadeia de Responsabilidade
descricao: Passa um pedido por uma cadeia de handlers, e cada um decide processá-lo ou repassá-lo ao próximo.
fonte_ids:
  - gof_chain_of_responsibility
  - book_gof
exemplo: Uma requisição passa por etapas de log, autenticação e validação antes de chegar a quem a atende.
quando_usar:
  - Pipelines de middleware HTTP e filtros de segurança
  - Validações e autorizações em etapas
  - Vários tratadores possíveis para o mesmo pedido
quando_evitar:
  - Quando um único tratador conhecido existe
  - Quando a ordem confusa dos handlers dificulta o rastreio de falhas
status: publicado
fontes:
  - id: gof_chain_of_responsibility
    tipo: artigo
    titulo: Chain of Responsibility (refactoring.guru)
    link: https://refactoring.guru/design-patterns/chain-of-responsibility
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[autenticacao_autorizacao_libs|Autenticação e autorização]]"
familia: gof
subfamilia: Comportamental
problema: O remetente não deve conhecer qual objeto trata o pedido, e a sequência de tratadores precisa ser configurável.
tradeoffs:
  - "Ganha: desacoplamento entre emissor e tratadores; paga: sem garantia de que o pedido seja tratado"
  - "Ganha: cadeia reconfigurável; paga: depurar o caminho percorrido é mais difícil"
consequencias:
  - Middlewares e filtros de frameworks web são uma variação, em que todas as etapas participam
  - A ordem dos elos faz parte do contrato
padroes:
  - "[[command|Command (GoF)]]"
  - "[[decorator|Decorator (GoF)]]"
  - "[[mediator|Mediator (GoF)]]"
  - "[[observer|Observer (GoF)]]"
casosDeUso:
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[revisao_de_codigo|Revisão de código]]"
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Chain of Responsibility
<!-- padrao:gen -->

## Em palavras simples
O pedido passa por uma fila de etapas. Cada uma resolve, recusa ou passa adiante.

```js
const exigirLogin = (pedido, proximo) => (pedido.usuario ? proximo() : 'recusado: sem login');
const validar = (pedido, proximo) => (pedido.valor > 0 ? proximo() : 'recusado: valor inválido');
const atender = () => 'aceito';

const executar = ([etapa, ...resto], pedido) => etapa(pedido, () => executar(resto, pedido));

const cadeia = [exigirLogin, validar, atender];
console.log(executar(cadeia, { valor: 10 })); // recusado: sem login
console.log(executar(cadeia, { usuario: 'ana', valor: 10 })); // aceito
```

## Duas formas de usar
- **Só um atende:** o pedido anda até achar quem sabe tratá-lo. É a forma original.
- **Todos participam:** cada etapa faz a sua parte e chama a próxima. É o [[middleware|Middleware]] dos frameworks web.

## Erros comuns
- Não ter uma última etapa para o pedido que ninguém tratou.
- Trocar a ordem sem perceber o efeito: validar antes de conferir o login responde a quem nem deveria estar ali.
- Esquecer de chamar a próxima etapa, e o pedido ficar sem resposta.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
