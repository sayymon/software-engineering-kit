---
id: http_e_rest
tipo: abordagem
nome: HTTP e REST
descricao: "Como uma aplicação pede e recebe dados pela web: métodos, códigos de resposta, cabeçalhos, cache e o estilo de API organizado em recursos."
exemplo: "Um aplicativo cria um pedido com POST e recebe 201 com o endereço do pedido novo. Depois lê esse endereço com GET, e a resposta pode vir do cache."
quando_usar:
  - Ao criar, consumir ou depurar uma API na web.
  - Ao decidir o método, o código de resposta e o que pode ficar em cache.
quando_evitar:
  - Para conversa contínua nos dois sentidos, como um jogo ou um editor compartilhado; avalie uma conexão persistente.
  - Quando a operação não cabe bem em recursos e forçar o modelo deixa a API confusa.
status: publicado
fonte_ids:
  - rfc_http_semantica
  - rfc_http_cache
  - rfc_http_patch
fontes:
  - id: rfc_http_patch
    tipo: artigo
    titulo: "RFC 5789, PATCH Method for HTTP"
    link: https://www.rfc-editor.org/rfc/rfc5789.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: rfc_http_semantica
    tipo: artigo
    titulo: "RFC 9110, HTTP Semantics"
    link: https://www.rfc-editor.org/rfc/rfc9110.html
    status_revisao: revisada
    proxima_revisao: 2027-12-29
  - id: rfc_http_cache
    tipo: artigo
    titulo: "RFC 9111, HTTP Caching"
    link: https://www.rfc-editor.org/rfc/rfc9111.html
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2027-01-01
tags:
  - fundamentos
  - redes
  - api
---
# HTTP e REST
HTTP é uma conversa de pedido e resposta. O pedido leva um método, um endereço, cabeçalhos e, às vezes, um corpo. A resposta leva um código, cabeçalhos e, quase sempre, um corpo. REST é um estilo de API que usa essas peças como elas foram pensadas.

## O mínimo para começar
- **Recurso** é a coisa que tem endereço: `/pedidos/42`. O endereço nomeia a coisa, e o método diz o que fazer com ela.
- **GET** lê, **POST** cria ou dispara um processamento, **PUT** substitui, **PATCH** altera uma parte e **DELETE** remove.
- **2xx** deu certo, **3xx** está em outro lugar, **4xx** o pedido tem problema e **5xx** o servidor falhou.
- **Cabeçalhos** levam o que não é o conteúdo: formato, autenticação, validade do cache.
- **Seguro** é o método que só lê, como o GET. Ele não deve mudar nada no servidor.
- **Idempotente** é o que tem o mesmo efeito se chegar uma ou várias vezes. GET, PUT e DELETE são. POST e PATCH não dão essa garantia.
- **Contrato** é o combinado sobre endereços, campos e erros. Mudar o contrato quebra quem usa.

## Códigos que mais aparecem
| Código | Quando usar |
|---|---|
| 200 | Deu certo e há resposta |
| 201 | Criou; o cabeçalho de localização diz onde |
| 204 | Deu certo e não há corpo |
| 400 | O pedido está malformado |
| 401 | Falta autenticação válida |
| 403 | Autenticado, mas sem permissão |
| 404 | O recurso não existe |
| 409 | O pedido conflita com o estado atual |
| 429 | Pedidos demais |
| 500 | Erro inesperado no servidor |

## Repetir um pedido
A rede falha depois que o servidor fez o trabalho e antes de a resposta chegar. Um cliente pode repetir um pedido idempotente sem medo. Para repetir um POST, mande uma chave única por operação, e o servidor reconhece a repetição. Veja [[inbox_idempotent_consumer|Consumidor idempotente]].

## Cache
- O servidor diz por quanto tempo a resposta vale.
- Com um identificador de versão, o cliente pergunta "mudou?" e recebe 304, sem corpo, quando não mudou.
- Resposta com dado de uma pessoa não pode ficar em cache compartilhado. Marque-a como privada.

## Erros comuns
- Responder 200 com uma mensagem de erro no corpo. Quem chama acha que deu certo.
- Mudar dados com GET. Um robô de busca ou o navegador podem abrir o endereço sozinhos.
- Pôr senha ou dado pessoal no endereço. Ele fica em registros e no histórico.
- Trocar o nome de um campo sem versão nova nem aviso.

## Pratique
Desenhe no papel a API de uma lista de tarefas: endereços, métodos, um exemplo de pedido e de resposta, e três erros possíveis com os códigos. Depois use as ferramentas do navegador para ver os pedidos de um site que você usa e ache um 304.

Relacionado: [[fundamentos_de_redes|Fundamentos de redes]], [[rate_limiting|Rate Limiting]] e [[owasp_api_security_top_10_2023|OWASP API Security Top 10]].
