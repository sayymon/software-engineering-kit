---
id: carro_e_mobilidade
tipo: caso-de-uso
nome: Carro e mobilidade
aliases: []
descricao: Usar aplicativos e assistentes no carro para navegação, manutenção e carregamento.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[voz_em_tempo_real|Voz em tempo real]]"
  - "[[busca_na_web|Busca na web]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[contexto_longo|Contexto longo]]"
categorias:
  - "[[android_utilitarios|Android utilitários]]"
  - "[[carro|Carro conectado]]"
  - "[[apps_ia_celular|Apps de IA no celular]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
  - pequena
segmentos:
  - geral
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[dispositivos_e_ambientes|Dispositivos e ambientes]]"
variacoes:
  - id: carro-projecao-celular
    nome: Projeção do celular
    descricao: Mapas, música e mensagens na tela do carro.
    funcionalidades:
      - "[[voz_em_tempo_real|Voz em tempo real]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Plataforma do carro
        valor: Android Auto no celular com Android 9 (API 28) ou superior
        fonte: https://developer.android.com/training/cars
      - chave: Ambiente de execução
        valor: Celular conectado ao carro
        fonte: editorial
      - chave: Escala típica
        valor: Uma pessoa por veículo
        fonte: editorial
    verificadoEm: 2026-11-22
  - id: carro-navegacao
    nome: Navegação e rotas
    descricao: Trânsito, paradas e alertas.
    funcionalidades:
      - "[[busca_na_web|Busca na web]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Plataforma do carro
        valor: Android Auto no celular ou Android Automotive OS embarcado no carro
        fonte: https://developer.android.com/training/cars
      - chave: Ambiente de execução
        valor: Celular ou sistema do carro
        fonte: editorial
      - chave: Escala típica
        valor: Trajetos diários e viagens
        fonte: editorial
    verificadoEm: 2026-11-22
  - id: carro-diagnostico
    nome: Diagnóstico do veículo
    descricao: Leitura de falhas e dados do motor.
    funcionalidades:
      - "[[raciocinio|Raciocínio]]"
      - "[[contexto_longo|Contexto longo]]"
    excecao: ""
    parametros:
      - chave: Plataforma do carro
        valor: Celular com adaptador OBD
        fonte: editorial
      - chave: Ambiente de execução
        valor: Aplicativo no celular
        fonte: editorial
      - chave: Escala típica
        valor: Um veículo
        fonte: editorial
  - id: carro-eletrico
    nome: Carro elétrico e carregamento
    descricao: Planejar viagem com pontos de recarga.
    funcionalidades:
      - "[[raciocinio|Raciocínio]]"
      - "[[busca_na_web|Busca na web]]"
    parametros:
      - chave: Plataforma do carro
        valor: Aplicativo de rota e mapa de carregadores
        fonte: editorial
      - chave: Ambiente de execução
        valor: Celular e tela do carro
        fonte: editorial
      - chave: Escala típica
        valor: Viagens longas com paradas de recarga
        fonte: editorial
  - id: carro-assistente-voz
    nome: Assistente de voz
    descricao: Comandos falados e resumo de mensagens.
    funcionalidades:
      - "[[voz_em_tempo_real|Voz em tempo real]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Plataforma do carro
        valor: Celular ou carro com microfone
        fonte: editorial
      - chave: Ambiente de execução
        valor: Assistente de voz no carro
        fonte: editorial
      - chave: Escala típica
        valor: Mensagens e rotinas durante a direção
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Carro e mobilidade
## Descrição
Usar aplicativos e assistentes no carro para navegação, manutenção e carregamento.
## Quando aplicar
- Carro com Android Auto ou CarPlay
- Carro elétrico ou conectado
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[voz_em_tempo_real|Voz em tempo real]] - Conversa falada com baixa latência, com interrupção natural e entrada de áudio contínua.
- [[busca_na_web|Busca na web]] - Consulta à web em tempo real, com resposta fundamentada em fontes.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[contexto_longo|Contexto longo]] - Janela de contexto grande o bastante para ler bases de código, contratos e longos históricos de uma vez.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Localização e hábitos de direção são dados sensíveis e a política do aplicativo decide.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[dispositivos_e_ambientes|Dispositivos e ambientes]]
