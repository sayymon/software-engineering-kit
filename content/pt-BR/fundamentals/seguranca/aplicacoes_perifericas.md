---
id: aplicacoes_perifericas
tipo: abordagem
nome: Aplicações periféricas
descricao: Software criado fora do time core e da matriz tecnológica para atender uma necessidade funcional, sem os fundamentos, o reuso e a integração segura do sistema principal.
exemplo: Uma planilha com macros, um formulário publicado por qualquer pessoa e um painel interno passam a guardar dados do cliente e a chamar a API do produto sem contrato, sem dono e sem monitoramento.
quando_usar:
  - Ao inventariar sombra de TI e decidir o que integrar, encapsular, substituir ou descomissionar.
  - Antes de conceder credencial, rede ou dado do core a uma aplicação criada fora do time de engenharia.
  - Na modelagem de ameaças de integrações, automações e relatórios feitos por áreas de negócio.
quando_evitar:
  - Como justificativa para proibir toda autonomia local; o objetivo é dar caminho seguro, não bloquear a necessidade.
  - Como substituto de teste de penetração autorizado, revisão de código ou avaliação de fornecedor.
status: rascunho
publico: false
fonte_ids:
  - owasp_asvs
  - nist_ssdf
fontes:
  - id: owasp_asvs
    tipo: artigo
    titulo: OWASP Application Security Verification Standard
    link: https://owasp.org/www-project-application-security-verification-standard/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - seguranca
  - fundamentos
---
# Aplicações periféricas
Aplicação periférica é o software que nasce fora do time core, muitas vezes fora da matriz tecnológica aprovada, para resolver uma necessidade funcional com urgência. Ela costuma funcionar, mas não passa pelos mesmos fundamentos, revisões e contratos do sistema principal.

## Por que aparece
- Autonomia da área para resolver um problema sem esperar a fila de engenharia.
- Ferramenta gratuita ou de baixo custo que promete o resultado sem projeto.
- Integração feita por tentativa, com credencial pessoal e sem contrato.
- Falta de caminho aprovado para a necessidade legítima.

## Por que vira vetor
- Não reusa autenticação, autorização, auditoria nem biblioteca do core.
- Não tem dono, runbook, SLO ou ciclo de atualização.
- Guarda cópia de dado sensível e amplia a superfície de exposição.
- Integra por credencial ampla, sem limite de taxa, idempotência ou validação de entrada.
- Não aparece no inventário, no SBOM nem no monitoramento.
- Um invasor a usa como degrau: ganha uma credencial fraca e escala para o sistema principal.

## Critérios de avaliação
| Eixo | Pergunta que responde | Evidência mínima |
|---|---|---|
| Inventário e dono | Quem mantém, onde roda e quem responde por ela | Registro com dono, propósito e data de revisão |
| Superfície e exposição | Quais endpoints, uploads e integrações ficam acessíveis | Lista de entradas e saídas, com autenticação exigida |
| Identidade e autorização | Como autentica, como autoriza e se usa a identidade do core | Conta de serviço própria, escopo mínimo e SSO quando houver |
| Isolamento e rede | Qual o alcance lateral e o que ela pode acessar | Segmentação, egress restrito e sem credencial compartilhada |
| Dados e retenção | Que dado entra, onde fica e quando sai | Classificação, minimização, retenção e descarte |
| Cadeia de suprimentos | De onde vêm as dependências e como são atualizadas | SBOM, varredura de CVE e licença compatível |
| Integração com o core | Como conversa com o sistema principal e o que acontece na falha | Contrato versionado, limite de taxa, idempotência e falha segura |
| Observabilidade e resposta | Como é monitorada, alertada e desligada | Logs, alerta, runbook e plano de descomissionamento |

## Como decidir
1. Inventarie e classifique pelo dado que a aplicação toca.
2. Escolha um caminho: integrar ao core, encapsular atrás de um serviço aprovado, substituir por ferramenta da matriz ou descomissionar.
3. Exija dono, credencial própria e limite de alcance antes de liberar acesso.
4. Teste a integração com autorização e escopo definidos.
5. Registre a decisão e a data da próxima revisão.

## Sinais de alerta
- Credencial pessoal em automação ou planilha.
- Cópia de base de produção em ambiente sem controle.
- Endpoint público que chama o core sem autenticação forte.
- Aplicação sem dono, sem log e sem atualização.
- Integração que ignora limite de taxa, idempotência ou validação de entrada.

Relacionado: [[threat_modeling|Modelagem de ameaças]], [[defense_in_depth|Defesa em profundidade]], [[least_privilege|Menor privilégio]], [[zero_trust|Confiança zero]], [[secrets_management|Gestão de segredos]], [[dependency_supply_chain_security|Segurança de dependências e supply chain]], [[security_logging_monitoring|Logging e monitoramento de segurança]] e [[incident_response|Resposta a incidentes]]. Para o teste autorizado, veja [[security_testing|Testes de segurança]] e [[sast_dast_sca|SAST, DAST e SCA]].
