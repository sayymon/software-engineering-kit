---
id: rootkit
tipo: padrao
nome: Rootkit
descricao: Conjunto de componentes que busca ocultar presença ou manter acesso privilegiado.
fonte_ids:
  - nist_rootkit
status: rascunho
familia: distribuido-arquitetura
fontes:
  - id: nist_rootkit
    tipo: artigo
    titulo: NIST CSRC Rootkit
    link: https://csrc.nist.gov/glossary/term/rootkit
    status_revisao: revisada
    proxima_revisao: 2027-11-28
dataVerificacao: 2026-11-28
tags:
  - categoria:malware
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
notaCompleta:
  - "[[rootkit|Rootkit]]"
---
# Rootkit

Pode reduzir a confiabilidade da observação no sistema comprometido. Use inicialização e integridade verificáveis, telemetria fora do host quando possível e recuperação por imagem confiável. Evite depender apenas de sinais locais.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.
