---
id: reunioes_e_atas
tipo: caso-de-uso
nome: Reuniões e atas
aliases: []
descricao: Preparar, conduzir e registrar reuniões com pauta, transcrição, ata e encaminhamentos.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[transcricao_de_audio|Transcrição de áudio]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[busca_semantica|Busca semântica]]"
categorias:
  - "[[comunicacao_equipe|Comunicação de equipe]]"
  - "[[reunioes_transcricao|Reuniões e transcrição]]"
  - "[[wiki_base_conhecimento|Wiki e base de conhecimento]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - escritorio-produtividade
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[produtividade_e_trabalho|Produtividade e trabalho]]"
variacoes:
  - id: reuniao-pauta
    nome: Pauta e preparação
    descricao: Pauta, contexto e perguntas antes da reunião.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time de qualquer porte
        fonte: editorial
      - chave: Volume típico
        valor: Várias reuniões por semana
        fonte: editorial
      - chave: Etapa da reunião
        valor: Antes da reunião
        fonte: editorial
  - id: reuniao-transcricao
    nome: Transcrição em tempo real
    descricao: Texto da fala com identificação de participantes.
    funcionalidades:
      - "[[transcricao_de_audio|Transcrição de áudio]]"
      - "[[geracao_de_texto|Geração de texto]]"
    parametros:
      - chave: Porte
        valor: Time de qualquer porte
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de reuniões por mês
        fonte: editorial
      - chave: Etapa da reunião
        valor: Durante a reunião
        fonte: editorial
  - id: reuniao-ata-encaminhamentos
    nome: Ata e encaminhamentos
    descricao: Decisões, responsáveis e prazos extraídos.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    parametros:
      - chave: Porte
        valor: Time de qualquer porte
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de atas por mês
        fonte: editorial
      - chave: Etapa da reunião
        valor: Depois da reunião
        fonte: editorial
  - id: reuniao-videoconferencia
    nome: Videoconferência
    descricao: Chamadas com gravação e compartilhamento de tela.
    funcionalidades:
      - "[[transcricao_de_audio|Transcrição de áudio]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time distribuído
        fonte: editorial
      - chave: Volume típico
        valor: Reuniões diárias
        fonte: editorial
      - chave: Etapa da reunião
        valor: Chamada com gravação
        fonte: editorial
  - id: reuniao-registro-wiki
    nome: Registro na base de conhecimento
    descricao: Ata publicada e pesquisável no wiki da equipe.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[busca_semantica|Busca semântica]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Empresa em crescimento
        fonte: editorial
      - chave: Volume típico
        valor: Centenas de atas arquivadas
        fonte: editorial
      - chave: Etapa da reunião
        valor: Publicação e busca
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Reuniões e atas
## Descrição
Preparar, conduzir e registrar reuniões com pauta, transcrição, ata e encaminhamentos.
## Quando aplicar
- Reuniões recorrentes de equipe
- Entrevistas e reuniões com clientes
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[transcricao_de_audio|Transcrição de áudio]] - Conversão de fala em texto, com tempo e identificação de falantes quando disponível.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
- [[busca_semantica|Busca semântica]] - Recuperação de itens por similaridade de significado, em vez de palavras exatas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Reunião traz dados de clientes e de pessoas, então onde o áudio é processado decide.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[produtividade_e_trabalho|Produtividade e trabalho]]
