---
id: redacao_e_copywriting
tipo: caso-de-uso
nome: Redação e copywriting
aliases: []
descricao: Escrever textos persuasivos, institucionais e técnicos com tom de marca.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[contexto_longo|Contexto longo]]"
categorias:
  - "[[escrita_documentos|Escrita e documentos]]"
  - "[[assistente_chat|Assistente de chat]]"
  - "[[email_transacional_marketing|E-mail transacional e marketing]]"
  - "[[modelo_fundacional|Modelo fundacional]]"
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
  - marketing-agencias
  - servicos-profissionais
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[escrita_e_documentos|Escrita e documentos]]"
variacoes:
  - id: copy-pagina-vendas
    nome: Página de vendas
    descricao: Estrutura de oferta, benefícios e chamada para ação.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[raciocinio|Raciocínio]]"
    parametros:
      - chave: Porte
        valor: Infoprodutor ou pequena empresa
        fonte: editorial
      - chave: Regulação aplicável
        valor: Código de Defesa do Consumidor
        fonte: não verificado
      - chave: Volume típico
        valor: Uma página por oferta
        fonte: editorial
  - id: copy-anuncios
    nome: Anúncios curtos
    descricao: Variações de título e texto para mídia paga.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Pequena e média empresa
        fonte: editorial
      - chave: Regulação aplicável
        valor: CONAR e Código de Defesa do Consumidor
        fonte: não verificado
      - chave: Volume típico
        valor: Dezenas de variações por campanha
        fonte: editorial
  - id: copy-e-mail-marketing
    nome: E-mail de relacionamento
    descricao: Sequências de e-mail com segmentação e tom.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time de marketing enxuto
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD e consentimento do destinatário
        fonte: não verificado
      - chave: Volume típico
        valor: Milhares de envios por semana
        fonte: editorial
  - id: redacao-institucional
    nome: Texto institucional
    descricao: Comunicados, sobre nós e apresentações da empresa.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[contexto_longo|Contexto longo]]"
    parametros:
      - chave: Porte
        valor: Empresa de qualquer porte
        fonte: editorial
      - chave: Regulação aplicável
        valor: Nenhuma específica
        fonte: editorial
      - chave: Volume típico
        valor: Poucos textos por trimestre
        fonte: editorial
  - id: redacao-tecnica
    nome: Texto técnico e científico
    descricao: Artigos e relatórios com citação de fontes.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Pesquisador ou equipe técnica
        fonte: editorial
      - chave: Regulação aplicável
        valor: Nenhuma específica
        fonte: editorial
      - chave: Volume típico
        valor: Um artigo por mês
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Redação e copywriting
## Descrição
Escrever textos persuasivos, institucionais e técnicos com tom de marca.
## Quando aplicar
- Texto de venda e anúncio
- Comunicação institucional
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
- [[contexto_longo|Contexto longo]] - Janela de contexto grande o bastante para ler bases de código, contratos e longos históricos de uma vez.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Texto em volume consome muitos tokens e o custo por peça decide.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[escrita_e_documentos|Escrita e documentos]]
