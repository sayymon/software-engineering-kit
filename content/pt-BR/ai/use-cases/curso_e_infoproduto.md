---
id: curso_e_infoproduto
tipo: caso-de-uso
nome: Curso e infoproduto
aliases: []
descricao: Criar, gravar, vender e entregar cursos online e infoprodutos.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[geracao_de_video|Geração de vídeo]]"
  - "[[transcricao_de_audio|Transcrição de áudio]]"
  - "[[geracao_de_imagem|Geração de imagem]]"
categorias:
  - "[[escrita_documentos|Escrita e documentos]]"
  - "[[edicao_video|Edição de vídeo]]"
  - "[[apresentacoes_slides|Apresentações e slides]]"
  - "[[pagamentos|Pagamentos]]"
  - "[[rag_categoria|Ferramentas de RAG]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: custo
porte:
  - freelance
  - pequena
  - media
segmentos:
  - educacao
  - midia-criadores
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[criacao_de_conteudo|Criação de conteúdo]]"
variacoes:
  - id: curso-roteiro-aulas
    nome: Roteiro e estrutura de aulas
    descricao: Trilha de módulos, objetivos de aprendizagem e roteiro por aula.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[raciocinio|Raciocínio]]"
    parametros:
      - chave: Etapa do curso
        valor: Desenho pedagógico
        fonte: editorial
      - chave: Entregável
        valor: Trilha de módulos, objetivos e roteiro por aula
        fonte: editorial
  - id: curso-gravacao-edicao
    nome: Gravação e edição de aulas
    descricao: Cortes, legendas e áudio limpo para aulas em vídeo.
    funcionalidades:
      - "[[geracao_de_video|Geração de vídeo]]"
      - "[[transcricao_de_audio|Transcrição de áudio]]"
    excecao: ""
    parametros:
      - chave: Etapa do curso
        valor: Produção das aulas
        fonte: editorial
      - chave: Entregável
        valor: Aulas editadas com cortes, legendas e áudio limpo
        fonte: editorial
      - chave: Formato de aula
        valor: Vídeo gravado de tela e câmera
        fonte: editorial
  - id: curso-materiais
    nome: Materiais didáticos
    descricao: Slides, apostilas e exercícios gerados a partir do roteiro.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[geracao_de_imagem|Geração de imagem]]"
    excecao: ""
    parametros:
      - chave: Etapa do curso
        valor: Material de apoio
        fonte: editorial
      - chave: Entregável
        valor: Slides, apostila e exercícios
        fonte: editorial
  - id: curso-checkout
    nome: Checkout e venda
    descricao: Página de venda, pagamento recorrente e liberação de acesso.
    funcionalidades:
      - "[[integracao_de_apis|Integração de APIs]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    excecao: ""
    parametros:
      - chave: Etapa do curso
        valor: Venda e acesso
        fonte: editorial
      - chave: Entregável
        valor: Página de venda, pagamento recorrente e liberação de acesso
        fonte: editorial
      - chave: Plataforma de distribuição
        valor: Plataforma de cursos ou checkout próprio
        fonte: editorial
  - id: curso-tutor-ia
    nome: Tutor de IA para alunos
    descricao: Assistente que responde dúvidas com base no conteúdo do curso.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
    excecao: ""
    parametros:
      - chave: Etapa do curso
        valor: Suporte ao aluno
        fonte: editorial
      - chave: Entregável
        valor: Assistente que responde com base no conteúdo do curso
        fonte: editorial
      - chave: Técnica principal
        valor: RAG sobre as transcrições das aulas
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Curso e infoproduto
## Descrição
Criar, gravar, vender e entregar cursos online e infoprodutos.
## Quando aplicar
- Curso gravado ou mentoria
- Ebook e material rico
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[geracao_de_video|Geração de vídeo]] - Criação e edição de vídeo a partir de texto, imagem ou clipes.
- [[transcricao_de_audio|Transcrição de áudio]] - Conversão de fala em texto, com tempo e identificação de falantes quando disponível.
- [[geracao_de_imagem|Geração de imagem]] - Criação e edição de imagens a partir de prompts e referências.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Infoproduto começa com orçamento baixo e o custo fixo mensal pesa na margem.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[criacao_de_conteudo|Criação de conteúdo]]
