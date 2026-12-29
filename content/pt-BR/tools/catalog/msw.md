---
id: msw
tipo: ferramenta
nome: Mock Service Worker (MSW)
formasDeEntrega:
  - BIBLIOTECA
empresa: "[[msw_comunidade|MSW (comunidade)]]"
aliases:
  - MSW
  - Mock Service Worker
website: https://mswjs.io
categorias:
  - "[[testes_documentacao_apis|Testes e mocks de APIs]]"
funcionalidades: []
casosDeUso:
  - "[[testes_de_software_e_qa|Testes de software e QA]]"
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - web
  - cli
  - linux
  - macos
  - windows
linguagens:
  - javascript
  - typescript
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
  - desenvolvimento-software
restricoes:
  - intercepta a chamada no cliente; não substitui teste de integração real
dataVerificacao: 2026-12-02
licenca:
  - MIT
tags:
  - ferramenta
  - testes
  - mock
destaques:
  - categoria: testes_documentacao_apis
    nivel: custo-beneficio
    criterio: mock de API no navegador e no Node, licença MIT lida em 2026-12-02
---
# Mock Service Worker (MSW)
## Informações Básicas
- **Tipos:** BIBLIOTECA
- **Empresa/Fabricante:** [[msw_comunidade|MSW (comunidade)]]
- **Website:** https://mswjs.io
- **Categorias:** [[testes_documentacao_apis|Testes e mocks de APIs]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** gratuito, MIT
- **Data de verificação:** 2026-12-02
- **Fonte do preço:** https://github.com/mswjs/msw
## Descrição
Biblioteca que intercepta requisições no navegador e no Node para simular respostas de API no teste, no desenvolvimento e na demonstração.
## Quando Utilizar
- Teste de interface sem depender do backend real
- Simular erro, atraso e resposta parcial de API
- Desenvolvimento local de frontend antes do endpoint existir
### Quando NÃO utilizar
- Como substituto de teste de contrato ou de integração real
- Para esconder backend instável em vez de corrigir a causa
## Compatibilidade e Plataformas
- **Plataformas:** web, cli, linux, macos, windows
- **Linguagens:** javascript, typescript
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral, desenvolvimento-software
## Restrições e Especificações
- O mock vive no cliente; não prova o comportamento do servidor
- Mantenha os handlers próximos do contrato real para não divergir
- Mock em produção pode esconder falha; restrinja ao ambiente de teste
## Alternativas
- WireMock
- Schemathesis
## Custo e Contratação
- Gratuito, licença MIT, lida no repositório em 2026-12-02
- **Fonte:** https://github.com/mswjs/msw
## Relacionamentos
- **Empresa:** [[msw_comunidade|MSW (comunidade)]]
- **Categorias:** [[testes_documentacao_apis|Testes e mocks de APIs]]
