---
id: authentication_failure
tipo: padrao
nome: Falha de autenticação
descricao: Controles de identidade permitem acesso indevido ou não resistem ao ciclo de vida da credencial.
exemplo: "Alguém usa uma lista de senhas vazadas de uma loja para tentar entrar num banco. Quem repetiu a senha perde a conta, a menos que haja segundo fator."
problema: "Senhas vazam, se repetem entre sites e são testadas em massa por programas."
quando_usar:
  - "O sistema tem login próprio ou recuperação de senha"
  - "Há muitas tentativas de login com falha em pouco tempo"
  - "A sessão dura semanas ou continua válida depois de sair"
quando_evitar:
  - "A pessoa entrou com a própria conta e viu o que não devia: isso é falha de controle de acesso"
tradeoffs:
  - "Ganha: conta protegida mesmo com a senha vazada; paga: um passo a mais no login e suporte a quem perde o segundo fator"
  - "Ganha: sessão curta limita o roubo; paga: a pessoa entra mais vezes"
fonte_ids:
  - owasp_authn
  - owasp_top10
status: publicado
familia: seguranca
fontes:
  - id: owasp_authn
    tipo: artigo
    titulo: "OWASP Authentication"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
  - "[[owasp_top_10_2025|OWASP Top 10]]"
---
# Falha de autenticação
<!-- padrao:gen -->

## A ideia
O sistema acredita que você é outra pessoa. Quase sempre começa com uma senha que já vazou em outro lugar.

```mermaid
flowchart TD
  V["Senha vazada em outro site"]:::ruim --> L{"O login pede só a senha?"}:::foco
  L -- "sim" --> E["Entra como se fosse a pessoa"]:::ruim
  L -- "não, pede um segundo fator" --> B["Barrado, e a pessoa é avisada"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

**Autenticação** responde "quem é você?". **Autorização** responde "você pode fazer isto?". Acertar uma não resolve a outra.

## Se você está começando
Não escreva o seu próprio login. Use o do seu framework ou um serviço de identidade, ligue o segundo fator e deixe o gerenciador de senhas colar no campo.

## Erros comuns
- Obrigar a trocar a senha todo mês. As pessoas criam variações fáceis. Troque quando houver sinal de vazamento.
- Responder "este e-mail não existe". Isso conta quem tem conta. Use a mesma mensagem para tudo.
- Bloquear a conta para sempre depois de algumas tentativas. Qualquer um tranca a conta dos outros.
- "Sair" que só apaga a sessão no navegador. Encerre também no servidor.
- Caprichar no login e deixar a recuperação de senha fraca. Quem ataca entra pela porta mais fácil.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: obtém credenciais vazadas ou tenta senhas em massa"]:::ataque
  A1["Ataque: dispara muitas tentativas de login"]:::ataque
  A2["Ataque: rouba ou forja token ou sessão"]:::ataque
  A3["Ataque: mantém o acesso"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: MFA e bloqueio de senhas conhecidas"):::defesa
  D0 -.-> A0
  D1("Defesa: limite por conta e por origem, com atraso"):::defesa
  D1 -.-> A1
  D2("Defesa: validar assinatura, algoritmo, emissor, audiência e expiração"):::defesa
  D2 -.-> A2
  D3("Defesa: expiração curta, revogação e alerta de uso anômalo"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

1. **Obtém credenciais vazadas ou tenta senhas em massa.** Defesa: MFA e bloqueio de senhas conhecidas.
2. **Dispara muitas tentativas de login.** Defesa: limite por conta e por origem, com atraso. Veja [[rate_limiting|Rate Limiting]].
3. **Rouba ou forja token ou sessão.** Defesa: validar assinatura, algoritmo, emissor, audiência e expiração. Veja [[cryptography_at_rest_transit|Criptografia em trânsito e repouso]].
4. **Mantém o acesso.** Defesa: expiração curta, revogação e alerta de uso anômalo. Veja [[security_logging_monitoring|Logging e monitoramento de segurança]].

## O que a defesa não cobre
MFA não protege uma sessão já roubada.

## Para quem já tem experiência
- Conte as falhas por conta, e não só por endereço de origem. Quem ataca distribui as tentativas entre muitos endereços.
- Tamanho vale mais que símbolo obrigatório. A orientação atual pede pelo menos 15 caracteres quando a senha é o único fator, e recusa as que já vazaram.
- Prefira um segundo fator que resista a site falso, como as chaves de acesso. Código por mensagem pode ser repassado.
- Peça a autenticação de novo antes de ação sensível, como trocar o e-mail.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
