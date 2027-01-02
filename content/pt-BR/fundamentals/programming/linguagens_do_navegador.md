---
id: linguagens_do_navegador
tipo: abordagem
nome: "Linguagens do navegador"
descricao: "O que o navegador entende: HTML para o conteúdo, CSS para a aparência, JavaScript para a ação e WebAssembly para trabalho pesado."
exemplo: "O botão Comprar: o HTML diz que ele existe, o CSS o deixa verde, e o JavaScript põe o item no carrinho."
quando_usar:
  - "Ao começar a fazer páginas e não saber o que é papel de quem"
  - "Ao decidir o que roda na página e o que roda no servidor"
quando_evitar:
  - "Para pôr segredo, preço final ou permissão no código da página: qualquer pessoa consegue ler e mudar"
status: publicado
fonte_ids:
  - mdn_o_que_e_javascript
  - mdn_como_o_navegador_funciona
  - mdn_webassembly
fontes:
  - id: mdn_o_que_e_javascript
    tipo: artigo
    titulo: "What is JavaScript? (MDN)"
    link: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: mdn_como_o_navegador_funciona
    tipo: artigo
    titulo: "How browsers work (MDN)"
    link: https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: mdn_webassembly
    tipo: artigo
    titulo: "WebAssembly concepts (MDN)"
    link: https://developer.mozilla.org/en-US/docs/WebAssembly/Guides/Concepts
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - programacao
  - linguagens
  - interface
---
# Linguagens do navegador

## A ideia
Uma casa: o **HTML** são as paredes e os cômodos, o **CSS** é a pintura, e o **JavaScript** é a parte elétrica, que faz a luz acender quando você aperta. A diferença para outros programas: **o código é baixado e roda na máquina do visitante**.

```mermaid
flowchart TD
  S["Servidor envia os arquivos"]:::base --> H["HTML: o conteúdo"]:::bom
  S --> C["CSS: a aparência"]:::bom
  S --> J["JavaScript: a ação"]:::bom
  H --> P["Página na tela"]:::foco
  C --> P
  J --> P
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## O que o navegador faz ao abrir uma página
1. Lê o HTML e monta a **árvore da página** (DOM): títulos, textos, botões.
2. Lê o CSS e decide a aparência de cada item.
3. Calcula posições e pinta a tela.
4. Executa o JavaScript, que pode mudar a árvore. Mudou, pinta de novo.

## E as outras linguagens?
- **TypeScript:** é JavaScript com tipos. O navegador não o executa direto: antes, ele vira JavaScript.
- **WebAssembly:** um formato compacto que o navegador executa quase na velocidade de um programa comum. Você escreve em C++ ou Rust e compila para ele. Serve para vídeo, jogo e cálculo. Não substitui o JavaScript: os dois trabalham juntos.
- **Python, Java, Go:** em geral ficam no **servidor**, do outro lado da rede.

## Navegador ou servidor?
| | No navegador | No servidor |
|---|---|---|
| Roda em | Máquina do visitante | Sua máquina |
| Código | Todos podem ver | Só você |
| Bom para | Reagir na hora | Regra, dado, segredo |

O JavaScript também roda fora do navegador, em servidores. A linguagem é a mesma, e o que há em volta muda: lá não há página, e aqui não há acesso livre aos arquivos da pessoa.

## Erros comuns
- **Validar só na página.** Ajuda a pessoa, e não protege nada. Confira de novo no servidor.
- Chave secreta no código da página.
- Usar JavaScript para o que o HTML já faz, como link e botão.
- Testar só no seu computador novo. Muita gente abre num celular simples, em rede lenta.

## Para quem já tem experiência
- Há uma linha principal para script, toque e pintura. Trabalho longo trava a tela: divida, ou mande para um worker.
- O custo do JavaScript vai além do download: ler e executar pesa mais em aparelho fraco. Envie menos.
- O navegador isola cada site. Afrouxar isso, com permissões entre origens ou scripts de terceiros, é decisão de segurança.
- WebAssembly não mexe direto na página, e passar dados de um lado para o outro tem custo. Compensa em trabalho grande e contínuo.

## Próximo passo
Faça uma página que todos consigam usar: [[principios_de_acessibilidade|Princípios de acessibilidade]].

Relacionado: [[http_e_rest|HTTP e REST]], [[programacao_assincrona|Programação assíncrona]], [[input_validation|Validação de entradas]] e [[linguagens_de_programacao|Tipos de linguagem]].
