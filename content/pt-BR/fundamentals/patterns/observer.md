---
id: observer
tipo: padrao
nome: Observer
aliases:
  - Observador
descricao: "Define uma dependência um-para-muitos: quando um objeto muda de estado, todos os seus dependentes são notificados e atualizados automaticamente."
fonte_ids:
  - gof_observer
  - book_gof
exemplo: O carrinho avisa os objetos inscritos quando um item entra, e cada um atualiza a sua parte da tela.
quando_usar:
  - Interfaces reativas e atualização de views
  - Eventos de domínio dentro de um processo
  - Interessados que entram e saem durante a execução
quando_evitar:
  - Dependências simples e diretas
  - Cascatas de notificações difíceis de rastrear e de controlar ordem
status: publicado
fontes:
  - id: gof_observer
    tipo: artigo
    titulo: Observer (refactoring.guru)
    link: https://refactoring.guru/design-patterns/observer
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[estado_dados_cliente|Estado e dados no cliente]]"
  - "[[frameworks_frontend_web|Frameworks de frontend web]]"
familia: gof
subfamilia: Comportamental
problema: Vários objetos precisam reagir às mudanças de outro sem que ele os conheça de forma fixa.
tradeoffs:
  - "Ganha: baixo acoplamento entre fonte e observadores; paga: ordem de notificação e vazamentos de assinatura exigem cuidado"
  - "Ganha: extensibilidade; paga: atualizações em cascata podem gerar loops difíceis de depurar"
consequencias:
  - Sempre cancele a assinatura para evitar vazamento de memória
  - "Difere do Publish-Subscribe: aqui o sujeito guarda a lista de observadores e os chama; lá um intermediário entrega a mensagem, e os dois lados não se conhecem"
padroes:
  - "[[arquitetura_orientada_a_eventos|Arquitetura Orientada a Eventos]]"
  - "[[chain_of_responsibility|Chain of Responsibility (GoF)]]"
  - "[[command|Command (GoF)]]"
  - "[[iterator|Iterator (GoF)]]"
  - "[[mediator|Mediator (GoF)]]"
  - "[[publish_subscribe|Publish-Subscribe]]"
casosDeUso:
  - "[[prototipacao_de_front_end|Prototipação de front-end]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Observer
<!-- padrao:gen -->

## Em palavras simples
Um objeto guarda uma lista de interessados e avisa todos quando muda. É como assinar um aviso: entra e sai da lista quem quiser.

```js
class Carrinho {
  #itens = [];
  #observadores = new Set();
  assinar(avisar) {
    this.#observadores.add(avisar);
    return () => this.#observadores.delete(avisar); // cancela a assinatura
  }
  adicionar(item) {
    this.#itens.push(item);
    for (const avisar of this.#observadores) avisar(this.#itens.length);
  }
}

const carrinho = new Carrinho();
const cancelar = carrinho.assinar((total) => console.log(`${total} no carrinho`));
carrinho.adicionar('livro'); // 1 no carrinho
cancelar();
carrinho.adicionar('caneta'); // ninguém é avisado
```

## Erros comuns
- Não cancelar a assinatura. O objeto antigo continua na lista, recebe avisos e não sai da memória.
- Depender da ordem dos avisos. O padrão não garante nenhuma.
- Um observador mudar o objeto que o avisou e começar um ciclo.
- Deixar o erro de um observador impedir o aviso aos demais.

## Qual escolher
- **Observer:** tudo no mesmo programa, e quem muda chama os interessados.
- **[[publish_subscribe|Publish-Subscribe]]:** sistemas separados, com um intermediário que entrega a mensagem.
- **[[mediator|Mediator (GoF)]]:** os objetos conversam entre si, e um central organiza a conversa.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
