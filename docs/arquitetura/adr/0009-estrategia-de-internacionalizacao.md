# ADR 0009: Estratégia de internacionalização

- Status: aceita. A tradução do conteúdo fica para a spec de internacionalização, com a participação do dono.
- Data da decisão: modelo de overlay na fundação, antes de 2026-11-24 (`docs/arquitetura/i18n.md`). Regra de nomes decidida pelo dono em 2026-12-01 e revista no ADR 0008. Registrada em 2026-12-02.
- Escrito por: o agente, revisado pelo dono

## Contexto

O conteúdo nasce em pt-BR, escrito pelo dono e por agentes. O público inclui quem lê em inglês. Traduzir milhares de notas tem custo alto de escrita e de revisão, e uma tradução que fica para trás em relação ao original vira informação errada.

Hoje a interface tem 927 textos em `site/src/i18n/pt-BR.json` e `en.json`, com paridade de chaves e de placeholders garantida por testes. O conteúdo tem 0 notas traduzidas: as páginas em inglês mostram o texto em pt-BR com um aviso visível. Essas páginas declaram `<html lang="en">` e aparecem no `hreflang` como versão em inglês, sem `canonical`: para um buscador, são 2.554 páginas em inglês que estão em português.

No código, os nomes estão misturados (`flows` e `fluxos`, `catalog` e `catalogo`). O dono decidiu termos técnicos em inglês e de domínio em português até a spec de i18n, e o ADR 0008 definiu que pastas e contextos usam o nome em inglês da URL.

## Decisão

O pt-BR é a fonte única. Outro idioma é um overlay, `content/<idioma>/` no mesmo caminho relativo, que só pode trazer os campos marcados como traduzíveis em `lib/schema` e o corpo da nota. Ids, relações e campos estruturais existem só no pt-BR. Cada overlay guarda o `source_hash` do original, e uma tradução cujo original mudou é marcada como desatualizada. As rotas têm o idioma no prefixo (`/{locale}/`), e a troca de idioma mantém a página. Hoje o inglês traduz só a interface.

Página sem overlay mostra o texto pt-BR com um aviso visível, marca o bloco de texto com `lang="pt-BR"`, aponta o `canonical` para a versão pt-BR e não entra no `hreflang` como versão traduzida.

Nomes: pastas, contextos e código em inglês (ADR 0008). Os termos de domínio no texto do conteúdo (demanda, raia, playbook) ficam em português, inclusive na versão em inglês, até a spec de internacionalização, que traduz o conteúdo e revisa os nomes que restarem, com a participação do dono.

## Opções consideradas

| Opção | Resultado |
|---|---|
| A. Cópia inteira por idioma (`content/en` com todos os campos) | Descartada: os campos estruturais divergem entre as cópias, e uma relação corrigida no pt-BR fica errada no inglês. |
| B. Overlay só com os campos traduzíveis e `source_hash` | Escolhida: a estrutura existe uma vez, e a tradução desatualizada é detectável. |
| C. Tradução automática no navegador (widget de tradução) | Descartada: qualidade sem revisão, depende de serviço externo, e os buscadores não indexam o texto traduzido. |
| D. Tradução automática no build, só do que mudou | Candidata para a spec de i18n, ideia do dono: usaria o `source_hash` como cache e precisaria de revisão humana. |
| E. Só pt-BR, sem inglês | Descartada: fecha o kit para o público que lê em inglês. |

## Consequências

- Adicionar um idioma é configuração: o código do idioma em `LOCALES`, os textos da interface e os overlays. Nada muda na estrutura do conteúdo.
- A interface em inglês está completa e testada. O conteúdo em inglês é o pt-BR com aviso até a spec de i18n.
- As páginas sem tradução seguem a regra de `canonical`, `hreflang` e `lang` desta decisão desde 2026-12-25 (DT-25, spec `seo-e-indexacao`).
- O `source_hash` é o gancho para uma tradução automática que traduza só o que mudou (ADR 0003).
- O `llms.txt` e o MCP (ADR 0012) começam só em pt-BR e seguem o mesmo modelo de idioma.
