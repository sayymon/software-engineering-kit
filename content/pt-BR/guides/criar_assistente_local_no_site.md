---
id: criar_assistente_local_no_site
tipo: guia-pratico
nome: Como criar um assistente local no site
sigla: ail
descricao: 'Caminho para um assistente que guia pelo conteúdo do site rodando no navegador: botões e respostas fixas, classificador por similaridade para texto livre, aprovação antes do download e medição com frases reais.'
exemplo: Um site de documentação ganha um painel de conversa com botões por assunto. Quem escreve livremente aprova o download de um classificador pequeno, que roda no navegador e leva à página certa sem enviar o texto a um servidor.
quando_usar:
- O site tem conteúdo próprio e as pessoas não sabem por onde começar.
- O texto das pessoas não deve sair do aparelho e não há orçamento para um servidor de modelo.
quando_evitar:
- Quando as pessoas precisam de explicações ou comparações escritas na hora, que um classificador não faz.
- Quando a busca e a navegação já resolvem.
fonte_ids:
- transformers_js_docs
- e5_small_model_card
fontes:
- id: transformers_js_docs
  tipo: artigo
  titulo: Transformers.js (documentação)
  link: https://huggingface.co/docs/transformers.js/index
  status_revisao: revisada
  proxima_revisao: 2027-06-08
- id: e5_small_model_card
  tipo: artigo
  titulo: multilingual-e5-small (ficha do modelo, licença MIT)
  link: https://huggingface.co/intfloat/multilingual-e5-small
  status_revisao: revisada
  proxima_revisao: 2027-06-08
status: rascunho
raias:
- id: ail_orq
  nome: Orquestração do assistente
  responsabilidade: Encadear contexto, abordagem e entrega até um assistente útil e honesto.
  cor: '#607D8B'
  orquestradora: true
- id: ail_ctx
  nome: Contexto e requisitos
  responsabilidade: Entender o que perguntam e fixar limites antes de escolher tecnologia.
  cor: '#0072B2'
  orquestradora: false
- id: ail_abd
  nome: Abordagem de entrega
  responsabilidade: Decidir entre assinar um serviço de conversa ou construir no navegador.
  cor: '#E69F00'
  orquestradora: false
- id: ail_ent
  nome: Implementação e entrega
  responsabilidade: Implementar, validar, publicar e revisar.
  cor: '#009E73'
  orquestradora: false
nos:
- id: ail_orq_s0
  raia: ail_orq
  tipo: inicio
  rotulo: Pessoas sem saber por onde começar no site
  proximo:
  - para: ail_orq_c1
    condicao: ''
- id: ail_orq_c1
  raia: ail_orq
  tipo: chamada
  rotulo: Reunir perguntas e limites
  proximo:
  - para: ail_orq_c2
    condicao: limites_definidos
  raia_chamada: ail_ctx
- id: ail_orq_c2
  raia: ail_orq
  tipo: chamada
  rotulo: Escolher entre assinar e construir
  proximo:
  - para: ail_orq_c3
    condicao: construir
  - para: ail_orq_c4
    condicao: assinar
  raia_chamada: ail_abd
- id: ail_orq_c3
  raia: ail_orq
  tipo: chamada
  rotulo: Implementar, validar e publicar
  proximo:
  - para: ail_orq_e1
    condicao: pronta
  raia_chamada: ail_ent
- id: ail_orq_c4
  raia: ail_orq
  tipo: chamada
  rotulo: Implementar, validar e publicar
  proximo:
  - para: ail_orq_e2
    condicao: pronta
  raia_chamada: ail_ent
- id: ail_orq_e1
  raia: ail_orq
  tipo: fim
  rotulo: Assistente no navegador em uso
  proximo: []
  retorno: construir
  saida:
    tipo: construir
    justificativa: Botões, índice próprio e um classificador pequeno no navegador mantêm o texto no aparelho e não têm custo por conversa.
    eixos:
    - compliance_dados
    - escala_volume
    - lock_in
    objetivo: reduzir_custo
    notas:
      construir:
        diferenciacao: 4
        tempo_ate_valor: 3
        custo_total: 5
        dependencia_fornecedor: 4
        risco: 3
      comprar:
        diferenciacao: 2
        tempo_ate_valor: 3
        custo_total: 3
        dependencia_fornecedor: 3
        risco: 3
      assinar:
        diferenciacao: 3
        tempo_ate_valor: 4
        custo_total: 2
        dependencia_fornecedor: 2
        risco: 3
    categoria: '[[inferencia_local|Inferência local]]'
