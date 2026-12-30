---
id: trojan
tipo: padrao
nome: Trojan
descricao: Malware que se apresenta como software ou conteúdo legítimo para obter execução ou acesso.
fonte_ids:
  - nist_trojan_horse
status: rascunho
familia: distribuido-arquitetura
fontes:
  - id: nist_trojan_horse
    tipo: artigo
    titulo: NIST CSRC Trojan horse
    link: https://csrc.nist.gov/glossary/term/trojan_horse
    status_revisao: revisada
    proxima_revisao: 2027-11-28
dataVerificacao: 2026-11-28
tags:
  - categoria:malware
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
notaCompleta:
  - "[[trojan|Trojan]]"
---
# Trojan

A confiança no instalador ou arquivo é abusada. Use origem confiável, verificação de integridade, menor privilégio, allowlisting quando adequado e telemetria. Antivírus isolado não elimina risco.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.
