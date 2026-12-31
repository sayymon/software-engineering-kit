---
id: mapas_de_ataque_e_defesa
tipo: abordagem
nome: Mapas de ataque e defesa
descricao: Cenários de ataque a APIs, sites, dependências, chaves e webhooks, com o ponto em que cada defesa interrompe ou detecta.
exemplo: Ao revisar uma rota nova, o time abre o mapa de controle de acesso e confere cada etapa contra o código.
quando_usar:
  - Na modelagem de ameaças de uma funcionalidade ou integração.
  - Ao revisar código ou responder a um incidente de um desses cenários.
quando_evitar:
  - Como lista completa de riscos ou substituto de teste e revisão especializada.
status: rascunho
fonte_ids:
  - owasp_cheat_sheets
fontes:
  - id: owasp_cheat_sheets
    tipo: artigo
    titulo: OWASP Cheat Sheet Series
    link: https://cheatsheetseries.owasp.org/
    status_revisao: pendente
    proxima_revisao: 2027-11-29
dataVerificacao: 2026-11-29
tags:
  - seguranca
  - fundamentos
---
# Mapas de ataque e defesa
Cada mapa mostra as etapas do ataque em nível conceitual, a defesa de cada etapa, o fundamento relacionado e o que fica descoberto. Ferramentas e serviços aparecem em "Referenciado por", na página de cada fundamento. Combine várias camadas: nenhuma defesa isolada basta.

## APIs e sites
- [[broken_access_control|Falha de controle de acesso]]
- [[authentication_failure|Falha de autenticação]]
- [[injection|Injeção]]
- [[xss|Cross-Site Scripting (XSS)]]
- [[ssrf|Server-Side Request Forgery]]
- [[webhook_forjado|Webhook forjado ou repetido]]
## Dependências e chaves
- [[supply_chain_compromise|Comprometimento de supply chain]]
- [[secrets_management|Gestão de segredos]]
## Aplicações com modelos
- [[prompt_injection|Prompt injection]]

Relacionado: [[threat_modeling|Modelagem de ameaças]], [[owasp_api_security_top_10_2023|OWASP API Security Top 10]] e a demanda [[seguranca|Segurança]].
