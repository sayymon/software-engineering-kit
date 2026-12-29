---
id: priorizacao_de_vulnerabilidades
tipo: abordagem
nome: "Priorização de vulnerabilidades"
glossario: true
aliases:
  - "EPSS"
  - "KEV"
descricao: "Escolher quais falhas corrigir primeiro, juntando a gravidade, a chance de ataque e a exposição do sistema."
exemplo: "Entre 200 falhas, o time corrige primeiro as três que já são usadas em ataques e estão num serviço aberto na internet."
quando_usar:
  - "Quando há mais falhas do que tempo para corrigir"
  - "Quando a gravidade sozinha coloca quase tudo no topo"
quando_evitar:
  - "Para adiar para sempre as falhas de baixo; dê um prazo a cada faixa"
status: rascunho
publico: false
fonte_ids:
  - first_epss
  - cisa_kev
fontes:
  - id: first_epss
    tipo: artigo
    titulo: "Exploit Prediction Scoring System"
    link: https://www.first.org/epss/
    status_revisao: revisada
    proxima_revisao: 2027-12-29
  - id: cisa_kev
    tipo: artigo
    titulo: "Reducing the Significant Risk of Known Exploited Vulnerabilities"
    link: https://www.cisa.gov/known-exploited-vulnerabilities
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - seguranca
---
# Priorização de vulnerabilidades
## Os sinais
- **Gravidade (CVSS):** o estrago possível.
- **Probabilidade (EPSS):** uma estimativa, de 0 a 1, de a falha ser explorada nos próximos 30 dias.
- **Exploração confirmada (KEV):** um catálogo público de falhas que já foram usadas em ataques reais.
- **Exposição:** se o trecho com a falha é alcançável de fora.

## Uma ordem simples
1. Exploração confirmada e exposta: agora.
2. Probabilidade alta e exposta: nesta semana.
3. Gravidade alta sem exposição: no próximo ciclo.
4. O resto: com prazo definido.

Relacionado: [[cve|CVE]] e [[tec_cvss|CVSS]].
