---
id: acessibilidade_e_i18n
tipo: abordagem
nome: Acessibilidade e internacionalização
descricao: Projetar interface que funciona para pessoas com diferentes capacidades e para diferentes idiomas, cultura, formato e direção de leitura.
exemplo: Um formulário com rótulo associado, mensagem de erro clara, navegação por teclado e texto que não quebra ao traduzir para um idioma mais longo.
quando_usar:
  - Em toda interface usada por pessoa, inclusive painel interno
  - Ao escolher componente, formulário, mensagem de erro ou notificação
  - Ao preparar produto para outro idioma, região ou fuso
quando_evitar:
  - Como etapa final de polimento
  - Como checklist automático sem teste com pessoa e tecnologia assistiva
status: rascunho
fonte_ids:
  - wcag
  - w3c_i18n
fontes:
  - id: wcag
    tipo: artigo
    titulo: Web Content Accessibility Guidelines
    link: https://www.w3.org/TR/WCAG22/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: w3c_i18n
    tipo: artigo
    titulo: W3C Internationalization
    link: https://www.w3.org/International/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - acessibilidade
  - i18n
---
# Acessibilidade e internacionalização
Acessibilidade garante que a interface funcione com teclado, leitor de tela, zoom, contraste e diferentes formas de percepção. Internacionalização prepara o produto para idioma, cultura, formato e direção de leitura sem reescrever a interface.

## Acessibilidade
- Perceptível: texto alternativo, contraste, legenda e conteúdo não dependente só de cor.
- Operável: tudo por teclado, foco visível, ordem lógica e sem armadilha de foco.
- Compreensível: rótulo, instrução, erro específico e comportamento previsível.
- Robusto: HTML semântico e nome acessível que a tecnologia assistiva entende.
- Formulário: rótulo associado, dica, erro junto do campo e resumo de falha.
- Componente: papel, estado e nome acessível; não simule botão com elemento genérico.

## Teste
- Automatize o que é verificável, como nome, contraste e estrutura.
- Teste manual com teclado, zoom e leitor de tela em jornada crítica.
- Inclua pessoa com deficiência no teste quando o produto permitir.
- Acessibilidade quebrada é defeito funcional, não melhoria estética.

## Internacionalização
- Externalize texto e contexto; não concatene frase.
- Trate plural, gênero, data, número, moeda e unidade por locale.
- Planeje expansão de texto, fonte alternativa e direção da leitura.
- Ordenação e busca variam com idioma e acento.
- Fuso e horário precisam de regra explícita, não do relógio do servidor.
- Tradução tem contexto, revisor e versionamento; máquina sozinha não fecha.

## Anti-padrões
- Placeholder como único rótulo.
- Elemento clicável sem foco e sem teclado.
- Status comunicado só por cor.
- Texto fixo no componente.
- Frase montada por concatenação.
- Layout que só funciona no idioma de origem.
- Tradução sem contexto e sem revisão.

Relacionado: [[input_validation|Validação de entradas]], [[teoria_de_testes|Teoria de testes]] e [[plataforma_e_devex|Plataforma e experiência de desenvolvimento]].
