---
id: como_escolher_isolamento_de_clientes
tipo: abordagem
nome: "Como escolher o isolamento de clientes"
descricao: "Um roteiro para decidir o que os clientes dividem e o que é só de cada um: aplicação, banco ou o ambiente inteiro."
exemplo: "Duzentas lojas pequenas dividem aplicação e banco. A rede grande, que exige prazo e auditoria próprios, tem um banco só dela."
quando_usar:
  - "Ao desenhar um produto que vai atender várias empresas"
  - "Quando um cliente grande pede ambiente separado"
quando_evitar:
  - "Em sistema usado por uma empresa só: não há clientes para separar"
status: publicado
fonte_ids:
  - modelos_de_locacao
  - isolamento_em_silo
  - isolamento_em_pool
fontes:
  - id: modelos_de_locacao
    tipo: artigo
    titulo: "Tenancy models for a multitenant solution (Microsoft Learn)"
    link: https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: isolamento_em_silo
    tipo: artigo
    titulo: "Silo isolation, SaaS Lens (AWS Well-Architected)"
    link: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-isolation.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: isolamento_em_pool
    tipo: artigo
    titulo: "Pool isolation, SaaS Lens (AWS Well-Architected)"
    link: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/pool-isolation.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - arquitetura
  - multi-tenant
  - decisao
---
# Como escolher o isolamento de clientes

## A ideia
Não é "junto" ou "separado". É **uma escada**, e cada degrau isola mais e custa mais. Comece no mais baixo que cumpre o que você prometeu, e deixe a subida pronta.

```mermaid
flowchart TD
  Q{"Lei ou contrato exige ambiente separado?"}:::foco
  Q -- "sim" --> D["Tudo dedicado"]:::base
  Q -- "não" --> R{"Precisa restaurar ou medir cada cliente à parte?"}:::foco
  R -- "sim" --> B["Aplicação comum, um banco por cliente"]:::base
  R -- "não" --> P["Tudo comum, com o cliente em cada linha"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Os degraus
1. **Tudo comum:** o mesmo banco, e cada linha diz de quem é. O mais barato e o que mais depende de você não errar.
2. **Banco por cliente:** a aplicação é a mesma, os dados ficam separados. Restaurar um cliente fica fácil, e mudar a estrutura de centenas de bancos exige automação.
3. **Tudo dedicado:** uma cópia completa para cada um. É o [[single_tenancy|Single-tenancy]].

Você **pode misturar**: a maioria no primeiro degrau, e poucos clientes grandes no terceiro.

## Perguntas para a reunião
- Quantos clientes teremos em dois anos: dez ou dez mil?
- O que a lei e os contratos exigem **por escrito**?
- Quanto o menor cliente paga por mês? O degrau dele precisa caber nisso.
- Se um cliente apagar tudo sem querer, como voltamos só os dados dele?
- Quem cuida disso de madrugada?

## Passo a passo
1. Separe exigência de preferência. "Queremos dedicado" costuma querer dizer "queremos garantia".
2. Escolha o degrau padrão, para a maioria.
3. Ponha a identificação do cliente em tudo desde o começo: linha, arquivo, fila, cache e log.
4. Guarde num só lugar o mapa de qual cliente está em qual ambiente.
5. Ensaie mover um cliente de degrau. Sem o ensaio, a saída não existe.

## Erros comuns
- Dar ambiente dedicado ao primeiro cliente que pediu, e repetir com todos.
- Ir de tudo comum sem testar se um cliente enxerga o outro.
- Separar o banco e esquecer a busca, os relatórios e os arquivos.
- Decidir só pela técnica. Preço e contrato decidem junto.

## Para quem já tem experiência
- Decida por parte do sistema, e não para ele todo. Dado sensível num degrau, catálogo em outro.
- Regra de acesso por linha no próprio banco é uma segunda barreira. Confira se a conta da aplicação não a ignora.
- Um identificador de cliente na chave de tudo é o que torna barata a mudança futura.
- Dê ao degrau dedicado preço e prazo próprios. Ele é outro produto para quem opera.
- Quando o degrau comum ficar grande demais, divida em grupos: [[cell_based_architecture|células]].

## Próximo passo
Ficou no degrau comum? Leia [[multi_tenancy|Multi-tenancy]] antes de escrever a primeira tabela.

Relacionado: [[single_tenancy|Single-tenancy]], [[sharding|Sharding]], [[broken_access_control|Falha de controle de acesso]] e [[backup_e_restauracao|Backup e restauração]].
