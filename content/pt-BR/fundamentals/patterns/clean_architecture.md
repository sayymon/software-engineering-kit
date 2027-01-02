---
id: clean_architecture
tipo: padrao
nome: Clean Architecture
aliases:
  - Arquitetura Limpa
descricao: "Organiza o código em círculos concêntricos (entidades, casos de uso, adaptadores, frameworks) com a regra de dependência: o código interno nunca conhece o externo."
fonte_ids:
  - martin_clean
  - cockburn_hexagonal
  - fowler_layering
exemplo: Os casos de uso ficam em um módulo sem dependência do framework, que só aparece na camada externa.
quando_usar:
  - Sistemas de longa vida com regras de negócio complexas
  - Equipes que querem independência de framework, banco e UI
  - Aplicações com múltiplas interfaces de entrega
quando_evitar:
  - Aplicações pequenas ou de curta vida
  - Quando a equipe ainda não domina a separação de camadas e a cerimônia atrasa a entrega
status: publicado
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[system_design_arquitetura|System design e arquitetura]]"
  - "[[frameworks_testes|Frameworks de testes]]"
familia: distribuido-arquitetura
subfamilia: Estilo arquitetural
problema: Dependências do domínio em frameworks, bancos e UI tornam o sistema frágil e caro de evoluir ou testar.
tradeoffs:
  - "Ganha: domínio independente e testável; paga: mais classes, fronteiras e mapeamentos"
  - "Ganha: troca de frameworks sem reescrever regras; paga: risco de excesso de engenharia em problemas simples"
consequencias:
  - Os DTOs de fronteira entre círculos adicionam código de conversão
  - O limite entre caso de uso e adaptador precisa de disciplina da equipe
sinais:
  compensa:
    - "A regra de negócio é rica e vai durar mais que o framework"
    - "Várias entradas usam os mesmos casos de uso"
  nao_compensa:
    - "O sistema é de cadastro simples"
    - "Cada campo novo exige alterar cinco arquivos que só copiam dados"
padroes:
  - "[[arquitetura_em_camadas|Arquitetura em Camadas]]"
  - "[[arquitetura_hexagonal|Arquitetura Hexagonal]]"
  - "[[monolito_modular|Monolito Modular]]"
casosDeUso:
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[revisao_de_codigo|Revisão de código]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[testes_de_software_e_qa|Testes de software e QA]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Clean Architecture
<!-- padrao:gen -->

## A ideia
O código é dividido em círculos. No centro ficam as regras do negócio; na borda, tela, banco e framework. Há uma regra só: **o código de dentro não cita nada do que está fora**, nem pelo nome. As setas mostram quem pode conhecer quem.

```mermaid
flowchart TD
  F["Frameworks e drivers"]:::base --> A["Adaptadores"]:::base --> U["Casos de uso"]:::foco --> E["Entidades"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

| Círculo | O que guarda | Exemplo |
|---|---|---|
| Entidades | Regras gerais do negócio | Um pedido não pode ter total negativo |
| Casos de uso | O que esta aplicação faz | Fechar um pedido |
| Adaptadores | Tradução entre o centro e o mundo | Transformar a requisição em dados simples |
| Frameworks e drivers | Detalhes trocáveis | Servidor web, banco |

Os quatro círculos são um desenho. O autor diz que podem ser mais; a regra de dependência é que não muda.

## Como o centro grava no banco sem conhecê-lo?
O caso de uso declara a interface de que precisa, e a camada de fora a implementa. O controle vai para fora, e a dependência do código aponta para dentro. É a inversão de dependência. O desenho com as portas está em [[arquitetura_hexagonal|Arquitetura Hexagonal]].

## Erros comuns
- Criar as quatro pastas e deixar a entidade importar o framework. Pasta não é fronteira.
- Passar a linha do banco para dentro. O que atravessa é dado simples, no formato melhor para o centro.
- Aplicar tudo num cadastro simples e mexer em cinco arquivos para incluir um campo.

## Para quem já tem experiência
- Escreva um teste que falhe quando o centro importar a borda. Sem ele, a regra dura até o primeiro prazo apertado.
- Organize primeiro por assunto do negócio e, dentro dele, por camada.
- Trocar de banco raramente acontece. O ganho de todo dia é testar a regra sem subir nada.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
