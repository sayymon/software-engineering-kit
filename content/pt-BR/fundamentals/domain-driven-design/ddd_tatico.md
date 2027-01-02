---
id: ddd_tatico
tipo: abordagem
nome: DDD tático
descricao: Modela o domínio com entidade, objeto de valor, agregado, evento e repositório para manter regra de negócio explícita e consistente.
exemplo: Pedido é um agregado com itens e endereço; o pagamento é outro agregado, ligado por identificador e evento, não por uma transação única.
quando_usar:
  - Domínio com regra de negócio rica, muitas exceções e vocabulário próprio
  - Sistema que precisa evoluir sem espalhar a regra por controladores e tabelas
  - Fronteira entre contextos que precisam conversar sem acoplar modelo
quando_evitar:
  - CRUD simples em que o modelo anêmico resolve
  - Time sem acesso a especialista de domínio para validar o vocabulário
status: publicado
fonte_ids:
  - fowler_classificacao_de_evans
  - fowler_agregado
fontes:
  - id: fowler_classificacao_de_evans
    tipo: artigo
    titulo: "Evans Classification (Martin Fowler)"
    link: https://martinfowler.com/bliki/EvansClassification.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: fowler_agregado
    tipo: artigo
    titulo: "DDD Aggregate (Martin Fowler)"
    link: https://martinfowler.com/bliki/DDD_Aggregate.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - arquitetura
  - dominio
---
# DDD tático

## A ideia
O pedido é uma caixa lacrada com **uma tampa só**. Para mexer no que está dentro, você fala com a tampa, e ela recusa o que quebraria a regra.

```mermaid
flowchart TD
  Q["Quero pôr mais um item"]:::base --> P["Pedido confere: já foi pago?"]:::foco
  P -- "não" --> I["Inclui e refaz o total"]:::bom
  P -- "sim" --> R["Recusa"]:::ruim
  P -. "só guarda o número" .-> G["Pagamento é outra caixa"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Essa caixa se chama **agregado**. O objetivo do DDD tático é pôr a regra do negócio num lugar só, longe do banco e da tela.

## Blocos
- Entidade: tem identidade e ciclo de vida; dois objetos com os mesmos atributos podem ser diferentes.
- Objeto de valor: imutável, comparado por valor, sem identidade própria.
- Agregado: conjunto de objetos tratado como uma unidade de consistência, com uma raiz.
- Raiz de agregado: único ponto de acesso externo e guardião das invariantes.
- Evento de domínio: registro de algo relevante que aconteceu no domínio.
- Repositório: coleção lógica de agregados, com interface no domínio e implementação na infraestrutura.
- Serviço de domínio: operação que não pertence naturalmente a uma entidade ou objeto de valor.
- Especificação: regra de seleção ou validação composta, reutilizável.

## Regras de agregado
- Um agregado protege uma invariante que precisa ser consistente na mesma transação.
- Mantenha o agregado pequeno; agregado grande aumenta conflito e custo.
- Referencie outro agregado por identificador, não por objeto carregado.
- Consistência entre agregados é eventual; use evento e compensação quando necessário.
- Uma transação altera um agregado; não tente salvar a árvore inteira de uma vez.
- O repositório carrega o agregado inteiro; consulta de leitura pode usar projeção separada.

## Eventos e integração
- Evento de domínio descreve o fato no passado, com dados mínimos e identificadores.
- Evento de integração é o contrato público entre contextos; não vaze o modelo interno.
- [[transactional_outbox|Transactional outbox]] aproxima a gravação do agregado e a publicação do evento.
- [[event_sourcing|Event sourcing]] guarda a sequência de eventos como fonte da verdade.
- [[cqrs|CQRS]] separa o modelo de escrita do de leitura quando os acessos divergem.
- [[anti_corruption_layer|Anti-corruption layer]] traduz o modelo externo sem contaminar o domínio.

## Sinais de alerta
- Modelo anêmico com regra no controlador.
- Agregado gigante que carrega o sistema inteiro.
- Repositório que devolve entidade de ORM e vaza detalhe de persistência.
- Evento com entidade inteira serializada.
- Serviço de domínio que só orquestra infraestrutura.
- Vocabulário diferente para o mesmo conceito em times que precisam conversar.

## Para quem já tem experiência
- Desenhe o agregado pela regra que precisa valer **na mesma hora**, e não pelo que aparece junto na tela.
- Na dúvida, menor. Agregado grande faz duas pessoas disputarem o mesmo registro sem motivo.
- Objeto de valor é o bloco mais barato e menos usado. Dinheiro, período e e-mail merecem um.
- Repositório para tudo é exagero. Consulta de relatório pode ir direto ao banco.
- Os blocos sem a linguagem do negócio são só pastas com nomes novos.

## Próximo passo
As fronteiras já estão claras? Se não, comece por [[ddd_estrategico|DDD estratégico]].

Relacionado: [[monolito_modular|Monolito modular]], [[microservices|Microsserviços]], [[arquitetura_hexagonal|Arquitetura hexagonal]] e [[clean_architecture|Arquitetura limpa]].
