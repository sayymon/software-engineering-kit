---
id: hipotese_de_produto
tipo: abordagem
nome: "Hipótese de produto e experimento"
descricao: "Uma aposta escrita de um jeito que o resultado possa provar errada, com o teste mais barato para isso."
exemplo: "Acreditamos que mostrar o cupom no carrinho aumenta a recompra. Vamos saber em 2 semanas, se passar de 20%."
quando_usar:
  - "Quando a ideia parece boa, mas ninguém tem prova"
  - "Antes de investir semanas de trabalho"
quando_evitar:
  - "Quando a resposta já é conhecida"
  - "Com poucas pessoas usando, em que um teste A/B não conclui nada"
status: publicado
fonte_ids:
  - producttalk_descoberta
  - nng_teste_ab
  - svpg_quatro_riscos
fontes:
  - id: svpg_quatro_riscos
    tipo: artigo
    titulo: "The Four Big Risks (SVPG)"
    link: https://www.svpg.com/four-big-risks/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - produto
---
# Hipótese de produto e experimento

## A ideia
Uma aposta escrita de um jeito que o resultado possa **provar errada**. Sem forma de dar errado, é só opinião.

```mermaid
flowchart TD
  A["Acreditamos que esta mudança causa este resultado"]:::base --> L["Combinamos o número e o prazo antes"]:::foco
  L --> T["Teste mais barato possível"]:::base
  T --> R{"Passou do número?"}:::foco
  R -- "sim" --> S["Investe mais"]:::bom
  R -- "não" --> N["Muda ou descarta"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Os dois finais são bons: você aprendeu antes de gastar.

## Modelo
Acreditamos que **mudança** vai causar **resultado** para **público**. Vamos saber quando **métrica** passar de **limiar** em **prazo**.

## Do teste mais barato ao mais caro
1. Dado que já existe.
2. Conversa ou protótipo.
3. Versão manual, feita por uma pessoa.
4. Experimento com parte do público.

## Depois do teste
Escreva o que aprendeu, mesmo quando a hipótese cai. Uma ideia descartada cedo é economia.

## Para quem já tem experiência
- Separe os riscos: a pessoa quer? consegue usar? dá para construir? serve ao negócio? Teste primeiro o que mais ameaça.
- Calcule antes quantas pessoas o teste precisa. Parar quando o número agrada dá falso positivo.
- Acompanhe também o que não pode piorar. Mais cliques com menos compras é derrota.
- O que a pessoa faz vale mais do que o que ela diz que faria.

## Próximo passo
Precisa pôr algo na mão das pessoas para descobrir? Veja [[mvp|MVP]].

Relacionado: [[mvp|MVP]], [[tec_criterio_de_parada|Critério de parada]] e [[tec_teste_de_usabilidade|Teste de usabilidade]].
