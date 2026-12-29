# Requirements: monetização e divulgação

Estado: rascunho, planejada para entrar entre as últimas specs, depois de fechadas as demais (decisão do dono em 2026-12-07). Antes, pausada em 2026-12-01: links patrocinados, sistema de patrocínio, SEO, anúncios e o post de divulgação começam depois do sistema de links e patrocínio (decisão do dono).

## Objetivo

Ganhar com o site sem perder a confiança de quem o usa, e divulgá-lo depois que a monetização existir.

## Escopo previsto (a detalhar quando a spec sair da pausa)

1. Sistema de links e patrocínio: links de afiliado e destaques patrocinados identificados como tais, sem mudar os destaques editoriais nem o critério deles.
2. SEO: saiu para a spec [seo-e-indexacao](../seo-e-indexacao/requirements.md) em 2026-12-25, por decisão do dono.
3. Anúncios (por exemplo, Google Ads), se fizerem sentido depois do patrocínio.
4. O post de divulgação, herdado do backlog (abaixo).
5. Serviço pago de simulação de demandas (abaixo), movido da spec [simulador-de-demandas](../simulador-de-demandas/requirements.md) em 2026-12-29, por decisão do dono.

## Serviço pago de simulação

Ideia para o futuro. Só entra em design depois que o simulador estiver em uso no site e no MCP. O simulador continua aberto e gratuito para quem usa a própria conta de modelo.

- **O que pode ser cobrado:** a conveniência e o trabalho em equipe, como rodar sem conta própria de modelo, guardar histórico, simular o sistema e o time do cliente e compartilhar resultados.
- **O que o serviço exigiria e o kit não tem:** servidor, contas, cobrança e isolamento dos dados de cada cliente, que não podem virar caso, eval nem treino sem autorização.
- **Acesso ao modelo:** por chave de API. A documentação da Anthropic não permite que produto de terceiro ofereça o login ou os limites do claude.ai sem aprovação prévia (https://code.claude.com/docs/en/legal-and-compliance, consultada em 2026-12-29 por resultado de busca).
- **Antes de construir:** pelo menos 5 pessoas de fora simulam uma demanda própria, e 3 aceitam pagar um preço dito na conversa. Os números são proposta. O preço parte do custo medido por rodada.
- **Licença:** o motor é MIT, então qualquer pessoa pode oferecer o mesmo serviço. O que se vende é a operação, e não o código.

## Item herdado do backlog: rascunho do post sobre o guia

### Contexto

As Fases 6.1 a 6.3 da spec (verificador de termos e exportador da versão pública) foram aposentadas porque o kit já é público e valida termos no CI (check `terms` com `config/public-terms.txt`). Sobram as tarefas 6.4 a 6.6: o rascunho do post com a opinião do autor, o trade-off explícito e uma pergunta ao leitor.

### Escopo

1. Escolher um conjunto pequeno de itens do guia aprovados para divulgação (por exemplo, uma demanda e duas técnicas), usando as páginas públicas do kit como referência.
2. O autor escreve, com a própria voz, a opinião, o trade-off e a pergunta ao leitor. O agente só organiza notas em rascunho.
3. Gerar as imagens (diagrama da demanda) a partir do site publicado ou dos diagramas Mermaid do kit.
4. Registrar o texto final em um lugar escolhido pelo autor (post externo ou arquivo em `docs/`).

### Critérios de aceite

- O rascunho tem os três elementos: opinião própria, trade-off explícito e uma pergunta ao leitor (linha terminada em `?`).
- O texto passa por `npm run validate` (check `terms`) sem ocorrências, sem travessões e sem termos internos.
- O autor aprovou o texto e a escolha dos itens.
- Nenhum código novo de exportação é necessário: o kit já publica o conteúdo, então este item é de conteúdo, não de ferramenta.

### Origem

Spec do guia, `.kiro/specs/guia-decisao-engenharia/tasks.md`, tarefas 6.4 a 6.6, requisitos 11.6, 11.7, 11.9 e 12.7. As tarefas 6.1 a 6.3 estão aposentadas no ADR [0001](../../../docs/arquitetura/adr/0001-yaml-como-fonte-unica.md).
