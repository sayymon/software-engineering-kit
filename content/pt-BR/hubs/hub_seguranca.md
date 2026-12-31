---
id: hub_seguranca
tipo: hub
nome: Mapa de Segurança
tags:
  - seguranca
  - mapa
  - engenharia
camada: fundamentals
ordem: 9
---
# Mapa de Segurança
## Descrição
Ponto de entrada de segurança do kit: cenários de ataque, fundamentos de defesa e categorias de ferramenta.
## Comece por aqui
- [[mapas_de_ataque_e_defesa|Mapas de ataque e defesa]]
## Cenários
- [[desserializacao|Desserialização e interpretação insegura]]
- [[prototype_pollution|Poluição de protótipo]]
- [[injection|Injeção]]
- [[broken_access_control|Falha de controle de acesso]]
- [[authentication_failure|Falha de autenticação]]
- [[ssrf|Server-Side Request Forgery]]
- [[xss|Cross-Site Scripting (XSS)]]
- [[supply_chain_compromise|Comprometimento de supply chain]]
- [[secrets_management|Gestão de segredos]]
- [[prompt_injection|Prompt injection]]
- [[webhook_forjado|Webhook forjado ou repetido]]
## Fundamentos de defesa
- [[aplicacoes_perifericas|Aplicações periféricas]]
- [[defense_in_depth|Defesa em profundidade]]
- [[zero_trust|Confiança zero]]
- [[fail_secure|Falhar fechado]]
- [[tokenizacao_pii|Tokenização de dados pessoais]]
- [[mitre_attack|MITRE ATT&CK]]
- [[sast_dast_sca|SAST, DAST e SCA]]
- [[sbom_provenance|SBOM e proveniência]]
- [[input_validation|Validação de entradas]]
- [[least_privilege|Menor privilégio]]
- [[secrets_management|Gestão de segredos]]
- [[cryptography_at_rest_transit|Criptografia em trânsito e repouso]]
- [[rate_limiting|Rate Limiting]]
- [[security_logging_monitoring|Logging e monitoramento de segurança]]
- [[security_testing|Testes de segurança]]
- [[dependency_supply_chain_security|Segurança de dependências e supply chain]]
- [[security_misconfiguration|Configuração insegura]]
- [[threat_modeling|Modelagem de ameaças]]
- [[incident_response|Resposta a incidentes]]
- [[rbac|RBAC]]
- [[abac|ABAC]]
- [[access_control_list|Access Control List (ACL)]]
## Referências OWASP
- [[owasp_top_10_2025|OWASP Top 10]]
- [[owasp_api_security_top_10_2023|OWASP API Security Top 10]]
- [[owasp_llm_top_10_2026|OWASP Top 10 for LLM Applications]]
- [[owasp_mobile_top_10_2024|OWASP Mobile Top 10]]
## Engenharia reversa
- [[engenharia_reversa|Engenharia reversa]]
- [[fazer_engenharia_reversa|Como fazer engenharia reversa]]
## Passo a passo
- [[auditar_cves_dependencias|Como auditar CVEs das dependências]]
## Categorias de ferramenta
- [[seguranca_ofensiva|Segurança ofensiva]]
- [[osint_recon|OSINT e reconhecimento]]
- [[web_scraping_proxies|Coleta web e proxies]]
- [[sca_resposta_cve|SCA e resposta a CVE]]
- [[labs_ctf|Laboratórios e CTF]]
- [[seguranca_nuvem|Segurança de nuvem]]
- [[seguranca_codigo|Análise estática de segurança (SAST)]]
- [[teste_dinamico_de_seguranca|Teste dinâmico de segurança (DAST)]]
- [[deteccao_de_segredos|Detecção de segredos vazados]]
- [[cadeia_de_suprimentos_sbom|Cadeia de suprimentos e SBOM]]
- [[varredura_de_infraestrutura|Varredura de infraestrutura como código]]
- [[deteccao_em_execucao|Detecção em execução]]
- [[firewall_de_aplicacao_web|Firewall de aplicação web]]
- [[engenharia_reversa_ferramentas|Engenharia reversa]]
- [[autenticacao_identidade|Autenticação e identidade]]
## Relacionamentos
- **Fluxo:** [[seguranca|Segurança]]
- **Estudo:** [[jornada_seguranca|Segurança do código à resposta]], [[competencia_seguranca|Segurança: meia-vida ~5 anos]]
- **Mapas:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]], [[hub_patterns|Mapa de Padrões de Engenharia]]
