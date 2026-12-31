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
status: rascunho
fonte_ids:
  - kurose_ross
  - rfc_tcp
  - rfc_tls
fontes:
  - id: kurose_ross
    tipo: livro
    titulo: Computer Networking, a Top-Down Approach
    link: https://www.pearson.com/en-us/subject-catalog/p/computer-networking-a-top-down-approach/P200000003335
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: rfc_tcp
    tipo: artigo
    titulo: RFC 9293, Transmission Control Protocol
    link: https://www.rfc-editor.org/rfc/rfc9293.html
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: rfc_tls
    tipo: artigo
    titulo: RFC 8446, The Transport Layer Security Protocol
    link: https://www.rfc-editor.org/rfc/rfc8446.html
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - redes
  - distribuidos
---
# Fundamentos de redes
Uma aplicação não conversa com outra diretamente. Ela entrega bytes a uma pilha de protocolos que resolve nomes, escolhe rotas, controla perda e ordem, protege o conteúdo e só então entrega a mensagem. Cada camada adiciona custo e ponto de falha.

## Camadas e responsabilidades
- Aplicação: formato da mensagem, métodos, códigos de resposta, cabeçalhos e cache.
- Transporte: entrega fim a fim, com ou sem garantia de ordem e confiabilidade.
- Rede: endereçamento e roteamento entre redes.
- Enlace e físico: acesso ao meio, quadros e sinal.

## Nomes, endereços e portas
- Nome legível resolve para endereço de rede; a resolução pode ser cacheada e pode falhar.
- Endereço identifica a máquina; porta identifica o processo.
- Tradução de endereço e proxy escondem a origem e mudam o que o servidor enxerga.
- Balanceamento distribui conexões, mas não corrige uma aplicação lenta.

## Transporte
- TCP entrega em ordem, detecta perda, retransmite e ajusta a taxa ao congestionamento; paga handshake e cabeçalho.
- UDP não garante ordem nem entrega; serve para tempo real, telemetria e protocolos que tratam a perda na aplicação.
- Controle de fluxo protege o receptor; controle de congestionamento protege a rede.
- Multiplexação permite várias requisições na mesma conexão, mas não elimina bloqueio no receptor.

## Segurança na rede
- TLS autentica o servidor, negocia chaves e criptografa o canal; certificado inválido deve falhar fechado.
- Autenticação mútua acrescenta a identidade do cliente, útil entre serviços.
- Criptografia em trânsito não protege dado em repouso nem autoriza acesso.
- Terminar a segurança em um proxy exige decidir quem vê o conteúdo e onde ele fica.

## Latência e falha
- Ida e volta, resolução de nome, handshake, fila e serialização somam antes do primeiro byte útil.
- Perda e retransmissão elevam a cauda de latência, não só a média.
- Timeout curto demais gera retrabalho; longo demais segura recurso. Combine com [[retry_backoff_exponencial|Retry com backoff]] e [[circuit_breaker|Circuit breaker]].
- Repetição sem idempotência duplica efeito; limite a repetição a operações seguras.
- [[backpressure|Backpressure]], [[load_shedding|Load shedding]] e [[rate_limiting|Rate limiting]] protegem o receptor quando a demanda excede a capacidade.

## Caminho de entrada
- [[api_gateway|API gateway]] concentra autenticação, roteamento e limite.
- [[service_mesh|Service mesh]] move políticas de tráfego e segurança para junto do serviço.
- Cache e entrega de borda reduzem distância, mas criam invalidação e consistência a resolver.

## Como investigar
1. Meça o tempo por etapa: nome, conexão, segurança, envio, espera e resposta.
2. Compare cliente e servidor; a diferença mostra onde o tempo é gasto.
3. Verifique perda, retransmissão, fila e saturação antes de culpar a aplicação.
4. Reproduza com o mesmo caminho de rede e a mesma carga; laboratório limpo engana.

Relacionado: [[consistencia_e_consenso|Consistência e consenso]], [[timeout|Timeout]], [[retry_backoff_exponencial|Retry com backoff]] e [[circuit_breaker|Circuit breaker]].
