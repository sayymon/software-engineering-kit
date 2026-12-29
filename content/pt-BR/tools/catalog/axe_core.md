---
id: axe_core
tipo: ferramenta
nome: axe-core
formasDeEntrega:
  - BIBLIOTECA
empresa: "[[deque_systems|Deque Systems]]"
aliases:
  - axe
  - axe-core
website: https://www.deque.com/axe/
categorias:
  - "[[testes_qa|Testes e QA]]"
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
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
  - desenvolvimento-software
restricoes:
  - cobre parte dos critérios de acessibilidade; não dispensa teste manual e com tecnologia assistiva
dataVerificacao: 2026-12-02
licenca:
  - MPL-2.0
tags:
  - ferramenta
  - testes
  - acessibilidade
destaques:
  - categoria: testes_qa
    nivel: essencial
    criterio: motor de acessibilidade para teste automatizado, licença MPL-2.0 lida em 2026-12-02
---
# axe-core
## Informações Básicas
- **Tipos:** BIBLIOTECA
- **Empresa/Fabricante:** [[deque_systems|Deque Systems]]
- **Website:** https://www.deque.com/axe/
- **Categorias:** [[testes_qa|Testes e QA]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** gratuito, MPL-2.0
- **Data de verificação:** 2026-12-02
- **Fonte do preço:** https://github.com/dequelabs/axe-core
## Descrição
Motor de acessibilidade que verifica regras automatizáveis em páginas e componentes, com integração a testes e navegadores.
## Quando Utilizar
- Portão automatizado de acessibilidade no pipeline
- Regressão em componentes e páginas críticas
- Triagem inicial antes da revisão manual
### Quando NÃO utilizar
- Como prova de conformidade completa
- Para substituir teste com leitor de tela e navegação por teclado
## Compatibilidade e Plataformas
- **Plataformas:** web, cli, linux, macos, windows
- **Linguagens:** javascript
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral, desenvolvimento-software
## Restrições e Especificações
- Só verifica o que é automatizável; contexto e intenção exigem pessoa
- Precisa rodar em página renderizada, não só no HTML estático
- Falso positivo e falso negativo existem; revise a regra antes de desligar
## Alternativas
- [[lighthouse|Lighthouse]]
## Custo e Contratação
- Gratuito, licença MPL-2.0, lida no repositório em 2026-12-02
- **Fonte:** https://github.com/dequelabs/axe-core
## Relacionamentos
- **Empresa:** [[deque_systems|Deque Systems]]
- **Categorias:** [[testes_qa|Testes e QA]]
