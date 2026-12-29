---
id: incident_response
tipo: padrao
nome: Resposta a incidentes
descricao: Coordena detecção, contenção, erradicação, recuperação e aprendizado após um evento de segurança.
fonte_ids:
  - nist_csf
status: rascunho
publico: false
familia: distribuido-arquitetura
fontes:
  - id: nist_csf
    tipo: artigo
    titulo: NIST Cybersecurity Framework 2.0
    link: https://www.nist.gov/cyberframework
    status_revisao: revisada
    proxima_revisao: 2027-11-28
tradeoffs:
  - "Ganha: contenção mais rápida e papéis claros; paga: treino e escala mantidos em dia"
  - "Ganha: aprendizado registrado; paga: tempo do time depois do incidente"
sinais:
  compensa:
    - "O sistema tem usuários fora da empresa"
    - "No último incidente ninguém sabia quem decidia"
  nao_compensa:
    - "O plano seria escrito e nunca ensaiado"
dataVerificacao: 2026-11-28
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
notaCompleta:
  - "[[incident_response|Resposta a incidentes]]"
---
# Resposta a incidentes

Reduz duração e impacto de incidentes. Prepare contatos, evidências, decisões e recuperação testada. Resposta não substitui prevenção e deve preservar requisitos legais e privacidade.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.
