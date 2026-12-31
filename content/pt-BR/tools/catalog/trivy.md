---
id: trivy
tipo: ferramenta
nome: Trivy
formasDeEntrega:
  - UTILITARIO
empresa: "[[aqua_security_software_ltd|Aqua Security Software Ltd]]"
aliases:
  - Trivy
website: https://trivy.dev
categorias:
  - "[[sca_resposta_cve|SCA e resposta a CVE]]"
  - "[[varredura_de_infraestrutura|Varredura de infraestrutura como código]]"
  - "[[deteccao_de_segredos|Detecção de segredos vazados]]"
  - "[[cadeia_de_suprimentos_sbom|Cadeia de suprimentos e SBOM]]"
funcionalidades: []
casosDeUso:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
  - "[[gestao_de_segredos_e_credenciais|Gestão de segredos e credenciais]]"
  - "[[revisao_de_codigo|Revisão de código]]"
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - cli
  - web
linguagens:
  - agnostica
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
restricoes:
  - sem restrições relevantes registradas
dataVerificacao: 2026-11-27
licenca:
  - Apache-2.0
tags:
  - ferramenta
  - seguranca-codigo
destaques:
  - categoria: sca_resposta_cve
    nivel: essencial
    criterio: não verificado
---
# Trivy
## Informações Básicas
- **Tipos:** UTILITARIO
- **Empresa/Fabricante:** [[aqua_security_software_ltd|Aqua Security Software Ltd]]
- **Website:** https://trivy.dev
- **Categorias:** [[sca_resposta_cve|SCA e resposta a CVE]], [[varredura_de_infraestrutura|Varredura de infraestrutura como código]], [[deteccao_de_segredos|Detecção de segredos vazados]], [[cadeia_de_suprimentos_sbom|Cadeia de suprimentos e SBOM]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** Gratuito, licença Apache-2.0 (arquivo de licença do repositório lido em 2026-11-27)
- **Data de verificação:** 2026-11-27
- **Fonte do preço:** https://github.com/aquasecurity/trivy
## Descrição
Scanner all-in-one de segurança: encontra vulnerabilidades (CVE) e misconfigurações (IaC) em repositórios de código, artefatos binários, imagens de container e clusters [[kubernetes|Kubernetes]] (descrição do site oficial).
## Quando Utilizar
- Outra opção na faixa mais barata em [[seguranca_codigo|Análise estática de segurança (SAST)]]; também consta nos essenciais da categoria.
- Escanear imagens de container e dependências no pipeline, sem custo de licença.
- Gerar SBOM e checar segredos, licenças e misconfigurações com uma ferramenta só.
### Quando NÃO utilizar
- Quando suporte dedicado, SLA ou recursos corporativos forem requisito: avaliar [[snyk|Snyk]] ou [[veracode|Veracode]].
- Quando a exigência é análise estática profunda de código-fonte com quality gates: avaliar [[sonarqube|SonarQube]].
## Compatibilidade e Plataformas
- **Plataformas:** cli, web
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- sem restrições relevantes registradas
## Alternativas
- [[gitleaks|Gitleaks (ferramenta)]]
- [[sonarqube|SonarQube]]
- [[snyk|Snyk]]
- [[github_advanced_security|GitHub Advanced Security]]
- [[veracode|Veracode]]
- Checkmarx
- Sonatype
- [[semgrep_oss|Semgrep OSS]]
## Custo e Contratação
- Gratuito, licença Apache-2.0 (arquivo de licença do repositório lido em 2026-11-27)
- **Fonte:** https://github.com/aquasecurity/trivy
## Relacionamentos
- **Empresa:** [[aqua_security_software_ltd|Aqua Security Software Ltd]]
- **Categorias:** [[seguranca_codigo|Análise estática de segurança (SAST)]]
- **Casos de uso:** [[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]

## Fundamentos que apoia
- [[supply_chain_compromise|Comprometimento de supply chain]]
- [[dependency_supply_chain_security|Segurança de dependências e supply chain]]
- [[security_testing|Testes de segurança]]
