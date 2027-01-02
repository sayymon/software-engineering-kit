---
id: descoberta_e_entrega
tipo: abordagem
nome: "Descoberta e entrega em duas trilhas"
descricao: "O mesmo time faz dois trabalhos ao mesmo tempo: descobrir o que vale construir e entregar com qualidade."
exemplo: "Enquanto a equipe entrega a recusa com motivo, quem cuida do produto, do desenho e do código testa o protótipo do cupom no carrinho."
quando_usar:
  - "Quando a entrega anda rápido, mas ninguém sabe se vale a pena"
  - "Quando ideias entram no backlog sem evidência"
quando_evitar:
  - "Como duas equipes separadas, uma que pensa e outra que executa"
status: publicado
fonte_ids:
  - svpg_descoberta_e_entrega
  - svpg_duas_trilhas
fontes:
  - id: svpg_duas_trilhas
    tipo: artigo
    titulo: "Dual-Track Agile (SVPG)"
    link: https://www.svpg.com/dual-track-agile/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - produto
---
# Descoberta e entrega em duas trilhas

## A ideia
São duas perguntas, e as duas andam **ao mesmo tempo**. Descobrir pede velocidade e descarte. Entregar pede cuidado e estabilidade.

```mermaid
flowchart TD
  I["Ideia"]:::base --> D["Descoberta: vale construir?"]:::foco
  D -- "não" --> X["Descarta cedo e barato"]:::base
  D -- "sim, com evidência" --> E["Entrega: funciona e aguenta?"]:::bom
  E -- "o que se aprende no ar" --> D
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Um protótipo não precisa do cuidado do código de produção, e o código de produção não pode ter a pressa do protótipo.

## O que cada trilha responde
| Trilha | Pergunta | Sai com |
|---|---|---|
| Descoberta | Vale construir? | Evidência |
| Entrega | Funciona e aguenta? | Software em produção |

## Como ligar as duas
- Só entra na entrega o que tem evidência.
- Quem desenvolve participa da descoberta, porque sabe o que é barato mudar.
- O que se aprende em produção volta para a descoberta.

## Para quem já tem experiência
- O risco é virar cascata em miniatura: uma semana de pesquisa, uma de desenho, uma de código, cada uma passada adiante.
- Nem tudo precisa de descoberta. Obrigação legal e correção vão direto para a entrega.
- Deixe claro, no próprio protótipo, que ele será jogado fora. Protótipo que vai ao ar é dívida.
- Um sinal de saúde: quantas ideias caíram antes de virar código neste mês?

## Próximo passo
Tem uma ideia e nenhuma prova? Escreva uma [[hipotese_de_produto|hipótese de produto]].

Relacionado: [[descoberta_continua|Descoberta contínua]] e [[hipotese_de_produto|Hipótese de produto]].
