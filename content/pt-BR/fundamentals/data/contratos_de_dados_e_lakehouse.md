---
id: contratos_de_dados_e_lakehouse
tipo: abordagem
nome: Contratos de dados e lakehouse
descricao: Acordo explícito sobre schema, semântica e qualidade do dado, sustentado por armazenamento analítico com transação, metadados e histórico.
exemplo: O time de pedidos publica um contrato com dono, schema e regra de qualidade; o lakehouse guarda a tabela com versão e linhagem.
quando_usar:
  - Dado compartilhado entre times, produto ou relatório externo
  - Pipeline que precisa de schema estável e histórico
  - Lakehouse com camadas de dado bruto, tratado e consumo
quando_evitar:
  - Análise descartável de uma fonte única
  - Contrato sem dono e sem validação automática
status: publicado
fonte_ids:
  - lakehouse_paper
  - odcs_contrato
fontes:
  - id: lakehouse_paper
    tipo: artigo
    titulo: Lakehouse, A New Generation of Open Platforms that Unify Data Warehousing and Advanced Analytics
    link: https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: odcs_contrato
    tipo: artigo
    titulo: "Open Data Contract Standard"
    link: https://bitol-io.github.io/open-data-contract-standard/latest/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - dados
  - governanca
---
# Contratos de dados e lakehouse

## A ideia
O **contrato** é o rótulo do pote: o que tem dentro, quem fez e até quando vale. O **lakehouse** é a despensa: guarda tudo num lugar só, com ordem e com o histórico do que mudou.

```mermaid
flowchart TD
  P["Time de pedidos muda uma coluna"]:::base --> C{"O contrato permite?"}:::foco
  C -- "não" --> B["O pipeline barra e avisa"]:::bom
  C -- "sim" --> T["Tabela em nova versão, com histórico"]:::base
  T --> U["Relatórios continuam certos"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Sem contrato, quem usa descobre a mudança pelo relatório quebrado. Lakehouse junta o depósito barato de arquivos com as garantias de um banco analítico.

## Contrato
- Schema: nomes, tipos, campos obrigatórios e chave.
- Semântica: o que cada campo significa e como interpretar nulo e ausência.
- Qualidade: faixa, unicidade, completude e atualidade esperadas.
- Dono: quem decide mudança e quem responde por incidente de dado.
- Evolução: regra de compatibilidade, janela de convivência e aviso de quebra.
- Validação: teste executável no pipeline, não documento parado.

## Lakehouse
- Tabela com transação e metadados permite leitura consistente e consulta ao passado.
- Camadas separam dado bruto, tratado e consumo; cada uma tem dono e contrato.
- Formato aberto reduz a dependência de um fornecedor, mas exige governança de arquivo e compactação.
- Batch e streaming compartilham a mesma tabela quando o formato suporta.
- Catálogo e linhagem tornam a origem e o impacto visíveis.

## Qualidade e governança
- Contrato e teste de qualidade são complementares: um declara, o outro verifica.
- Linhagem responde de onde veio e quem consome.
- Classificação e retenção definem acesso e descarte: veja [[privacidade_no_ciclo_de_vida_do_dado|Privacidade no ciclo de vida do dado]].
- Métrica duplicada em dois lugares vira duas verdades; defina a fonte.
- Dado pessoal exige minimização, mascaramento e base legal.

## Anti-padrões
- Contrato sem dono e sem validação.
- Schema alterado direto no produtor sem aviso.
- Depósito sem catálogo e sem camada.
- Pipeline que copia tabela inteira sem necessidade.
- Painel que lê camada bruta e cria métrica própria.
- Retenção infinita por falta de política.

## Para quem já tem experiência
- O contrato vale quando o pipeline o verifica. Documento parado é opinião.
- Comece pelo consumidor: que três promessas ele precisa? O resto é detalhe que ninguém confere.
- Contrato não exige lakehouse, e lakehouse não traz contrato. Dá para adotar um sem o outro.
- Muitos arquivos pequenos deixam a consulta lenta. Agende a compactação e a limpeza de versões antigas.
- Apagar dado pessoal inclui as versões guardadas no histórico.

## Próximo passo
Quer saber quando o dado chega errado? Veja [[observabilidade_de_dados|Observabilidade de dados]].

Relacionado: [[observabilidade_de_dados|Observabilidade de dados]], [[modelagem_dimensional|Modelagem dimensional]], [[change_data_capture|Change data capture]], [[transactional_outbox|Transactional outbox]], [[event_carried_state_transfer|Event-carried state transfer]] e [[consistencia_e_consenso|Consistência e consenso]].
