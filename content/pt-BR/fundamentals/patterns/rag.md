---
id: rag
tipo: padrao
nome: RAG
aliases:
  - Retrieval-Augmented Generation
  - Geração aumentada por recuperação
descricao: Recupera trechos relevantes de uma base de conhecimento e os injeta no prompt para que o modelo responda com base neles, em vez de depender apenas do que aprendeu no treino.
fonte_ids:
  - arxiv_rag
  - anthropic_agents
exemplo: O assistente de suporte busca os 5 trechos mais próximos da pergunta na base de ajuda e responde citando os links.
quando_usar:
  - Perguntas sobre documentos internos, políticas, contratos e bases de suporte
  - Respostas que precisam citar a fonte
  - Dados que mudam com frequência, sem retreinar o modelo
quando_evitar:
  - Conhecimento pequeno que cabe inteiro no contexto (prefira o contexto direto)
  - Tarefas de raciocínio puro ou geração criativa sem base factual
status: publicado
categorias:
  - "[[rag_categoria|Ferramentas de RAG]]"
  - "[[vector_store|Vector store]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
familia: ia
subfamilia: RAG
problema: Modelos não conhecem dados privados nem recentes e tendem a inventar respostas quando faltam fatos.
tradeoffs:
  - "Ganha: respostas atualizadas e citáveis sem fine-tuning; paga: pipeline de ingestão, chunking, indexação e avaliação para manter"
  - "Ganha: menos alucinação; paga: qualidade limitada pela recuperação (a resposta só é boa se o trecho certo aparecer)"
consequencias:
  - Qualidade de chunking, embeddings e reranking domina o resultado
  - Permissões por documento precisam ser respeitadas na recuperação
padroes:
  - "[[agent_memory|Agent Memory]]"
  - "[[agentic_rag|Agentic RAG]]"
  - "[[busca_hibrida_reranking|Busca Híbrida e Reranking]]"
  - "[[graphrag|GraphRAG]]"
  - "[[semantic_caching|Semantic Caching]]"
casosDeUso:
  - "[[rag_sobre_base_de_conhecimento|RAG sobre base de conhecimento]]"
  - "[[prototipacao_de_rag|Prototipação de RAG]]"
  - "[[busca_semantica_em_acervos|Busca semântica em acervos]]"
  - "[[atendimento_e_suporte|Atendimento e suporte]]"
  - "[[base_de_conhecimento_pessoal|Base de conhecimento pessoal]]"
variacoes: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# RAG
<!-- padrao:gen -->

## A ideia
É a prova com consulta. Antes de responder, o sistema procura os trechos certos nos seus documentos e os entrega ao modelo junto com a pergunta.

```mermaid
flowchart TD
  P["Pergunta: qual é o prazo de troca?"]:::base --> B["Busca nos seus documentos"]:::foco --> T["3 trechos da política de troca"]:::base --> M["Modelo responde com base neles"]:::foco --> R["30 dias, com link para a página"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Se a busca não trouxer o trecho certo, o modelo não tem como acertar. **A maior parte do trabalho está na busca.**

## Você precisa disto?
Se os documentos cabem inteiros na instrução, mande-os inteiros. É mais simples e não erra a busca. Use RAG quando há material demais, quando ele muda sempre ou quando cada pessoa pode ver uma parte.

## Por onde começar
1. Separe 30 perguntas reais, com a resposta e o documento certo.
2. Monte a busca e veja em quantas o trecho certo aparece.
3. Só então ligue o modelo.

## Erros comuns
- Ajustar a instrução quando o problema é a busca. Olhe os trechos primeiro.
- Cortar o texto no meio de uma tabela ou de uma regra.
- Não permitir "não encontrei". O modelo completa com o que imagina.
- Ignorar permissões. Filtre **na busca**: depois que o trecho chega ao modelo, já é tarde.
- Esquecer de apagar do índice o documento que foi removido.

## Para quem já tem experiência
- Meça em separado: o trecho certo veio? A resposta é fiel a ele? São defeitos diferentes.
- Citar a fonte não garante fidelidade. Confira se o trecho citado sustenta a frase.
- Documento também é entrada de fora e pode trazer instruções escondidas.
- Próximos passos, um por vez e com medição: [[busca_hibrida_reranking|Busca Híbrida e Reranking]], depois [[agentic_rag|Agentic RAG]].

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
