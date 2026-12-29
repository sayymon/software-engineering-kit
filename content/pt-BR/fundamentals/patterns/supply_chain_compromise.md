---
id: supply_chain_compromise
tipo: padrao
nome: Comprometimento de supply chain
descricao: Dependência, ferramenta ou artefato confiável introduz comportamento vulnerável ou malicioso.
fonte_ids:
  - owasp_vdm
  - nist_ssdf
status: rascunho
publico: false
familia: distribuido-arquitetura
fontes:
  - id: owasp_vdm
    tipo: artigo
    titulo: "OWASP Vulnerable Dependency Management"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html
    status_revisao: pendente
    proxima_revisao: 2027-11-29
dataVerificacao: 2026-11-28
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
  - "[[owasp_top_10_2025|OWASP Top 10]]"
  - "[[owasp_llm_top_10_2026|OWASP Top 10 for LLM Applications]]"
  - "[[owasp_mobile_top_10_2024|OWASP Mobile Top 10]]"
notaCompleta:
  - "[[supply_chain_compromise|Comprometimento de supply chain]]"
---
# Comprometimento de supply chain

Use inventário, revisão de origem, integridade, isolamento de build e resposta a vulnerabilidades. Assinatura ajuda a verificar origem, mas não prova que o conteúdo é seguro.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: publica pacote malicioso ou uma falha crítica é divulgada numa dependência"]:::ataque
  A1["Ataque: o build baixa a versão comprometida"]:::ataque
  A2["Ataque: script de instalação ou código roda no build"]:::ataque
  A3["Ataque: o artefato vulnerável chega à produção"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: inventário (SBOM) e alerta de vulnerabilidade"):::defesa
  D0 -.-> A0
  D1("Defesa: versões travadas, lockfile e registro confiável"):::defesa
  D1 -.-> A1
  D2("Defesa: build isolado e sem segredos desnecessários"):::defesa
  D2 -.-> A2
  D3("Defesa: portão no pipeline e atualização priorizada por severidade e explorabilidade"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

| Etapa do ataque | Defesa | Fundamento |
| --- | --- | --- |
| 1. publica pacote malicioso ou uma falha crítica é divulgada numa dependência | inventário (SBOM) e alerta de vulnerabilidade | [[dependency_supply_chain_security|Segurança de dependências e supply chain]] |
| 2. o build baixa a versão comprometida | versões travadas, lockfile e registro confiável | [[dependency_supply_chain_security|Segurança de dependências e supply chain]] |
| 3. script de instalação ou código roda no build | build isolado e sem segredos desnecessários | [[least_privilege|Menor privilégio]], [[secrets_management|Gestão de segredos]] |
| 4. o artefato vulnerável chega à produção | portão no pipeline e atualização priorizada por severidade e explorabilidade | [[security_testing|Testes de segurança]] |

## O que a defesa não cobre
Scanner só conhece o que já foi publicado: pacote malicioso novo passa.
