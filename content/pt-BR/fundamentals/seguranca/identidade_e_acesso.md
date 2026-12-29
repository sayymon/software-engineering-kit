---
id: identidade_e_acesso
tipo: abordagem
nome: Identidade e acesso
descricao: Quem é o sujeito, como ele prova a identidade, o que pode fazer e como o acesso é revogado sem deixar credencial órfã.
exemplo: Uma conta de serviço recebe somente permissão de leitura na fila e é revogada quando o job é desativado.
quando_usar:
  - Ao desenhar login, autorização, integração entre serviços ou acesso de terceiro
  - Ao revisar permissão ampla, credencial compartilhada ou token de longa duração
  - Ao definir o ciclo de vida de conta, sessão e segredo
quando_evitar:
  - Como substituto de autorização por recurso no código
  - Para criar modelo próprio de identidade quando um padrão consolidado resolve
status: rascunho
publico: false
fonte_ids:
  - nist_800_63
  - owasp_asvs
fontes:
  - id: nist_800_63
    tipo: artigo
    titulo: NIST Special Publication 800-63, Digital Identity Guidelines
    link: https://pages.nist.gov/800-63-3/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - seguranca
  - identidade
---
# Identidade e acesso
Identidade responde quem é o sujeito; acesso responde o que ele pode fazer, sobre qual recurso e em qual contexto. Autenticação sem autorização só prova que alguém entrou; não diz se deveria.

## Sujeitos
- Pessoa: conta individual, com ciclo de admissão, mudança de papel e desligamento.
- Serviço: identidade própria por workload, não uma credencial compartilhada do time.
- Dispositivo: certificado ou chave que prova a máquina, não o usuário.
- Agente: identidade delegada, com escopo, prazo e trilha de auditoria.

## Autenticação
- Fator de conhecimento, posse e biometria; combine quando o risco exigir.
- Senha exige política de hash, bloqueio e recuperação segura.
- Chave de acesso e certificado reduzem phishing; ainda precisam de revogação.
- Sessão tem prazo, renovação, invalidação e proteção contra roubo.
- Federação e delegação transferem a prova para um provedor; o contrato e o escopo importam.

## Autorização
- Decida por ação e por recurso, não só por rota.
- [[rbac|RBAC]] serve para papéis estáveis; [[abac|ABAC]] para atributo e contexto; [[access_control_list|ACL]] para recurso específico.
- Política central ajuda consistência, mas a decisão precisa acontecer perto do dado.
- Negue por padrão; conceda exceção explícita e auditável.
- Separe quem solicita, quem aprova e quem executa quando o risco exigir.

## Serviço e segredo
- Identidade de workload evita segredo estático em arquivo.
- Autenticação mútua protege chamada entre serviços.
- [[secrets_management|Gestão de segredos]] cuida de armazenamento, rotação e revogação.
- Token de serviço tem escopo mínimo, prazo curto e dono.
- Aposentar conta, chave e permissão faz parte do fluxo, não é limpeza manual.

## Anti-padrões
- Credencial compartilhada por vários serviços.
- Token eterno para evitar trabalho de renovação.
- Autorização só no cliente.
- Papel que acumula permissão até virar superusuário.
- Verificação de tenant ausente na consulta.
- Log com token, senha ou dado pessoal.

Relacionado: [[zero_trust|Confiança zero]], [[least_privilege|Menor privilégio]], [[authentication_failure|Falha de autenticação]], [[broken_access_control|Falha de controle de acesso]] e [[security_logging_monitoring|Logging e monitoramento de segurança]].
