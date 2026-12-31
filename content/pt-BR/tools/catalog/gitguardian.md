---
id: gitguardian
tipo: ferramenta
nome: GitGuardian
formasDeEntrega:
  - PLATAFORMA
empresa: "[[gitguardian_sas|GitGuardian SAS]]"
aliases:
  - GitGuardian
categorias:
  - "[[seguranca_codigo|Segurança de código]]"
  - "[[deteccao_de_segredos|Detecção de segredos vazados]]"
funcionalidades: []
casosDeUso:
  - "[[gestao_de_segredos_e_credenciais|Gestão de segredos e credenciais]]"
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
  - "[[resposta_a_incidentes|Resposta a incidentes]]"
modelos: []
modeloContratacao:
  - free
  - subscription
  - enterprise
plataformas:
  - web
  - cli
  - api
  - cloud
linguagens:
  - agnostica
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - seguranca
restricoes:
  - plano gratuito limitado a 25 desenvolvedores e 10 mil chamadas de API por mês
  - Growth e Enterprise sem preço público
dataVerificacao: 2026-11-23
tags:
  - ferramenta
  - seguranca
  - segredos
destaques:
  - casoDeUso: seguranca_de_codigo_e_dependencias
    variacao: sec-segredos-vazados
    nivel: qualidade-maxima
    criterio: não verificado
---
# GitGuardian
## Informações Básicas
- **Tipos:** PLATAFORMA
- **Empresa/Fabricante:** [[gitguardian_sas|GitGuardian SAS]]
- **Website:** https://www.gitguardian.com/
- **Categorias:** [[seguranca_codigo|Segurança de código]], [[senhas_segredos|Gerenciador de senhas e segredos]]
- **Modelo de contratação:** free, subscription, enterprise
- **Preço (USD):** Plano gratuito com até 25 desenvolvedores (página de preços lida em 2026-11-23); planos Growth e Enterprise sob consulta (não verificado)
- **Data de verificação:** 2026-11-23
- **Fonte do preço:** https://www.gitguardian.com/pricing
## Descrição
Plataforma de detecção e remediação de segredos em repositórios, CI/CD e contêineres, com monitoramento de segredos públicos e CLI ggshield para hooks de commit.
## Quando Utilizar
- Equipes que querem painel, fluxos de remediação e integração com [[slack|Slack]] e [[jira|Jira]].
- Times pequenos (até 25 devs) que cabem no plano gratuito.
### Quando NÃO utilizar
- Quando a varredura pontual em CI com ferramenta open source basta: [[trufflehog|TruffleHog]] atende.
## Compatibilidade e Plataformas
- **Plataformas:** web, cli, api, cloud
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** seguranca
## Restrições e Especificações
- plano gratuito limitado a 25 desenvolvedores e 10 mil chamadas de API por mês
- Growth e Enterprise sem preço público
## Alternativas
- [[trufflehog|TruffleHog]]
- [[gitleaks|Gitleaks]]
- [[github_advanced_security|GitHub Advanced Security]]
## Custo e Contratação
- Plano gratuito com até 25 desenvolvedores (página de preços lida em 2026-11-23); planos Growth e Enterprise sob consulta (não verificado)
- **Fonte:** https://www.gitguardian.com/pricing
## Documentação
- https://www.gitguardian.com/pricing
- https://docs.gitguardian.com/
## Relacionamentos
- **Empresa:** [[gitguardian_sas|GitGuardian SAS]]
- **Categorias:** [[seguranca_codigo|Segurança de código]], [[senhas_segredos|Gerenciador de senhas e segredos]]
- **Casos de uso:** [[gestao_de_segredos_e_credenciais|Gestão de segredos e credenciais]], [[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]], [[resposta_a_incidentes|Resposta a incidentes]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]

## Fundamentos que apoia
- [[secrets_management|Gestão de segredos]]
