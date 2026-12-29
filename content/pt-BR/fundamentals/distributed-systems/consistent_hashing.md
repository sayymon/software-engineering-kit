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
status: rascunho
publico: false
fonte_ids:
  - karger_1997
  - ddia
fontes:
  - id: karger_1997
    tipo: artigo
    titulo: Consistent Hashing and Random Trees
    link: https://doi.org/10.1145/258533.258660
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - distribuidos
  - sharding
---
# Consistent hashing
Hash comum muda o mapa inteiro quando o número de nós muda. Consistent hashing coloca nós e chaves no mesmo anel e cada chave pertence ao próximo nó no sentido do anel.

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

Relacionado: [[sharding|Sharding]], [[cache_aside|Cache aside]], [[multi_tenancy|Multi-tenancy]] e [[leader_election|Leader election]].
