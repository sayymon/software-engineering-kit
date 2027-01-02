---
id: principios_de_acessibilidade
tipo: abordagem
nome: "Princípios de acessibilidade"
descricao: "As quatro perguntas que dizem se uma pessoa com deficiência consegue usar a sua tela: dá para perceber, operar, entender e funciona com a ferramenta dela?"
exemplo: "Um vídeo sem legenda falha na primeira pergunta. Um menu que só abre com o mouse falha na segunda."
quando_usar:
  - "Ao desenhar uma tela nova, antes de escolher cores e componentes"
  - "Ao revisar uma tela pronta e não saber por onde começar"
quando_evitar:
  - "Como lista para marcar sem olhar a tarefa: cada item pode passar e a pessoa ainda não conseguir pagar"
status: publicado
fonte_ids:
  - w3c_principios_de_acessibilidade
  - wcag_2_2
  - wcag_tamanho_do_alvo
fontes:
  - id: w3c_principios_de_acessibilidade
    tipo: artigo
    titulo: "Accessibility Principles (W3C)"
    link: https://www.w3.org/WAI/fundamentals/accessibility-principles/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: wcag_2_2
    tipo: artigo
    titulo: "Web Content Accessibility Guidelines (WCAG) 2.2"
    link: https://www.w3.org/TR/WCAG22/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: wcag_tamanho_do_alvo
    tipo: artigo
    titulo: "Understanding Target Size, Minimum (W3C)"
    link: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - acessibilidade
---
# Princípios de acessibilidade

## A ideia
Para usar um caixa eletrônico, a pessoa precisa **perceber** o que está na tela, **operar** os botões, **entender** o que é pedido, e a máquina precisa **aceitar o cartão dela**. Falhou uma, não saca. Uma página é igual.

```mermaid
flowchart TD
  P{"Percebe?"}:::foco -- "sim" --> O{"Consegue operar?"}:::foco
  O -- "sim" --> E{"Entende?"}:::foco
  E -- "sim" --> R{"Funciona com a ferramenta da pessoa?"}:::foco
  R -- "sim" --> B["Conclui a tarefa"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Basta um "não" no caminho para a pessoa ficar de fora.

## As quatro perguntas
1. **Percebe?** A informação chega por mais de um sentido: imagem com descrição, vídeo com legenda, texto com contraste.
2. **Opera?** Tudo funciona pelo teclado, com tempo suficiente e botões de tamanho bom.
3. **Entende?** As palavras são claras, a tela se comporta como esperado, e o erro diz como corrigir.
4. **Funciona com a ferramenta dela?** Leitor de tela, ampliação e comando de voz encontram nome e função em cada elemento.

## Os níveis A, AA e AAA
As regras oficiais, chamadas de **WCAG**, têm três níveis. **Mire no AA**: é o que leis e contratos mais pedem. O AAA é o mais rígido e nem sempre cabe na página inteira.

## Passo a passo numa tela
1. Escreva a tarefa principal em uma frase.
2. Use o elemento certo para cada coisa: botão para agir, link para ir a outro lugar.
3. Dê nome a todo campo, imagem e ícone.
4. Dê aos botões pelo menos 24 por 24 pixels. Para o polegar, 44 é mais confortável.
5. Escreva o erro junto do campo: o que houve e como resolver.
6. Faça a tarefa [[teclado_e_foco|só pelo teclado]] e depois [[leitor_de_tela|só ouvindo]].

## Erros comuns
- Usar o texto de exemplo dentro do campo como único rótulo. Ele some quando a pessoa digita.
- "Dados inválidos", sem dizer qual.
- Instalar um botão flutuante que promete acessibilidade. Ele não conserta a tela por baixo.
- Impedir o zoom no celular.

## Para quem já tem experiência
- Cumprir a regra é o piso. Uma página pode passar em tudo e ainda ser cansativa de usar.
- Vale a tarefa inteira: um pagamento de terceiros inacessível quebra a sua compra.
- Teste com pessoas com deficiência, pagas pelo tempo delas. Elas acham em minutos o que o time não vê.
- Guarde as exceções com motivo e data. Sem data, viram permanentes.

## Próximo passo
Comece pelo que mais barra as pessoas: [[teclado_e_foco|Teclado e foco]].

Relacionado: [[contraste_e_cor|Contraste e cor]], [[leitor_de_tela|Leitor de tela]] e [[tec_teste_de_acessibilidade|Teste de acessibilidade]].
