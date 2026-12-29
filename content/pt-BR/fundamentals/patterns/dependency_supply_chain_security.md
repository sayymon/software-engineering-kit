---
id: dependency_supply_chain_security
tipo: padrao
nome: Segurança de dependências e supply chain
descricao: Governa dependências, artefatos, atualizações e integridade do processo de entrega.
fonte_ids:
  - nist_ssdf
status: rascunho
publico: false
familia: distribuido-arquitetura
tradeoffs:
  - "Ganha: vulnerabilidade de terceiro conhecida cedo; paga: fluxo contínuo de atualizações"
  - "Ganha: origem do pacote verificada; paga: build mais lento e exceções para administrar"
sinais:
  compensa:
    - "O sistema publica com pacotes de terceiros"
    - "Ninguém sabe responder se usa uma versão vulnerável"
  nao_compensa:
    - "Os alertas atuais já estão sem dono"
dataVerificacao: 2026-11-28
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
notaCompleta:
  - "[[dependency_supply_chain_security|Segurança de dependências e supply chain]]"
---
# Segurança de dependências e supply chain

Reduz risco de componentes vulneráveis ou adulterados. Mantenha inventário, revisão, verificação de integridade e resposta a vulnerabilidades. Ferramentas automatizadas geram sinais, não aprovação automática.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.
