---
id: acessibilidade_e_i18n
tipo: abordagem
nome: "Acessibilidade e internacionalização"
descricao: "Fazer uma tela que funciona para pessoas com capacidades diferentes e em idiomas e regiões diferentes. Este é o mapa do tema."
exemplo: "A mesma tela de compra é usada por quem só tem o teclado, por quem ouve a página e por quem lê em alemão."
quando_usar:
  - "Em toda interface usada por pessoas, inclusive painel interno"
  - "Ao escolher um componente, um formulário ou uma mensagem de erro"
quando_evitar:
  - "Como polimento no fim do projeto: corrigir depois custa muito mais"
status: publicado
fonte_ids:
  - wcag
  - w3c_i18n
  - w3c_introducao_acessibilidade
fontes:
  - id: wcag
    tipo: artigo
    titulo: "Web Content Accessibility Guidelines (WCAG) 2.2"
    link: https://www.w3.org/TR/WCAG22/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: w3c_i18n
    tipo: artigo
    titulo: "Localization vs. Internationalization (W3C)"
    link: https://www.w3.org/International/questions/qa-i18n
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: w3c_introducao_acessibilidade
    tipo: artigo
    titulo: "Introduction to Web Accessibility (W3C)"
    link: https://www.w3.org/WAI/fundamentals/accessibility-intro/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - acessibilidade
  - i18n
---
# Acessibilidade e internacionalização

## A ideia
Uma rampa na calçada foi feita para cadeira de rodas. Hoje ajuda também o carrinho de bebê, a mala e quem machucou o pé. Tela acessível é assim: **feita para quem mais precisa, melhor para todo mundo**.

```mermaid
flowchart TD
  T["Uma tela"]:::foco --> A["Quem não usa o mouse"]:::bom
  T --> B["Quem enxerga pouco ou ouve a página"]:::bom
  T --> C["Quem lê em outro idioma"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Por onde começar
| Se acontece isto | Abra |
|---|---|
| Não sei o que é ser acessível | [[principios_de_acessibilidade|Princípios]] |
| Sem o mouse, a tela trava | [[teclado_e_foco|Teclado e foco]] |
| Quem ouve a página se perde | [[leitor_de_tela|Leitor de tela]] |
| O texto some no fundo | [[contraste_e_cor|Contraste e cor]] |
| Vamos lançar em outro país | [[internacionalizacao|Idiomas e regiões]] |

## Um teste de cinco minutos
1. Largue o mouse. Tente comprar, ou se cadastrar, só com o teclado.
2. Aumente o zoom para 200%. Algo sumiu ou ficou por cima?
3. Veja a tela em preto e branco. Ainda dá para entender o que é erro?
4. Troque um rótulo por um texto com o dobro do tamanho. A tela aguenta?

Falhou em algum? Você já tem a primeira tarefa.

## Erros comuns
- Deixar para o final.
- Confiar só na ferramenta automática. Ela acha parte dos problemas, e não diz se a tarefa pode ser concluída.
- Tratar como favor. É defeito, e em muitos lugares é lei.

## Para quem já tem experiência
- Resolva no componente comum. Um botão corrigido conserta cem telas.
- Ponha na definição de pronto: teclado, nome, contraste e texto maior.
- Registre a falha como defeito, com a tarefa que ela impede. "Não consigo pagar" anda mais rápido que "critério 2.1.1".

## Próximo passo
Leia os [[principios_de_acessibilidade|Princípios de acessibilidade]], e depois faça o [[tec_teste_de_acessibilidade|Teste de acessibilidade]].

Relacionado: [[tec_teste_de_usabilidade|Teste de usabilidade]] e [[teoria_de_testes|Teoria de testes]].
