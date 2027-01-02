---
id: roadmap_por_resultado
tipo: abordagem
nome: "Roadmap por resultado"
descricao: "Um plano que mostra os problemas a resolver e o resultado esperado de cada um, em vez de uma lista de funcionalidades com data."
exemplo: "Agora: fazer quem comprou voltar (recompra de 18% para 20%). Depois: reduzir dúvidas no pagamento."
quando_usar:
  - "Quando a lista de funcionalidades muda todo mês"
  - "Quando interessados pedem datas de ideias ainda sem prova"
quando_evitar:
  - "Quando há compromisso de contrato com escopo e data; registre esse à parte"
status: publicado
fonte_ids:
  - svpg_alternativa_ao_roadmap
  - gov_roadmap
fontes:
  - id: svpg_alternativa_ao_roadmap
    tipo: artigo
    titulo: "The Alternative to Roadmaps (SVPG)"
    link: https://www.svpg.com/the-alternative-to-roadmaps/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: gov_roadmap
    tipo: artigo
    titulo: "GOV.UK Service Manual, Developing a roadmap"
    link: https://www.gov.uk/service-manual/agile-delivery/developing-a-roadmap
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - produto
guia_ids:
  - tec_roadmap
---
# Roadmap por resultado

## A ideia
É o mapa da viagem, e não a lista de paradas com horário. Funcionalidade com data vira promessa antes de alguém saber se funciona. **O problema muda menos do que a solução.**

```mermaid
flowchart TD
  A["Agora: fazer quem comprou voltar"]:::bom --> D["Depois: reduzir dúvidas no pagamento"]:::foco --> M["Mais tarde: vender para empresas"]:::base
  A -. "certeza alta" .-> A2["Com métrica e meta"]:::bom
  M -. "certeza baixa" .-> M2["Só a direção"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Três colunas
- **Agora:** em andamento, com métrica e meta.
- **Depois:** o próximo problema, já com alguma evidência.
- **Mais tarde:** direção, sem detalhe.

## E quando pedem uma data?
Dê a data do que já tem evidência e está em entrega. Para o resto, diga quando vai saber mais.

## Para quem já tem experiência
- Quem pede data costuma ter um motivo real, como contrato ou campanha. Trate esses compromissos à parte, poucos e estudados.
- Um mapa por público: a diretoria vê problemas e metas, o time vê também as apostas.
- Reveja numa data fixa e conte o que mudou e por quê. Mapa que nunca muda não está sendo usado.
- Se a coluna "Agora" tem dez itens, ela não é "agora".

## Próximo passo
Falta escolher o primeiro problema? Veja [[priorizacao_de_produto|Priorização]].

Relacionado: [[resultado_e_entrega|Resultado contra entrega]] e [[priorizacao_de_produto|Priorização]].
