---
id: pc_windows_macos_e_linux
tipo: caso-de-uso
nome: PC (Windows, macOS e Linux)
aliases: []
descricao: Montar o ambiente de trabalho do computador com utilitários, terminal, IA e segurança.
funcionalidadesNecessarias:
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[memoria_persistente|Memória persistente]]"
  - "[[busca_semantica|Busca semântica]]"
categorias:
  - "[[windows_dev_produtividade|Windows para dev e produtividade]]"
  - "[[macos_dev_produtividade|macOS para dev e produtividade]]"
  - "[[linux_dev_produtividade|Linux para dev e produtividade]]"
  - "[[windows_utilitarios|Windows utilitários]]"
  - "[[terminal_produtividade_local|Terminal e produtividade local]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: lock-in
porte:
  - freelance
  - pequena
  - media
segmentos:
  - desenvolvimento-software
  - escritorio-produtividade
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[dispositivos_e_ambientes|Dispositivos e ambientes]]"
variacoes:
  - id: pc-windows-dev
    nome: Windows para desenvolvimento
    descricao: WSL, terminal e utilitários.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
    parametros:
      - chave: Sistema operacional
        valor: Windows com WSL
        fonte: editorial
      - chave: Ambiente de execução
        valor: Terminal e subsistema Linux
        fonte: editorial
      - chave: Escala típica
        valor: Uma estação de desenvolvimento
        fonte: editorial
  - id: pc-macos-dev
    nome: macOS para desenvolvimento
    descricao: Gerenciador de pacotes, janelas e lançador.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
    excecao: ""
    parametros:
      - chave: Sistema operacional
        valor: macOS
        fonte: editorial
      - chave: Ambiente de execução
        valor: Terminal, Homebrew e contêineres
        fonte: editorial
      - chave: Escala típica
        valor: Uma estação de desenvolvimento com janelas e lançador
        fonte: editorial
  - id: pc-linux-dev
    nome: Linux para desenvolvimento
    descricao: Editor, contêineres e gerenciador de versões.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
    excecao: ""
    parametros:
      - chave: Sistema operacional
        valor: Linux
        fonte: editorial
      - chave: Ambiente de execução
        valor: Shell, editor e contêineres de desenvolvimento
        fonte: editorial
      - chave: Escala típica
        valor: Uma estação com versões de runtime por projeto
        fonte: editorial
  - id: pc-utilitarios-seguranca
    nome: Utilitários e segurança
    descricao: Senhas, VPN e arquivos em cada sistema.
    funcionalidades:
      - "[[memoria_persistente|Memória persistente]]"
      - "[[busca_semantica|Busca semântica]]"
    excecao: ""
    parametros:
      - chave: Sistema operacional
        valor: Windows, macOS e Linux
        fonte: editorial
      - chave: Ambiente de execução
        valor: Aplicativos instalados em cada sistema
        fonte: editorial
      - chave: Escala típica
        valor: Senhas, VPN e arquivos nos três sistemas
        fonte: editorial
  - id: pc-terminal-ia
    nome: Terminal com IA
    descricao: Agente de código na linha de comando.
    funcionalidades:
      - "[[edicao_de_codebase|Edição de codebase]]"
      - "[[geracao_de_codigo|Geração de código]]"
    excecao: ""
    parametros:
      - chave: Sistema operacional
        valor: Windows, macOS e Linux
        fonte: editorial
      - chave: Ambiente de execução
        valor: Terminal com agente de código
        fonte: editorial
      - chave: Escala típica
        valor: Sessões longas na linha de comando
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# PC (Windows, macOS e Linux)
## Descrição
Montar o ambiente de trabalho do computador com utilitários, terminal, IA e segurança.
## Quando aplicar
- Máquina de desenvolvimento
- Computador de uso geral
## Funcionalidades necessárias
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
- [[edicao_de_codebase|Edição de codebase]] - Alteração coordenada de vários arquivos de um repositório, com leitura de contexto e execução de comandos.
- [[memoria_persistente|Memória persistente]] - Retenção de informações entre sessões para manter contexto de longo prazo.
- [[busca_semantica|Busca semântica]] - Recuperação de itens por similaridade de significado, em vez de palavras exatas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. O ambiente de trabalho dura anos e formatos e atalhos abertos facilitam a troca de sistema.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[dispositivos_e_ambientes|Dispositivos e ambientes]]
