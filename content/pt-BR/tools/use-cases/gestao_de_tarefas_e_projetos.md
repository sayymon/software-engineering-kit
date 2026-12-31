---
id: gestao_de_tarefas_e_projetos
tipo: caso-de-uso
nome: Gestão de tarefas e projetos
aliases: []
descricao: Planejar, priorizar e acompanhar tarefas e projetos pessoais e de equipe.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[raciocinio|Raciocínio]]"
categorias:
  - "[[ios_dev_produtividade|iOS para dev e produtividade]]"
  - "[[gestao_projetos|Gestão de projetos]]"
  - "[[automacao_nocode|Automação e no-code]]"
  - "[[wiki_base_conhecimento|Wiki e base de conhecimento]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: lock-in
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - escritorio-produtividade
  - software-saas
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[produtividade_e_trabalho|Produtividade e trabalho]]"
variacoes:
  - id: tarefas-lista-pessoal
    nome: Lista pessoal
    descricao: Captura rápida e priorização diária.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Pessoa física
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de itens abertos
        fonte: editorial
      - chave: Tipo de rotina
        valor: Rotina diária
        fonte: editorial
  - id: tarefas-quadro-kanban
    nome: Quadro kanban
    descricao: Fluxo visual de backlog a concluído.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    parametros:
      - chave: Porte
        valor: Time pequeno
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de cartões ativos
        fonte: editorial
      - chave: Tipo de rotina
        valor: Fluxo de backlog a concluído
        fonte: editorial
  - id: tarefas-roadmap
    nome: Roadmap e entregas
    descricao: Marcos, dependências e capacidade da equipe.
    funcionalidades:
      - "[[raciocinio|Raciocínio]]"
      - "[[geracao_de_texto|Geração de texto]]"
    parametros:
      - chave: Porte
        valor: Time de produto
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de entregas por trimestre
        fonte: editorial
      - chave: Tipo de rotina
        valor: Marcos e dependências
        fonte: editorial
  - id: tarefas-automacao
    nome: Automação de rotinas
    descricao: Criar tarefas de e-mail, formulário e chat.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time de pequeno a médio porte
        fonte: editorial
      - chave: Volume típico
        valor: Centenas de tarefas criadas por regra
        fonte: editorial
      - chave: Tipo de rotina
        valor: Entrada por e-mail, formulário e chat
        fonte: editorial
  - id: tarefas-documentacao-projeto
    nome: Documentação do projeto
    descricao: Escopo, decisões e atas junto das tarefas.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[busca_semantica|Busca semântica]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time de projeto
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de páginas por projeto
        fonte: editorial
      - chave: Tipo de rotina
        valor: Escopo, decisões e atas
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Gestão de tarefas e projetos
## Descrição
Planejar, priorizar e acompanhar tarefas e projetos pessoais e de equipe.
## Quando aplicar
- Lista pessoal de tarefas
- Projeto de equipe com prazos
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. Histórico de projetos fica na ferramenta e a exportação define a liberdade de troca.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[produtividade_e_trabalho|Produtividade e trabalho]]
