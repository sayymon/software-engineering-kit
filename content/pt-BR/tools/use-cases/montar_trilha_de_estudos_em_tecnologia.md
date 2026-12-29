---
id: montar_trilha_de_estudos_em_tecnologia
tipo: caso-de-uso
nome: Montar uma trilha de estudos em tecnologia
aliases:
  - estudos-e-carreira-freelance
  - Estudos e carreira (pessoa física)
descricao: Montar uma trilha de estudos em tecnologia com cursos, roadmaps, comunidade e uma base de notas própria.
funcionalidadesNecessarias:
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[busca_na_web|Busca na web]]"
  - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
categorias:
  - "[[aprendizado_cursos|Aprendizado e cursos]]"
  - "[[roadmaps_aprendizado|Roadmaps e aprendizado]]"
  - "[[comunidade_perguntas_respostas|Comunidade e perguntas e respostas]]"
  - "[[estudo_base_conhecimento|Estudo e base de conhecimento]]"
  - "[[playgrounds_utilitarios_online|Playgrounds e utilitários online]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: custo
porte:
  - freelance
segmentos:
  - educacao
nicho: aprendizado contínuo e transição de carreira
nivel: caso
eixo: cenario
macro: "[[vida_pessoal|Vida pessoal]]"
variacoes:
  - id: estudo-aprender-programar
    nome: Aprender a programar
    descricao: Trilhas gratuitas e roteiros para quem começa.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[raciocinio|Raciocínio]]"
    parametros:
      - chave: Porte
        valor: Pessoa física estudando
        fonte: editorial
      - chave: Regulação aplicável
        valor: Nenhuma específica
        fonte: editorial
      - chave: Volume típico
        valor: Algumas horas de estudo por semana
        fonte: editorial
  - id: estudo-transicao-carreira
    nome: Transição de carreira
    descricao: Mapa de habilidades, comunidade e base de notas de estudo.
    funcionalidades:
      - "[[busca_na_web|Busca na web]]"
      - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Pessoa física estudando
        fonte: editorial
      - chave: Regulação aplicável
        valor: Nenhuma específica
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de projetos e vagas no ano
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Montar uma trilha de estudos em tecnologia
## Descrição
Montar uma trilha de estudos em tecnologia com cursos, roadmaps, comunidade e uma base de notas própria.
## Quando aplicar
- Aprender uma linguagem ou área nova
- Preparar entrevistas e portfólio
## Pilha por categoria
- [[aprendizado_cursos|Aprendizado e cursos]] - conteúdo estruturado
- [[roadmaps_aprendizado|Roadmaps e aprendizado]] - mapa do que estudar e em que ordem
- [[comunidade_perguntas_respostas|Comunidade e perguntas e respostas]] - tirar dúvidas e ver soluções
- [[estudo_base_conhecimento|Estudo e base de conhecimento]] - notas e resumos conectados
- [[playgrounds_utilitarios_online|Playgrounds e utilitários online]] - praticar sem instalar nada
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Quem estuda por conta própria tem orçamento curto, e a opção gratuita de boa qualidade vence.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Porte:** pessoa física
- **Macro:** [[vida_pessoal|Vida pessoal]]
