---
id: crdt
tipo: abordagem
nome: CRDT
descricao: Tipo de dado que várias cópias alteram sem combinar antes e que, ao juntar tudo, chega ao mesmo resultado em qualquer ordem.
exemplo: Dois editores alteram o mesmo texto offline; ao sincronizar, o documento converge para o mesmo estado sem escolher um vencedor manual.
quando_usar:
  - Edição colaborativa e operação offline
  - Contador, conjunto e mapa replicado entre regiões
  - Sistema que precisa continuar escrevendo durante partição
quando_evitar:
  - Regra que exige invariante global imediata
  - Quando o custo de metadado e o histórico não compensam
status: publicado
fonte_ids:
  - crdt_tech
  - wiki_crdt
fontes:
  - id: crdt_tech
    tipo: artigo
    titulo: "About CRDTs (crdt.tech)"
    link: https://crdt.tech/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: wiki_crdt
    tipo: artigo
    titulo: "Conflict-free replicated data type (Wikipedia)"
    link: https://en.wikipedia.org/wiki/Conflict-free_replicated_data_type
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - distribuidos
  - consistencia
---
# CRDT

## A ideia
Duas pessoas editam a mesma lista de compras sem internet. Uma põe leite, a outra põe pão. Ao voltar a conexão, a lista tem **leite e pão** nos dois celulares, e ninguém precisou escolher.

```mermaid
flowchart TD
  L["Lista igual nos dois celulares"]:::base --> A["Ana, sem internet: põe leite"]:::foco
  L --> B["Caio, sem internet: põe pão"]:::foco
  A --> J["A conexão volta: junta as duas"]:::base
  B --> J
  J --> F["Leite e pão, igual nos dois"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

CRDT é um tipo de dado feito para que juntar **sempre dê o mesmo resultado**, em qualquer ordem.

## Como funciona
- **Por estado:** cada cópia envia o que tem, e uma função junta os dois. Juntar em outra ordem, em outros grupos ou duas vezes dá o mesmo resultado.
- **Por operação:** cada cópia envia só a mudança. Mudanças feitas ao mesmo tempo podem ser aplicadas em qualquer ordem, mas não repetidas.
- **Causa e efeito:** a operação carrega contexto suficiente para resolver concorrência.

## Tipos comuns
- Contador: incremento e decremento convergentes.
- Conjunto: adição e remoção com marca de remoção.
- Mapa: chave e valor com resolução por versão.
- Texto: sequência de caracteres com identificador e ordem.
- Registro: último valor por relógio ou por preferência declarada.

## Trade-offs
- Metadado cresce com o histórico e com o número de réplicas.
- Remoção precisa de marca ou compactação para não reaparecer.
- Convergência não significa intenção correta; regra de negócio ainda precisa de validação.
- Observabilidade fica mais difícil porque o estado é distribuído.
- [[consistencia_e_consenso|Consistência e consenso]] continua necessário para decisão global.

## Quando combina
- Edição colaborativa em tempo real.
- Carrinho e lista que precisam funcionar offline.
- Métrica agregada por região que tolera atraso.
- [[event_sourcing|Event sourcing]] com projeção convergente.

## Sinais de alerta
- CRDT para saldo financeiro sem regra de compensação.
- Remoção que reaparece após sincronizar.
- Metadado sem compactação e sem limite.
- Time que espera consistência forte de um tipo eventual.
- Teste que só simula uma réplica.

## Para quem já tem experiência
- As duas variantes pedem coisas diferentes da rede. A que envia o **estado** aguenta mensagem repetida. A que envia a **operação** precisa que cada uma chegue sem duplicar, ou que a duplicata seja descartada.
- Convergir não é estar certo. Duas reservas do último quarto convergem para duas reservas.
- Planeje a limpeza das marcas de remoção desde o começo. Ela exige saber que todas as cópias já viram a remoção.
- Use uma biblioteca madura. Texto colaborativo, em especial, tem casos difíceis.

## Próximo passo
A regra precisa valer na hora, como saldo ou estoque? Veja [[consistencia_e_consenso|Consistência e consenso]].

Relacionado: [[consistencia_e_consenso|Consistência e consenso]], [[event_sourcing|Event sourcing]] e [[leader_election|Leader election]].
