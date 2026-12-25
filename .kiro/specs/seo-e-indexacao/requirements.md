# Requirements: SEO e indexação

Estado: ativa desde 2026-12-25, a pedido do dono. Separa o item "SEO" da spec `monetizacao-e-divulgacao`, porque a indexação demora e não depende do patrocínio.

## Contexto

Medido em 2026-12-25 no build da v2.8.0: 3.227 páginas por idioma, sem sitemap nem `canonical`; 3.116 páginas em `/en/` com o texto em português e anunciadas como versão em inglês (DT-25); `hreflang` com endereço relativo, que o Google não aceita; e 1.775 páginas pt-BR sem descrição.

## Requisitos

### 1. Endereço canônico e idiomas
- THE página SHALL declarar um `canonical` absoluto, montado com `SITE_URL` e `SITE_BASE`.
- WHERE a nota não tem tradução, THE página em inglês SHALL apontar o `canonical` para a versão pt-BR, e nenhuma das duas SHALL anunciar a outra no `hreflang` (ADR 0009).
- WHERE a página existe com texto próprio nos dois idiomas, THE `hreflang` SHALL listar as duas com endereço absoluto.
- THE página de redirecionamento SHALL apontar o `canonical` para o destino.

### 2. Sitemap
- THE build SHALL gerar `sitemap.xml` na raiz do site só com páginas canônicas. Redirecionamentos, busca e páginas sem tradução ficam fora.
- THE smoke SHALL falhar quando uma página listada não existe, não é canônica ou não tem texto próprio.

### 3. Descrições
- THE descrição SHALL sair do texto da nota: campo descritivo ou primeiro parágrafo da seção "Descrição".
- WHERE a nota não tem esse texto, THE página SHALL ficar sem a descrição, em vez de receber um texto de modelo repetido.
- THE descrição SHALL ser cortada em uma palavra inteira, até 160 caracteres.

### 4. README
- THE `README.md` SHALL abrir com o que o kit resolve, o link do site, uma imagem e o comando de instalação do `sek-mcp`.

## Fora do escopo

Títulos das páginas, imagem de compartilhamento e dados estruturados, páginas com pouco texto e domínio próprio: a decidir com o dono.
