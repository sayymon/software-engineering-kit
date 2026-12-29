---
id: engenharia_reversa_de_software
tipo: caso-de-uso
nome: Engenharia reversa de software
aliases: []
descricao: Entender, interoperar, auditar ou reconstruir software sem partir do código-fonte, dentro de um escopo autorizado.
funcionalidadesNecessarias: &id001
  - '[[edicao_de_codebase|Edição de codebase]]'
  - '[[raciocinio|Raciocínio]]'
categorias:
  - '[[engenharia_reversa_ferramentas|Engenharia reversa]]'
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - seguranca
  - desenvolvimento-software
nicho: ''
nivel: caso
eixo: tarefa
macro: '[[infraestrutura_devops_e_seguranca|Infraestrutura, DevOps e segurança]]'
variacoes:
  - id: er-legado-sem-fonte
    nome: Sistema legado sem código-fonte
    descricao: Recuperar regras e contratos de um sistema que o time opera.
    funcionalidades: *id001
    excecao: Faixas pagas sem ferramenta verificada.
    verificadoEm: '2026-11-29'
  - id: er-interoperabilidade
    nome: Interoperabilidade e integração
    descricao: Descobrir formatos e protocolos necessários para integrar.
    funcionalidades: *id001
    excecao: Faixas pagas sem ferramenta verificada.
    verificadoEm: '2026-11-29'
  - id: er-malware
    nome: Malware e dependências suspeitas
    descricao: Entender o que um artefato desconhecido faz, em ambiente isolado.
    funcionalidades: *id001
    excecao: Faixas pagas sem ferramenta verificada.
    verificadoEm: '2026-11-29'
  - id: er-auditoria-ctf
    nome: Auditoria autorizada e CTF
    descricao: Procurar falhas dentro de um escopo acordado ou estudar em desafios.
    funcionalidades: *id001
    excecao: Faixas pagas sem ferramenta verificada.
    verificadoEm: '2026-11-29'
  - id: er-clean-room
    nome: Reconstrução clean room
    descricao: Reimplementar comportamento observável em projeto novo.
    funcionalidades: *id001
    excecao: Faixas pagas sem ferramenta verificada.
    verificadoEm: '2026-11-29'
  - id: er-protecao-propria
    nome: Proteção do próprio artefato
    descricao: Medir e elevar o custo de análise do próprio release.
    funcionalidades: *id001
    excecao: Faixas pagas sem ferramenta verificada.
    verificadoEm: '2026-11-29'
tags:
  - caso-de-uso
  - ferramenta
---
# Engenharia reversa de software
## Descrição
Entender, interoperar, auditar ou reconstruir software sem partir do código-fonte, dentro de um escopo autorizado.
## Relacionamentos
- **Fundamentos:** [[engenharia_reversa|Engenharia reversa]]
- **Guia prático:** [[fazer_engenharia_reversa|Como fazer engenharia reversa]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
