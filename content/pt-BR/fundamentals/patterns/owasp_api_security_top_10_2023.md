---
id: owasp_api_security_top_10_2023
tipo: padrao
nome: OWASP API Security Top 10
descricao: Os dez riscos mais críticos em APIs, na edição de 2023, com a defesa de cada um e por onde começar.
exemplo: "Ao criar a rota que devolve um pedido, o time lê a lista e escreve três testes: registro de outra pessoa, campo a mais e papel errado."
problema: "APIs expõem registros, campos e funções de forma direta, e as falhas mais comuns se repetem entre sistemas."
quando_usar:
  - "Ao criar ou revisar uma rota"
  - "Ao abrir uma API para parceiros ou para o público"
quando_evitar:
  - "Como prova de segurança: use uma lista de requisitos verificáveis"
tradeoffs:
  - "Ganha: dez perguntas curtas para revisar uma API; paga: cobre os riscos mais comuns, e não todos"
  - "Ganha: linguagem comum com times e parceiros; paga: cada item precisa virar um teste"
fonte_ids:
  - owasp_api_2023
  - owasp_api_2023_lista
status: publicado
familia: seguranca
fontes:
  - id: owasp_api_2023
    tipo: artigo
    titulo: OWASP API Security Top 10 (edição 2023)
    link: https://api-security.owasp.org/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: owasp_api_2023_lista
    tipo: guia
    titulo: "OWASP Top 10 API Security Risks 2023"
    link: https://api-security.owasp.org/editions/2023/en/0x11-t10/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:referencia_owasp
  - seguranca
padroes:
  - "[[threat_modeling|Modelagem de ameaças]]"
  - "[[security_testing|Testes de segurança]]"
  - "[[least_privilege|Menor privilégio]]"
---
# OWASP API Security Top 10
<!-- padrao:gen -->

## A ideia
Uma API não tem tela para esconder nada: quem chama vê os endereços, os campos e os números. Por isso, três dos dez itens, incluindo o primeiro, são sobre a mesma pergunta: **esta pessoa pode fazer isto?**

```mermaid
flowchart TD
  C["Chega uma chamada"]:::base --> O["Pode ver este registro?"]:::foco
  O --> F["Pode ver e mudar estes campos?"]:::foco
  F --> A["Pode usar esta função?"]:::foco
  A --> L["Está dentro do limite de uso?"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

É a lista da OWASP para APIs, na edição de **2023**. Serve para aprender e priorizar, e não como prova de que a API é segura.

## Os dez riscos
Os nomes em português são tradução do kit. O oficial está entre parênteses.

- **API1, autorização no registro** (Broken Object Level Authorization). Trocar o número e ver o dado de outro. Confira o dono em toda rota: [[broken_access_control|Falha de controle de acesso]].
- **API2, autenticação** (Broken Authentication). Token fraco, sem prazo ou sem limite de tentativas: [[authentication_failure|Falha de autenticação]].
- **API3, autorização nos campos** (Broken Object Property Level Authorization). Devolver campo demais ou aceitar campo que a pessoa não pode mudar. Liste os campos de cada rota.
- **API4, consumo sem limite** (Unrestricted Resource Consumption). Poucas chamadas geram conta ou queda: [[rate_limiting|Rate Limiting]].
- **API5, autorização na função** (Broken Function Level Authorization). A conta comum chama a rota de administração. Negue por padrão: [[rbac|RBAC]].
- **API6, abuso de um fluxo de negócio** (Unrestricted Access to Sensitive Business Flows). Um robô compra todos os ingressos, sem falha no código. Pense no abuso ao projetar: [[threat_modeling|Modelagem de ameaças]].
- **API7, requisição forjada do servidor** (Server Side Request Forgery). A API busca um endereço que alguém escolheu: [[ssrf|SSRF]].
- **API8, configuração insegura** (Security Misconfiguration): [[security_misconfiguration|Configuração insegura]].
- **API9, inventário** (Improper Inventory Management). A versão antiga continua no ar, esquecida. Tenha a lista das APIs, com dono e data de fim.
- **API10, confiança em APIs de terceiros** (Unsafe Consumption of APIs). Dado de parceiro também é dado de fora: [[input_validation|Validação de entradas]].

## Por onde começar
API1, API3 e API5, nessa ordem. Com duas contas e as suas próprias rotas, você testa as três numa tarde.

## Erros comuns
- Conferir só se a pessoa entrou, e não se aquele registro é dela.
- Devolver o objeto inteiro e deixar a tela esconder o que sobra.
- Achar que a porta de entrada das APIs confere tudo. Ela não sabe quem é dono do pedido 102.

## Para quem já tem experiência
- Gere da definição da API uma tabela de rota, papel e dono, e teste cada combinação.
- API6 não aparece em varredura. Converse com quem conhece o negócio.
- Procure rotas que recebem tráfego e não estão na definição.

Para tratar uma falha encontrada, siga a demanda [[seguranca|Segurança]], da triagem à divulgação responsável.

Veja também: [[owasp_top_10_2025|OWASP Top 10]], para a aplicação web, e [[owasp_mobile_top_10_2024|OWASP Mobile Top 10]], para o aplicativo.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
