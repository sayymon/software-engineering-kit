---
id: acompanhar_sono_atividade_e_habitos
tipo: caso-de-uso
nome: Acompanhar sono, atividade e hábitos
aliases:
  - saude-e-rotina-freelance
  - Saúde e rotina (pessoa física)
descricao: Acompanhar sono, atividade e hábitos com wearables e automações no celular, escolhendo o ecossistema pelo controle dos dados.
funcionalidadesNecessarias:
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[geracao_de_texto|Geração de texto]]"
categorias:
  - "[[wearables_oculos|Wearables e óculos]]"
  - "[[ios_dev_produtividade|iOS para dev e produtividade]]"
  - "[[android_dev_produtividade|Android para dev e produtividade]]"
  - "[[apps_ia_celular|Apps de IA no celular]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
segmentos:
  - saude
nicho: bem-estar e rotina diária
nivel: caso
eixo: cenario
macro: "[[vida_pessoal|Vida pessoal]]"
variacoes:
  - id: saude-wearables-dados
    nome: Dados de wearables
    descricao: Sono e atividade lidos de relógios e pulseiras sem nuvem do fabricante.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    parametros:
      - chave: Porte
        valor: Pessoa física
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD para dados de saúde
        fonte: não verificado
      - chave: Volume típico
        valor: Dados diários de um relógio
        fonte: editorial
  - id: saude-rotina-atalhos
    nome: Rotina com atalhos e IA
    descricao: Lembretes, atalhos e assistente de IA no celular.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Pessoa física
        fonte: editorial
      - chave: Regulação aplicável
        valor: Nenhuma específica
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de atalhos de rotina
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Acompanhar sono, atividade e hábitos
## Descrição
Acompanhar sono, atividade e hábitos com wearables e automações no celular, escolhendo o ecossistema pelo controle dos dados.
## Quando aplicar
- Monitorar atividade física e sono
- Automatizar lembretes e rotinas no celular
## Pilha por categoria
- [[wearables_oculos|Wearables e óculos]] - coleta de sinais do dia a dia
- [[ios_dev_produtividade|iOS para dev e produtividade]] - automações e atalhos no iPhone
- [[android_dev_produtividade|Android para dev e produtividade]] - automações e termux no Android
- [[apps_ia_celular|Apps de IA no celular]] - dúvidas rápidas e organização da rotina
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Dados de saúde são pessoais e pedem controle sobre onde ficam armazenados.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Porte:** pessoa física
- **Macro:** [[vida_pessoal|Vida pessoal]]
