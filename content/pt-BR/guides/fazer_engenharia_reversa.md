---
id: fazer_engenharia_reversa
tipo: guia-pratico
nome: Como fazer engenharia reversa
sigla: eng
descricao: 'Caminho para entender um software sem fonte: autorizar, isolar, fazer a triagem, analisar estática e dinamicamente, confirmar e registrar.'
exemplo: 'Um time precisa integrar com um coletor legado: registra a propriedade do sistema, descompila o cliente em ambiente isolado, observa o tráfego e documenta o protocolo com um teste que o reproduz.'
quando_usar:
  - Um software que você tem direito de examinar precisa ser entendido e não há fonte ou documentação.
  - Um artefato suspeito precisa ser analisado antes de ser confiado.
quando_evitar:
  - Quando não há autorização para o alvo.
  - Quando a documentação ou o fornecedor respondem a pergunta com menos custo.
fonte_ids:
  - mastg
  - dmca_1201
  - lei_9609
status: rascunho
raias:
  - id: eng_orq
    nome: Orquestração da análise
    responsabilidade: Encadear autorização, análise e registro.
    cor: '#607D8B'
    orquestradora: true
  - id: eng_ctx
    nome: Autorização e escopo
    responsabilidade: Fixar o que pode ser examinado e a pergunta a responder.
    cor: '#0072B2'
    orquestradora: false
  - id: eng_ent
    nome: Análise e evidências
    responsabilidade: Examinar o alvo e confirmar as conclusões.
    cor: '#009E73'
    orquestradora: false
nos:
  - id: eng_orq_s0
    raia: eng_orq
    tipo: inicio
    rotulo: Pergunta sobre um software sem fonte
    proximo:
      - para: eng_orq_c1
        condicao: ''
  - id: eng_orq_c1
    raia: eng_orq
    tipo: chamada
    rotulo: Registrar autorização e escopo
    proximo:
      - para: eng_orq_c2
        condicao: autorizado
      - para: eng_orq_e2
        condicao: sem_autorizacao
    raia_chamada: eng_ctx
  - id: eng_orq_c2
    raia: eng_orq
    tipo: chamada
    rotulo: Analisar e confirmar
    proximo:
      - para: eng_orq_e1
        condicao: pronta
    raia_chamada: eng_ent
  - id: eng_orq_e1
    raia: eng_orq
    tipo: fim
    rotulo: Resposta registrada com evidências
    proximo: []
    retorno: pronta
  - id: eng_orq_e2
    raia: eng_orq
    tipo: fim
    rotulo: Análise não iniciada
    proximo: []
    retorno: sem_autorizacao
  - id: eng_ctx_s0
    raia: eng_ctx
    tipo: inicio
    rotulo: Início do enquadramento
    proximo:
      - para: eng_ctx_t1
        condicao: ''
  - id: eng_ctx_t1
    raia: eng_ctx
    tipo: tarefa
    rotulo: Escrever pergunta, alvo e autorização
    proximo:
      - para: eng_ctx_g1
        condicao: ''
    passos:
      - ctx.autorizacao_e_escopo
      - ctx.pergunta_e_criterio
  - id: eng_ctx_g1
    raia: eng_ctx
    tipo: bifurcacao
    rotulo: Há autorização para este alvo?
    proximo:
      - para: eng_ctx_e1
        condicao: sim
      - para: eng_ctx_e2
        condicao: não
    eixo: compliance_dados
    pergunta: q.ha_autorizacao_para_o_alvo
  - id: eng_ctx_e1
    raia: eng_ctx
    tipo: fim
    rotulo: Escopo autorizado
    proximo: []
    retorno: autorizado
  - id: eng_ctx_e2
    raia: eng_ctx
    tipo: fim
    rotulo: Parar e buscar autorização
    proximo: []
    retorno: sem_autorizacao
  - id: eng_ent_s0
    raia: eng_ent
    tipo: inicio
    rotulo: Início da análise
    proximo:
      - para: eng_ent_t1
        condicao: ''
  - id: eng_ent_t1
    raia: eng_ent
    tipo: tarefa
    rotulo: Isolar e fazer a triagem
    proximo:
      - para: eng_ent_t2
        condicao: ''
    passos:
      - prep.ambiente_isolado
      - prep.triagem_do_alvo
  - id: eng_ent_t2
    raia: eng_ent
    tipo: tarefa
    rotulo: Analisar estática e dinamicamente
    proximo:
      - para: eng_ent_t3
        condicao: ''
    passos:
      - exec.analise_estatica
      - exec.analise_dinamica
  - id: eng_ent_t3
    raia: eng_ent
    tipo: tarefa
    rotulo: Confirmar e registrar
    proximo:
      - para: eng_ent_e1
        condicao: ''
    passos:
      - val.confirmar_hipoteses
      - ent.registrar_evidencias
  - id: eng_ent_e1
    raia: eng_ent
    tipo: fim
    rotulo: Conclusões confirmadas
    proximo: []
    retorno: pronta