- id: ail_orq_e2
  raia: ail_orq
  tipo: fim
  rotulo: Serviço de conversa assinado
  proximo: []
  retorno: assinar
  saida:
    tipo: assinar
    justificativa: Um serviço gerenciado responde em texto livre e explica temas, com custo por uso e envio do texto a terceiros.
    eixos:
    - prazo_entrega
    - time_maturidade
    - lock_in
    objetivo: cumprir_prazo
    notas:
      construir:
        diferenciacao: 4
        tempo_ate_valor: 2
        custo_total: 3
        dependencia_fornecedor: 4
        risco: 3
      comprar:
        diferenciacao: 2
        tempo_ate_valor: 3
        custo_total: 3
        dependencia_fornecedor: 3
        risco: 3
      assinar:
        diferenciacao: 3
        tempo_ate_valor: 5
        custo_total: 3
        dependencia_fornecedor: 2
        risco: 3
    categoria: '[[assistente_chat|Assistente de chat]]'
- id: ail_ctx_s0
  raia: ail_ctx
  tipo: inicio
  rotulo: Início do levantamento
  proximo:
  - para: ail_ctx_t1
    condicao: ''
- id: ail_ctx_t1
  raia: ail_ctx
  tipo: tarefa
  rotulo: Reunir perguntas reais e limites
  proximo:
  - para: ail_ctx_e1
    condicao: ''
  passos:
  - ctx.ail_perguntas_reais
- id: ail_ctx_e1
  raia: ail_ctx
  tipo: fim
  rotulo: Perguntas e limites definidos
  proximo: []
  retorno: limites_definidos
- id: ail_abd_s0
  raia: ail_abd
  tipo: inicio
  rotulo: Início da escolha
  proximo:
  - para: ail_abd_g1
    condicao: ''
- id: ail_abd_g1
  raia: ail_abd
  tipo: bifurcacao
  rotulo: O texto precisa ficar no aparelho?
  proximo:
  - para: ail_abd_e1
    condicao: sim
  - para: ail_abd_g2
    condicao: não
  eixo: compliance_dados
  pergunta: q.ail_texto_fica_no_aparelho
- id: ail_abd_g2
  raia: ail_abd
  tipo: bifurcacao
  rotulo: Precisa explicar e comparar em texto livre?
  proximo:
  - para: ail_abd_e2
    condicao: sim
  - para: ail_abd_g3
    condicao: não
  eixo: prazo_entrega
  pergunta: q.ail_precisa_gerar_texto
- id: ail_abd_g3
  raia: ail_abd
  tipo: bifurcacao
  rotulo: Custo por conversa pesa?
  proximo:
  - para: ail_abd_e1
    condicao: sim
  - para: ail_abd_e1
    condicao: não
  eixo: escala_volume
  pergunta: q.ail_custo_por_conversa
- id: ail_abd_e1
  raia: ail_abd
  tipo: fim
  rotulo: Construir no navegador
  proximo: []
  retorno: construir
- id: ail_abd_e2
  raia: ail_abd
  tipo: fim
  rotulo: Assinar um serviço de conversa
  proximo: []
  retorno: assinar
- id: ail_ent_s0
  raia: ail_ent
  tipo: inicio
  rotulo: Início da entrega
  proximo:
  - para: ail_ent_t1
    condicao: ''
- id: ail_ent_t1
  raia: ail_ent
  tipo: tarefa
  rotulo: Roteiro, textos e índice
  proximo:
  - para: ail_ent_t2
    condicao: ''
  passos:
  - prep.ail_roteiro_e_textos
  - prep.ail_indice_do_conteudo
- id: ail_ent_t2
  raia: ail_ent
  tipo: tarefa
  rotulo: Classificador e aprovação do download
  proximo:
  - para: ail_ent_t3
    condicao: ''
  passos:
  - exec.ail_classificador
  - exec.ail_consentimento
- id: ail_ent_t3
  raia: ail_ent
  tipo: tarefa
  rotulo: Validar, publicar e revisar
  proximo:
  - para: ail_ent_e1
    condicao: ''
  passos:
  - val.ail_frases_de_outras_pessoas
  - ent.ail_publicar_com_versao_fixa
  - ops.ail_revisar
- id: ail_ent_e1
  raia: ail_ent
  tipo: fim
  rotulo: Assistente publicado e revisado
  proximo: []
  retorno: pronta
perguntasDecisao:
- id: q.ail_texto_fica_no_aparelho
  pergunta: O que a pessoa escreve precisa ficar no aparelho dela?
  eixo: compliance_dados
- id: q.ail_precisa_gerar_texto
  pergunta: As pessoas precisam que o assistente explique e compare em texto livre, já nos primeiros dias?
  eixo: prazo_entrega
