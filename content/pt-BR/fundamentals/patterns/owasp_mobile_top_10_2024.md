---
id: owasp_mobile_top_10_2024
tipo: padrao
nome: OWASP Mobile Top 10
descricao: Os dez riscos mais críticos em aplicativos móveis, na edição de 2024, com a defesa de cada um e por onde começar.
exemplo: "Antes de publicar, o time abre o pacote do próprio aplicativo, acha uma chave de serviço gravada nele e a move para o servidor."
problema: "O aplicativo é entregue inteiro a quem o instala, e as equipes o tratam como se fosse um lugar protegido."
quando_usar:
  - "Ao planejar o que o aplicativo guarda e transmite"
  - "Antes de publicar uma versão nova"
quando_evitar:
  - "Para o site ou para a API, que têm listas próprias"
tradeoffs:
  - "Ganha: dez perguntas próprias de aplicativo móvel; paga: cobre os riscos mais comuns, e não todos"
  - "Ganha: ajuda a decidir o que fica no servidor; paga: cada item precisa virar um teste"
fonte_ids:
  - owasp_mobile_2024
  - owasp_mobile_2024_lista
status: publicado
familia: seguranca
fontes:
  - id: owasp_mobile_2024_lista
    tipo: guia
    titulo: "OWASP Mobile Top 10 2024, lista de riscos"
    link: https://owasp.github.io/www-project-mobile-top-10/2023-risks/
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
# OWASP Mobile Top 10
<!-- padrao:gen -->

## A ideia
O aplicativo roda no aparelho **de outra pessoa**. Ela pode abrir, copiar, alterar e observar tudo o que ele faz. O que precisa ser segredo ou regra fica no servidor.

```mermaid
flowchart TD
  A["Aplicativo no celular"]:::base --> D["O que ele guarda"]:::foco
  A --> R["O que ele transmite"]:::foco
  A --> C["O que vem dentro dele"]:::foco
  D --> S["O servidor confere tudo de novo"]:::bom
  R --> S
  C --> S
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

É a lista da OWASP para aplicativos móveis, na edição de **2024**. Serve para aprender e priorizar, e não como prova de que o aplicativo é seguro.

## Os dez riscos
Os nomes em português são tradução do kit. O oficial está entre parênteses.

- **M1, uso errado de credenciais** (Improper Credential Usage). Chave gravada no aplicativo: [[secrets_management|Gestão de segredos]].
- **M2, cadeia de suprimentos** (Inadequate Supply Chain Security). Componente de terceiros com problema: [[dependency_supply_chain_security|Segurança de dependências]].
- **M3, autenticação e autorização** (Insecure Authentication/Authorization). O aplicativo decide o que só o servidor deveria decidir: [[broken_access_control|Falha de controle de acesso]].
- **M4, validação de entrada e saída** (Insufficient Input/Output Validation). Link que abre o aplicativo com dados maliciosos: [[input_validation|Validação de entradas]].
- **M5, comunicação** (Insecure Communication). Conexão sem cifra ou sem conferir o certificado: [[cryptography_at_rest_transit|Criptografia em trânsito]].
- **M6, privacidade** (Inadequate Privacy Controls). Coletar mais do que precisa: [[privacidade_no_ciclo_de_vida_do_dado|Privacidade no ciclo de vida do dado]].
- **M7, proteção do programa** (Insufficient Binary Protections). Alguém altera e redistribui o aplicativo. Dificulte, mas não dependa disso.
- **M8, configuração insegura** (Security Misconfiguration). Depuração ligada, tela exposta a outros aplicativos: [[security_misconfiguration|Configuração insegura]].
- **M9, armazenamento** (Insecure Data Storage). Dado sensível gravado sem proteção: [[insecure_mobile_storage|Armazenamento móvel inseguro]].
- **M10, criptografia fraca** (Insufficient Cryptography). Algoritmo antigo ou chave junto do dado: [[cryptography_at_rest_transit|Criptografia em repouso]].

## Por onde começar
M1, M9 e M5. Abra o pacote do seu aplicativo e procure chaves; veja o que ele grava; tente observar a rede dele. Faça isso só em aplicativo seu ou com autorização.

## Erros comuns
- Esconder uma regra no aplicativo e não repetir no servidor.
- Achar que embaralhar o código protege um segredo.
- Testar só a versão nova. Muita gente usa a de um ano atrás.

## Para quem já tem experiência
- Tenha como exigir uma versão mínima. É o seu único jeito de retirar uma falha de circulação.
- Detectar aparelho alterado é um sinal para o servidor, e não um controle de acesso.
- Prender o certificado no aplicativo protege, e também pode deixar todos sem acesso na troca. Planeje a troca antes.

Para tratar uma falha encontrada, siga a demanda [[seguranca|Segurança]], da triagem à divulgação responsável.

Veja também: [[owasp_api_security_top_10_2023|OWASP API Security Top 10]], para o servidor que atende o aplicativo.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