perguntasDecisao:
  - id: q.ha_autorizacao_para_o_alvo
    pergunta: Há propriedade ou autorização escrita que cobre este alvo e as técnicas previstas?
    eixo: compliance_dados
  - id: q.o_alvo_pode_ser_hostil
    pergunta: O alvo pode ser malicioso e precisa de isolamento sem rede?
    eixo: compliance_dados
  - id: q.um_agente_pode_receber_o_alvo
    pergunta: A política de dados permite enviar trechos do alvo ao modelo de um agente?
    eixo: compliance_dados
objetivo: Responder a uma pergunta sobre um software sem o código-fonte, dentro de um escopo autorizado, com conclusões que outra pessoa consegue verificar.
preRequisitos:
  - Autorização ou propriedade do alvo.
  - Cópia do artefato com origem conhecida.
  - Ambiente isolado.
passos:
  - id: ctx.autorizacao_e_escopo
    titulo: Registrar autorização e escopo
    descricao: Anotar quem é o titular, qual a licença, o que pode ser examinado, com que fim e por quanto tempo. Sem isso, o fluxo termina.
    verificacao: Existe um registro escrito de autorização ou de propriedade que cobre o alvo e a técnica.
    depende: []
  - id: ctx.pergunta_e_criterio
    titulo: Definir a pergunta e o critério de resposta
    descricao: Escrever uma pergunta específica e a evidência que a responderia.
    verificacao: A pergunta cabe em uma frase e tem critério de conclusão.
    depende:
      - ctx.autorizacao_e_escopo
  - id: prep.ambiente_isolado
    titulo: Preparar o ambiente isolado
    descricao: Usar máquina virtual ou contêiner sem credenciais nem dados reais, com rede controlada, e guardar o hash do artefato original.
    verificacao: O hash está registrado e o ambiente não acessa segredos nem produção.
    depende:
      - ctx.pergunta_e_criterio
  - id: prep.triagem_do_alvo
    titulo: Fazer a triagem do alvo
    descricao: Identificar formato, arquitetura, linguagem, empacotamento e sinais de ofuscação, e escolher as ferramentas.
    verificacao: O tipo do artefato e as ferramentas escolhidas estão registrados.
    depende:
      - prep.ambiente_isolado
  - id: exec.analise_estatica
    titulo: Analisar sem executar
    descricao: Partir de textos, importações e URLs e seguir as referências até a função que responde à pergunta.
    verificacao: Há uma hipótese escrita que aponta funções ou trechos específicos.
    depende:
      - prep.triagem_do_alvo
  - id: exec.analise_dinamica
    titulo: Observar em execução
    descricao: Instrumentar ou depurar os pontos da hipótese e observar rede e arquivos.
    verificacao: Cada hipótese foi confirmada, descartada ou marcada como não verificada.
    depende:
      - exec.analise_estatica
  - id: val.confirmar_hipoteses
    titulo: Confirmar com um experimento independente
    descricao: Reproduzir o comportamento com uma entrada nova ou um teste que preveja a saída.
    verificacao: O experimento previu o resultado antes de observá-lo.
    depende:
      - exec.analise_dinamica
  - id: ent.registrar_evidencias
    titulo: Registrar conclusões, evidências e limites
    descricao: Documentar o que se sabe, como se sabe e o que ficou sem verificar, sem incluir segredos encontrados.
    verificacao: Outra pessoa consegue refazer o caminho e cada conclusão aponta sua evidência.
    depende:
      - val.confirmar_hipoteses
comoFazerHoje: []
checklistRefs: {}
armadilhas:
  - Começar a analisar sem registrar autorização.
  - Executar amostra desconhecida na máquina de trabalho.
  - Tratar a saída do descompilador ou do agente como fato sem confirmar.
  - Deixar um agente obedecer texto lido de dentro do alvo.
  - Instalar ferramenta por um fork ou pacote de nome parecido.
validacao:
  - A autorização está registrada e cobre o que foi feito.
  - Cada conclusão aponta a evidência.
  - Um experimento independente confirmou o comportamento.
  - O que ficou sem verificar está marcado.
padroes:
  - '[[threat_modeling|Modelagem de ameaças]]'
  - '[[least_privilege|Menor privilégio]]'
  - '[[prompt_injection|Injeção de prompt]]'
categorias:
  - '[[engenharia_reversa_ferramentas|Engenharia reversa]]'
  - '[[seguranca_codigo|Análise estática de segurança (SAST)]]'
  - '[[agente_codigo|Agente de código]]'
aliases:
  - Engenharia reversa na prática
grupo: Segurança
stacks: []
casosDeUso:
  - '[[engenharia_reversa_de_software|Engenharia reversa de software]]'
variacoes:
  - er-legado-sem-fonte
  - er-interoperabilidade
  - er-malware
  - er-auditoria-ctf
  - er-clean-room
  - er-protecao-propria
certificacoes: []
dataVerificacao: '2026-11-29'
tags:
  - guia-pratico
---
# Como fazer engenharia reversa

## Fundamentos
[[engenharia_reversa|Engenharia reversa]], [[analise_estatica|análise estática]], [[analise_dinamica|análise dinâmica]], [[descompilacao|descompilação]], [[reconstrucao_clean_room|clean room]] e [[ofuscacao_e_desofuscacao|ofuscação]].
## Relacionamentos
- **Hub:** [[hub_guides|Mapa de Guias Práticos]] e [[hub_fundamentals|Mapa de Fundamentos de Engenharia]]
