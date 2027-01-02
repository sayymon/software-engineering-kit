---
id: leitor_de_tela
tipo: abordagem
nome: "Leitor de tela"
descricao: "O programa que lê a página em voz alta ou em braille, e o que a sua tela precisa dizer para fazer sentido sem ser vista."
exemplo: "O botão é só o desenho de uma lixeira. Quem ouve a página escuta \"botão\", sem saber que ele apaga o pedido."
quando_usar:
  - "Ao criar botão com ícone, imagem, formulário ou aviso que aparece sozinho"
  - "Ao organizar os títulos de uma página"
quando_evitar:
  - "Para colocar descrição em tudo: enfeite descrito só cansa quem ouve"
status: publicado
fonte_ids:
  - webaim_leitor_de_tela
  - webaim_pesquisa
  - apg_leia_primeiro
  - w3c_arvore_de_imagens
fontes:
  - id: webaim_leitor_de_tela
    tipo: artigo
    titulo: "Designing for Screen Reader Compatibility (WebAIM)"
    link: https://webaim.org/techniques/screenreader/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: webaim_pesquisa
    tipo: artigo
    titulo: "Screen Reader User Survey #10 (WebAIM)"
    link: https://webaim.org/projects/screenreadersurvey10/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: apg_leia_primeiro
    tipo: artigo
    titulo: "Read Me First (W3C, ARIA Authoring Practices)"
    link: https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: w3c_arvore_de_imagens
    tipo: artigo
    titulo: "An alt Decision Tree (W3C)"
    link: https://www.w3.org/WAI/tutorials/images/decision-tree/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - acessibilidade
  - interface
---
# Leitor de tela

## A ideia
Descreva a sua tela para alguém **pelo telefone**. Você diria "tem um título, depois três produtos, e um botão Comprar". O leitor de tela faz isso, mas **só sabe o que a página conta a ele**: o que é, como se chama e em que estado está.

```mermaid
flowchart TD
  I["Botão com o desenho de uma lixeira"]:::base --> Q{"Ele tem nome?"}:::foco
  Q -- "não" --> X["Fala: botão"]:::ruim
  Q -- "sim" --> B["Fala: Excluir pedido 42, botão"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Como a pessoa navega
Ela não ouve tudo do começo. Ela **pula**: de título em título, de link em link, de campo em campo. Numa pesquisa de 2023 e 2024 com mais de 1.500 pessoas que usam leitor de tela, cerca de 7 em cada 10 disseram começar pelos títulos ao procurar algo numa página longa.

## O que escrever na imagem
- **Traz informação:** diga a informação, e não a aparência. "Vendas subiram de 10 para 40 mil em maio".
- **É um botão ou link:** diga o que ele faz. "Buscar", e não "lupa".
- **É enfeite, ou repete o texto ao lado:** descrição vazia (`alt=""`), para o leitor pular.
- **É um gráfico:** resumo curto na imagem e os dados em texto na página.

## Passo a passo
1. Diga o idioma da página. Sem isso, o português pode ser lido com sotaque de outro idioma.
2. Um título principal, e os outros em ordem, sem pular nível por causa do tamanho da letra.
3. Ligue cada rótulo ao seu campo, e cada erro também.
4. Faça links que se entendem sozinhos: "Baixar a fatura", e não "clique aqui".
5. Anuncie o que muda sem recarregar, como "item adicionado".
6. Ligue o leitor que já vem no seu computador ou celular e faça a tarefa de olhos fechados.

## Erros comuns
- Escrever "imagem de". O leitor já avisa que é imagem.
- Encher a página de atributos **ARIA**, que descrevem os elementos para o leitor. Errado é pior do que ausente.
- Esconder do leitor algo que ainda recebe foco.
- Anunciar tudo, a cada segundo. Ninguém consegue ouvir o resto.

## Para quem já tem experiência
- ARIA muda o que é **dito**, e não o que é **feito**. Dizer que é botão não o faz responder ao teclado.
- O nome falado deve conter o texto visível. Quem comanda por voz diz o que vê.
- A região de aviso precisa existir antes de o texto mudar, senão muitos leitores não falam.
- Teste mais de um par de leitor e navegador. As diferenças são reais.
- Veja a árvore de acessibilidade do navegador: é a página como o leitor a recebe.

## Próximo passo
E quem enxerga, mas pouco? Abra [[contraste_e_cor|Contraste e cor]].

Relacionado: [[teclado_e_foco|Teclado e foco]], [[principios_de_acessibilidade|Princípios de acessibilidade]] e [[tec_teste_de_acessibilidade|Teste de acessibilidade]].
