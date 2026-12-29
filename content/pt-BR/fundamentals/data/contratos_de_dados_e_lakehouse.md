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
status: rascunho
publico: false
fonte_ids:
  - datacontract
  - lakehouse_paper
fontes:
  - id: datacontract
    tipo: artigo
    titulo: Data Contract Specification
    link: https://datacontract.com/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: lakehouse_paper
    tipo: artigo
    titulo: Lakehouse, A New Generation of Open Platforms that Unify Data Warehousing and Advanced Analytics
    link: https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - dados
  - governanca
---
# Contratos de dados e lakehouse
Contrato de dados é o acordo entre quem produz e quem consome. Lakehouse é a plataforma que guarda dado bruto e tratado com transação, metadados e histórico, sem separar o mundo analítico do operacional por cópia frágil.

## Contrato
- Schema: nomes, tipos, campos obrigatórios e chave.
- Semântica: o que cada campo significa e como interpretar nulo e ausência.
- Qualidade: faixa, unicidade, completude e atualidade esperadas.
- Dono: quem decide mudança e quem responde por incidente de dado.
- Evolução: regra de compatibilidade, janela de convivência e aviso de quebra.
- Validação: teste executável no pipeline, não documento parado.

## Lakehouse
- Tabela com transação e metadados permite leitura consistente e time travel.
- Camadas separam dado bruto, tratado e consumo; cada uma tem dono e contrato.
- Formato aberto reduz lock-in, mas exige governança de arquivo e compactação.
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
- Data swamp sem catálogo e sem camada.
- Pipeline que copia tabela inteira sem necessidade.
- Painel que lê camada bruta e cria métrica própria.
- Retenção infinita por falta de política.

Relacionado: [[observabilidade_de_dados|Observabilidade de dados]], [[modelagem_dimensional|Modelagem dimensional]], [[change_data_capture|Change data capture]], [[transactional_outbox|Transactional outbox]], [[event_carried_state_transfer|Event-carried state transfer]] e [[consistencia_e_consenso|Consistência e consenso]].
