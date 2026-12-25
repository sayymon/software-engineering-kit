# Design: SEO e indexação

- `site/src/common/render/seo.ts` reúne funções puras: descrição, `canonical`, `hreflang` e sitemap. O `Base.astro` e o `sitemap.xml.ts` usam a mesma `seoDaPagina`, então a página e o sitemap não divergem.
- `localesComTexto` (`site/src/common/kit.ts`) diz em quais idiomas do build a página tem texto próprio, pelo `fallback` da entidade. Página gerada (Home, áreas, listagens) conta como traduzida, porque a interface está em inglês.
- Só a origem de `SITE_URL` é usada; o caminho vem de `SITE_BASE`. Trocar para um domínio próprio continua sendo mudar as duas variáveis.
- `tools/preview/seo.ts` é a checagem do smoke, separada do servidor para ser testada com builds plantados.
- Sem `robots.txt`: em `usuario.github.io/projeto/` os buscadores só leem o da raiz do host. O sitemap é enviado pelo Search Console (`docs/operacao/github-pages.md`).
