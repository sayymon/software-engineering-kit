---
id: prototipacao_de_front_end
tipo: caso-de-uso
nome: Prototipação de front-end
aliases: []
descricao: Chegar a uma interface funcional rápido, do esboço ao deploy.
funcionalidadesNecessarias:
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[deploy_gerenciado|Deploy gerenciado]]"
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[multimodal|Multimodal]]"
categorias:
  - "[[design_para_codigo|Design para código]]"
  - "[[frameworks_frontend_web|Frameworks de frontend web]]"
  - "[[ui_componentes_web|UI e componentes web]]"
  - "[[paas_aplicacoes|PaaS de aplicações]]"
  - "[[baas_backend_pronto|BaaS e backend pronto]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: custo
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - desenvolvimento-software
  - software-saas
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[desenvolvimento_de_software|Desenvolvimento de software]]"
variacoes:
  - id: proto-gerador-ui
    nome: Gerador de interface
    descricao: Tela funcional a partir de descrição ou imagem.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[multimodal|Multimodal]]"
    parametros:
      - chave: Linguagem ou runtime
        valor: TypeScript com React gerado
        fonte: editorial
      - chave: Ambiente de execução
        valor: Navegador e ambiente de prévia
        fonte: editorial
      - chave: Escala típica
        valor: Protótipo de uma tela
        fonte: editorial
  - id: proto-framework-web
    nome: Aplicação com framework
    descricao: Componentes, rotas e estado reais.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: TypeScript com framework web
        fonte: editorial
      - chave: Ambiente de execução
        valor: Máquina local com servidor de desenvolvimento
        fonte: editorial
      - chave: Escala típica
        valor: Protótipo com várias rotas
        fonte: editorial
  - id: proto-componentes
    nome: Biblioteca de componentes
    descricao: Interface consistente com pouco CSS.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: TypeScript com React e CSS utilitário
        fonte: editorial
      - chave: Ambiente de execução
        valor: Navegador
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de componentes reutilizáveis
        fonte: editorial
  - id: proto-deploy-rapido
    nome: Publicação rápida
    descricao: URL pública para teste com usuários.
    funcionalidades:
      - "[[deploy_gerenciado|Deploy gerenciado]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Qualquer linguagem suportada pela plataforma
        fonte: editorial
      - chave: Ambiente de execução
        valor: Plataforma gerenciada com URL pública
        fonte: editorial
      - chave: Escala típica
        valor: Teste com poucos usuários
        fonte: editorial
  - id: proto-backend-pronto
    nome: Backend pronto
    descricao: Autenticação e banco sem servidor próprio.
    funcionalidades:
      - "[[deploy_gerenciado|Deploy gerenciado]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: JavaScript ou SDK mobile no cliente
        fonte: editorial
      - chave: Ambiente de execução
        valor: Backend gerenciado com autenticação e banco
        fonte: editorial
      - chave: Escala típica
        valor: Protótipo com dados reais
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Prototipação de front-end
## Descrição
Chegar a uma interface funcional rápido, do esboço ao deploy.
## Quando aplicar
- Ideia a validar em dias
- Landing page e MVP
## Funcionalidades necessárias
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
- [[edicao_de_codebase|Edição de codebase]] - Alteração coordenada de vários arquivos de um repositório, com leitura de contexto e execução de comandos.
- [[deploy_gerenciado|Deploy gerenciado]] - Hospedagem de modelos e agentes em serviço gerenciado, com escala e monitoramento.
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
- [[multimodal|Multimodal]] - Entendimento de mais de um tipo de entrada, como texto, imagem, áudio, vídeo e PDF.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Protótipo é descartável e o custo por iteração decide.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[desenvolvimento_de_software|Desenvolvimento de software]]
