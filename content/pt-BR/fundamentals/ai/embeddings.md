---
id: embeddings
tipo: abordagem
nome: "Embeddings"
descricao: "Uma lista de números que representa o significado de um texto, imagem ou produto, para que a máquina consiga medir o quanto duas coisas se parecem."
exemplo: "Quem busca \"cancelar assinatura\" encontra o artigo \"Como encerrar meu plano\", mesmo sem nenhuma palavra igual."
quando_usar:
  - "Buscar por significado, e não só pela palavra exata"
  - "Recomendar parecidos, agrupar textos ou achar repetidos"
  - "Escolher os trechos que um modelo de linguagem vai receber"
quando_evitar:
  - "Busca por código, nome próprio ou número exato: a busca por palavra acerta mais"
  - "Regra que precisa ser explicada: \"ficaram perto\" é uma explicação fraca"
status: publicado
fonte_ids:
  - ml_crash_embeddings
  - ml_crash_espaco
  - sentence_embeddings
fontes:
  - id: ml_crash_embeddings
    tipo: artigo
    titulo: "Embeddings (Google Machine Learning Crash Course)"
    link: https://developers.google.com/machine-learning/crash-course/embeddings
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ml_crash_espaco
    tipo: artigo
    titulo: "Embedding space and static embeddings (Google Machine Learning Crash Course)"
    link: https://developers.google.com/machine-learning/crash-course/embeddings/embedding-space
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: sentence_embeddings
    tipo: artigo
    titulo: "Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks"
    link: https://arxiv.org/abs/1908.10084
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - ia
  - busca
---
# Embeddings

## A ideia
Um mapa. Num mapa de cidades, perto quer dizer **perto na estrada**. Num mapa de significados, perto quer dizer **parecido**. O embedding é o **endereço** de cada texto nesse mapa.

```mermaid
flowchart TD
  P["Pergunta: cancelar assinatura"]:::foco --> E["Vira um endereço no mapa"]:::base
  D["Artigos da ajuda, já com endereço"]:::base --> C["Procura os vizinhos mais próximos"]:::foco
  E --> C
  C --> R["Como encerrar meu plano"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Um mapa de papel tem duas direções. Aqui são **centenas ou milhares**, e ninguém sabe dizer o que cada uma significa sozinha. O que importa é a distância.

## Passo a passo de uma busca por significado
1. **Corte** os documentos em trechos que façam sentido sozinhos.
2. **Calcule** o embedding de cada trecho, uma vez, e guarde junto do texto.
3. Chegou a pergunta: calcule o embedding dela **com o mesmo modelo**.
4. **Busque** os trechos mais próximos.
5. Aplique as permissões: a pessoa pode ver esse documento?
6. Mostre, ou entregue a um modelo para responder: [[rag|RAG]].

## Como se mede "perto"
A medida mais comum é a **similaridade de cosseno**: compara a direção de duas listas de números. Quanto mais alta, mais parecidas.

Não existe nota mágica. 0,8 pode ser ótimo num modelo e fraco em outro. **Descubra o seu corte com exemplos reais.**

## Erros comuns
- Comparar embeddings de modelos diferentes. São mapas diferentes, e a distância não quer dizer nada.
- Trechos enormes, que misturam cinco assuntos num endereço só.
- Achar que parecido é igual. "Quero cancelar" e "não quero cancelar" podem ficar bem perto.
- Sempre devolver algo. O mais próximo pode estar longe: aceite "não encontrei".
- Esquecer de atualizar o embedding quando o texto muda.

## Para quem já tem experiência
- Some busca por palavra e por significado, e reordene no fim. Cada uma cobre a falha da outra: [[busca_hibrida_reranking|Busca híbrida e reranking]].
- Com poucos milhares de itens, compare com todos. Índice aproximado é mais rápido e perde alguns vizinhos: meça a cobertura contra a busca exata.
- Filtro de permissão aplicado depois da busca pode deixar a lista vazia. Filtre dentro dela.
- Trocar de modelo é migração: recalcule tudo em paralelo, compare e só então vire a chave. Guarde a versão do modelo ao lado de cada vetor.
- O vetor carrega informação do texto original. Dê a ele a mesma proteção, e apague os dois juntos.

## Próximo passo
Use os trechos achados para responder: [[rag|RAG]].

Relacionado: [[modelo_de_linguagem|Como funciona um modelo de linguagem]], [[semantic_caching|Semantic Caching]] e [[avaliacao_e_deriva|Avaliação e deriva de modelos]].
