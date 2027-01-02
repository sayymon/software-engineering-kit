---
id: programacao_assincrona
tipo: abordagem
nome: "Programação assíncrona"
descricao: "Começar algo demorado, seguir com outro trabalho e voltar quando a resposta chegar."
exemplo: "A página precisa de três consultas de 200 ms. Uma depois da outra, leva 600 ms. Pedidas juntas, leva perto de 200 ms."
quando_usar:
  - "Quando o programa passa a maior parte do tempo esperando rede, disco ou banco"
  - "Quando a tela congela durante uma tarefa"
quando_evitar:
  - "Para acelerar uma conta pesada: ela continua ocupando o processador"
  - "Num script simples, em que esperar não incomoda ninguém"
status: publicado
fonte_ids:
  - mdn_assincrono
  - nao_bloqueie_o_laco
  - asyncio_cuidados
fontes:
  - id: mdn_assincrono
    tipo: artigo
    titulo: "Introducing asynchronous JavaScript (MDN)"
    link: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Introducing
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: nao_bloqueie_o_laco
    tipo: artigo
    titulo: "Do not block the Event Loop (Node.js)"
    link: https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: asyncio_cuidados
    tipo: artigo
    titulo: "Developing with asyncio (Python)"
    link: https://docs.python.org/3/library/asyncio-dev.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - concorrencia
  - desempenho
---
# Programação assíncrona

## A ideia
Você pede um café, recebe uma senha e vai procurar uma mesa. Quando chamam, você busca. Ficar parado no balcão seria o jeito **síncrono**. A senha é o que muitas linguagens chamam de **promessa**.

```mermaid
flowchart TD
  P["Pedir os dados à rede"]:::base --> Q{"Enquanto a resposta não vem"}:::foco
  Q -- "síncrono" --> E["Fica parado, e a tela congela"]:::ruim
  Q -- "assíncrono" --> O["Atende outra coisa"]:::bom
  O --> R["A resposta chega: retoma de onde parou"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Ninguém trabalhou mais rápido. Só se parou de **desperdiçar a espera**.

## As palavras
- **Esperar (await):** "pausa esta função até a resposta, e deixa os outros andarem".
- **Laço de eventos:** quem olha quais respostas chegaram e chama o próximo da fila.
- **Bloquear:** ocupar o laço com algo demorado. Tudo para.

## Como usar bem
1. Descubra quais esperas dependem umas das outras. Só essas ficam em sequência.
2. Dispare as independentes juntas e espere por todas.
3. Ponha um limite. Mil pedidos de uma vez derrubam quem responde.
4. Ponha um prazo em cada espera.
5. Trate o erro de cada uma. Decida se uma falha cancela as outras.

## Erros comuns
- Esperar uma por uma, dentro de uma repetição, quando poderiam ir juntas.
- Esquecer de esperar. A função termina, e o erro some sem aviso.
- Fazer uma conta pesada, ou ler um arquivo enorme, no laço. Um segundo ali atrasa todo mundo em um segundo.
- Achar que com um laço só não existe [[condicao_de_corrida|condição de corrida]]. Entre uma espera e a volta, outra tarefa pode ter mudado o dado.

## Para quem já tem experiência
- Meça o atraso do laço. Ele mostra o bloqueio antes que a média de resposta mostre.
- Entrada de tamanho livre é risco: uma expressão regular ruim ou um texto gigante param todos os clientes.
- Trabalho pesado vai para outro processo ou thread, com fila limitada.
- Cancelar precisa chegar até o fim: se a pessoa fechou a página, pare também a consulta ao banco.
- O estilo se espalha: uma função assíncrona pede que quem a chama também seja. Mantenha o miolo das regras síncrono.

## Próximo passo
Quer comparar com as outras formas? Veja [[modelos_de_execucao|Modelos de execução]].

Relacionado: [[concorrencia_e_paralelismo|Concorrência e paralelismo]], [[timeout|Timeout]], [[backpressure|Backpressure]] e [[tratamento_de_erros|Tratamento de erros]].
