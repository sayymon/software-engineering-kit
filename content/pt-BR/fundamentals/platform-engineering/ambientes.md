---
id: ambientes
tipo: abordagem
nome: "Ambientes"
glossario: true
aliases:
  - "staging"
  - "homologação"
  - "produção"
  - "ambiente"
descricao: "Cópias do sistema com finalidades diferentes: uma para desenvolver, uma para testar e uma para as pessoas usarem."
exemplo: "A mudança funciona na máquina de quem fez, falha no ambiente de testes por falta de uma permissão, e é corrigida antes de chegar a quem usa."
quando_usar:
  - "Quando um erro em uso real custa caro"
  - "Quando várias pessoas testam mudanças ao mesmo tempo"
quando_evitar:
  - "Criar um ambiente por hábito; cada cópia custa dinheiro e manutenção"
status: rascunho
publico: false
fonte_ids:
  - doze_fatores
fontes:
  - id: doze_fatores
    tipo: artigo
    titulo: "The Twelve-Factor App, Dev/prod parity"
    link: https://12factor.net/dev-prod-parity
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - plataforma
---
# Ambientes
## Os mais comuns
- **Desenvolvimento:** onde a mudança nasce.
- **Testes ou homologação (staging):** parecido com o real, para conferir antes.
- **Produção:** o que as pessoas usam.

## O que cuidar
- **Semelhança:** quanto mais diferente do real, menos o teste prova.
- **Dados:** não copie dados pessoais da produção para testar.
- **Acesso:** poucas pessoas devem poder mexer direto na produção.

Relacionado: [[implantacao|Implantação]] e [[infraestrutura_como_codigo|Infraestrutura como código]].
