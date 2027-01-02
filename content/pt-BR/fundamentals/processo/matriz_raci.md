---
id: matriz_raci
tipo: abordagem
nome: "Matriz RACI"
glossario: true
aliases:
  - "RACI"
  - "matriz de responsabilidades"
descricao: "Tabela que diz, para cada tarefa, quem faz (R), quem aprova (A), quem é consultado (C) e quem é informado (I)."
exemplo: "Na publicação de uma versão, quem opera o sistema faz, a liderança técnica aprova, segurança é consultada e o atendimento é informado."
quando_usar:
  - "Quando duas pessoas acham que a decisão é da outra"
  - "Quando o trabalho cruza mais de um time"
quando_evitar:
  - "Em um time pequeno que já combina tudo na mesma conversa"
  - "Para tarefas de minutos"
status: publicado
fonte_ids:
  - raci_chart
fontes:
  - id: raci_chart
    tipo: artigo
    titulo: "Understanding and using RACI charts"
    link: https://www.atlassian.com/work-management/project-management/raci-chart
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Matriz RACI

## A ideia
Quando duas pessoas acham que a decisão é da outra, ninguém decide. A matriz responde, para cada tarefa: **quem faz, quem responde, quem opina e quem fica sabendo**.

```mermaid
flowchart TD
  T["Publicar a versão"]:::foco
  T --> R["R: quem opera faz"]:::base
  T --> A["A: a liderança técnica responde, e só ela"]:::bom
  T --> O["C: segurança opina antes. I: atendimento fica sabendo"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

As letras são as iniciais em inglês.

| Letra | Significado | Quantos |
|---|---|---|
| R | Faz o trabalho | Um ou mais |
| A | Responde pelo resultado e aprova | Só um |
| C | Dá opinião antes | Poucos |
| I | Fica sabendo depois | Quem precisar |

## Como montar
1. Liste as tarefas nas linhas e os papéis nas colunas.
2. Marque primeiro o A. Se houver dois, a decisão ainda não tem dono.
3. Marque o R.
4. Corte o que sobrar em C: cada consulta atrasa a tarefa.

## Erros comuns
- Colocar todo mundo como consultado para não desagradar ninguém.
- Usar nomes de pessoas. Papéis duram mais.

## Para quem já tem experiência
- R e A na mesma pessoa é comum em time pequeno. Nesse caso, garanta uma segunda leitura.
- Faça só para o que cruza times ou já deu confusão. Uma matriz de cem linhas ninguém consulta.
- Um agente de IA pode ser R. O A continua sendo uma pessoa.
- Releia depois de um incidente: a dúvida sobre quem decide costuma aparecer ali.

## Próximo passo
As demandas do kit já trazem quem faz e quem aprova cada tarefa. Abra [[feature|Feature]] e compare com o seu time.

Relacionado: [[papel_no_time|Papel]] e [[tarefa_do_fluxo|Tarefa]].
