---
id: principios_de_design
tipo: abordagem
nome: Princípios de design de software
descricao: Critérios para decidir fronteira, dependência e abstração de forma que o código continue fácil de entender, testar e mudar.
exemplo: Um módulo profundo esconde um subsistema complexo atrás de uma interface pequena; o consumidor não precisa conhecer o detalhe interno.
quando_usar:
  - Ao criar módulo, interface, camada ou dependência
  - Ao revisar código difícil de testar ou de mudar
  - Ao decidir entre reutilizar, duplicar ou abstrair
quando_evitar:
  - Como dogma aplicado sem contexto
  - Para justificar abstração antes de existir o segundo caso real
status: rascunho
fonte_ids:
  - ousterhout
  - martin_design
fontes:
  - id: ousterhout
    tipo: livro
    titulo: A Philosophy of Software Design
    link: https://web.stanford.edu/~ouster/cgi-bin/book.php
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: martin_design
    tipo: artigo
    titulo: Design Principles and Design Patterns
    link: https://www.csc2.ncsu.edu/faculty/xie/teaching/csc326/readings/DesignPrinciplesAndDesignPatterns.pdf
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - design
  - codigo
---
# Princípios de design de software
Design é decidir onde colocar fronteira e dependência. O critério não é seguir sigla, é reduzir o custo de entender e mudar sem esconder complexidade essencial.

## Coesão e acoplamento
- Coesão: o que muda junto fica junto.
- Acoplamento: quanto uma mudança obriga a mexer em outro lugar.
- Dependa de abstração estável, não de detalhe volátil.
- Fronteira explícita reduz efeito colateral e facilita teste.
- Acoplamento temporal esconde dependência em ordem de chamada.

## Abstração
- Módulo profundo: interface pequena para funcionalidade relevante.
- Módulo raso só acrescenta camada e obriga a conhecer os dois lados.
- Abstração esconde detalhe, mas não pode esconder decisão que o consumidor precisa.
- Informação deve ficar no menor escopo possível.
- Nome e contrato são parte do design, não cosmético.

## Princípios clássicos
- Responsabilidade única: um motivo claro para mudar.
- Aberto para extensão, fechado para modificação quando a variação é prevista.
- Substituição: subtipo não quebra o contrato do tipo base.
- Interface segregada: cliente não depende do que não usa.
- Inversão de dependência: política não depende de detalhe de infraestrutura.
- Composição antes de herança quando o comportamento varia.
- Lei de Demeter: fale com o vizinho, não com o vizinho do vizinho.
- DRY: duplique conhecimento, não texto; duas telas parecidas podem ter regra diferente.
- KISS e YAGNI: a solução mais simples que atende hoje.

## Complexidade
- Complexidade vem de dependência e obscuridade.
- Mudança pequena que exige entender o sistema inteiro é sinal de design ruim.
- Exceção e estado global espalham entendimento.
- Comentário explica intenção e decisão; código não deve precisar de tradutor.
- Excesso de abstração também é complexidade.

## Sinais de alerta
- Classe ou módulo que faz tudo.
- Interface que só repassa chamada.
- Herança usada para reutilizar código.
- Duplicação de regra com nomes diferentes.
- Dependência circular entre pacotes.
- Teste difícil por falta de fronteira.

Relacionado: [[clean_architecture|Arquitetura limpa]], [[arquitetura_hexagonal|Arquitetura hexagonal]], [[monolito_modular|Monolito modular]] e [[anti_corruption_layer|Anti-corruption layer]].
