---
id: revisao_e_correcao_de_texto
tipo: caso-de-uso
nome: Revisão e correção de texto
aliases: []
descricao: Revisar gramática, estilo, clareza e consistência de textos em vários idiomas.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[contexto_longo|Contexto longo]]"
  - "[[human_in_the_loop_funcionalidade|Human in the loop]]"
categorias:
  - "[[escrita_documentos|Escrita e documentos]]"
  - "[[traducao_idiomas|Tradução e idiomas]]"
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
  - escritorio-produtividade
  - educacao
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[escrita_e_documentos|Escrita e documentos]]"
variacoes:
  - id: revisao-gramatical
    nome: Correção gramatical
    descricao: Ortografia, concordância e pontuação.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    parametros:
      - chave: Porte
        valor: Pessoa ou pequena equipe
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de textos por semana
        fonte: editorial
      - chave: Tipo de documento
        valor: Mensagens e documentos curtos
        fonte: editorial
  - id: revisao-estilo-tom
    nome: Estilo e tom
    descricao: Clareza, concisão e adequação ao público.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time de comunicação
        fonte: editorial
      - chave: Volume típico
        valor: Textos de campanha e marca
        fonte: editorial
      - chave: Tipo de documento
        valor: Textos para público definido
        fonte: editorial
  - id: revisao-idioma-estrangeiro
    nome: Texto em outro idioma
    descricao: Revisão de inglês e espanhol com explicação das mudanças.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Profissional que escreve em inglês ou espanhol
        fonte: editorial
      - chave: Volume típico
        valor: Textos de trabalho diários
        fonte: editorial
      - chave: Tipo de documento
        valor: E-mails e documentos em outro idioma
        fonte: editorial
  - id: revisao-consistencia-termos
    nome: Consistência de termos
    descricao: Glossário e padronização em documentos longos.
    funcionalidades:
      - "[[contexto_longo|Contexto longo]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Equipe de documentação
        fonte: editorial
      - chave: Volume típico
        valor: Centenas de páginas por manual
        fonte: editorial
      - chave: Tipo de documento
        valor: Documentos longos com glossário
        fonte: editorial
  - id: revisao-colaborativa
    nome: Revisão colaborativa
    descricao: Comentários e sugestões rastreadas em equipe.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[human_in_the_loop_funcionalidade|Human in the loop]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Equipe com várias pessoas revisoras
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de revisões por mês
        fonte: editorial
      - chave: Tipo de documento
        valor: Documentos com comentários rastreados
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Revisão e correção de texto
## Descrição
Revisar gramática, estilo, clareza e consistência de textos em vários idiomas.
## Quando aplicar
- Texto profissional ou acadêmico
- Documentação técnica
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[contexto_longo|Contexto longo]] - Janela de contexto grande o bastante para ler bases de código, contratos e longos históricos de uma vez.
- [[human_in_the_loop_funcionalidade|Human in the loop]] - Pontos de aprovação ou correção humana dentro de um fluxo automatizado.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Revisão acontece o tempo todo e o custo por texto revisado decide.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[escrita_e_documentos|Escrita e documentos]]
