---
id: pact
tipo: ferramenta
nome: Pact
formasDeEntrega:
  - BIBLIOTECA
  - PLATAFORMA
empresa: "[[pact_comunidade|Pact (comunidade)]]"
aliases:
  - Pact
website: https://pact.io
categorias:
  - "[[testes_documentacao_apis|Testes e mocks de APIs]]"
funcionalidades: []
tecnicas:
  - "[[tec_contract_testing|Contract testing]]"
casosDeUso:
  - "[[testes_de_software_e_qa|Testes de software e QA]]"
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - linux
  - macos
  - windows
  - cli
  - api
linguagens:
  - agnostica
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
  - desenvolvimento-software
restricoes:
  - o framework é aberto; o serviço gerenciado de contrato é pago à parte
dataVerificacao: 2026-12-02
licenca:
  - MIT
tags:
  - ferramenta
  - testes
  - contrato
destaques:
  - categoria: testes_documentacao_apis
    nivel: essencial
    criterio: contrato entre consumidor e provedor para HTTP e mensageria, licença MIT lida em 2026-12-02
---
# Pact
## Informações Básicas
- **Tipos:** BIBLIOTECA, PLATAFORMA
- **Empresa/Fabricante:** [[pact_comunidade|Pact (comunidade)]]
- **Website:** https://pact.io
- **Categorias:** [[testes_documentacao_apis|Testes e mocks de APIs]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** framework gratuito, MIT; serviço gerenciado de contrato é pago à parte
- **Data de verificação:** 2026-12-02
- **Fonte do preço:** https://github.com/pact-foundation/pact-js
## Descrição
Framework de teste de contrato em que o consumidor registra a expectativa e o provedor verifica se continua compatível, para HTTP e mensageria assíncrona.
## Quando Utilizar
- Integração entre serviços com times e ciclos de entrega diferentes
- API com consumidores conhecidos que precisam evoluir sem quebrar
- Mensageria em que o formato do evento é o contrato
### Quando NÃO utilizar
- Quando o consumidor e o provedor são a mesma unidade e o teste de integração já cobre
- Como substituto de teste de ponta a ponta em jornada crítica
## Compatibilidade e Plataformas
- **Plataformas:** linux, macos, windows, cli, api
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral, desenvolvimento-software
## Restrições e Especificações
- Contrato precisa de dono e de verificação no pipeline do provedor
- Contrato desatualizado dá falsa segurança; versione e revise
- O serviço gerenciado tem preço e política próprios
## Alternativas
- Teste de integração com ambiente efêmero
- Schemathesis
## Custo e Contratação
- Framework gratuito, licença MIT, lida no repositório em 2026-12-02
- **Fonte:** https://github.com/pact-foundation/pact-js
## Relacionamentos
- **Empresa:** [[pact_comunidade|Pact (comunidade)]]
- **Categorias:** [[testes_documentacao_apis|Testes e mocks de APIs]]
