---
id: modelo_de_linguagem
tipo: abordagem
nome: "Como funciona um modelo de linguagem"
descricao: "Um programa que aprendeu, lendo muito texto, a prever o próximo pedaço de texto. Repetindo essa previsão, ele escreve respostas, resumos e código."
exemplo: "\"O céu está cheio de...\" O modelo dá chance alta a \"estrelas\", menor a \"nuvens\" e quase nenhuma a \"parafusos\"."
quando_usar:
  - "Antes de colocar um modelo num produto, para saber o que esperar"
  - "Quando a resposta inventa algo ou muda a cada vez, e você quer entender por quê"
quando_evitar:
  - "Para conta exata, regra fixa ou consulta a um dado: código comum e banco acertam sempre e custam menos"
status: publicado
fonte_ids:
  - ml_crash_llm
  - ml_crash_transformers
  - attention_is_all_you_need
  - why_models_hallucinate
fontes:
  - id: ml_crash_llm
    tipo: artigo
    titulo: "Introduction to Large Language Models (Google Machine Learning Crash Course)"
    link: https://developers.google.com/machine-learning/crash-course/llm
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ml_crash_transformers
    tipo: artigo
    titulo: "LLMs: What's a large language model? (Google Machine Learning Crash Course)"
    link: https://developers.google.com/machine-learning/crash-course/llm/transformers
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: attention_is_all_you_need
    tipo: artigo
    titulo: "Attention Is All You Need"
    link: https://arxiv.org/abs/1706.03762
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: why_models_hallucinate
    tipo: artigo
    titulo: "Why Language Models Hallucinate"
    link: https://arxiv.org/abs/2509.04664
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - ia
  - modelos
---
# Como funciona um modelo de linguagem

## A ideia
O teclado do celular sugere a próxima palavra. Um modelo de linguagem faz o mesmo, **em escala enorme**: lê tudo o que veio antes, sugere o próximo pedaço, junta e recomeça. Ele não procura a resposta num arquivo. **Ele a escreve, pedaço por pedaço.**

```mermaid
flowchart TD
  A["Seu texto"]:::base --> B["Corta em pedaços: tokens"]:::base
  B --> C["Calcula a chance de cada próximo token"]:::foco
  C --> D["Escolhe um e junta ao texto"]:::foco
  D --> E{"Terminou?"}:::foco
  E -- "não" --> C
  E -- "sim" --> F["Resposta"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## As palavras que você vai ouvir
- **Token:** um pedaço de texto. Pode ser uma palavra, parte dela ou um sinal. É a unidade de preço e de limite.
- **Parâmetros:** os números ajustados no treino. É neles que fica o que o modelo aprendeu.
- **Contexto:** tudo o que ele enxerga agora: instrução, conversa, documentos e a própria resposta. Tem tamanho máximo.
- **Atenção:** o cálculo que diz quanto cada pedaço importa para entender os outros. Em "o animal não atravessou a rua porque **ele** estava cansado", liga "ele" ao animal.
- **Temperatura:** quanto a escolha pode variar. Baixa, quase sempre o mais provável. Alta, mais variedade.

## Como ele aprende
1. **Treino:** lê muito texto, tenta prever o que vem depois e ajusta os parâmetros a cada erro.
2. **Ajuste:** pessoas e exemplos ensinam a seguir instruções e a recusar certos pedidos.
3. **Uso:** os parâmetros ficam parados. **Em geral, ele não aprende com a sua conversa.** Parece lembrar porque a conversa é enviada de novo a cada mensagem.

## Por que ele inventa
Ele foi feito para continuar o texto de um jeito **provável**, e provável não é o mesmo que verdadeiro. Sem o fato, costuma preencher a lacuna com algo plausível. Isso se chama **alucinação**.

O que ajuda:
- Entregar o fato junto da pergunta: [[rag|RAG]].
- Dar uma ferramenta para buscar ou calcular: [[tool_use|Tool use]].
- Dizer que "não sei" é uma resposta aceita.
- Pedir a fonte, e **conferir a fonte**.

## Erros comuns
- Tratar como buscador. Ele pode não saber de nada recente.
- Confiar porque o texto é seguro de si. O tom não muda quando ele erra.
- Despejar todos os documentos no contexto. Custa mais, e o importante se perde.
- Colar segredo ou dado pessoal sem saber para onde vai.
- Deixar a saída agir sozinha em algo que não volta atrás.

## Para quem já tem experiência
- Temperatura zero reduz a variação e não garante resposta idêntica. Teste por propriedade e por taxa de acerto, e não por texto igual.
- Entrada e saída têm preço diferente, e a saída é gerada em sequência: resposta longa é o que mais pesa na latência. Instrução fixa no começo favorece o cache de prefixo.
- Para o modelo, instrução e dado são o mesmo texto. Um documento pode trazer ordens escondidas. Limite o que a saída consegue fazer: [[guardrails_llm|Guardrails]].
- Ajuste fino ensina forma e comportamento melhor do que fatos. Para fato que muda, recupere na hora.
- O nome do modelo pode apontar para outra versão amanhã. Fixe a versão e rode a avaliação antes de trocar.

## Próximo passo
Veja como a máquina compara significados: [[embeddings|Embeddings]].

Relacionado: [[avaliacao_e_deriva|Avaliação e deriva de modelos]], [[semantic_caching|Semantic Caching]] e [[human_in_the_loop|Human in the loop]].
