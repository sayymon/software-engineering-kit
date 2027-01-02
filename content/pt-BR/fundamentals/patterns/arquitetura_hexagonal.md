---
id: arquitetura_hexagonal
tipo: padrao
nome: Arquitetura Hexagonal
aliases:
  - Ports and Adapters
  - Portas e Adaptadores
descricao: Isola o núcleo de negócio de detalhes externos por meio de portas (interfaces) e adaptadores (implementações de banco, HTTP, filas). As dependências apontam para o domínio.
fonte_ids:
  - cockburn_hexagonal
  - martin_clean
exemplo: O caso de uso CriarPedido depende da porta PedidoRepository, implementada por um adaptador de banco em produção e por um em memória nos testes.
quando_usar:
  - Domínios ricos que precisam de testes rápidos sem infraestrutura
  - Serviços com várias entradas (HTTP, fila, CLI) para o mesmo núcleo
  - Sistemas de vida longa com troca provável de tecnologias
quando_evitar:
  - CRUDs simples e protótipos descartáveis
  - Equipes pequenas em que a indireção de portas e adaptadores supera o benefício
status: publicado
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[frameworks_testes|Frameworks de testes]]"
  - "[[system_design_arquitetura|System design e arquitetura]]"
familia: distribuido-arquitetura
subfamilia: Estilo arquitetural
problema: Regras de negócio misturadas a framework, banco e transporte ficam difíceis de testar e de trocar, e cada mudança de infraestrutura atinge o domínio.
tradeoffs:
  - "Ganha: testabilidade e independência de tecnologia; paga: mais interfaces e mapeamentos"
  - "Ganha: o domínio evolui sem arrastar frameworks; paga: curva de aprendizado e risco de excesso de abstração"
consequencias:
  - Um teste automático precisa impedir que o centro importe a borda
  - Mapear objetos entre camadas é custo recorrente
sinais:
  compensa:
    - "Testar a regra exige subir banco ou rede"
    - "A mesma regra é usada por tela, fila e rotina agendada"
    - "A troca de uma tecnologia da borda é provável"
  nao_compensa:
    - "Quase não há regra entre a entrada e o banco"
    - "Cada interface tem uma só implementação e nenhum teste usa outra"
padroes:
  - "[[adapter|Adapter (GoF)]]"
  - "[[anti_corruption_layer|Anti-Corruption Layer]]"
  - "[[arquitetura_em_camadas|Arquitetura em Camadas]]"
  - "[[clean_architecture|Clean Architecture]]"
  - "[[monolito_modular|Monolito Modular]]"
casosDeUso:
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[testes_de_software_e_qa|Testes de software e QA]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[entregar_produto_b2b|Software B2B (média empresa)]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Arquitetura Hexagonal
<!-- padrao:gen -->

## A ideia
A regra de negócio fica no centro e não sabe se foi chamada por uma tela, um teste ou uma fila, nem onde os dados são guardados. Ela diz do que precisa por uma **porta**, e um **adaptador** atende.

```mermaid
flowchart TD
  T["Adaptador: tela"]:::base --> PE(["Porta: criar pedido"]):::foco
  F["Adaptador: fila"]:::base --> PE
  X["Adaptador: teste"]:::base --> PE
  PE --> N["Regra de negócio"]:::bom
  N --> PS(["Porta: salvar pedido"]):::foco
  PS --> B["Adaptador: banco"]:::base
  PS --> M["Adaptador: memória, nos testes"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Trocar o banco pela memória no teste não mexe na regra.

## Por onde começar
Escolha uma regra difícil de testar hoje. Separe a conta do acesso ao banco e passe o acesso como parâmetro. Se o teste ficou rápido e simples, siga para a próxima. Não reorganize o projeto inteiro de uma vez.

## Erros comuns
- Porta com cara de tecnologia, como `executarSql`. Ela deve falar a língua do negócio: `salvarPedido`.
- Uma porta para cada classe. Porta é uma conversa com o mundo de fora, e um sistema costuma ter poucas.
- Achar que o número seis do hexágono quer dizer algo. O desenho só dá espaço para mais de dois lados.

## E a Clean Architecture?
A ideia central é a mesma: a dependência aponta para dentro. A [[clean_architecture|Clean Architecture]] detalha as camadas do centro; a hexagonal só separa dentro e fora.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
