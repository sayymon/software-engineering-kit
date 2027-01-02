---
id: zero_trust
tipo: padrao
nome: Confiança zero
descricao: 'Nenhum acesso é confiável pela posição na rede: cada requisição é autenticada, autorizada e registrada.'
exemplo: "Ana abre o sistema financeiro do escritório. Mesmo na rede da empresa, ele confere a identidade, o segundo fator e o aparelho antes de liberar."
problema: "Quem entra na rede interna costuma alcançar quase tudo, e cada vez mais gente trabalha fora dela."
quando_usar:
  - "Pessoas acessam de casa, de fora ou de aparelhos próprios"
  - "Os sistemas estão espalhados entre nuvens e fornecedores"
quando_evitar:
  - "Antes de ter identidade central e segundo fator: comece por eles"
fonte_ids:
  - nist_zero_trust
  - owasp_zero_trust
status: publicado
familia: seguranca
fontes:
  - id: nist_zero_trust
    tipo: artigo
    titulo: NIST SP 800-207 Zero Trust Architecture
    link: https://csrc.nist.gov/pubs/sp/800/207/final
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: owasp_zero_trust
    tipo: guia
    titulo: "OWASP Zero Trust Architecture Cheat Sheet"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Zero_Trust_Architecture_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
tradeoffs:
  - "Ganha: estar na rede interna deixa de dar acesso; paga: identidade e verificação em toda chamada"
  - "Ganha: trabalho remoto e nuvem seguem a mesma regra; paga: migração longa e sistemas antigos sem suporte"
sinais:
  compensa:
    - "Pessoas e serviços acessam de fora da rede da empresa"
    - "Um invasor na rede interna alcançaria quase tudo"
  nao_compensa:
    - "Ainda não há identidade central nem segundo fator"
    - "Não existe inventário dos sistemas e de quem os usa"
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - '[[least_privilege|Menor privilégio]]'
  - '[[authentication_failure|Falha de autenticação]]'
  - '[[security_logging_monitoring|Logging e monitoramento de segurança]]'
---
# Confiança zero
<!-- padrao:gen -->

## A ideia
No modelo antigo, quem passa da portaria anda pelo prédio todo. Aqui, **cada porta confere o crachá**, mesmo de quem já está dentro.

```mermaid
flowchart TD
  P["Pedido de acesso, de dentro ou de fora"]:::base --> Q{"Quem é, com que aparelho, para quê?"}:::foco
  Q -- "confere" --> A["Abre só este recurso, por esta sessão"]:::bom
  Q -- "não confere" --> N["Nega e registra"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Estar na rede da empresa deixa de valer como prova.

## Não é um produto
É um jeito de desenhar o acesso. Nenhuma compra entrega isso pronto, e a mudança é por partes.

## Por onde começar
1. Uma identidade central, com segundo fator para todos.
2. Uma lista dos sistemas e de quem os usa.
3. Um sistema importante por vez: ponha a conferência na frente dele e só depois retire o acesso pela rede.

## Erros comuns
- Trocar o nome da rede privada e seguir confiando em quem entra nela.
- Conferir as pessoas e deixar os serviços conversarem sem identidade.
- Pedir o segundo fator a cada clique. As pessoas passam a aceitar sem olhar.
- Esquecer o sistema antigo que não sabe conferir identidade.

## Para quem já tem experiência
- O serviço que decide os acessos vira essencial. Planeje a queda dele. Veja [[fail_secure|Falhar fechado]].
- Use o estado do aparelho como sinal, e não como verdade absoluta.
- Entre serviços, identidade curta e automática no lugar de senha fixa.
- Meça quantos acessos ainda dependem só de estar na rede. É esse número que precisa cair.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