- id: q.ail_custo_por_conversa
  pergunta: O volume de conversas torna o preço por uso de um serviço um problema?
  eixo: escala_volume
objetivo: Levar cada pessoa à página certa por conversa guiada, sem inventar conteúdo e sem enviar o texto dela a um servidor quando a abordagem é construir.
preRequisitos:
- Conteúdo do site com nomes e resumos.
- Build que consiga gerar um índice.
- Lista de perguntas reais de quem usa.
passos:
- id: ctx.ail_perguntas_reais
  titulo: Reunir as perguntas reais e os limites
  descricao: Escrever o que as pessoas vão perguntar, inclusive o que fica fora, e decidir o que pode sair do aparelho delas.
  verificacao: Há uma lista de perguntas de teste e a regra sobre dados escrita.
  depende: []
- id: prep.ail_roteiro_e_textos
  titulo: Desenhar o roteiro, os botões e os textos
  descricao: Cobrir o caminho principal com botões e respostas fixas, que funcionam sem nenhum download.
  verificacao: Cada pergunta frequente tem um caminho por botão e um texto aprovado.
  depende:
  - ctx.ail_perguntas_reais
- id: prep.ail_indice_do_conteudo
  titulo: Gerar o índice do conteúdo no build
  descricao: Publicar um arquivo leve com nome, resumo, tipo, categorias e endereço de cada página.
  verificacao: As respostas apontam só para páginas que existem no índice.
  depende:
  - prep.ail_roteiro_e_textos
- id: exec.ail_classificador
  titulo: Entender texto livre com um classificador por similaridade
  descricao: Comparar a frase com exemplos de cada intenção usando um modelo pequeno de embeddings em segundo plano, e perguntar quando houver dúvida.
  verificacao: Com frases que não estão nos exemplos, os erros e as dúvidas foram medidos.
  depende:
  - prep.ail_indice_do_conteudo
- id: exec.ail_consentimento
  titulo: Pedir aprovação antes de baixar
  descricao: Informar tamanho, origem e o que fica guardado, permitir apagar e manter o caminho sem download.
  verificacao: Nenhum pedido externo acontece antes do aceite, conferido por teste.
  depende:
  - exec.ail_classificador
- id: val.ail_frases_de_outras_pessoas
  titulo: Validar com frases de outras pessoas
  descricao: Testar com quem não escreveu os exemplos, em computador e celular, e transformar cada falha em teste.
  verificacao: As falhas encontradas viraram testes automáticos.
  depende:
  - exec.ail_consentimento
- id: ent.ail_publicar_com_versao_fixa
  titulo: Publicar com versão fixa da biblioteca e do modelo
  descricao: Empacotar a biblioteca no build e apontar o modelo para uma revisão fixa.
  verificacao: O site publicado não depende de endereço que muda sozinho.
  depende:
  - val.ail_frases_de_outras_pessoas
- id: ops.ail_revisar
  titulo: Revisar exemplos e respostas
  descricao: Atualizar exemplos, textos e assuntos quando o conteúdo mudar.
  verificacao: A revisão tem data e responsável.
  depende:
  - ent.ail_publicar_com_versao_fixa
comoFazerHoje: []
checklistRefs: {}
armadilhas:
- 'Usar um modelo de texto pequeno para responder fatos: nos testes deste kit ele inventou itens e se perdeu.'
- Medir acerto com as mesmas frases que serviram de exemplo.
- Baixar o modelo sem pedir.
- Recusar quando há dúvida, em vez de perguntar.
- Repetir a mesma resposta.
validacao:
- Os botões funcionam sem download.
- Nenhum pedido externo antes do aceite.
- A pessoa consegue apagar o que foi baixado.
- Perguntas sobre privacidade e autoria têm resposta verdadeira.
- As falhas encontradas viraram testes.
padroes:
- '[[strategy|Strategy (GoF)]]'
- '[[facade|Facade (GoF)]]'
categorias:
- '[[inferencia_local|Inferência local]]'
- '[[assistente_chat|Assistente de chat]]'
- '[[pesquisa_busca|Pesquisa e busca]]'
aliases:
- Chatbot no navegador
- Assistente de site sem servidor
grupo: IA aplicada
stacks: []
casosDeUso:
- '[[busca_semantica_em_acervos|Busca semântica em acervos]]'
variacoes: []
certificacoes: []
dataVerificacao: 2026-12-08
tags:
- guia-pratico
---
# Como criar um assistente local no site

## Relacionamentos
- **Hub:** [[hub_guides|Mapa de Guias Práticos]]
