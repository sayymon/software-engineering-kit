---
id: requisito
tipo: abordagem
nome: "Requisito"
glossario: true
descricao: "Uma condição que o sistema precisa cumprir: o que ele faz (funcional) ou como ele se comporta (não funcional)."
exemplo: "Permitir trocar a senha é um requisito funcional. Responder em menos de um segundo é um requisito não funcional."
quando_usar:
  - "Antes de construir, para combinar o que será entregue"
  - "Ao escrever testes que provem que o combinado foi cumprido"
quando_evitar:
  - "Para descrever a solução; o requisito diz o que é preciso, e não como fazer"
status: publicado
fonte_ids:
  - nist_requirement
  - wiki_nao_funcional
fontes:
  - id: nist_requirement
    tipo: artigo
    titulo: "NIST Glossary, Requirement"
    link: https://csrc.nist.gov/glossary/term/requirement
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: wiki_nao_funcional
    tipo: artigo
    titulo: "Non-functional requirement (Wikipedia)"
    link: https://en.wikipedia.org/wiki/Non-functional_requirement
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Requisito

## A ideia
Traduz uma necessidade em algo que dá para **conferir**. Ou o sistema cumpre, ou não cumpre.

```mermaid
flowchart TD
  N["Necessidade: a página demora"]:::base --> V["Vago: precisa ser rápida"]:::ruim
  N --> R["Requisito: abre em até 2 segundos numa rede móvel"]:::foco
  R --> T["Um teste responde sim ou não"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O funcional diz o que o sistema **faz**. O não funcional diz como ele **é**.

## Dois tipos
- **[[tec_requisitos_funcionais|Funcional]]:** uma ação que o sistema oferece.
- **[[tec_requisitos_n_o_funcionais|Não funcional]]:** uma qualidade, como segurança, velocidade, disponibilidade ou acessibilidade. Costuma ser esquecido até causar problema.

## Teste rápido
Se duas pessoas podem discordar sobre o requisito ter sido cumprido, ele ainda está vago. "Rápido" é vago. "Abre em até dois segundos numa rede móvel" é verificável.

## Para quem já tem experiência
- Os não funcionais decidem a arquitetura. Descobertos no fim, custam uma reescrita.
- Escreva o número, a condição e como medir: "95 de cada 100 buscas em até 2 segundos, com mil pessoas ao mesmo tempo".
- Guarde de onde veio. Sem a origem, ninguém tem coragem de retirar um requisito velho.
- Requisitos brigam entre si. Registre qual ganha quando não dá para cumprir os dois.

## Próximo passo
Hora de escrever como conferir? Veja [[tec_criterios_aceitacao|Critérios de aceitação]].

Relacionado: [[tec_criterios_aceitacao|Critérios de aceitação]] e [[demanda_de_trabalho|Demanda]].
