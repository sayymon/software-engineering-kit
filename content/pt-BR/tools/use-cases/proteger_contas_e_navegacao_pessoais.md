---
id: proteger_contas_e_navegacao_pessoais
tipo: caso-de-uso
nome: Proteger contas, autenticação e navegação pessoais
aliases:
  - privacidade-e-seguranca-digital-freelance
  - Privacidade e segurança digital (pessoa física)
descricao: Proteger contas, autenticação em dois fatores e navegação com ferramentas abertas e confiáveis em todos os dispositivos.
funcionalidadesNecessarias:
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[geracao_de_texto|Geração de texto]]"
categorias:
  - "[[senhas_segredos|Gerenciador de senhas]]"
  - "[[deteccao_de_segredos|Detecção de segredos vazados]]"
  - "[[gerenciamento_de_segredos|Gerenciamento de segredos e chaves]]"
  - "[[extensoes_navegador|Extensões de navegador]]"
  - "[[ios_utilitarios|iOS utilitários]]"
  - "[[android_utilitarios|Android utilitários]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
segmentos:
  - geral
nicho: proteção de contas e dados pessoais
nivel: caso
eixo: cenario
macro: "[[vida_pessoal|Vida pessoal]]"
variacoes:
  - id: priv-contas-senhas
    nome: Contas e senhas
    descricao: Gerenciador de senhas e segundo fator.
    funcionalidades:
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[geracao_de_texto|Geração de texto]]"
    parametros:
      - chave: Porte
        valor: Pessoa física
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD e direitos do titular de dados
        fonte: não verificado
      - chave: Volume típico
        valor: Dezenas de contas e senhas
        fonte: editorial
  - id: priv-navegador-celular
    nome: Navegador e celular
    descricao: Bloqueio de rastreadores e lojas de aplicativos confiáveis.
    funcionalidades:
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Pessoa física
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD e direitos do titular de dados
        fonte: não verificado
      - chave: Volume típico
        valor: Dezenas de extensões e aplicativos
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Proteger contas, autenticação e navegação pessoais
## Descrição
Proteger contas, autenticação em dois fatores e navegação com ferramentas abertas e confiáveis em todos os dispositivos.
## Quando aplicar
- Reduzir risco de invasão de contas
- Bloquear rastreadores e anúncios maliciosos
## Pilha por categoria
- [[senhas_segredos|Gerenciador de senhas e segredos]] - senhas únicas e fortes
- [[extensoes_navegador|Extensões de navegador]] - bloqueio de rastreadores
- [[ios_utilitarios|iOS utilitários]] - segurança no iPhone
- [[android_utilitarios|Android utilitários]] - segurança e lojas alternativas no Android
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. O objetivo do caso é proteger dados, então o critério de privacidade conduz todas as escolhas.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Porte:** pessoa física
- **Macro:** [[vida_pessoal|Vida pessoal]]
