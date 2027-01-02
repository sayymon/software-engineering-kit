---
id: rede_de_distribuicao_de_conteudo
tipo: abordagem
nome: "CDN: conteúdo perto de quem acessa"
descricao: "Uma rede de servidores espalhados pelo mundo que guarda cópias do seu conteúdo e responde do ponto mais próximo da pessoa."
exemplo: "O servidor fica em São Paulo. Quem abre o site em Lisboa recebe as imagens de um ponto em Lisboa, sem cruzar o oceano."
quando_usar:
  - "Quando muita gente baixa os mesmos arquivos: imagens, estilos, vídeos"
  - "Quando o público está longe do servidor"
quando_evitar:
  - "Para guardar página com dados da pessoa logada, sem uma regra explícita que proíba a cópia compartilhada"
status: publicado
fonte_ids:
  - guia_de_cdn
  - mdn_cache_http
fontes:
  - id: guia_de_cdn
    tipo: artigo
    titulo: "Content delivery networks (web.dev)"
    link: https://web.dev/articles/content-delivery-networks
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: mdn_cache_http
    tipo: artigo
    titulo: "HTTP caching (MDN)"
    link: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - redes
  - desempenho
---
# CDN: conteúdo perto de quem acessa

## A ideia
Uma editora não manda cada livro da gráfica. Ela deixa exemplares nas livrarias de bairro. A **CDN** faz isso com o seu site: **a primeira pessoa busca na origem, e as seguintes pegam ali perto**.

```mermaid
flowchart TD
  V["Visitante em Lisboa"]:::base --> P{"O ponto de Lisboa tem cópia válida?"}:::foco
  P -- "sim" --> R["Entrega na hora"]:::bom
  P -- "não" --> O["Busca no servidor de origem"]:::base
  O --> G["Guarda a cópia e entrega"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## O que guardar, e por quanto tempo
Quem decide é o seu servidor, com o cabeçalho `Cache-Control`.

- **Arquivo com versão no nome,** como o estilo `site.a1b2.css`: um ano. Mudou o conteúdo, muda o nome.
- **Página igual para todos:** poucos minutos.
- **Página com dados da pessoa:** marque como `private` ou `no-store`. A cópia não pode servir a mais ninguém.

## Passo a passo
1. Comece só pelas imagens, estilos e scripts.
2. Ponha versão no nome dos arquivos.
3. Meça quantos pedidos são atendidos sem ir à origem. Esse número é a taxa de acerto.
4. Só depois pense nas páginas.
5. Impeça que visitantes cheguem direto à origem, pulando a CDN.

## Erros comuns
- **Guardar página de pessoa logada.** O próximo visitante vê os dados dela. É o erro mais grave daqui.
- Depender de "limpar tudo" a cada publicação. Nome com versão resolve sem correria.
- Parâmetros de campanha no endereço criando uma cópia para cada visita.
- Guardar uma página de erro por uma hora.

## Para quem já tem experiência
- A chave da cópia é o que separa uma resposta de outra. Se um cabeçalho muda a resposta e não entra na chave, alguém pode plantar conteúdo para todos.
- Quando uma cópia popular vence, mil pedidos vão juntos à origem. Agrupe-os, ou entregue a velha enquanto busca a nova.
- Mesmo sem guardar nada, a CDN ajuda: a conexão é aberta perto da pessoa.
- A CDN vira parte do seu caminho crítico. Saiba como desviar dela, e teste se a origem aguenta.

## Próximo passo
Quer a mesma ideia dentro do sistema? Veja [[cache_aside|Cache-aside]].

Relacionado: [[http_e_rest|HTTP e REST]], [[resolucao_de_nomes_dns|DNS]], [[bloco_arquivo_e_objeto|Bloco, arquivo e objeto]] e [[balanceamento_de_carga|Balanceamento de carga]].
