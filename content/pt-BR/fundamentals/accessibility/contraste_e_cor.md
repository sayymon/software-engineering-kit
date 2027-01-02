---
id: contraste_e_cor
tipo: abordagem
nome: "Contraste e cor"
descricao: "A diferença mínima entre o texto e o fundo para todos conseguirem ler, e por que a cor nunca deve dar o recado sozinha."
exemplo: "Cinza claro sobre branco ficou elegante no monitor do time. No celular, ao sol, ninguém leu o valor do frete."
quando_usar:
  - "Ao escolher as cores de um produto ou de um tema escuro"
  - "Ao mostrar erro, sucesso, estado ou categorias de um gráfico"
quando_evitar:
  - "Para exigir o mínimo de logotipo ou de enfeite: a regra não vale para eles"
status: publicado
fonte_ids:
  - wcag_contraste
  - wcag_contraste_nao_texto
  - wcag_uso_de_cor
fontes:
  - id: wcag_contraste
    tipo: artigo
    titulo: "Understanding Contrast, Minimum (W3C)"
    link: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: wcag_contraste_nao_texto
    tipo: artigo
    titulo: "Understanding Non-text Contrast (W3C)"
    link: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: wcag_uso_de_cor
    tipo: artigo
    titulo: "Understanding Use of Color (W3C)"
    link: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - acessibilidade
  - interface
---
# Contraste e cor

## A ideia
Num semáforo, a cor ajuda, mas **a posição da luz também avisa**. Quem não distingue vermelho de verde atravessa em segurança. Na tela é igual: a cor reforça, e **outra pista dá o recado**.

```mermaid
flowchart TD
  C["Campo com borda vermelha"]:::base --> Q{"Há outra pista além da cor?"}:::foco
  Q -- "não" --> X["Parte das pessoas não percebe o erro"]:::ruim
  Q -- "sim" --> B["Ícone e texto: falta o CEP"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Os números para decorar
O contraste vai de 1:1 (igual) a 21:1 (preto no branco).

- **Texto comum:** pelo menos **4,5:1**.
- **Texto grande:** pelo menos **3:1**. Grande é a partir de 24 pixels, ou cerca de 19 em negrito.
- **Ícone, borda de campo e contorno de foco:** pelo menos **3:1**.

Não arredonde: 4,49 não passa.

## Passo a passo
1. Pegue a cor do texto e a do fundo e coloque num medidor. O do próprio navegador serve.
2. Não passou? Escureça ou clareie **a mesma cor** até passar. Quase nunca é preciso trocar de cor.
3. Meça também o estado com foco, com o mouse em cima, o erro e o tema escuro.
4. Junte à cor um texto, um ícone ou uma forma.
5. Veja a tela em preto e branco. Ainda dá para entender tudo?

## Erros comuns
- Texto de exemplo do campo em cinza quase invisível.
- Texto em cima de foto, sem uma faixa por trás. Passa num canto e falha no outro.
- Link no meio do texto marcado só pela cor.
- Gráfico com legenda só de cores. Escreva o nome junto da linha.
- "É a cor da marca". Só o logotipo está livre da regra.

## Para quem já tem experiência
- Resolva na paleta: registre quais pares de texto e fundo são permitidos e teste esses pares a cada mudança.
- Transparência muda a conta. Meça a cor final, e não a declarada.
- No tema escuro, não inverta as cores. Escolha de novo, e evite branco puro no preto puro em texto longo.
- Ferramenta automática não mede bem texto sobre imagem ou degradê. Confira à mão.
- Respeite quem pede mais contraste no sistema, e teste o modo de cores forçadas: sombras e fundos somem.

## Próximo passo
Quem vai ler também pode estar em outro país: [[internacionalizacao|Internacionalização]].

Relacionado: [[principios_de_acessibilidade|Princípios de acessibilidade]], [[teclado_e_foco|Teclado e foco]] e [[tec_teste_de_acessibilidade|Teste de acessibilidade]].
