---
id: fail_secure
tipo: padrao
nome: Falhar fechado
descricao: Quando um controle falha ou não consegue decidir, o resultado é negar.
exemplo: "O serviço de permissões cai. Em vez de liberar todos, o sistema nega as ações sensíveis, avisa a pessoa e chama o time."
problema: "Erro ou queda num controle de acesso pode liberar quem não devia, sem ninguém notar."
quando_usar:
  - "O código decide acesso, pagamento ou permissão"
  - "Um controle depende de outro serviço que pode cair"
quando_evitar:
  - "Travar coloca a segurança de pessoas em risco"
  - "A função é secundária e pode seguir reduzida"
fonte_ids:
  - owasp_fail_securely
status: publicado
familia: seguranca
fontes:
  - id: owasp_fail_securely
    tipo: artigo
    titulo: 'OWASP: Fail securely'
    link: https://owasp.org/www-community/Fail_securely
    status_revisao: revisada
    proxima_revisao: 2028-01-02
tradeoffs:
  - "Ganha: erro no controle não vira acesso indevido; paga: a função para quando o controle falha"
  - "Ganha: comportamento previsível na falha; paga: exige plano para os casos em que parar é perigoso"
sinais:
  compensa:
    - "O controle protege dado sensível, dinheiro ou permissão"
  nao_compensa:
    - "Bloquear coloca vidas em risco, como numa saída de emergência"
    - "A função é secundária e pode seguir com limite menor"
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - '[[broken_access_control|Falha de controle de acesso]]'
  - '[[defense_in_depth|Defesa em profundidade]]'
  - '[[security_logging_monitoring|Logging e monitoramento de segurança]]'
---
# Falhar fechado
<!-- padrao:gen -->

## A ideia
A catraca do metrô ficou sem energia: ela trava ou libera? Quando um controle de segurança falha, decida **antes** qual das duas acontece. Para acesso, o padrão é travar.

```mermaid
flowchart TD
  P["A pessoa pede acesso"]:::base --> C{"O serviço de permissão respondeu?"}:::foco
  C -- "sim, pode" --> A["Libera"]:::bom
  C -- "sim, não pode" --> N["Nega"]:::base
  C -- "erro ou demora" --> N
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

São três respostas possíveis, e não duas. O erro segue o **mesmo caminho do não**.

## O erro clássico
O código começa supondo que a pessoa pode e só muda de ideia se a conferência disser que não. Se a conferência quebrar no meio, a pessoa entra. Comece sempre pelo "não pode".

## Quando liberar é o certo
Se travar põe alguém em risco, como numa porta de incêndio, a saída deve abrir. Em função secundária, vale seguir de forma reduzida. O importante é **alguém ter decidido**, e não o acaso.

## Erros comuns
- Capturar o erro, registrar e seguir em frente.
- Mostrar o detalhe do erro na tela. Mostre um código, e guarde o detalhe no registro.
- Nunca testar com o serviço de permissão fora do ar.
- Deixar uma operação pela metade. Desfaça tudo.

## Para quem já tem experiência
- Escreva a decisão de cada controle: trava, libera ou segue reduzido, e quem aprovou.
- Guardar a última permissão por alguns minutos reduz a queda, mas atrasa um corte de acesso. Escolha o prazo de propósito.
- Travar transforma o controle em ponto único de parada. Dê a ele a disponibilidade que isso pede.
- Alerte sobre negação por erro em separado da negação normal.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
