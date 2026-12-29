---
id: git
tipo: ferramenta
nome: Git
formasDeEntrega:
  - UTILITARIO
empresa: "[[git_comunidade|Git (comunidade)]]"
aliases:
  - git
categorias:
  - "[[controle_versao_colaboracao|Controle de versão e colaboração]]"
funcionalidades: []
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
  - agnostica
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
restricoes:
  - sem restrições relevantes registradas
dataVerificacao: 2026-12-29
licenca:
  - GPL-2.0-only
tags:
  - ferramenta
  - controle-versao-colaboracao
destaques:
  - categoria: controle_versao_colaboracao
    nivel: essencial
    criterio: não verificado
---
# Git (ferramenta)
## Descrição
Sistema de controle de versão distribuído: cada cópia do projeto tem a história inteira e funciona sem rede. Os conceitos estão em [[controle_de_versao|Controle de versão]]; aqui ficam os comandos do dia a dia.
## Quando Utilizar
- Em qualquer projeto com código, texto ou configuração que muda.
### Quando NÃO utilizar
- Para guardar arquivos binários grandes que mudam sempre, sem uma extensão própria para isso.
## Comandos do dia a dia
| Intenção | Comando |
|---|---|
| Começar ou copiar um projeto | `git init` ou `git clone <endereço>` |
| Ver o que mudou | `git status` e `git diff` |
| Guardar uma fotografia | `git add <arquivo>` e `git commit` |
| Ver a história | `git log --oneline --graph` |
| Criar um ramo e entrar nele | `git switch -c <nome>` |
| Trazer a linha principal para o ramo | `git fetch` e `git merge origin/main` |
| Publicar o ramo | `git push -u origin <nome>` |
| Cancelar uma junção com conflito | `git merge --abort` |
| Desfazer um commit já publicado | `git revert <commit>` |
| Achar o commit que trouxe um defeito | `git bisect` |
## Cuidados
- `git reset --hard` e `git push --force` apagam trabalho. Confira o ramo antes.
- Prefira `git revert` para o que outras pessoas já receberam.
## Custo e Contratação
- Gratuito, licença GPL versão 2 (arquivo COPYING do projeto, lido em 2026-12-29)
- **Fonte:** https://github.com/git/git/blob/master/COPYING
## Relacionamentos
- **Conceito:** [[controle_de_versao|Controle de versão]]
- **Passo a passo:** [[configurar_git_github|Como configurar Git com GitHub]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
