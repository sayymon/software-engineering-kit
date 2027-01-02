---
id: multi_tenancy
tipo: abordagem
nome: Multi-tenancy
descricao: Atender vários clientes no mesmo sistema sem que dado, desempenho ou falha de um vaze para outro.
exemplo: O relatório de uma empresa fica guardado em cache sem dizer de quem é. A próxima empresa que pede o relatório recebe os números da primeira.
quando_usar:
  - Produto SaaS com vários clientes e infraestrutura compartilhada
  - Consolidação de sistemas que hoje têm instância por cliente
  - Ao definir onboarding, cobrança, backup e desligamento de cliente
quando_evitar:
  - Quando regulação ou contrato exigem instância dedicada
  - Sem mecanismo de teste que prove isolamento entre tenants
status: publicado
fonte_ids:
  - owasp_multi_tenant
fontes:
  - id: owasp_multi_tenant
    tipo: artigo
    titulo: "OWASP Multi-Tenant Security Cheat Sheet"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - arquitetura
  - saas
---
# Multi-tenancy

## A ideia
Um prédio de apartamentos: a estrutura é a mesma, mas **a sua chave não abre a porta do vizinho**, e o barulho dele não deveria tirar o seu sono. Cada cliente do sistema é um morador, chamado em inglês de **tenant**.

```mermaid
flowchart TD
  P["Pedido chega"]:::base --> I["O servidor descobre o cliente pela sessão"]:::foco
  I --> F["Banco, cache e fila recebem esse cliente"]:::foco
  F --> B["Só aparece o dado dele"]:::bom
  X["Cliente informado na própria chamada"]:::ruim -. "não confie" .-> I
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Dividir a estrutura reduz o custo. Em troca, você precisa **provar** o isolamento.

## Modelos
- Banco e schema compartilhados: menor custo, maior risco de vazamento por consulta.
- Schema por tenant: isolamento melhor, migração e operação mais complexas.
- Banco por tenant: isolamento forte, custo e automação maiores.
- Instância dedicada: atende contrato ou regulação, com custo mais alto.
- Escolha por dado e por cliente; é possível combinar modelos.
- Na dúvida entre eles, siga o roteiro de [[como_escolher_isolamento_de_clientes|Como escolher o isolamento de clientes]].

## Isolamento
- Tenant faz parte da identidade e da autorização, não só do filtro.
- Toda consulta, cache, fila, arquivo e log precisa carregar o tenant.
- Considere política no banco como segunda barreira, não como única.
- Chave de cache inclui tenant; cache compartilhado sem isso vaza dado.
- [[sharding|Sharding]] por tenant ajuda escala, mas complica transação e rebalanceamento.
- Teste de isolamento com dois tenants é obrigatório em jornada crítica.

## Vizinhança barulhenta
- Defina cota e limite por tenant.
- [[rate_limiting|Rate limiting]] e fila justa protegem o conjunto.
- Trabalho pesado roda em pool separado ou com prioridade menor.
- Métrica por tenant revela quem consome recurso e quem sofre.
- Escala e cache precisam considerar o padrão de uso do maior cliente.

## Ciclo de vida
- Onboarding cria tenant, permissão, cota e dado inicial de forma idempotente.
- Exportação e desligamento removem dado, backup, segredo e acesso.
- Migração de modelo pode exigir mover tenant entre células.
- Backup e restauração precisam respeitar o recorte do tenant.
- Auditoria registra acesso e mudança com tenant e ator.

## Anti-padrões
- Filtro de tenant só na aplicação.
- Cache, fila ou índice sem tenant.
- Credencial de banco com acesso a todos os tenants.
- Teste que só usa um tenant.
- Cota global sem limite por cliente.
- Exclusão que deixa backup e log do cliente.

## Para quem já tem experiência
- Sem cliente definido, a consulta deve **falhar**, e não devolver tudo. Esse padrão pega o esquecimento.
- O identificador que vem na chamada só escolhe. Quem autoriza é a sessão conferida no servidor.
- Teste com dois clientes em toda rota, e também em relatório, exportação, busca e tarefa agendada.
- Comece compartilhado e deixe pronto o caminho para mover um cliente grande. Ele vai pedir.
- Separe também o acesso do seu próprio time: suporte não precisa ver todos os clientes.

## Próximo passo
O maior risco aqui é ver o dado do outro. Leia [[broken_access_control|Falha de controle de acesso]].

Relacionado: [[least_privilege|Menor privilégio]], [[consistencia_e_consenso|Consistência e consenso]], [[sharding|Sharding]] e [[rate_limiting|Rate limiting]].
