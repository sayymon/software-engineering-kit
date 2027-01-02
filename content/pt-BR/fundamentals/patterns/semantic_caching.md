---
id: semantic_caching
tipo: padrao
nome: Semantic Caching
aliases:
  - Cache semântico
descricao: Guarda respostas de LLM indexadas por embeddings da pergunta e reutiliza a resposta quando uma nova pergunta é semanticamente próxima, sem chamar o modelo.
fonte_ids:
  - gptcache_repo
  - arxiv_frugalgpt
exemplo: As perguntas "como cancelar a assinatura" e "quero cancelar meu plano" retornam a mesma resposta do cache.
quando_usar:
  - Chatbots e FAQs com muitas perguntas repetidas ou parafraseadas
  - Reduzir custo e latência em alto volume
  - Respostas estáveis, que não dependem de dados do usuário
quando_evitar:
  - Respostas personalizadas ou dependentes de dados que mudam
  - Domínios em que uma resposta ligeiramente errada tem custo alto
status: publicado
fontes:
  - id: gptcache_repo
    tipo: artigo
    titulo: "GPTCache: semantic cache for LLM queries (Zilliz)"
    link: https://github.com/zilliztech/GPTCache
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[orquestracao_llm|Orquestração de LLM]]"
  - "[[chave_valor_cache|Chave-valor e cache]]"
  - "[[vector_store|Vector store]]"
familia: ia
subfamilia: Custo e desempenho
problema: Perguntas parecidas chegam repetidamente e cada chamada custa tokens e latência, mesmo com respostas praticamente iguais.
tradeoffs:
  - "Ganha: custo e latência menores nos acertos de cache; paga: risco de servir resposta errada para pergunta parecida"
  - "Ganha: escala barata; paga: limiar de similaridade e invalidação exigem calibração"
consequencias:
  - O limiar de similaridade precisa ser medido com exemplos reais
  - Escopo do cache por tenant e por versão de prompt evita vazamentos
padroes:
  - "[[cache_aside|Cache-aside]]"
  - "[[model_cascade|Model Cascade]]"
  - "[[rag|RAG (padrão)]]"
casosDeUso:
  - "[[atendimento_e_suporte|Atendimento e suporte]]"
  - "[[chat_e_assistente_geral|Chat e assistente geral]]"
  - "[[rag_sobre_base_de_conhecimento|RAG sobre base de conhecimento]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Semantic Caching
<!-- padrao:gen -->

## A ideia
"Como cancelo?" e "quero cancelar meu plano" pedem a mesma coisa. Guarde a resposta da primeira e reaproveite na segunda, sem chamar o modelo.

```mermaid
flowchart TD
  P["Quero cancelar meu plano"]:::base --> S{"Parecida com alguma já respondida?"}:::foco
  S -- "muito" --> C["Devolve a resposta guardada"]:::bom
  S -- "pouco" --> M["Chama o modelo e guarda"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

**Parecida não é igual.** "Posso cancelar?" e "não posso cancelar?" são muito próximas e pedem respostas diferentes.

## Antes deste, tente
1. **Guardar por texto igual.** Não erra nunca e já pega os botões e as perguntas prontas.
2. **O recurso do provedor** que cobra menos pela parte repetida da instrução. O modelo ainda responde.
3. **Uma página de ajuda**, se dez perguntas respondem por quase tudo.

## Erros comuns
- Guardar resposta com dado da pessoa. A próxima recebe o dado de outra.
- Escolher o limite de semelhança no chute. Teste com pares reais, inclusive os que **parecem** iguais e não são.
- Não dar validade. A política mudou, e a resposta antiga continua.
- Reaproveitar pergunta que depende da anterior, como "e o outro?".

## Para quem já tem experiência
- Meça os acertos **errados**, e não só quantas chamadas foram evitadas.
- Separe por cliente, idioma, versão da instrução e permissões.
- Quem consegue guardar uma resposta ruim a entrega a todos. Só guarde o que passou pela verificação.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
