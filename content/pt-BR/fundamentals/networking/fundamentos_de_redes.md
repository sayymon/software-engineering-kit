---
id: fundamentos_de_redes
tipo: abordagem
nome: Fundamentos de redes
descricao: Como dados atravessam camadas, endereços e protocolos até uma aplicação, e por que latência, perda e segurança decidem o comportamento de um sistema distribuído.
exemplo: Uma chamada de API pode gastar mais tempo em resolução de nome, handshake de segurança e ida e volta na rede do que no processamento do servidor.
quando_usar:
  - Ao investigar latência, timeout, erro intermitente ou falha de conexão.
  - Ao desenhar integração entre serviços, clientes e terceiros.
  - Ao decidir onde colocar cache, proxy, limite de taxa e ponto de entrada.
quando_evitar:
  - Como substituto de medição no caminho real; topologia e tráfego mudam o resultado.
  - Para justificar otimização de rede antes de medir o tempo de aplicação e de banco.
status: publicado
fonte_ids:
  - rfc_tcp
  - rfc_tls
  - rfc_http3
  - rfc_udp
fontes:
  - id: rfc_tcp
    tipo: artigo
    titulo: "RFC 9293, Transmission Control Protocol"
    link: https://www.rfc-editor.org/rfc/rfc9293.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: rfc_tls
    tipo: artigo
    titulo: "RFC 8446, The Transport Layer Security Protocol"
    link: https://www.rfc-editor.org/rfc/rfc8446.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: rfc_http3
    tipo: artigo
    titulo: "RFC 9114, HTTP/3"
    link: https://www.rfc-editor.org/rfc/rfc9114.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: rfc_udp
    tipo: artigo
    titulo: "RFC 8085, UDP Usage Guidelines"
    link: https://www.rfc-editor.org/rfc/rfc8085.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
dataVerificacao: 2027-01-01
tags:
  - fundamentos
  - redes
  - distribuidos
---
# Fundamentos de redes
Uma aplicação não conversa direto com a outra. Ela entrega os dados a uma pilha de protocolos, que acha o endereço, escolhe o caminho, trata perda e protege o conteúdo. Cada etapa leva tempo e pode falhar.

## O mínimo para começar
Ao abrir um site, acontece nesta ordem:

1. **Nome:** o navegador pergunta ao DNS qual é o endereço de `exemplo.com`.
2. **Conexão:** ele abre um canal com esse endereço, numa **porta** (o número que diz qual programa atende; na web segura é a 443).
3. **Segurança:** o **TLS** confirma quem é o servidor e combina as chaves que cifram a conversa.
4. **Pedido e resposta:** só agora o [[http_e_rest|HTTP]] pede a página.

Três palavras aparecem em todo problema de rede:
- **Latência:** o tempo de ida e volta. Distância custa, e nenhum servidor rápido compensa.
- **Perda:** um pacote não chegou e foi preciso mandar de novo.
- **Timeout:** o tempo máximo de espera. Sem ele, um serviço lento trava quem o chama.

## Camadas
| Camada | Cuida de | Exemplo de problema |
|---|---|---|
| Aplicação | Formato e sentido da mensagem | Código 500, cabeçalho errado |
| Transporte | Entrega entre programas | Conexão recusada, perda |
| Rede | Endereço e caminho | Rota errada, bloqueio |
| Enlace e físico | O meio: cabo, rádio | Wi-Fi fraco |

## TCP e UDP
- **TCP** entrega tudo e em ordem. Detecta perda, reenvia e reduz o ritmo quando a rede congestiona. Paga por isso com a abertura da conexão.
- **UDP** só envia. Não garante entrega, nem ordem, nem controla o ritmo. Serve para voz, vídeo ao vivo e para protocolos que tratam a perda por conta própria.
- No TCP, **um pacote perdido segura tudo o que vem depois dele**, mesmo de pedidos diferentes na mesma conexão. É um dos motivos do HTTP/3, que usa QUIC sobre UDP.

## Segurança no caminho
- O TLS sempre autentica o servidor. Autenticar também o cliente é opcional e útil entre serviços.
- Certificado inválido deve interromper a conexão. Não desligue a verificação "só para testar".
- Cifrar o caminho não protege o dado guardado nem decide quem tem permissão.
- Se um intermediário encerra o TLS, ele vê o conteúdo. Decida isso de propósito.

## Quando a rede falha
- O pedido pode ter sido atendido mesmo sem a resposta chegar. Só repita sozinho o que é [[http_e_rest|idempotente]].
- Repita com espera crescente e com limite: [[retry_backoff_exponencial|Retry com backoff]].
- Pare de insistir num serviço que caiu: [[circuit_breaker|Circuit breaker]].
- Proteja quem recebe: [[backpressure|Backpressure]], [[load_shedding|Load shedding]] e [[rate_limiting|Rate limiting]].
- Olhe os casos mais lentos, e não só a média. A perda aparece na cauda.

## Entre o cliente e o serviço
- **Balanceador** reparte as conexões, mas não conserta aplicação lenta.
- **[[api_gateway|API gateway]]** concentra autenticação, rotas e limites.
- **[[service_mesh|Service mesh]]** leva regras de tráfego e segurança para perto de cada serviço.
- **Cache na borda** encurta a distância e cria o trabalho de invalidar.

## Como investigar
1. Meça cada etapa: nome, conexão, segurança, espera e resposta.
2. Compare o tempo visto no cliente com o visto no servidor. A diferença é o caminho.
3. Verifique perda, fila e saturação antes de culpar o código.
4. Repita pelo mesmo caminho e com a mesma carga.

## Erros comuns
- Chamar outro serviço sem timeout.
- Repetir tudo que falhou, sem espera nem limite, e derrubar quem já estava mal.
- Fazer dez chamadas em sequência quando uma só traria tudo.
- Testar na própria máquina e concluir que a rede é rápida.

## Pratique
Abra as ferramentas do navegador, aba de rede, e recarregue um site. Num pedido, ache o tempo de nome, conexão, TLS e espera. Recarregue e veja quais somem, porque a conexão foi reaproveitada. Por fim, simule uma rede lenta e anote o que muda.

## Próximo passo
Siga o caminho de um pedido, uma parada por vez: [[resolucao_de_nomes_dns|DNS]], [[tls_e_certificados|TLS e certificados]], [[balanceamento_de_carga|Balanceamento de carga]] e [[rede_de_distribuicao_de_conteudo|CDN]].

Relacionado: [[consistencia_e_consenso|Consistência e consenso]], [[timeout|Timeout]], [[retry_backoff_exponencial|Retry com backoff]] e [[circuit_breaker|Circuit breaker]].
