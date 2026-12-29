---
id: traducao_de_textos
tipo: caso-de-uso
nome: Tradução de textos
aliases:
  - traducao
descricao: Traduzir textos preservando sentido, tom e termos técnicos.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[saida_estruturada|Saída estruturada]]"
categorias:
  - "[[assistente_chat|Assistente de chat]]"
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
  - geral
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[escrita_e_documentos|Escrita e documentos]]"
variacoes:
  - id: traducao-documentos
    nome: Tradução de documentos
    descricao: Manuais e contratos traduzidos com glossário e formatação preservada.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    parametros:
      - chave: Porte
        valor: Pequena e média empresa
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de documentos por mês
        fonte: editorial
      - chave: Tipo de documento
        valor: Manuais e contratos
        fonte: editorial
  - id: traducao-localizacao-software
    nome: Localização de software
    descricao: Arquivos de strings traduzidos com placeholders preservados e saída estruturada.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time de produto
        fonte: editorial
      - chave: Volume típico
        valor: Milhares de strings por versão
        fonte: editorial
      - chave: Tipo de documento
        valor: Arquivos de strings com placeholders
        fonte: editorial
  - id: traducao-conversa-tempo-real
    nome: Tradução de conversa em tempo real
    descricao: Fala traduzida durante reunião, viagem ou atendimento.
    funcionalidades:
      - "[[voz_em_tempo_real|Voz em tempo real]]"
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[transcricao_de_audio|Transcrição de áudio]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Pessoa em viagem ou time de atendimento
        fonte: editorial
      - chave: Volume típico
        valor: Conversas diárias
        fonte: editorial
      - chave: Tipo de documento
        valor: Fala em tempo real
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Tradução de textos
## Descrição
Traduzir textos preservando sentido, tom e termos técnicos.
## Quando aplicar
- Documentação e comunicação multilíngue
- Localização de produto
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. A tradução em volume é uma tarefa bem definida, e os modelos pequenos entregam qualidade suficiente por menos.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[escrita_e_documentos|Escrita e documentos]]
