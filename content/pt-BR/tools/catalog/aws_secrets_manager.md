---
id: aws_secrets_manager
tipo: ferramenta
nome: AWS Secrets Manager
formasDeEntrega:
  - SAAS
  - SOFTWARE
empresa: "[[amazon_web_services|Amazon Web Services]]"
aliases:
  - AWS Secrets Manager
categorias:
  - "[[gerenciamento_de_segredos|Gerenciamento de segredos e chaves]]"
  - "[[seguranca_nuvem|Segurança de nuvem]]"
funcionalidades: []
casosDeUso:
  - "[[gestao_de_segredos_e_credenciais|Gestão de segredos e credenciais]]"
  - "[[proteger_contas_e_navegacao_pessoais|Proteger contas, autenticação e navegação pessoais]]"
modelos: []
modeloContratacao:
  - subscription
plataformas:
  - cloud
  - api
  - cli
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
  - precoUSD é a tarifa de segredo por mês, não um valor mensal
dataVerificacao: 2026-11-21
tags:
  - ferramenta
  - gerenciamento-de-segredos-e-chaves
destaques:
  - categoria: gerenciamento_de_segredos
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: gestao_de_segredos_e_credenciais
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: gestao_de_segredos_e_credenciais
    variacao: segredos-cofre-aplicacao
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: gestao_de_segredos_e_credenciais
    variacao: segredos-rotacao
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: proteger_contas_e_navegacao_pessoais
    nivel: qualidade-maxima
    criterio: não verificado
---
# AWS Secrets Manager
## Informações Básicas
- **Tipos:** SAAS, SOFTWARE
- **Empresa/Fabricante:** [[amazon_web_services|Amazon Web Services]]
- **Website:** https://aws.amazon.com/secrets-manager/
- **Categorias:** [[senhas_segredos|Gerenciador de senhas e segredos]]
- **Modelo de contratação:** subscription
- **Preço (USD):** US$ 0.4 por segredo por mês (plano On-demand, página oficial consultada em 2026-11-21)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** https://aws.amazon.com/secrets-manager/pricing/
## Descrição
Segredos gerenciados na AWS com rotação automática.
## Quando Utilizar
- Referência da faixa qualidade máxima em [[senhas_segredos|Gerenciador de senhas e segredos]].
- Escolha quando a qualidade, a escala ou o suporte máximos justificam o custo.
### Quando NÃO utilizar
- Quando quase nada roda na AWS: o acesso depende das permissões da conta.
- Quando há muitos segredos pouco usados: a cobrança é por segredo guardado, mesmo parado.
## Compatibilidade e Plataformas
- **Plataformas:** cloud, api, cli
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- precoUSD é a tarifa de segredo por mês, não um valor mensal
## Alternativas
- [[bitwarden|Bitwarden]]
- KeePassXC
- Infisical
- [[n_1password|1Password]]
- Proton Pass
- Doppler
- [[hashicorp_vault|HashiCorp Vault]]
- CyberArk Secrets Manager
## Custo e Contratação
- US$ 0.4 por segredo por mês (plano On-demand, página oficial consultada em 2026-11-21)
- **Fonte:** https://aws.amazon.com/secrets-manager/pricing/
## Relacionamentos
- **Empresa:** [[amazon_web_services|Amazon Web Services]]
- **Categorias:** [[senhas_segredos|Gerenciador de senhas e segredos]]
- **Nota anterior:** AWS Secret Manager
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]

## Fundamentos que apoia
- [[secrets_management|Gestão de segredos]]
- [[cryptography_at_rest_transit|Criptografia em trânsito e repouso]]
- [[supply_chain_compromise|Comprometimento de supply chain]]
- [[webhook_forjado|Webhook forjado ou repetido]]
