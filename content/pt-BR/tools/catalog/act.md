---
id: act
tipo: ferramenta
nome: act
formasDeEntrega:
  - SOFTWARE
empresa: "[[nektos_comunidade|nektos (comunidade)]]"
aliases:
  - nektos act
website: https://nektosact.com
categorias:
  - "[[ci_cd_deploy|CI-CD e deploy]]"
funcionalidades: []
casosDeUso:
  - "[[automacao_de_desenvolvimento|Automação de desenvolvimento]]"
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - cli
  - linux
  - macos
  - windows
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
  - devops-infra
restricoes:
  - executa o workflow localmente; o ambiente não é idêntico ao do serviço de integração
dataVerificacao: 2026-12-02
licenca:
  - MIT
tags:
  - ferramenta
  - ci-cd
  - automacao
destaques:
  - categoria: ci_cd_deploy
    nivel: custo-beneficio
    criterio: execução local de workflow de integração, licença MIT lida em 2026-12-02
---
# act
## Informações Básicas
- **Tipos:** SOFTWARE
- **Empresa/Fabricante:** [[nektos_comunidade|nektos (comunidade)]]
- **Website:** https://nektosact.com
- **Categorias:** [[ci_cd_deploy|CI-CD e deploy]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** gratuito, MIT
- **Data de verificação:** 2026-12-02
- **Fonte do preço:** https://github.com/nektos/act
## Descrição
Executor local de workflow de integração contínua que reproduz o arquivo de pipeline na máquina de quem desenvolve.
## Quando Utilizar
- Testar mudança de pipeline antes de empurrar
- Depurar passo que falha só no serviço de integração
- Rodar validação rápida sem consumir fila remota
### Quando NÃO utilizar
- Como prova de que o pipeline remoto vai passar
- Para executar segredo de produção na máquina local
## Compatibilidade e Plataformas
- **Plataformas:** cli, linux, macos, windows
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral, desenvolvimento-software, devops-infra
## Restrições e Especificações
- Imagem e versão do executor local podem divergir do serviço
- Segredo usado localmente precisa ser descartável
- Workflow que depende de serviço externo continua dependendo dele
## Alternativas
- [[github_actions|GitHub Actions]]
## Custo e Contratação
- Gratuito, licença MIT, lida no repositório em 2026-12-02
- **Fonte:** https://github.com/nektos/act
## Relacionamentos
- **Empresa:** [[nektos_comunidade|nektos (comunidade)]]
- **Categorias:** [[ci_cd_deploy|CI-CD e deploy]]
