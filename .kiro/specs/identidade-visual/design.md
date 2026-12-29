# Design: Identidade visual

- O símbolo é um "S" desenhado como um fluxo: o pedido numa ponta, a entrega na outra e o losango da decisão humana no meio. As cores seguem o degradê do título do site.
- `site/public/favicon.svg` é o arquivo único do símbolo no site: aba, cabeçalho e Home. Tem fundo próprio, então funciona nos dois temas.
- `Icones.astro` declara os ícones. O `Base.astro`, a página raiz e a 404 usam o mesmo componente, porque cada um tem o próprio `<head>`.
- Os diagramas são SVG com texto, em `docs/imagens/c4/`: são leves, aparecem no diff e podem ser editados sem ferramenta. A fonte é Inter, com as do sistema como reserva.
- As versões do logo ficam em `docs/imagens/marca/`, com a imagem de compartilhamento de 1280 x 640 do repositório.
