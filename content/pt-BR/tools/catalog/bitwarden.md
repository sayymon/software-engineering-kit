---
id: bitwarden
tipo: ferramenta
nome: Bitwarden
formasDeEntrega:
  - SAAS
  - SOFTWARE
empresa: "[[bitwarden_inc|Bitwarden Inc]]"
aliases:
  - Bitwarden
categorias:
  - "[[senhas_segredos|Gerenciador de senhas e segredos]]"
  - "[[android_utilitarios|Android utilitários]]"
  - "[[ios_utilitarios|iOS utilitários]]"
  - "[[windows_utilitarios|Windows utilitários]]"
  - "[[macos_utilitarios|macOS utilitários]]"
  - "[[linux_utilitarios|Linux utilitários]]"
  - "[[extensoes_navegador|Extensões de navegador]]"
funcionalidades: []
casosDeUso:
  - "[[controlar_financas_pessoais|Controlar receitas, despesas e metas pessoais]]"
  - "[[organizar_a_casa_e_proteger_a_familia|Organizar a casa e proteger as contas da família]]"
  - "[[planejar_e_viver_uma_viagem|Planejar roteiros e manter documentos seguros em viagem]]"
  - "[[organizar_o_trabalho_remoto|Organizar tarefas, reuniões e decisões do trabalho remoto]]"
  - "[[proteger_contas_e_navegacao_pessoais|Proteger contas, autenticação e navegação pessoais]]"
  - "[[organizar_atendimento_e_prontuario|Organizar atendimento e prontuário protegendo dados sensíveis]]"
  - "[[base_de_conhecimento_pessoal|Base de conhecimento pessoal]]"
  - "[[celular_android_e_ios|Celular (Android e iOS)]]"
  - "[[automacao_da_casa_inteligente|Automação da casa inteligente]]"
  - "[[carro_e_mobilidade|Carro e mobilidade]]"
  - "[[wearables_e_oculos_inteligentes|Wearables e óculos inteligentes]]"
  - "[[gestao_de_segredos_e_credenciais|Gestão de segredos e credenciais]]"
  - "[[pc_windows_macos_e_linux|PC (Windows, macOS e Linux)]]"
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - web
  - windows
  - macos
  - linux
  - android
  - ios
  - cli
  - extensao-navegador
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
dataVerificacao: 2026-11-21
tags:
  - ferramenta
  - senhas-segredos
destaques:
  - categoria: android_utilitarios
    nivel: custo-beneficio
    criterio: não verificado
  - categoria: android_utilitarios
    nivel: essencial
    criterio: não verificado
  - categoria: extensoes_navegador
    nivel: custo-beneficio
    criterio: não verificado
  - categoria: ios_utilitarios
    nivel: custo-beneficio
    criterio: não verificado
  - categoria: ios_utilitarios
    nivel: essencial
    criterio: não verificado
  - categoria: linux_utilitarios
    nivel: custo-beneficio
    criterio: não verificado
  - categoria: macos_utilitarios
    nivel: custo-beneficio
    criterio: não verificado
  - categoria: macos_utilitarios
    nivel: essencial
    criterio: não verificado
  - categoria: senhas_segredos
    nivel: essencial
    criterio: não verificado
  - categoria: windows_utilitarios
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: automacao_da_casa_inteligente
    variacao: casa-seguranca-monitoramento
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: organizar_a_casa_e_proteger_a_familia
    variacao: familia-arquivo-fotos-senhas
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: celular_android_e_ios
    variacao: celular-android-utilitarios
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: celular_android_e_ios
    variacao: celular-ios-utilitarios
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: gestao_de_segredos_e_credenciais
    variacao: segredos-cofre-aplicacao
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: gestao_de_segredos_e_credenciais
    variacao: segredos-rotacao
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: pc_windows_macos_e_linux
    variacao: pc-utilitarios-seguranca
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: proteger_contas_e_navegacao_pessoais
    variacao: priv-navegador-celular
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: wearables_e_oculos_inteligentes
    variacao: wear-dados-abertos
    nivel: custo-beneficio
    criterio: não verificado
---
# Bitwarden
## Informações Básicas
- **Tipos:** SAAS, SOFTWARE
- **Empresa/Fabricante:** [[bitwarden_inc|Bitwarden Inc]]
- **Website:** https://bitwarden.com
- **Categorias:** [[senhas_segredos|Gerenciador de senhas e segredos]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** Gratuito, licença AGPL-3.0 (pasta bitwarden_license sob licença própria) (arquivo de licença do repositório lido em 2026-11-21)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** https://github.com/bitwarden/server
## Descrição
Gerenciador de senhas open source com plano gratuito.
## Quando Utilizar
- Referência da faixa mais barata em [[senhas_segredos|Gerenciador de senhas e segredos]].
- Escolha quando o custo precisa ficar o mais baixo possível (gratuito ou código aberto).
### Quando NÃO utilizar
- Quando a aplicação precisa receber e trocar segredos sozinha. Use um cofre de aplicação, como o [[hashicorp_vault|HashiCorp Vault]].
- Quando se escolhe hospedar e ninguém vai cuidar de atualização e backup.
## Compatibilidade e Plataformas
- **Plataformas:** web, windows, macos, linux, android, ios, cli, extensao-navegador
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- sem restrições relevantes registradas
## Alternativas
- KeePassXC
- Infisical
- [[n_1password|1Password]]
- Proton Pass
- Doppler
- [[hashicorp_vault|HashiCorp Vault]]
- CyberArk Secrets Manager
- [[aws_secrets_manager|AWS Secrets Manager]]
## Custo e Contratação
- Gratuito, licença AGPL-3.0 (pasta bitwarden_license sob licença própria) (arquivo de licença do repositório lido em 2026-11-21)
- **Fonte:** https://github.com/bitwarden/server
## Relacionamentos
- **Empresa:** [[bitwarden_inc|Bitwarden Inc]]
- **Categorias:** [[senhas_segredos|Gerenciador de senhas e segredos]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
