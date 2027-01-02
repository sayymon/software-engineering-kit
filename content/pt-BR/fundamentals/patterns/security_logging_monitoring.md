---
id: security_logging_monitoring
tipo: padrao
nome: Logging e monitoramento de segurança
descricao: Registra eventos relevantes, correlaciona sinais e gera alertas acionáveis.
exemplo: "Uma conta exporta 50 mil cadastros às 3 da manhã. O alerta chama quem está de plantão, que encerra a sessão em poucos minutos."
problema: "Sem registro e sem aviso, o ataque só é descoberto quando alguém de fora conta."
quando_usar:
  - "Há login, pagamento ou dado pessoal"
  - "Mais de uma pessoa tem acesso de administrador"
  - "Uma lei ou contrato pede evidência de acesso"
quando_evitar:
  - "Para criar alertas que ninguém vai atender: comece por poucos, com dono"
fonte_ids:
  - owasp_logging
status: publicado
familia: seguranca
fontes:
  - id: owasp_logging
    tipo: artigo
    titulo: OWASP Logging Cheat Sheet
    link: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
tradeoffs:
  - "Ganha: ataque percebido cedo e investigação possível; paga: volume guardado e cuidado com dado pessoal nos registros"
  - "Ganha: evidência para auditoria; paga: tempo do time para ajustar alertas"
sinais:
  compensa:
    - "Há login, pagamento ou acesso a dado pessoal"
    - "O último incidente foi avisado por alguém de fora"
  nao_compensa:
    - "Ninguém vai olhar os alertas: comece pelos poucos que pedem ação"
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Logging e monitoramento de segurança
<!-- padrao:gen -->

## A ideia
Câmera sem ninguém olhando só serve para ver depois como foi. Registrar é metade; a outra metade é **alguém ser avisado** e saber o que fazer.

```mermaid
flowchart TD
  E["300 logins com falha em 5 minutos"]:::base --> R["Registro"]:::base --> A{"Foge do normal?"}:::foco
  A -- "sim" --> P["Avisa uma pessoa, com o roteiro"]:::bom
  A -- "não" --> G["Só guarda"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## O que registrar primeiro
- Login: certo, com falha e recuperação de senha.
- Acesso **negado**.
- Mudança de permissão, de senha e de configuração.
- Exportação e exclusão em grande volume.

Em cada registro: quando, quem, o quê, em que recurso, de onde e com que resultado.

## O que nunca registrar
Senha, token, chave, número de cartão, conteúdo de documento. O registro costuma ser lido por mais gente do que o banco.

## Erros comuns
- Alertar sobre tudo. Em uma semana, ninguém olha mais.
- Guardar os registros só na máquina que pode ser invadida.
- Descobrir no incidente que o prazo de guarda era de sete dias.
- Gravar o texto da pessoa sem tratar. Ela pode forjar linhas.

## Para quem já tem experiência
- Todo alerta tem dono, roteiro e um teste que o dispara de propósito. Alerta nunca testado pode estar quebrado.
- Quem administra o sistema não deveria conseguir apagar os registros.
- Meça o tempo entre o fato e alguém agir. É ele que diminui o estrago.
- Alerte também sobre o **silêncio**: um serviço que parou de registrar.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
