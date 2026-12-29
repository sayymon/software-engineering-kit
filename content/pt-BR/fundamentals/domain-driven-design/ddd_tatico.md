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
status: rascunho
publico: false
fonte_ids:
  - evans_ddd
fontes:
  - id: evans_ddd
    tipo: livro
    titulo: Domain-Driven Design, Tackling Complexity in the Heart of Software
    link: https://www.domainlanguage.com/ddd/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - arquitetura
  - dominio
---
# DDD tático
[[ddd_estrategico|DDD estratégico]] decide fronteiras e linguagem; DDD tático decide como representar a regra dentro de uma fronteira. O objetivo é deixar a regra explícita, proteger invariantes e reduzir o acoplamento com banco e framework.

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

Relacionado: [[monolito_modular|Monolito modular]], [[microservices|Microsserviços]], [[arquitetura_hexagonal|Arquitetura hexagonal]] e [[clean_architecture|Arquitetura limpa]].
