---
id: event_sourcing
tipo: padrao
nome: Event Sourcing
aliases: []
descricao: Persiste cada mudança de estado como um evento imutável em um log. O estado atual é a reprodução desses eventos, o que entrega histórico completo e auditoria nativa.
fonte_ids:
  - ms_event_sourcing
  - fowler_event_sourcing
  - azure_event_sourcing
exemplo: Uma conta bancária guarda DepositoRealizado e SaqueRealizado, e o saldo é calculado reproduzindo os eventos.
quando_usar:
  - Domínios com auditoria forte, como financeiro, seguros e compliance
  - Necessidade de reconstruir estado em qualquer ponto do tempo
  - Integração com CQRS e projeções múltiplas
quando_evitar:
  - "A maioria dos sistemas, em que guardar o estado atual basta, e os cadastros simples"
  - Dados pessoais dentro dos eventos sem um plano para apagá-los quando a pessoa pedir
status: publicado
fontes:
  - id: ms_event_sourcing
    tipo: artigo
    titulo: "Pattern: Event sourcing (microservices.io)"
    link: https://microservices.io/patterns/data/event-sourcing.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: fowler_event_sourcing
    tipo: artigo
    titulo: Event Sourcing (Martin Fowler)
    link: https://martinfowler.com/eaaDev/EventSourcing.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: azure_event_sourcing
    tipo: artigo
    titulo: Event Sourcing pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[event_store|Event store]]"
  - "[[system_design_arquitetura|System design e arquitetura]]"
familia: distribuido-arquitetura
subfamilia: Consistência e dados
problema: Guardar só o estado atual perde o histórico e dificulta auditoria, depuração temporal e a geração de novas visões dos dados.
tradeoffs:
  - "Ganha: auditoria e reprocessamento completos; paga: curva de aprendizado, e as telas leem de projeções com algum atraso"
  - "Ganha: log como fonte de verdade; paga: evolução de esquema de eventos exige versionamento"
consequencias:
  - "Não é o mesmo que Change Data Capture: aqui o evento é a fonte da verdade, e lá a mudança é lida do log de um banco que guarda o estado atual"
  - Snapshots são necessários para streams longos
  - Corrigir erros significa gravar eventos compensatórios, sem editar o passado
sinais:
  compensa:
    - "O negócio pergunta como se chegou a um valor, e não só qual é"
    - "A auditoria exige cada mudança com autor e momento"
    - "É preciso refazer o estado de uma data passada"
  nao_compensa:
    - "Uma tabela de histórico atende a auditoria"
    - "O formato dos eventos ainda muda toda semana"
    - "O time nunca operou leitura com atraso"
padroes:
  - "[[arquitetura_orientada_a_eventos|Arquitetura Orientada a Eventos]]"
  - "[[change_data_capture|Change Data Capture]]"
  - "[[cqrs|CQRS]]"
  - "[[memento|Memento (GoF)]]"
  - "[[saga_coreografada|SAGA Coreografada]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[sustentar_sistemas_financeiros_em_escala|Sustentar sistemas financeiros em escala]]"
  - "[[operar_produto_financeiro|Fintech (média empresa)]]"
  - "[[pagamentos_e_cobranca|Pagamentos e cobrança]]"
variacoes:
  - arq-escolha-dados
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Event Sourcing
<!-- padrao:gen -->

## Em palavras simples
Em vez de guardar só o saldo, guarde cada depósito e cada saque. O saldo é a soma deles, como num extrato.

```js
const eventos = [
  { tipo: 'DepositoRealizado', valor: 100 },
  { tipo: 'SaqueRealizado', valor: 30 },
  { tipo: 'SaqueEstornado', valor: 30 }, // corrige sem apagar o passado
];
const aplicar = (saldo, { tipo, valor }) => (tipo === 'SaqueRealizado' ? saldo - valor : saldo + valor);

console.log(eventos.reduce(aplicar, 0)); // 100
console.log(eventos.slice(0, 2).reduce(aplicar, 0)); // 70, o saldo antes do estorno
```

## Antes de adotar
Para a maioria dos sistemas, guardar o estado atual basta, e uma tabela de histórico atende a auditoria. Sair do padrão depois é caro. Se adotar, use só na parte que ganha com isso, como o livro de lançamentos, e não no cadastro de clientes.

## Erros comuns
- Evento que só diz o resultado, como `SaldoAlterado`. Registre o que aconteceu, com a intenção.
- Editar um evento gravado para corrigir um erro. Grave outro que compensa.
- Usar o intermediário de mensagens como armazenamento de eventos. Em geral ele não lê a história de uma conta só nem recusa gravação simultânea em conflito.
- Publicar mensagem de novo, ou cobrar de novo, ao refazer o estado.

## Para quem já tem experiência
- **Dado pessoal:** guarde fora do evento, com uma referência. Se não der, cifre com uma chave por pessoa e apague a chave quando ela pedir a exclusão.
- **Evento antigo em formato antigo:** aceite campo ausente, ponha a versão no evento e converta na leitura. Reescrever o passado é o último recurso.
- **Gravação simultânea:** confira a versão esperada da sequência e recuse quem chegou atrasado.
- **Sequência longa:** guarde uma foto do estado de tempos em tempos. Ela acelera a leitura e pode ser refeita a qualquer hora.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
