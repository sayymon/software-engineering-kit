---
id: reconstrucao_clean_room
tipo: abordagem
nome: Reconstrução clean room
descricao: Reimplementar um comportamento a partir de uma especificação, sem que quem escreve o código novo veja o interior do original.
exemplo: Uma pessoa descreve telas e regras observáveis; outra, que nunca leu o original, implementa a partir dessa descrição.
quando_usar:
  - Quando é preciso substituir um sistema sem derivar do código original.
  - Quando a reimplementação precisa de um registro de que partiu só do comportamento observável.
quando_evitar:
  - Quando a mesma pessoa ou o mesmo contexto de agente já leu o interior do original.
  - 'Como garantia jurídica: marcas, patentes e conteúdo têm regras próprias.'
status: rascunho
dataVerificacao: '2026-11-29'
tags:
  - engenharia-reversa
  - fundamentos
---
# Reconstrução clean room
## Como funciona
1. Quem observa produz a especificação, só com comportamento externo.
2. Quem implementa recebe a especificação e nada do original.
3. A comparação é feita por testes de comportamento.

Um modo de ferramenta chamado clean room não é, por si só, um isolamento: confirme o que quem implementa consegue ler.
