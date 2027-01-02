---
id: structured_output
tipo: padrao
nome: Structured Output
aliases:
  - Saída estruturada
  - JSON Schema
descricao: Restringe a saída do modelo a um formato verificável (JSON Schema, tipos) e valida o resultado, de modo que o código consuma a resposta sem interpretar texto livre.
fonte_ids:
  - openai_structured
  - claude_tool_use
  - anthropic_agents
exemplo: 'O modelo devolve fornecedor, total e data em campos fixos, e o programa os valida antes de gravar a nota fiscal.'
quando_usar:
  - Extração de dados de documentos e e-mails
  - Chamadas de ferramentas e APIs com argumentos estritos
  - Qualquer etapa cuja saída alimenta código
quando_evitar:
  - Respostas conversacionais abertas para pessoas
  - Quando restringir demais o formato prejudica o raciocínio (use um campo de raciocínio antes do resultado)
status: publicado
fontes:
  - id: openai_structured
    tipo: artigo
    titulo: Structured Outputs (documentação OpenAI)
    link: https://developers.openai.com/api/docs/guides/structured-outputs
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[validacao_schemas|Validação e schemas]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
familia: ia
subfamilia: Qualidade e segurança
problema: Texto livre do LLM quebra parsers, e campos faltantes ou com tipo errado causam falhas em sistemas downstream.
tradeoffs:
  - "Ganha: integração confiável com código; paga: schemas e validação para manter"
  - "Ganha: menos retries por formato inválido; paga: restrições rígidas podem limitar a expressividade da resposta"
consequencias:
  - Valide sempre no código, mesmo quando o provedor garante o formato
  - Versione os schemas junto do código
padroes:
  - "[[guardrails_llm|Guardrails]]"
  - "[[prompt_chaining|Prompt Chaining]]"
  - "[[tool_use|Tool Use (padrão)]]"
casosDeUso:
  - "[[classificacao_e_extracao_em_alto_volume|Classificação e extração em alto volume]]"
  - "[[analise_de_documentos_e_imagens|Análise de documentos e imagens]]"
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Structured Output
<!-- padrao:gen -->

## A ideia
Em vez de uma resposta em texto livre, você entrega um formulário para o modelo preencher. O programa lê os campos sem adivinhar.

```mermaid
flowchart TD
  E["E-mail com uma nota fiscal"]:::base --> M["Modelo preenche: fornecedor, total, data"]:::foco --> V{"Campos certos e valores possíveis?"}:::foco
  V -- "sim" --> G["Grava a nota"]:::bom
  V -- "não" --> R["Tenta de novo ou manda para uma pessoa"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

**Formato certo não é conteúdo certo.** O total pode vir como número, no campo certo, e estar errado.

## Erros comuns
- Parar na validação do formato. Confira também o sentido: o total bate com a soma dos itens?
- Não dar saída para "não encontrei". Sem um campo que aceite vazio, o modelo inventa.
- Ignorar a recusa e a resposta cortada pelo limite de tamanho. As duas chegam fora do formulário.
- Pedir só "responda em JSON" na instrução. Prefira o recurso do provedor que obriga o formato.

## Qual escolher
- **Structured Output:** o programa vai usar a resposta.
- **[[tool_use|Tool Use]]:** o modelo precisa pedir uma ação no meio do caminho.
- **Texto livre:** quem lê é uma pessoa.

## Para quem já tem experiência
- Poucos campos, com nome e descrição claros, rendem mais do que um formulário enorme.
- Gere o formato a partir dos tipos do código, ou verifique na integração que os dois não se afastaram.
- Se a tarefa exige raciocínio, ponha o campo da explicação **antes** do campo da resposta.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
