---
id: secrets_management
tipo: padrao
nome: Gestão de segredos
descricao: Controla criação, armazenamento, distribuição, rotação e revogação de credenciais.
exemplo: "Uma chave é publicada por engano no repositório. O time a cancela em cinco minutos, porque a troca já estava ensaiada, e confere nos registros que ninguém a usou."
problema: "Senhas e chaves espalhadas por código, arquivos e mensagens vazam e são difíceis de trocar."
quando_usar:
  - "O sistema usa senha de banco, chave de API ou certificado"
  - "Mais de uma pessoa ou ambiente precisa do mesmo acesso"
quando_evitar:
  - "Quando a plataforma já oferece identidade própria para o serviço e nenhuma senha é necessária"
fonte_ids:
  - owasp_secrets
status: publicado
familia: seguranca
tradeoffs:
  - "Ganha: segredo fora do código e com troca rápida; paga: mais um serviço essencial para operar"
  - "Ganha: registro de quem leu cada segredo; paga: a aplicação depende dele para subir"
sinais:
  compensa:
    - "Senhas aparecem no repositório ou em mensagens"
    - "Trocar uma senha exige publicar vários sistemas"
  nao_compensa:
    - "Um só ambiente, com identidade gerenciada, já dispensa senhas"
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Gestão de segredos
<!-- padrao:gen -->

## A ideia
Senha de sistema não se cola no monitor nem no código. Ela fica num **cofre**, e cada programa pega a sua na hora de usar.

```mermaid
flowchart TD
  A["Aplicação sobe"]:::base --> I["Prova quem é"]:::foco --> C["O cofre entrega só o segredo dela"]:::bom --> R["E registra a entrega"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O ganho maior aparece no dia ruim: **trocar** a senha leva minutos, e dá para saber quem a leu.

## Vazou? Faça nesta ordem
1. **Cancele** e gere outro. Primeiro isso.
2. Veja nos registros se foi usado, e o que foi acessado.
3. Só depois limpe o código e o histórico.

## Erros comuns
- Apagar do repositório e achar que resolveu. Já foi copiado.
- Pôr a chave no código da página ou do aplicativo. Quem usa recebe junto.
- Usar o mesmo segredo em teste e em produção.
- Mostrar o segredo no registro do pipeline ou numa mensagem de erro.
- Nunca ter testado a troca. Descobre-se no incidente que ela derruba o sistema.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: uma chave vai para código, imagem, log ou frontend"]:::ataque
  A1["Ataque: a chave é publicada no repositório"]:::ataque
  A2["Ataque: alguém encontra e usa a chave"]:::ataque
  A3["Ataque: consome recursos ou acessa dados"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: cofre de segredos e variáveis em tempo de execução"):::defesa
  D0 -.-> A0
  D1("Defesa: varredura antes do commit e no push"):::defesa
  D1 -.-> A1
  D2("Defesa: chave com escopo mínimo, curta e separada por ambiente"):::defesa
  D2 -.-> A2
  D3("Defesa: alerta de uso e de custo, revogação e rotação"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

1. **Uma chave vai para código, imagem, log ou frontend.** Defesa: cofre de segredos e variáveis em tempo de execução.
2. **A chave é publicada no repositório.** Defesa: varredura antes do commit e no push. Veja [[security_testing|Testes de segurança]].
3. **Alguém encontra e usa a chave.** Defesa: chave com escopo mínimo, curta e separada por ambiente. Veja [[least_privilege|Menor privilégio]].
4. **Consome recursos ou acessa dados.** Defesa: alerta de uso e de custo, revogação e rotação. Veja [[security_logging_monitoring|Logging e monitoramento de segurança]] e [[incident_response|Resposta a incidentes]].

## O que a defesa não cobre
Apagar o commit não desfaz o vazamento: revogue a chave.

## Para quem já tem experiência
- O melhor segredo é o que não existe: use a identidade da própria plataforma no lugar de senha fixa.
- Para trocar sem parar, aceite o antigo e o novo ao mesmo tempo, por um prazo curto.
- O cofre fica no caminho de tudo. Planeje o que acontece se ele cair, e como entrar numa emergência.
- Um segredo por serviço. Compartilhado, ninguém descobre de onde vazou.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
