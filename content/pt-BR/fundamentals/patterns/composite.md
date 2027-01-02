---
id: composite
tipo: padrao
nome: Composite
aliases: []
descricao: Compõe objetos em estruturas de árvore e permite tratar objetos individuais e composições da mesma forma, por uma interface comum.
fonte_ids:
  - gof_composite
  - book_gof
exemplo: Em uma árvore de componentes de tela, um componente contém outros, e desenhar o de cima desenha todos.
quando_usar:
  - Estruturas hierárquicas como árvores de UI, menus e arquivos
  - Operações recursivas sobre o todo e as partes
  - Quando o cliente deve ignorar a diferença entre folha e composição
quando_evitar:
  - Estruturas planas sem hierarquia
  - Quando as folhas e os compostos têm interfaces muito diferentes
status: publicado
fontes:
  - id: gof_composite
    tipo: artigo
    titulo: Composite (refactoring.guru)
    link: https://refactoring.guru/design-patterns/composite
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_frontend_web|Frameworks de frontend web]]"
  - "[[ui_componentes_web|UI e componentes web]]"
familia: gof
subfamilia: Estrutural
problema: O cliente precisa operar sobre hierarquias parte-todo (pastas e arquivos, menus, componentes de UI) sem distinguir folha de composto.
tradeoffs:
  - "Ganha: código cliente uniforme e recursivo; paga: interface comum pode ficar genérica demais"
  - "Ganha: fácil adicionar novos tipos de nós; paga: restringir tipos de filhos exige verificações adicionais"
consequencias:
  - Árvores de componentes de interface seguem esse padrão
  - Combina com Visitor e Iterator para percorrer a estrutura
padroes:
  - "[[decorator|Decorator (GoF)]]"
  - "[[flyweight|Flyweight (GoF)]]"
  - "[[interpreter|Interpreter (GoF)]]"
  - "[[iterator|Iterator (GoF)]]"
  - "[[visitor|Visitor (GoF)]]"
casosDeUso:
  - "[[prototipacao_de_front_end|Prototipação de front-end]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[design_de_interfaces_e_prototipo|Design de interfaces e protótipo]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Composite
<!-- padrao:gen -->

## Em palavras simples
Uma parte e um conjunto de partes respondem à mesma pergunta. Quem pergunta não precisa saber com qual dos dois está falando.

```js
const arquivo = (bytes) => ({ tamanho: () => bytes });
const pasta = (...itens) => ({ tamanho: () => itens.reduce((soma, item) => soma + item.tamanho(), 0) });

const projeto = pasta(arquivo(100), pasta(arquivo(50), arquivo(25)));
console.log(projeto.tamanho()); // 175
```

Não há nenhum `if` perguntando se o item é arquivo ou pasta.

## Erros comuns
- Forçar a mesma interface em coisas diferentes. Se o arquivo precisa de um método `adicionar` que só lança erro, a interface está larga demais.
- Permitir que um item contenha a si mesmo, direta ou indiretamente. A soma nunca termina.
- Recalcular a árvore inteira a cada consulta quando ela é grande.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
