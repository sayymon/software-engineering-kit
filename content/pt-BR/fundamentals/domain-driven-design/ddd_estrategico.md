---
id: ddd_estrategico
tipo: abordagem
nome: DDD estratégico
descricao: "Divide um negócio grande em partes com modelo e linguagem próprios, decide onde investir em cada uma e desenha como elas conversam."
exemplo: "Numa loja, Promoções é o núcleo e fica com o time da casa; Pagamentos é genérico e é assinado; Pedidos e Promoções têm cada um o seu significado de cliente."
quando_usar:
  - "Sistema que mais de um time altera, ou que vai ser dividido"
  - "Mesma palavra com significado diferente em áreas diferentes"
  - "Decisão de construir, comprar ou assinar por parte do negócio"
quando_evitar:
  - "Produto pequeno, com um time e um vocabulário só"
  - "Domínio ainda desconhecido, em que a fronteira vai mudar toda semana"
status: publicado
fonte_ids:
  - fowler_bounded_context
  - ms_subdominio
  - azure_analise_de_dominio
  - ddd_crew_mapa
fontes:
  - id: fowler_bounded_context
    tipo: artigo
    titulo: "Bounded Context (Martin Fowler)"
    link: https://martinfowler.com/bliki/BoundedContext.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ms_subdominio
    tipo: artigo
    titulo: "Pattern: Decompose by subdomain (microservices.io)"
    link: https://microservices.io/patterns/decomposition/decompose-by-subdomain.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: azure_analise_de_dominio
    tipo: artigo
    titulo: "Domain analysis for microservices (Azure Architecture Center)"
    link: https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ddd_crew_mapa
    tipo: guia
    titulo: "Context Mapping (ddd-crew)"
    link: https://github.com/ddd-crew/context-mapping
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - arquitetura
  - dominio
guia_ids:
  - tec_ddd_estrategico
---
# DDD estratégico

## A ideia
Na mesma loja, "cliente" quer dizer coisas diferentes: para Vendas, é quem compra; para Suporte, é quem abriu chamado. Em vez de brigar por uma definição só, **desenhe a fronteira** e deixe cada lado com a sua.

```mermaid
flowchart TD
  N["O negócio inteiro"]:::base --> A["Núcleo: o que só você faz bem"]:::bom
  N --> S["Suporte: necessário, sem diferenciar"]:::base
  N --> G["Genérico: igual em todo lugar"]:::base
  A --> A2["Construa, com o melhor time"]:::bom
  S --> S2["Faça simples"]:::base
  G --> G2["Assine ou compre"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O DDD estratégico decide fronteiras, linguagem e investimento. O [[ddd_tatico|DDD tático]] decide como escrever a regra dentro de cada fronteira.

## Tipos de subdomínio
Subdomínio é uma parte do negócio. O tipo diz quanto vale investir nela.
- **Núcleo:** o que diferencia o negócio. Vale o melhor time e código próprio.
- **De suporte:** o negócio precisa, mas não ganha mercado com isso. Pode ser simples ou feito por terceiros.
- **Genérico:** todo negócio tem igual. O caminho natural é usar algo pronto.

O tipo muda com o tempo: o que era núcleo pode virar genérico quando o mercado passa a vender pronto.

## Linguagem ubíqua
É o vocabulário que especialistas e time usam igual na conversa, no documento e no código. Ela vale dentro de um contexto. Tentar um significado único para a empresa inteira custa caro e não se sustenta.

## Contexto delimitado
É a fronteira dentro da qual um modelo e a sua linguagem valem. A nota [[bounded_context|Contexto delimitado]] traz quando a fronteira compensa e os sinais de que está errada.

## Mapa de contextos
Mostra os contextos, quem é dono de cada um e que tipo de relação existe entre eles. Quem está acima influencia; quem está abaixo recebe a mudança.

| Relação | O que significa |
|---|---|
| Parceria | Dois times planejam e entregam juntos |
| Núcleo compartilhado | Uma parte pequena do modelo pertence aos dois, e só muda com acordo |
| Cliente e fornecedor | Quem consome tem voz nas prioridades de quem fornece |
| Conformista | Quem consome aceita o modelo do outro como ele é |
| Camada anticorrupção | Quem consome traduz o modelo do outro: [[anti_corruption_layer|Anti-Corruption Layer]] |
| Serviço de host aberto | Quem fornece publica um contrato para vários consumidores |
| Linguagem publicada | Formato documentado para a troca, separado do modelo interno |
| Caminhos separados | Não integrar sai mais barato do que integrar |

## Sinais de alerta
- O mapa mostra só sistemas, sem dono nem tipo de relação.
- A fronteira segue o organograma ou as tabelas do banco, e não a linguagem.
- Tudo foi classificado como núcleo.

## Para quem já tem experiência
- Ache a fronteira ouvindo. Onde a mesma palavra muda de sentido, ou onde as pessoas precisam "traduzir", há uma.
- Poucos domínios são núcleo de verdade. Se tudo é, ninguém escolheu.
- O mapa descreve relações de **poder** entre times. Um fornecedor que não ouve ninguém é fato, e pede camada de tradução.
- Contexto não é sinônimo de serviço. Vários podem viver bem num sistema só.
- Refaça o mapa quando os times mudam. Ele envelhece com o organograma.

## Próximo passo
Achou uma fronteira? Veja como tratá-la em [[bounded_context|Contexto delimitado]].
