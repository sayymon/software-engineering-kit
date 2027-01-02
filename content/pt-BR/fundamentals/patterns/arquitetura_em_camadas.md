---
id: arquitetura_em_camadas
tipo: padrao
nome: Arquitetura em Camadas
aliases:
  - Layered Architecture
  - N-Tier
descricao: Divide o sistema em camadas horizontais (apresentação, domínio, dados), em que cada camada depende apenas da inferior. É o estilo de partida da maioria dos sistemas corporativos.
fonte_ids:
  - fowler_layering
  - martin_clean
  - azure_n_camadas
exemplo: A tela de pedidos chama a regra de desconto, que chama o acesso a dados, e nenhuma delas conhece quem a chamou.
quando_usar:
  - Aplicações corporativas e CRUDs com regras moderadas
  - Equipes iniciantes ou times pequenos que precisam de uma estrutura conhecida
  - Sistemas em que a simplicidade pesa mais que a flexibilidade
quando_evitar:
  - Domínios ricos com muitas regras, em que Hexagonal ou Clean separam melhor o núcleo
  - Casos em que as camadas viram apenas repasse de chamadas
status: publicado
fontes:
  - id: azure_n_camadas
    tipo: guia
    titulo: "N-tier architecture style (Azure Architecture Center)"
    link: https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/n-tier
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[system_design_arquitetura|System design e arquitetura]]"
familia: distribuido-arquitetura
subfamilia: Estilo arquitetural
problema: Sem separação de responsabilidades, UI, regras e acesso a dados se misturam e todo ajuste atinge o sistema inteiro.
tradeoffs:
  - "Ganha: simplicidade e familiaridade; paga: a regra conhece o acesso a dados, e uma mudança pode atravessar todas as camadas"
  - "Ganha: divisão clara de responsabilidades; paga: risco de lógica de negócio escorregar para o serviço ou o controller"
consequencias:
  - A regra de dependência para baixo precisa ser verificada
  - Camadas anêmicas indicam que o padrão deixou de ajudar
sinais:
  compensa:
    - "O sistema é de cadastro e consulta, com regra simples"
    - "O time é novo e precisa de uma convenção conhecida"
  nao_compensa:
    - "Toda mudança atravessa todas as camadas"
    - "As camadas só repassam a chamada, sem fazer nada"
padroes:
  - "[[arquitetura_hexagonal|Arquitetura Hexagonal]]"
  - "[[clean_architecture|Clean Architecture]]"
  - "[[facade|Facade (GoF)]]"
  - "[[microservices|Microservices]]"
  - "[[monolito_modular|Monolito Modular]]"
casosDeUso:
  - "[[lancar_produto_saas_com_pouca_equipe|Lançar um produto SaaS com pouca equipe]]"
  - "[[entregar_produto_b2b|Software B2B (média empresa)]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Arquitetura em Camadas
<!-- padrao:gen -->

## A ideia
O código se divide em três andares: o que a pessoa vê, as regras do negócio e os dados. Cada andar só fala com o de baixo.

```mermaid
flowchart TD
  T["Apresentação: tela e API"]:::base --> D["Domínio: regras do negócio"]:::foco --> A["Dados: ler e gravar"]:::base --> B[("Banco")]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O ganho principal é a atenção: ao mexer numa regra, você não precisa pensar na tela nem no banco.

## Se você está começando
Este é um bom ponto de partida. Para cada trecho, pergunte: "isto é tela, regra ou dado?". Se a resposta for duas coisas, separe. Cálculo de desconto dentro da tela é o caso clássico.

## Erros comuns
- Regra de negócio na tela ou na consulta ao banco.
- Camada que só repassa a chamada. Se quase todas são assim, ela não está ajudando.
- Usar as camadas como divisão principal de um sistema grande. Divida primeiro por assunto, como Pedidos e Estoque, e ponha camadas dentro de cada um.
- Um time por camada. Toda mudança passa a depender de três filas.

## Camadas ou hexagonal?
- **Camadas:** a regra conhece o acesso a dados. Simples, e basta para muitos sistemas.
- **[[arquitetura_hexagonal|Hexagonal]]:** a regra não conhece ninguém, e os dados se adaptam a ela. Vale quando as regras são muitas e você quer testá-las sozinhas.

## Para quem já tem experiência
- Camada é divisão lógica, e não servidor separado. As três podem rodar no mesmo processo.
- Camada fechada só chama a seguinte; a aberta pode pular. Escolha uma e verifique no build.
- Troca de banco é a justificativa mais citada e a que menos acontece. Separe pela clareza e pelo teste.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
