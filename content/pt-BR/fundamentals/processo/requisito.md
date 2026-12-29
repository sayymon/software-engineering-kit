---
id: requisito
tipo: abordagem
nome: "Requisito"
glossario: true
aliases:
  - "requisito funcional"
  - "requisito não funcional"
descricao: "Uma condição que o sistema precisa cumprir: o que ele faz (funcional) ou como ele se comporta (não funcional)."
exemplo: "Permitir trocar a senha é um requisito funcional. Responder em menos de um segundo é um requisito não funcional."
quando_usar:
  - "Antes de construir, para combinar o que será entregue"
  - "Ao escrever testes que provem que o combinado foi cumprido"
quando_evitar:
  - "Para descrever a solução; o requisito diz o que é preciso, e não como fazer"
status: rascunho
publico: false
fonte_ids:
  - nist_requirement
fontes:
  - id: nist_requirement
    tipo: artigo
    titulo: "NIST Glossary, Requirement"
    link: https://csrc.nist.gov/glossary/term/requirement
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - processo
---
# Requisito
Um requisito traduz uma necessidade em algo que dá para verificar.

## Dois tipos
- **Funcional:** uma ação que o sistema oferece.
- **Não funcional:** uma qualidade, como segurança, velocidade, disponibilidade ou acessibilidade. Costuma ser esquecido até causar problema.

## Teste rápido
Se duas pessoas podem discordar sobre o requisito ter sido cumprido, ele ainda está vago. "Rápido" é vago. "Abre em até dois segundos numa rede móvel" é verificável.

Relacionado: [[tec_criterios_aceitacao|Critérios de aceitação]] e [[demanda_de_trabalho|Demanda]].
