---
id: zap
tipo: ferramenta
nome: zap
formasDeEntrega:
  - BIBLIOTECA
empresa: "[[uber|Uber]]"
aliases:
  - zap
website: https://github.com/uber-go/zap
categorias:
  - "[[logs_estruturados|Logs estruturados]]"
  - "[[seguranca_ofensiva|Segurança ofensiva]]"
funcionalidades: []
tecnicas:
  - "[[tec_dast|Teste dinâmico de segurança (DAST)]]"
casosDeUso: []
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - linux
  - macos
  - windows
  - cli
linguagens:
  - go
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
restricoes:
  - sem restrições relevantes registradas
dataVerificacao: 2026-11-27
licenca:
  - MIT
tags:
  - ferramenta
  - logs-estruturados
destaques:
  - categoria: logs_estruturados
    nivel: essencial
    criterio: não verificado
---
# zap
## Informações Básicas
- **Tipos:** BIBLIOTECA
- **Empresa/Fabricante:** [[uber|Uber]]
- **Website:** https://github.com/uber-go/zap
- **Categorias:** [[logs_estruturados|Logs estruturados]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** Gratuito, licença MIT (arquivo de licença do repositório lido em 2026-11-27)
- **Data de verificação:** 2026-11-27
- **Fonte do preço:** https://github.com/uber-go/zap
## Descrição
Logger estruturado de alta performance para Go, sem reflexão: encoder JSON sem alocações na base e dois modos de uso, o Logger tipado e o SugaredLogger mais solto.
## Quando Utilizar
- Referência da faixa mais barata em [[logs_estruturados|Logs estruturados]] para Go; filtre pela linguagem do projeto no kit.
- Escolha quando a linguagem e o ecossistema do projeto combinam com a ferramenta.
- Hot path sensível a alocação: o Logger base trabalha com campos fortemente tipados e o projeto publica benchmarks próprios frente ao log/slog da biblioteca padrão.
### Quando NÃO utilizar
- Quando a política do time é usar apenas o log/slog da biblioteca padrão de Go, sem dependências externas.
- Quando suporte dedicado, SLA ou recursos corporativos forem requisito.
## Compatibilidade e Plataformas
- **Plataformas:** linux, macos, windows, cli
- **Linguagens:** go
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- sem restrições relevantes registradas
## Alternativas
- [[pino|pino]]
- [[structlog|structlog]]
- [[logback|Logback]]
- [[serilog|Serilog]]
- [[tracing|tracing]]
- zerolog
- logrus
## Custo e Contratação
- Gratuito, licença MIT (arquivo de licença do repositório lido em 2026-11-27)
- **Fonte:** https://github.com/uber-go/zap
## Relacionamentos
- **Empresa:** [[uber|Uber]]
- **Categorias:** [[logs_estruturados|Logs estruturados]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]

## Fundamentos que apoia
- [[xss|Cross-Site Scripting (XSS)]]
- [[injection|Injeção]]
- [[security_testing|Testes de segurança]]
