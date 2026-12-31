---
id: documentacao_de_software
tipo: caso-de-uso
nome: Documentação de software
aliases: []
descricao: Escrever e manter README, guias, referência de API e decisões de arquitetura.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[geracao_de_infografico|Geração de infográfico]]"
  - "[[raciocinio|Raciocínio]]"
categorias:
  - "[[documentacao_diagramas|Documentação]]"
  - "[[diagramas|Diagramas]]"
  - "[[testes_documentacao_apis|Testes e mocks de APIs]]"
  - "[[clientes_http_api|Clientes HTTP e API]]"
  - "[[depuracao_de_rede|Depuração de rede e túneis]]"
  - "[[documentacao_referencia|Documentação e referência de APIs]]"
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
  - desenvolvimento-software
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[desenvolvimento_de_software|Desenvolvimento de software]]"
variacoes:
  - id: doc-readme-guias
    nome: README e guias
    descricao: Instalação, uso e contribuição.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[geracao_de_codigo|Geração de código]]"
    parametros:
      - chave: Ambiente de execução
        valor: Repositório do projeto
        fonte: editorial
      - chave: Escala típica
        valor: Um README por repositório
        fonte: editorial
      - chave: Público do documento
        valor: Quem instala e contribui
        fonte: editorial
  - id: doc-referencia-api
    nome: Referência de API
    descricao: Contrato, exemplos e ambiente de teste.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Portal ou cliente de API
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de endpoints
        fonte: editorial
      - chave: Público do documento
        valor: Quem integra a API
        fonte: editorial
  - id: doc-diagramas-codigo
    nome: Diagramas como código
    descricao: Fluxos e arquiteturas versionados.
    funcionalidades:
      - "[[geracao_de_infografico|Geração de infográfico]]"
      - "[[geracao_de_codigo|Geração de código]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Repositório com diagramas versionados
        fonte: editorial
      - chave: Escala típica
        valor: Diagramas revisados em pull request
        fonte: editorial
      - chave: Público do documento
        valor: Quem mantém a arquitetura
        fonte: editorial
  - id: doc-adr
    nome: Decisões de arquitetura
    descricao: Registro de contexto, opções e consequências.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Wiki ou pasta de decisões no repositório
        fonte: editorial
      - chave: Escala típica
        valor: Um registro por decisão
        fonte: editorial
      - chave: Público do documento
        valor: Time atual e futuros mantenedores
        fonte: editorial
  - id: doc-site-publico
    nome: Site de documentação
    descricao: Portal pesquisável com versões.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[geracao_de_codigo|Geração de código]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Site estático publicado com busca
        fonte: editorial
      - chave: Escala típica
        valor: Centenas de páginas com versões
        fonte: editorial
      - chave: Público do documento
        valor: Usuários finais e comunidade
        fonte: editorial
    verificadoEm: 2026-11-23
tags:
  - caso-de-uso
  - ferramenta
---
# Documentação de software
## Descrição
Escrever e manter README, guias, referência de API e decisões de arquitetura.
## Quando aplicar
- Biblioteca ou serviço interno
- API pública
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
- [[geracao_de_infografico|Geração de infográfico]] - Criação de infográficos e diagramas a partir de texto ou notas.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. Documentação é ativo de longa vida e formatos abertos evitam retrabalho.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[desenvolvimento_de_software|Desenvolvimento de software]]
