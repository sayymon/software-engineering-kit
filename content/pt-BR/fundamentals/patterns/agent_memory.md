---
id: agent_memory
tipo: padrao
nome: Agent Memory
aliases:
  - Memória de agente
descricao: "Dá ao agente memória além do contexto da conversa: curto prazo (histórico resumido), longo prazo (fatos e preferências em armazenamento externo) e episódica (experiências passadas)."
fonte_ids:
  - arxiv_memgpt
  - anthropic_engenharia_de_contexto
exemplo: O assistente guarda a preferência por respostas curtas e a recupera nas sessões seguintes.
quando_usar:
  - Assistentes que lembram preferências entre sessões
  - Agentes de longa duração com muitas etapas
  - Tarefas que reaproveitam aprendizados anteriores
quando_evitar:
  - Conversas curtas sem continuidade
  - Dados sensíveis sem política de retenção e de esquecimento
status: publicado
fontes:
  - id: arxiv_memgpt
    tipo: artigo
    titulo: "MemGPT: Towards LLMs as Operating Systems (Packer et al.)"
    link: https://arxiv.org/abs/2310.08560
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: anthropic_engenharia_de_contexto
    tipo: guia
    titulo: "Effective context engineering for AI agents (Anthropic)"
    link: https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[vector_store|Vector store]]"
  - "[[framework_agentes|Framework de agentes]]"
  - "[[chave_valor_cache|Chave-valor e cache]]"
familia: ia
subfamilia: Agentes e fluxos
problema: O contexto do modelo é finito e esquece o que ficou fora da janela, o que prejudica agentes de longa duração e personalização.
tradeoffs:
  - "Ganha: continuidade e personalização; paga: custo de armazenar, recuperar e manter a memória consistente"
  - "Ganha: janela de contexto mais enxuta; paga: memórias erradas ou obsoletas contaminam as respostas"
consequencias:
  - Política de retenção, correção e exclusão precisa existir (LGPD)
  - Memória recuperada usa os mesmos cuidados do RAG (relevância e permissão)
padroes:
  - "[[multi_agent|Multi-Agent]]"
  - "[[rag|RAG (padrão)]]"
  - "[[reflection|Reflection]]"
casosDeUso:
  - "[[agentes_autonomos_de_longa_duracao|Agentes autônomos de longa duração]]"
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[chat_e_assistente_geral|Chat e assistente geral]]"
  - "[[base_de_conhecimento_pessoal|Base de conhecimento pessoal]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Agent Memory
<!-- padrao:gen -->

## A ideia
O modelo não lembra de nada entre uma conversa e outra. Memória é um caderno: o sistema anota, guarda e relê o que interessa na hora certa.

```mermaid
flowchart TD
  C["Conversa de hoje"]:::base --> A{"Vale guardar?"}:::foco
  A -- "prefere respostas curtas" --> M[("Caderno da pessoa")]:::bom
  A -- "comentário do momento" --> X["Não guarda"]:::base
  M -- "na próxima conversa" --> N["Resposta já vem curta"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Três tipos
- **Da conversa:** o que foi dito agora. Quando enche, resume-se.
- **De fatos:** preferências e dados que valem por muito tempo.
- **De experiências:** o que já foi tentado e no que deu.

## Se você está começando
Um arquivo ou uma tabela com poucas anotações por pessoa resolve muita coisa. Busca por semelhança só faz falta quando as anotações não cabem mais no contexto.

## Erros comuns
- Guardar tudo. O irrelevante atrapalha mais do que ajuda.
- Não trocar o que mudou. "Mora em Recife" e "mudou para Natal" não podem valer juntos.
- Misturar pessoas ou clientes. O caderno de um nunca é lido para outro.
- Guardar dado sensível sem motivo nem prazo.

## Para quem já tem experiência
- Um texto malicioso guardado age em todas as conversas seguintes. Anote de onde veio cada memória e não a trate como ordem.
- A pessoa precisa ver, corrigir e apagar o que foi guardado, inclusive nos índices e resumos.
- Resumir perde informação. Deixe decisões e pendências fora do resumo, em lugar próprio.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
