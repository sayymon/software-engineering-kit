---
id: teclado_e_foco
tipo: abordagem
nome: "Teclado e foco"
descricao: "Fazer tudo funcionar sem mouse e mostrar, a cada momento, em que ponto da tela a pessoa está."
exemplo: "A pessoa abre a janela de confirmação pelo teclado, e o foco continua na página de trás. Ela aperta Tab dez vezes e nunca chega ao botão."
quando_usar:
  - "Em toda tela com link, botão, campo, menu ou janela"
  - "Antes de publicar um componente feito do zero"
quando_evitar:
  - "Para criar atalhos que brigam com os do navegador ou os do leitor de tela"
status: publicado
fonte_ids:
  - apg_teclado
  - apg_janela
  - wcag_foco_visivel
fontes:
  - id: apg_teclado
    tipo: artigo
    titulo: "Developing a Keyboard Interface (W3C)"
    link: https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: apg_janela
    tipo: artigo
    titulo: "Dialog (Modal) Pattern (W3C)"
    link: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: wcag_foco_visivel
    tipo: artigo
    titulo: "Understanding Focus Visible (W3C)"
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - acessibilidade
  - interface
---
# Teclado e foco

## A ideia
Andar por uma casa no escuro é possível com **uma lanterna e um corredor em ordem**. O **foco** é a lanterna: mostra onde você está. A tecla **Tab** dá o próximo passo. Sem lanterna, ou com uma porta que não abre por dentro, a pessoa fica presa.

```mermaid
flowchart TD
  B["Foco no botão Excluir"]:::base -- "Enter" --> J["A janela abre e o foco entra nela"]:::foco
  J -- "Tab" --> D["O foco passeia só dentro da janela"]:::foco
  D -- "Esc" --> V["A janela fecha e o foco volta ao botão"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## As teclas que todo mundo espera
- **Tab e Shift+Tab:** próximo e anterior.
- **Enter:** abre o link ou aciona o botão.
- **Espaço:** aciona o botão ou marca a caixa.
- **Setas:** andam dentro de um conjunto, como abas, menu e opções.
- **Esc:** fecha o que abriu por cima.

## Passo a passo
1. Use os elementos prontos: botão, link e campo. Eles já recebem foco e respondem às teclas.
2. Escreva a página na ordem em que ela é lida. O Tab segue essa ordem.
3. Deixe o foco bem visível, com contorno forte. Nunca o apague sem pôr outro no lugar.
4. Ao abrir uma janela, leve o foco para dentro. Ao fechar, devolva a quem abriu.
5. No topo, ofereça "Pular para o conteúdo".
6. Largue o mouse e faça a tarefa inteira.

## Erros comuns
- Remover o contorno do foco porque "ficou feio".
- Fazer botão com um bloco comum e um clique. O teclado não chega nele.
- Forçar a ordem com números no `tabindex`. Mude a ordem da página.
- Cabeçalho fixo cobrindo o item em foco.
- Mostrar algo só quando o mouse passa por cima.

## Para quem já tem experiência
- Um conjunto, como abas ou barra de ferramentas, é **uma parada só** no Tab. Dentro dele, use as setas.
- Apagou um item da lista? Leve o foco para o vizinho ou o título. Foco perdido volta ao começo da página.
- Em aplicação de página única, a troca de rota não avisa ninguém. Mova o foco para o novo título.
- O que está escondido não pode receber foco. Confira menus fechados e painéis fora da tela.
- Atalho de uma letra só atrapalha quem dita. Permita desligar ou trocar.

## Próximo passo
Funciona pelo teclado? Agora feche os olhos: [[leitor_de_tela|Leitor de tela]].

Relacionado: [[principios_de_acessibilidade|Princípios de acessibilidade]], [[contraste_e_cor|Contraste e cor]] e [[tec_teste_de_acessibilidade|Teste de acessibilidade]].
