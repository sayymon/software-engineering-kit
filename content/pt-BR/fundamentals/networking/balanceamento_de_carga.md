---
id: balanceamento_de_carga
tipo: abordagem
nome: "Balanceamento de carga"
descricao: "Dividir os pedidos entre várias cópias do serviço e parar de mandar para a que não está bem."
exemplo: "São três servidores. Um trava, o balanceador percebe em segundos e divide as visitas entre os outros dois."
quando_usar:
  - "Quando uma máquina só não aguenta, ou não pode ser o único ponto de falha"
  - "Para publicar versão nova sem tirar o sistema do ar"
quando_evitar:
  - "Para consertar lentidão do banco: mais cópias fazem mais perguntas ao mesmo banco"
status: publicado
fonte_ids:
  - balanceamento_no_datacenter
  - balanceamento_na_entrada
  - metodos_de_balanceamento
fontes:
  - id: balanceamento_no_datacenter
    tipo: artigo
    titulo: "Load Balancing in the Datacenter (Google SRE Book)"
    link: https://sre.google/sre-book/load-balancing-datacenter/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: balanceamento_na_entrada
    tipo: artigo
    titulo: "Load Balancing at the Frontend (Google SRE Book)"
    link: https://sre.google/sre-book/load-balancing-frontend/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: metodos_de_balanceamento
    tipo: artigo
    titulo: "Using nginx as HTTP load balancer"
    link: https://nginx.org/en/docs/http/load_balancing.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - redes
  - escalabilidade
---
# Balanceamento de carga

## A ideia
Uma fila única no mercado, e alguém na ponta dizendo "caixa 3, por favor". Essa pessoa sabe **quais caixas estão abertos** e **qual está livre**. É o balanceador.

```mermaid
flowchart TD
  P["Pedidos"]:::base --> B["Balanceador"]:::foco
  B --> S1["Servidor 1: saudável"]:::bom
  B --> S2["Servidor 2: saudável"]:::bom
  B -. "não manda mais" .-> S3["Servidor 3: não responde"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Como ele escolhe
- **Um de cada vez, em rodízio:** simples, e bom quando todo pedido custa parecido.
- **Quem tem menos pedidos abertos:** melhor quando alguns demoram muito mais que outros.
- **Por peso:** máquinas maiores recebem mais.
- **Sempre o mesmo para a mesma pessoa:** ajuda o cache, mas pode lotar um servidor só.

Na dúvida, use **quem tem menos pedidos abertos**.

## A pergunta "você está bem?"
O balanceador pergunta isso a cada poucos segundos. Responda direito:

1. Diga "sim" só quando o programa já puder atender.
2. Diga "não" ao começar a desligar, termine os pedidos em andamento e só então saia.
3. Cuidado ao incluir o banco na resposta. Se ele engasga, **todos** dizem "não" juntos, e o sistema inteiro some.

## Passo a passo
1. Tire do servidor o que é só dele, como sessão e arquivo enviado. Guarde num lugar comum.
2. Suba pelo menos duas cópias, em lugares que não caiam juntos.
3. Configure a pergunta de saúde e os tempos máximos de espera.
4. Derrube uma cópia de propósito e veja o que o visitante sente.
5. Confira se as que sobram aguentam o total.

## Erros comuns
- Guardar o login na memória de um servidor. A pessoa muda de cópia e precisa entrar de novo.
- Ter duas cópias, cada uma a 80% da capacidade. Caiu uma, cai a outra.
- Esquecer que o balanceador também pode cair.
- Confiar no endereço de visitante que vem no cabeçalho sem saber quem o escreveu.

## Para quem já tem experiência
- Servidor que falha rápido parece o mais livre e atrai tudo. Leve os erros em conta, e não só os pedidos abertos.
- Conexão longa, como a de HTTP/2, prende o cliente a uma cópia. Equilibre por pedido, ou renove as conexões.
- O rodízio pode deixar uma máquina gastando o dobro da outra quando os pedidos têm custos diferentes.
- Cópia recém-ligada é lenta até aquecer. Aumente a parte dela aos poucos.
- Se quase todas parecem doentes, desconfie da pergunta. Mandar para todas costuma ser melhor que para nenhuma.

## Próximo passo
Parte dessas visitas nem precisa chegar ao seu servidor: [[rede_de_distribuicao_de_conteudo|CDN]].

Relacionado: [[failover|Estratégias de failover]], [[load_shedding|Load shedding]], [[consistent_hashing|Consistent hashing]] e [[api_gateway|API gateway]].
