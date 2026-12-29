---
id: celular_android_e_ios
tipo: caso-de-uso
nome: Celular (Android e iOS)
aliases: []
descricao: Montar o conjunto de aplicativos de IA, produtividade e segurança do celular.
funcionalidadesNecessarias:
  - "[[memoria_persistente|Memória persistente]]"
  - "[[busca_semantica|Busca semântica]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[geracao_de_texto|Geração de texto]]"
categorias:
  - "[[apps_ia_celular|Apps de IA no celular]]"
  - "[[android_utilitarios|Android utilitários]]"
  - "[[ios_utilitarios|iOS utilitários]]"
  - "[[android_dev_produtividade|Android para dev e produtividade]]"
  - "[[ios_dev_produtividade|iOS para dev e produtividade]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
  - pequena
segmentos:
  - geral
  - escritorio-produtividade
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[dispositivos_e_ambientes|Dispositivos e ambientes]]"
variacoes:
  - id: celular-ia-assistente
    nome: Assistentes de IA
    descricao: Chat, voz e câmera no bolso.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[multimodal|Multimodal]]"
      - "[[voz_em_tempo_real|Voz em tempo real]]"
    parametros:
      - chave: Plataforma do celular
        valor: Android e iOS
        fonte: editorial
      - chave: Ambiente de execução
        valor: Aplicativo ou navegador
        fonte: editorial
      - chave: Foco de uso
        valor: Chat, voz e câmera no uso diário
        fonte: editorial
  - id: celular-android-utilitarios
    nome: Utilitários Android
    descricao: Cofre, VPN, arquivos e sincronização.
    funcionalidades:
      - "[[memoria_persistente|Memória persistente]]"
      - "[[busca_semantica|Busca semântica]]"
    excecao: ""
    parametros:
      - chave: Plataforma do celular
        valor: Android
        fonte: editorial
      - chave: Ambiente de execução
        valor: Aplicativos da Play Store e do F-Droid
        fonte: editorial
      - chave: Foco de uso
        valor: Cofre, VPN, arquivos e sincronização
        fonte: editorial
  - id: celular-ios-utilitarios
    nome: Utilitários iOS
    descricao: Senhas, VPN e documentos.
    funcionalidades:
      - "[[memoria_persistente|Memória persistente]]"
      - "[[busca_semantica|Busca semântica]]"
    excecao: ""
    parametros:
      - chave: Plataforma do celular
        valor: iOS e iPadOS
        fonte: editorial
      - chave: Ambiente de execução
        valor: Aplicativos da App Store
        fonte: editorial
      - chave: Foco de uso
        valor: Senhas, VPN e documentos
        fonte: editorial
  - id: celular-android-produtividade
    nome: Produtividade no Android
    descricao: Notas, tarefas e terminal.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Plataforma do celular
        valor: Android
        fonte: editorial
      - chave: Ambiente de execução
        valor: Aplicativos com terminal e automação
        fonte: editorial
      - chave: Foco de uso
        valor: Notas, tarefas e terminal
        fonte: editorial
  - id: celular-ios-produtividade
    nome: Produtividade no iOS
    descricao: Notas, tarefas e atalhos.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Plataforma do celular
        valor: iOS e iPadOS
        fonte: editorial
      - chave: Ambiente de execução
        valor: Aplicativos com Atalhos
        fonte: editorial
      - chave: Foco de uso
        valor: Notas, tarefas e atalhos
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Celular (Android e iOS)
## Descrição
Montar o conjunto de aplicativos de IA, produtividade e segurança do celular.
## Quando aplicar
- Android ou iPhone de uso diário
- Celular de trabalho
## Funcionalidades necessárias
- [[memoria_persistente|Memória persistente]] - Retenção de informações entre sessões para manter contexto de longo prazo.
- [[busca_semantica|Busca semântica]] - Recuperação de itens por similaridade de significado, em vez de palavras exatas.
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. O celular reúne dados pessoais e a política de cada aplicativo decide.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[dispositivos_e_ambientes|Dispositivos e ambientes]]
