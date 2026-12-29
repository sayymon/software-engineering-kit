---
id: pesquisa_aprofundada
tipo: caso-de-uso
nome: Pesquisa aprofundada
aliases:
  - pesquisa-aprofundada
descricao: Investigar um tema em várias fontes e entregar um relatório com referências.
funcionalidadesNecessarias:
  - "[[busca_na_web|Busca na web]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[contexto_longo|Contexto longo]]"
categorias:
  - "[[pesquisa_busca|Pesquisa e busca]]"
  - "[[assistente_chat|Assistente de chat]]"
criteriosDesempate:
  - lock-in
  - custo
  - privacidade-de-dados
criterioPadrao: lock-in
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
macro: "[[pesquisa_e_conhecimento|Pesquisa e conhecimento]]"
variacoes:
  - id: pesquisa-mercado-concorrencia
    nome: Pesquisa de mercado e concorrência
    descricao: Relatório com fontes sobre produtos, preços e posicionamento.
    funcionalidades:
      - "[[busca_na_web|Busca na web]]"
      - "[[raciocinio|Raciocínio]]"
      - "[[contexto_longo|Contexto longo]]"
    parametros:
      - chave: Ambiente de execução
        valor: Assistente de pesquisa com busca na web
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de fontes por relatório
        fonte: editorial
      - chave: Tipo de fonte
        valor: Sites de produto, preço e notícia
        fonte: editorial
  - id: pesquisa-academica
    nome: Pesquisa acadêmica
    descricao: Revisão de literatura com papers citados e lacunas de evidência.
    funcionalidades:
      - "[[busca_na_web|Busca na web]]"
      - "[[contexto_longo|Contexto longo]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Assistente com leitura de artigos
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de papers por revisão
        fonte: editorial
      - chave: Tipo de fonte
        valor: Artigos revisados por pares
        fonte: editorial
  - id: pesquisa-tecnica-decisao
    nome: Pesquisa técnica para decisão
    descricao: Comparação de tecnologias com prós, contras e fontes oficiais.
    funcionalidades:
      - "[[busca_na_web|Busca na web]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Chat com busca e leitura de documentação
        fonte: editorial
      - chave: Escala típica
        valor: Poucas tecnologias comparadas
        fonte: editorial
      - chave: Tipo de fonte
        valor: Documentação oficial e repositórios
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Pesquisa aprofundada
## Descrição
Investigar um tema em várias fontes e entregar um relatório com referências.
## Quando aplicar
- Perguntas abertas que exigem várias fontes
- Relatórios com citações
## Funcionalidades necessárias
- [[busca_na_web|Busca na web]] - Consulta à web em tempo real, com resposta fundamentada em fontes.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[contexto_longo|Contexto longo]] - Janela de contexto grande o bastante para ler bases de código, contratos e longos históricos de uma vez.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. Relatórios gerados são portáteis, e manter várias fontes de busca evita dependência de um único fornecedor.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[pesquisa_e_conhecimento|Pesquisa e conhecimento]]
