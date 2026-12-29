---
id: seguranca_por_design
tipo: abordagem
nome: Segurança por design
descricao: Decidir segurança junto com requisito, arquitetura e código, em vez de adicionar controle no fim e torcer para o teste pegar.
exemplo: Uma rota nova nasce com autorização por recurso, validação de entrada, limite de taxa e log de auditoria no mesmo desenho, não em um patch depois do incidente.
quando_usar:
  - Ao desenhar uma funcionalidade, integração, permissão ou fluxo de dado pessoal.
  - Ao revisar uma mudança que expõe interface, credencial ou dado sensível.
  - Ao definir o caminho de verificação e resposta antes de publicar.
quando_evitar:
  - Como substituto de teste, revisão especializada ou resposta a incidente.
  - Para tratar segurança como checklist único no fim do projeto.
status: rascunho
publico: false
fonte_ids:
  - nist_ssdf
  - owasp_asvs
  - saltzer_schroeder
fontes:
  - id: owasp_asvs
    tipo: artigo
    titulo: OWASP Application Security Verification Standard
    link: https://owasp.org/www-project-application-security-verification-standard/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: saltzer_schroeder
    tipo: artigo
    titulo: The Protection of Information in Computer Systems
    link: https://doi.org/10.1109/PROC.1975.9939
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - seguranca
---
# Segurança por design
Segurança por design é uma decisão de engenharia: quem pode fazer o quê, sobre qual dado, em qual contexto e com qual evidência. Ela começa no requisito e termina na resposta ao incidente, não em uma etapa separada.

## Princípios
- Menor privilégio: cada identidade recebe o mínimo para a tarefa.
- Defesa em profundidade: nenhum controle isolado é a única barreira.
- Falhar fechado: erro de autorização, validação ou criptografia nega acesso.
- Mediação completa: toda operação relevante passa por verificação.
- Superfície mínima: menos endpoints, portas, permissões e dados expostos.
- Padrão seguro: a configuração inicial já é a mais restritiva.
- Não confiar na entrada: cliente, integração e ferramenta externa são não confiáveis.
- Economia de mecanismo: menos mecanismos, menos caminhos para errar.

## Modelagem de ameaças
1. Liste ativos: dado, credencial, dinheiro, reputação e disponibilidade.
2. Desenhe fronteiras: internet, parceiro, rede interna, operador e modelo.
3. Identifique adversários e o que eles ganham em cada etapa.
4. Para cada ameaça, registre o controle, o que ele não cobre e como detectar.
5. Refaça quando o desenho, o dado ou a exposição mudar.

## Identidade e autorização
- Autenticação prova quem é; autorização decide o que pode.
- Sessão, token e credencial de serviço têm ciclo de vida, escopo e revogação.
- Autorize por recurso e por ação, não só por rota.
- Delegação e integração de terceiro exigem escopo mínimo e auditoria.
- Segredo não vai no código, no log nem no repositório; use [[secrets_management|Gestão de segredos]].

## Dados
- Classifique antes de armazenar; minimização reduz impacto.
- Criptografe em trânsito e em repouso; chave e rotação fazem parte do desenho.
- Tokenize ou mascare dado pessoal quando o valor original não é necessário.
- Retenção e descarte explícitos evitam acúmulo sem dono.
- Log de auditoria registra quem fez o quê, sem vazar o conteúdo sensível.

## Cadeia de suprimentos
- Toda dependência é código de terceiro com licença, atualização e vulnerabilidade.
- SBOM e proveniência tornam a composição rastreável.
- Atualização automatizada e varredura contínua reduzem janela de exposição.
- Dependência abandonada é risco mesmo sem CVE publicada.

## Ciclo de vida
- Requisito: abuso, privacidade, autorização e limite de taxa entram no critério de aceite.
- Desenho: modelo de ameaças e decisão de arquitetura registrada.
- Código: revisão, análise estática e teste de autorização.
- Verificação: teste dinâmico, análise de composição e teste de penetração autorizado.
- Operação: alerta, runbook, resposta e aprendizado.

## Verificação
- [[security_testing|Testes de segurança]] cobrem o comportamento esperado e o abuso.
- [[sast_dast_sca|SAST, DAST e SCA]] olham código, execução e dependência.
- [[sbom_provenance|SBOM e proveniência]] respondem o que compõe a entrega.
- [[threat_modeling|Modelagem de ameaças]] conecta ativo, ameaça e controle.
- [[aplicacoes_perifericas|Aplicações periféricas]] lembram que a superfície cresce fora do core.

## Sinais de alerta
- Segurança tratada como tarefa do fim do ciclo.
- Permissão ampla para resolver um caso pontual.
- Validação apenas no cliente.
- Segredo em variável de ambiente sem rotação.
- Log com dado pessoal ou token.
- Exceção de segurança sem dono e sem prazo.

Relacionado: [[threat_modeling|Modelagem de ameaças]], [[defense_in_depth|Defesa em profundidade]], [[least_privilege|Menor privilégio]], [[zero_trust|Confiança zero]], [[fail_secure|Falhar fechado]] e [[incident_response|Resposta a incidentes]].
