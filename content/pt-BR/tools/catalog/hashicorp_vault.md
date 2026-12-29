---
id: hashicorp_vault
tipo: ferramenta
nome: HashiCorp Vault
formasDeEntrega:
  - SAAS
  - SOFTWARE
empresa: "[[hashicorp|HashiCorp]]"
aliases:
  - HashiCorp Vault
categorias:
  - "[[gerenciamento_de_segredos|Gerenciamento de segredos e chaves]]"
funcionalidades: []
casosDeUso:
  - "[[hospedar_sistemas_de_saude_com_seguranca|Hospedar sistemas de saúde com segurança e indicadores]]"
  - "[[sustentar_sistemas_financeiros_em_escala|Sustentar sistemas financeiros em escala]]"
  - "[[analisar_dados_clinicos_e_de_pesquisa|Analisar dados clínicos e de pesquisa com rastreabilidade]]"
  - "[[gestao_de_segredos_e_credenciais|Gestão de segredos e credenciais]]"
  - "[[inferencia_privada_local|Inferência privada local]]"
  - "[[proteger_contas_e_navegacao_pessoais|Proteger contas, autenticação e navegação pessoais]]"
modelos: []
modeloContratacao:
  - subscription
plataformas:
  - cli
  - api
  - self-hosted
  - cloud
linguagens:
  - agnostica
porte:
  - media
  - grande
segmentos:
  - geral
restricoes:
  - preço não verificado nas páginas oficiais; confirme antes de contratar
dataVerificacao: 2026-11-21
tags:
  - ferramenta
  - gerenciamento-de-segredos-e-chaves
destaques:
  - categoria: gerenciamento_de_segredos
    nivel: essencial
    criterio: não verificado
  - categoria: gerenciamento_de_segredos
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: gestao_de_segredos_e_credenciais
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: gestao_de_segredos_e_credenciais
    variacao: segredos-cofre-aplicacao
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: gestao_de_segredos_e_credenciais
    variacao: segredos-rotacao
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: inferencia_privada_local
    variacao: local-dados-sensiveis
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: proteger_contas_e_navegacao_pessoais
    nivel: qualidade-maxima
    criterio: não verificado
---
# HashiCorp Vault
## Informações Básicas
- **Tipos:** SAAS, SOFTWARE
- **Empresa/Fabricante:** [[hashicorp|HashiCorp]]
- **Website:** https://www.vaultproject.io
- **Categorias:** [[senhas_segredos|Gerenciador de senhas e segredos]]
- **Modelo de contratação:** subscription
- **Preço (USD):** não verificado (página oficial: https://www.hashicorp.com/en/products/vault/pricing)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** não verificado
## Descrição
Segredos, PKI e criptografia como serviço, com plano gratuito e HCP.
## Quando Utilizar
- Referência da faixa qualidade máxima em [[senhas_segredos|Gerenciador de senhas e segredos]].
- Escolha quando a qualidade, a escala ou o suporte máximos justificam o custo.
### Quando NÃO utilizar
- Quando ninguém pode operar o cofre: abrir, atualizar e fazer backup são trabalho do time.
- Quando tudo roda numa nuvem só: o cofre do próprio provedor dá menos trabalho.
## Compatibilidade e Plataformas
- **Plataformas:** cli, api, self-hosted, cloud
- **Linguagens:** agnostica
- **Porte:** media, grande
- **Segmentos:** geral
## Restrições e Especificações
- preço não verificado nas páginas oficiais; confirme antes de contratar
## Alternativas
- [[bitwarden|Bitwarden]]
- KeePassXC
- Infisical
- [[n_1password|1Password]]
- Proton Pass
- Doppler
- CyberArk Secrets Manager
- [[aws_secrets_manager|AWS Secrets Manager]]
## Custo e Contratação
- não verificado (página oficial: https://www.hashicorp.com/en/products/vault/pricing)
- **Fonte:** não verificado
## Relacionamentos
- **Empresa:** [[hashicorp|HashiCorp]]
- **Categorias:** [[senhas_segredos|Gerenciador de senhas e segredos]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
