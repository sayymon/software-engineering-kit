---
id: cve
tipo: abordagem
nome: "CVE"
glossario: true
aliases:
  - "vulnerabilidade conhecida"
  - "common vulnerabilities and exposures"
descricao: "Identificador público de uma falha de segurança conhecida, para todo mundo falar da mesma falha com o mesmo nome."
exemplo: "O aviso cita um código CVE. O time procura esse código na lista de componentes do sistema e descobre que usa a versão afetada."
quando_usar:
  - "Ao procurar se um componente do sistema tem falha conhecida"
  - "Ao trocar informação sobre uma falha com fornecedores e outros times"
quando_evitar:
  - "Como medida de gravidade; o código só identifica a falha"
status: rascunho
publico: false
fonte_ids:
  - nist_cve
fontes:
  - id: nist_cve
    tipo: artigo
    titulo: "NIST Glossary, CVE"
    link: https://csrc.nist.gov/glossary/term/cve
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - seguranca
---
# CVE
O código tem o ano e um número. Ele leva à descrição da falha e às versões afetadas.

## O que o código não diz
- **A gravidade:** para isso existe a pontuação [[tec_cvss|CVSS]].
- **A chance de ataque:** veja [[priorizacao_de_vulnerabilidades|Priorização de vulnerabilidades]].
- **Se o seu sistema é afetado:** ter o componente não quer dizer usar o trecho com a falha.

## Falhas sem código
Um defeito no código do próprio time normalmente não recebe um CVE. A ausência de código não é prova de segurança.

Relacionado: [[sast_dast_sca|SAST, DAST e SCA]] e [[sbom_provenance|SBOM]].
