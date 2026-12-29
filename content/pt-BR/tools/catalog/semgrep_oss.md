---
id: semgrep_oss
tipo: ferramenta
nome: Semgrep OSS
formasDeEntrega:
- UTILITARIO
empresa: '[[semgrep_inc|Semgrep Inc]]'
aliases:
- Semgrep OSS
website: https://github.com/semgrep/semgrep
categorias:
- '[[sca_resposta_cve|SCA e resposta a CVE]]'
- '[[seguranca_codigo|Segurança de código]]'
funcionalidades: []
tecnicas:
  - "[[tec_analise_estatica|Análise estática]]"
casosDeUso:
  - "[[gestao_de_segredos_e_credenciais|Gestão de segredos e credenciais]]"
  - "[[revisao_de_codigo|Revisão de código]]"
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
modelos: []
modeloContratacao:
- open-source
- free
plataformas:
- cli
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
- use somente em sistemas próprios ou com autorização escrita
dataVerificacao: '2026-11-30'
licenca: []
tags:
- ferramenta
- seguranca
destaques:
  - categoria: seguranca_codigo
    nivel: essencial
    criterio: não verificado
---
# Semgrep OSS
## Informações Básicas
- **Empresa/Fabricante:** [[semgrep_inc|Semgrep Inc]]
- **Website:** https://github.com/semgrep/semgrep
- **Preço (USD):** gratuito; LGPL-2.1 (arquivo de licença do repositório), lido em 2026-11-30
## Descrição
Análise estática por padrões próximos do código.
## Contramedida
Rode no pull request com regras do time.
## Quando NÃO utilizar
- Contra sistemas de terceiros sem autorização.
## Fundamentos que apoia
- [[sast_dast_sca|SAST, DAST e SCA]]
- [[injection|Injeção]]
- [[xss|Cross-Site Scripting (XSS)]]
## Relacionamentos
- **Categorias:** [[sca_resposta_cve|SCA e resposta a CVE]]
- **Mapa:** [[hub_seguranca|Mapa de Segurança]]
