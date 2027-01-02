---
id: strangler_fig
tipo: padrao
nome: Strangler Fig
aliases:
  - Strangler Application
  - Figueira estranguladora
descricao: "Substitui um sistema legado aos poucos: uma fachada roteia cada funcionalidade para o novo sistema à medida que ela é migrada, até o legado poder ser desligado."
fonte_ids:
  - fowler_strangler
  - ms_strangler
  - azure_strangler
exemplo: O proxy envia /checkout para o novo serviço e todas as demais rotas continuam no monolito.
quando_usar:
  - Modernização de monolitos e sistemas legados
  - Migrações com requisito de operação contínua
  - Troca incremental de tecnologia ou de provedor
quando_evitar:
  - Sistemas pequenos que a reescrita direta resolve
  - Legados sem ponto de interceptação possível (sem proxy ou fachada viável)
status: publicado
fontes:
  - id: ms_strangler
    tipo: artigo
    titulo: "Pattern: Strangler application (microservices.io)"
    link: https://microservices.io/patterns/refactoring/strangler-application.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: azure_strangler
    tipo: artigo
    titulo: Strangler Fig pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
  - "[[system_design_arquitetura|System design e arquitetura]]"
familia: distribuido-arquitetura
subfamilia: Integração e borda
problema: Reescrever um sistema inteiro de uma vez é caro, arriscado e entrega valor só no final.
tradeoffs:
  - "Ganha: risco baixo e valor incremental; paga: convivência prolongada de dois sistemas"
  - "Ganha: rollback simples por rota; paga: sincronização de dados entre antigo e novo"
consequencias:
  - Precisa de um roteador ou proxy na frente do legado
  - Sem data para desligar o legado, a migração nunca termina
sinais:
  compensa:
    - "O legado precisa continuar no ar durante a troca"
    - "Dá para desviar uma rota ou função por vez"
    - "A reescrita de uma vez já foi tentada ou levaria meses sem entrega"
  nao_compensa:
    - "O sistema é pequeno e cabe numa troca só"
    - "Não há como interceptar as chamadas ao legado"
padroes:
  - "[[anti_corruption_layer|Anti-Corruption Layer]]"
  - "[[api_gateway|API Gateway (padrão)]]"
  - "[[change_data_capture|Change Data Capture]]"
  - "[[microservices|Microservices]]"
  - "[[monolito_modular|Monolito Modular]]"
casosDeUso:
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[sustentar_sistemas_financeiros_em_escala|Sustentar sistemas financeiros em escala]]"
  - "[[prover_servicos_digitais_publicos|Setor público (grande empresa)]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Strangler Fig
<!-- padrao:gen -->

## A ideia
A figueira cresce em volta da árvore até ficar de pé sozinha. Aqui, o sistema novo cresce em volta do antigo: cada função migrada passa a ser atendida pelo novo, até o antigo poder ser desligado.

```mermaid
flowchart TD
  U["Pessoas usam o mesmo endereço"]:::base --> F{"Fachada: esta função já migrou?"}:::foco
  F -- "sim: pagamento" --> N["Sistema novo"]:::bom
  F -- "ainda não: o resto" --> L["Sistema antigo"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Se algo der errado, a fachada manda aquela função de volta para o antigo.

## Passo a passo
1. Ponha a fachada na frente, mandando tudo para o antigo. Nada muda para quem usa.
2. Escolha uma função pequena, com valor e pouca ligação com o resto.
3. Construa no novo e desvie uma parte do tráfego.
4. Compare os resultados. Deu certo, desvie tudo.
5. **Apague a versão antiga dessa função.**
6. Repita. No fim, desligue o antigo e decida se a fachada sai.

## Erros comuns
- Copiar tudo igual. Parte do sistema antigo ninguém usa mais; pergunte antes de refazer.
- Nunca desligar. Sem data e responsável, você fica com dois sistemas para sempre.
- Começar pela parte mais difícil.
- Esquecer os dados. Decida, para cada um, qual sistema é o dono durante a migração.

## Para quem já tem experiência
- Dados: um dono por vez, e o outro lado recebe cópia por [[change_data_capture|Change Data Capture]] ou eventos. Gravar nos dois é convite à divergência.
- Ponha uma [[anti_corruption_layer|Anti-Corruption Layer]] entre os dois, para o novo não herdar o modelo do antigo.
- Chamadas internas do antigo não passam pela fachada. Sem poder alterá-lo, esse desvio não acontece.
- A fachada é ponto único de falha: trate-a como produção desde o primeiro dia.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
