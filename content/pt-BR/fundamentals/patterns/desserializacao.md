---
id: desserializacao
tipo: padrao
nome: Desserialização e interpretação insegura
descricao: Dados não confiáveis são reconstruídos como objetos ou interpretados como instruções, levando a execução ou abuso.
exemplo: "Um sistema guarda a sessão no navegador num formato que recria objetos. Alguém troca o conteúdo, e o servidor executa o que veio nele."
problema: "Alguns formatos recriam objetos do programa, e quem controla o dado controla o que é criado."
quando_usar:
  - "O sistema lê sessão, arquivo ou mensagem que alguém de fora pode alterar"
  - "O formato usado recria objetos da linguagem"
  - "Modelos ou arquivos de terceiros são carregados direto na memória"
quando_evitar:
  - "O formato só carrega texto, número e lista, e os campos são conferidos"
tradeoffs:
  - "Ganha: formato simples elimina a classe inteira de falhas; paga: converter objetos à mão"
  - "Ganha: assinatura impede a troca do dado; paga: uma chave a mais para guardar e trocar"
fonte_ids:
  - owasp_deser
status: publicado
familia: seguranca
fontes:
  - id: owasp_deser
    tipo: artigo
    titulo: OWASP Deserialization
    link: https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:ataque
  - seguranca
padroes:
  - '[[input_validation|Validação de entradas]]'
  - '[[least_privilege|Menor privilégio]]'
  - '[[dependency_supply_chain_security|Segurança de dependências e supply chain]]'
---
# Desserialização e interpretação insegura
<!-- padrao:gen -->

## A ideia
O sistema recebe uma caixa fechada e a **monta** sem olhar o que há dentro. Alguns formatos não trazem só dados: trazem também instruções de montagem.

```mermaid
flowchart TD
  D["Chega um dado de fora"]:::base --> F{"Que formato é?"}:::foco
  F -- "recria objetos do programa" --> X["A montagem pode executar código"]:::ruim
  F -- "só texto, número e lista" --> V["Confere os campos e usa"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Desserializar é transformar o que foi gravado ou transmitido de volta em algo que o programa usa.

## Onde costuma aparecer
Sessão guardada no navegador, mensagem em fila, arquivo importado, cache e modelo de IA baixado de terceiros.

## Erros comuns
- Achar que a falha está só na entrada da web. Fila e cache também recebem dado de fora.
- Conferir o conteúdo **depois** de montar. O estrago acontece durante a montagem.
- Ligar o recurso que deixa o próprio dado dizer de que tipo ele é.
- Cifrar o dado e achar que basta. Cifra esconde; o que impede a troca é a assinatura.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.

```mermaid
flowchart TD
  A0["Ataque: envia dado serializado ou expressão preparada"]:::ataque
  A1["Ataque: a aplicação ou uma biblioteca reconstrói tipos arbitrários ou avalia o conteúdo"]:::ataque
  A2["Ataque: código é executado no processo"]:::ataque
  A3["Ataque: o acesso se espalha"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: aceitar só formatos de dados simples e validar por esquema"):::defesa
  D0 -.-> A0
  D1("Defesa: desligar tipos dinâmicos e avaliação de expressões; permitir tipos por lista"):::defesa
  D1 -.-> A1
  D2("Defesa: processo com menor privilégio e controle de saída"):::defesa
  D2 -.-> A2
  D3("Defesa: detecção de comportamento anômalo e atualização da biblioteca afetada"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

1. **Envia dado serializado ou expressão preparada.** Defesa: aceitar só formatos de dados simples e validar por esquema. Veja [[input_validation|Validação de entradas]].
2. **A aplicação ou uma biblioteca reconstrói tipos arbitrários ou avalia o conteúdo.** Defesa: desligar tipos dinâmicos e avaliação de expressões; permitir tipos por lista. Veja [[input_validation|Validação de entradas]] e [[security_misconfiguration|Configuração insegura]].
3. **Código é executado no processo.** Defesa: processo com menor privilégio e controle de saída. Veja [[least_privilege|Menor privilégio]] e [[defense_in_depth|Defesa em profundidade]].
4. **O acesso se espalha.** Defesa: detecção de comportamento anômalo e atualização da biblioteca afetada. Veja [[security_logging_monitoring|Logging e monitoramento de segurança]] e [[dependency_supply_chain_security|Segurança de dependências e supply chain]].

## O que a defesa não cobre
Validar o formato não protege quando a falha está dentro da biblioteca que processa o dado: é preciso atualizá-la.

## Para quem já tem experiência
- Troque o formato antes de tentar filtrar. Filtro por lista de tipos proibidos é contornado a cada descoberta nova.
- Se não dá para trocar, aceite uma lista curta de tipos e confira a assinatura **antes** de montar.
- Procure no código as funções da sua linguagem que recriam objetos e trate cada uso como suspeito.
- Limite tamanho e profundidade. Um dado pequeno pode se expandir até derrubar o processo.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
