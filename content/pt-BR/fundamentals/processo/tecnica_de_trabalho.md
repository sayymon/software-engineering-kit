---
id: tecnica_de_trabalho
tipo: abordagem
nome: "Técnica"
glossario: true
aliases:
  - "estratégia de trabalho"
descricao: "Um jeito conhecido de fazer uma tarefa, com passos, situação em que ajuda e situação em que atrapalha."
exemplo: "Para achar a mudança que causou um defeito, dá para testar a versão do meio e descartar metade a cada vez. Isso é uma técnica."
quando_usar:
  - "Quando a tarefa já foi resolvida por muita gente e há um caminho testado"
  - "Ao comparar formas de fazer a mesma coisa"
quando_evitar:
  - "Quando a técnica custa mais do que o problema"
status: publicado
fonte_ids:
  - wiki_boa_pratica
fontes:
  - id: wiki_boa_pratica
    tipo: artigo
    titulo: "Best practice (Wikipedia)"
    link: https://en.wikipedia.org/wiki/Best_practice
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Técnica

## A ideia
É a **receita**. A ferramenta é a panela: a mesma receita funciona em panelas diferentes.

```mermaid
flowchart TD
  T["Tarefa: achar a mudança que causou o defeito"]:::base --> C["Técnica: testar a versão do meio e descartar metade"]:::foco
  C --> F["Ferramenta: a que você já tem"]:::base
  F --> R["Achou em poucos passos"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Ela não depende de um produto específico.

## Três palavras parecidas
- **Técnica:** como fazer uma tarefa.
- **Estratégia:** a direção escolhida entre opções, como fazer em casa ou contratar.
- **Ferramenta:** o que se usa para aplicar a técnica.

## Como escolher
Leia primeiro quando evitar. É a parte que mais economiza tempo.

## Para quem já tem experiência
- Técnica consagrada em uma empresa grande pode não servir à sua. Pergunte que problema ela resolvia lá.
- Experimente em uma demanda e compare com o jeito de antes. Adotar em tudo de uma vez impede de saber se ajudou.
- Retirar uma técnica que não ajuda é tão importante quanto adotar.
- Sem entender o porquê, a técnica vira ritual: os passos ficam e o resultado some.

## Próximo passo
Quer experimentar uma agora? Comece pelos [[tec_x5_whys|5 porquês]], que ajudam a achar a causa de um problema.

Relacionado: [[playbook|Playbook]] e [[tarefa_do_fluxo|Tarefa]].
