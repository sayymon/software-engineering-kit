---
id: owasp_top_10_2025
tipo: padrao
nome: OWASP Top 10
glossario: true
descricao: Os dez grupos de risco mais críticos em aplicações web, na edição de 2025, com a defesa de cada um e por onde começar.
exemplo: Ao criar a rota que mostra um pedido, o time consulta a lista, vê que ela toca o controle de acesso e escreve um teste em que outra conta tenta abrir o mesmo pedido.
problema: As falhas de segurança mais comuns se repetem entre sistemas, e o time não sabe por quais começar.
quando_usar:
  - Ao aprender segurança de aplicações web e escolher o que estudar primeiro.
  - Ao revisar uma funcionalidade nova e perguntar quais riscos ela toca.
  - Ao combinar com o time uma linguagem comum para falar de falhas.
quando_evitar:
  - Como prova de que o sistema é seguro; para isso use um padrão de verificação com requisitos testáveis.
  - Como única referência para API, aplicativo móvel ou modelo de linguagem, que têm listas próprias.
tradeoffs:
  - "Ganha: um começo curto e conhecido pelo mercado; paga: cobre só os riscos mais comuns, não todos"
  - "Ganha: linguagem comum entre times; paga: cada item é amplo e precisa virar um teste concreto"
fonte_ids:
  - owasp_top10
status: revisado
familia: distribuido-arquitetura
dataVerificacao: 2027-01-01
tags:
  - categoria:referencia_owasp
  - seguranca
padroes:
  - "[[threat_modeling|Modelagem de ameaças]]"
  - "[[security_testing|Testes de segurança]]"
  - "[[least_privilege|Menor privilégio]]"
---
# OWASP Top 10
É a lista dos dez grupos de risco mais críticos em aplicações web, mantida pela OWASP com dados e a opinião da comunidade. Esta nota segue a edição de **2025**.

## O mínimo para começar
- É um **documento de conscientização**: serve para aprender e para priorizar. Passar por ela não prova que o sistema é seguro.
- Cada item é um **grupo de falhas**, e não uma falha só.
- Se você está começando, estude nesta ordem: **A01** (controle de acesso), **A05** (injeção) e **A07** (autenticação). São fáceis de reproduzir num projeto pequeno.
- Para verificar um sistema com rigor, use um padrão de verificação, com requisitos testáveis. O da própria OWASP se chama ASVS.

## Os dez riscos
| Código | Risco | Em uma frase | Por onde se defender |
|---|---|---|---|
| A01 | Quebra de controle de acesso (Broken Access Control) | A pessoa faz ou vê o que não deveria | Negar por padrão e conferir o dono do registro: [[least_privilege|Menor privilégio]] |
| A02 | Configuração insegura (Security Misconfiguration) | Senha padrão, recurso sobrando, erro detalhado na tela | Configuração repetível e [[security_testing|Testes de segurança]] |
| A03 | Falhas na cadeia de software (Software Supply Chain Failures) | O problema vem de dependência ou ferramenta de terceiros | [[dependency_supply_chain_security|Segurança de dependências e supply chain]] |
| A04 | Falhas criptográficas (Cryptographic Failures) | Dado sensível sem proteção ou com proteção fraca | [[cryptography_at_rest_transit|Criptografia em trânsito e repouso]] |
| A05 | Injeção (Injection) | O que a pessoa digitou vira comando | Consulta com parâmetro: [[injection|Injeção]]. A [[input_validation|validação de entradas]] ajuda, mas não basta |
| A06 | Projeto inseguro (Insecure Design) | A falha está na ideia, e não no código | [[threat_modeling|Modelagem de ameaças]] |
| A07 | Falhas de autenticação (Authentication Failures) | Alguém se passa por outra pessoa | Segundo fator, limite de tentativas e sessão bem encerrada: [[authentication_failure|Falha de autenticação]] |
| A08 | Falhas de integridade de software ou dados (Software or Data Integrity Failures) | Código ou dado aceito sem conferir a origem e a integridade | [[sbom_provenance|SBOM e proveniência]] |
| A09 | Falhas de registro e alerta (Security Logging and Alerting Failures) | O ataque acontece e ninguém percebe | [[security_logging_monitoring|Logging e monitoramento de segurança]] |
| A10 | Tratamento incorreto de condições excepcionais (Mishandling of Exceptional Conditions) | O erro deixa o sistema num estado perigoso | [[fail_secure|Falhar fechado]] e desfazer a transação inteira |

Os nomes em português são tradução do kit. O nome oficial é o que está entre parênteses.

## Como usar no time
1. Em cada funcionalidade nova, pergunte quais dos dez grupos ela toca.
2. Transforme a resposta em critério de aceite e em teste.
3. Ao achar uma falha, procure o mesmo padrão no resto do sistema.
4. Releia quando sair uma edição nova: os grupos mudam de posição, de nome e de alcance.

## Erros comuns
- Tratar a lista como checklist de conformidade e parar nela.
- Achar que a ordem vale para o seu sistema. Ela vem de dados gerais, e o seu risco pode ser outro.
- Corrigir injeção só filtrando caracteres.
- Testar a lista uma vez, antes do lançamento.

## Pratique
Num projeto seu, teste o A01: entre com uma conta, copie o endereço de um registro dela e abra com outra conta. Depois teste o A05: digite um apóstrofo numa busca. Erro de banco na tela é sinal de consulta montada com texto. Faça isso só em sistema seu ou com autorização.

Para tratar uma falha encontrada, siga a demanda [[seguranca|Segurança]], da triagem à divulgação responsável.

Veja também: [[owasp_api_security_top_10_2023|OWASP API Security Top 10]], para quem só oferece API, e [[owasp_llm_top_10_2026]], para quem usa modelos de linguagem.
