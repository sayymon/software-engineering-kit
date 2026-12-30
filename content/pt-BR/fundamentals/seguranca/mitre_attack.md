---
id: mitre_attack
tipo: abordagem
nome: MITRE ATT&CK
descricao: Base de conhecimento de táticas e técnicas de adversários observadas em ataques reais.
exemplo: O time marca quais técnicas seus alertas detectam e enxerga as lacunas.
quando_usar:
- Para planejar detecção e resposta com um vocabulário comum.
- Para revisar a cobertura de controles.
quando_evitar:
- Como lista de conformidade a marcar por inteiro.
status: rascunho
fonte_ids:
- mitre_attack_site
fontes:
- id: mitre_attack_site
  tipo: artigo
  titulo: MITRE ATT&CK
  link: https://attack.mitre.org
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
dataVerificacao: '2026-11-30'
tags:
- seguranca
- fundamentos
---
# MITRE ATT&CK
## Estrutura
- **Tática:** o objetivo do adversário.
- **Técnica e subtécnica:** como ele o alcança.
- **Mitigação e detecção:** o que reduz ou revela a técnica.

## Como usar
Escolha as técnicas relevantes ao seu modelo de ameaças, ligue cada uma a um controle e a um sinal de detecção. Relacionado: [[threat_modeling|Modelagem de ameaças]] e [[security_logging_monitoring|Logging e monitoramento de segurança]].
