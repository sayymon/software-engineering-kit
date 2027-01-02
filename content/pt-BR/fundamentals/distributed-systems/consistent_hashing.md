---
id: consistent_hashing
tipo: abordagem
nome: Consistent hashing
descricao: Distribui chaves em um anel de forma que adicionar ou remover nó mova só uma fração das chaves, em vez de redistribuir tudo.
exemplo: Um cache com quatro nós perde uma fração das chaves quando um nó sai; com hash simples, quase todo o cache seria invalidado.
quando_usar:
  - Cache distribuído e sharding por chave
  - Balanceamento que precisa minimizar movimento ao escalar
  - Sistema com nós que entram e saem com frequência
quando_evitar:
  - Poucos nós e carga pequena
  - Quando a distribuição precisa ser perfeitamente uniforme e simples
status: publicado
fonte_ids:
  - wiki_consistent_hashing
fontes:
  - id: wiki_consistent_hashing
    tipo: artigo
    titulo: "Consistent hashing (Wikipedia)"
    link: https://en.wikipedia.org/wiki/Consistent_hashing
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - distribuidos
  - sharding
---
# Consistent hashing

## A ideia
Imagine uma mesa redonda com garçons em volta. Cada cliente é atendido pelo **próximo garçom à direita**. Se um sai, só os clientes dele mudam de garçom.

```mermaid
flowchart TD
  C["Um servidor saiu. O que muda de lugar?"]:::foco --> S["Conta simples: resto da divisão"]:::base
  C --> A["Anel: próximo servidor à frente"]:::base
  S --> X["Quase todas as chaves"]:::ruim
  A --> B["Só as chaves do servidor que saiu"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Servidores e chaves ficam no mesmo círculo, e cada chave pertence ao próximo servidor no sentido do anel.

## Como funciona
- Nó e chave recebem um valor de hash no mesmo espaço.
- Chave é atendida pelo primeiro nó à frente no anel.
- Entrada ou saída de nó move só o intervalo vizinho.
- Nós virtuais melhoram a distribuição e reduzem hotspot.
- Replicação coloca a mesma chave em nós seguintes do anel.

## Cuidados
- Distribuição pode ficar desigual com poucos nós ou hash ruim.
- Nó virtual demais aumenta metadado e custo de coordenação.
- Mudança de topologia ainda gera movimento; planeje aquecimento.
- Chave quente continua quente mesmo com anel bem distribuído.
- Consistência do mapa entre clientes precisa de versão ou coordenação.

## Quando combina
- Cache com nós efêmeros.
- [[sharding|Sharding]] por chave.
- Balanceamento de conexão e de partição.
- Sistema que precisa reduzir rebalanceamento ao escalar.

## Alternativas
- Faixa fixa de partição, com mapa explícito.
- Hash simples quando o número de nós é estável.
- Roteamento por diretório quando a chave precisa de controle.

## Sinais de alerta
- Anel sem nó virtual e com carga concentrada.
- Chave quente tratada como problema de hash.
- Mapa diferente entre clientes.
- Rebalanceamento sem aquecimento e sem limite de taxa.
- Replicação que não segue a ordem do anel.

## Para quem já tem experiência
- De quatro para três servidores, a conta simples move cerca de três quartos das chaves. O anel move cerca de um quarto.
- Sem nós virtuais, tudo o que era do servidor que saiu cai em cima de **um** vizinho, que pode cair também.
- Chave muito acessada pede outra solução: cópia em mais de um servidor ou cache perto de quem lê.
- Muitos sistemas preferem um número fixo de partições com um mapa explícito. É mais fácil de enxergar e de mover aos poucos.

## Próximo passo
Vai dividir um banco? Leia antes [[sharding|Sharding]].

Relacionado: [[sharding|Sharding]], [[cache_aside|Cache aside]], [[multi_tenancy|Multi-tenancy]] e [[leader_election|Leader election]].
