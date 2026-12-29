---
id: grande_bola_de_lama
tipo: antipadrao
nome: "Grande bola de lama"
descricao: "Sistema sem estrutura reconhecível, que cresceu por remendos e em que tudo depende de tudo."
exemplo: "Corrigir o desconto muda a nota fiscal, e ninguém consegue explicar o caminho entre os dois."
sintomas:
  - "Correção num lugar quebra outro sem relação aparente"
  - "Só uma ou duas pessoas têm coragem de mexer"
  - "Estimativa de mudança simples varia demais"
  - "Informação global ou duplicada por todo lado"
causas:
  - "Código descartável que foi para produção"
  - "Crescimento por partes, sem parar para arrumar"
  - "Prazo que sempre vence a estrutura"
consequencias:
  - "Cada mudança custa mais que a anterior"
  - "Defeitos voltam"
  - "Entrada de gente nova é lenta"
saida:
  - "Cobrir com testes o comportamento da parte que mais muda"
  - "Separar um módulo por vez, começando por ela"
  - "Fechar a fronteira do módulo com um contrato e uma regra que o build verifica"
  - "Trocar por partes, sem parar o sistema para reescrever tudo"
corrigidoPor:
  - "[[monolito_modular|Monolito Modular]]"
  - "[[strangler_fig|Strangler Fig]]"
  - "[[bounded_context|Contexto delimitado]]"
  - "[[arquitetura_hexagonal|Arquitetura Hexagonal]]"
status: rascunho
publico: false
fonte_ids:
  - foote_yoder_lama
fontes:
  - id: foote_yoder_lama
    tipo: artigo
    titulo: "Big Ball of Mud (Brian Foote e Joseph Yoder)"
    link: https://www.laputan.org/mud/mud.html
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - antipadrao
---
