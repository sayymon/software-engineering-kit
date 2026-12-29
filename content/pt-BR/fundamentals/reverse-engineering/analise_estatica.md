---
id: analise_estatica
tipo: abordagem
nome: Análise estática de artefatos
descricao: 'Examinar um artefato sem executá-lo: formato, textos, importações, símbolos, desmontagem e grafo de chamadas.'
exemplo: Antes de abrir um executável suspeito, a pessoa lista importações e textos e localiza a função que monta a requisição de rede.
quando_usar:
  - No primeiro contato com um alvo desconhecido.
  - Quando executar o alvo é arriscado ou impossível.
quando_evitar:
  - 'Quando o código só aparece em tempo de execução, como em empacotadores: combine com a análise dinâmica.'
status: rascunho
publico: false
fonte_ids:
  - mastg
dataVerificacao: '2026-11-29'
tags:
  - engenharia-reversa
  - fundamentos
---
# Análise estática de artefatos
## Passos
- Identificar formato, arquitetura e linguagem provável.
- Extrair textos, importações, exportações e recursos embutidos.
- Partir de uma âncora (mensagem de erro, URL, API do sistema) e seguir as referências.
- Renomear funções e anotar tipos à medida que a hipótese se confirma.
