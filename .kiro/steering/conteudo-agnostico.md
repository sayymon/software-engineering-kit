# Conteúdo abstrato é agnóstico

Vale para todo agente e toda pessoa que edita `content/`.

## Níveis

| Nível | Itens | Pode citar |
|---|---|---|
| Abstrato | padrões, fundamentos (abordagens, estratégias, algoritmos, estruturas de dados), técnicas, artefatos e tipos de artefato, requisitos, categorias, casos de uso | outros itens abstratos |
| Guia | guias práticos | itens abstratos, categorias, empresas e nomes de família (a linha de um modelo, sem a versão) |
| Concreto | ferramentas, serviços, modelos, skills, stacks, notas de CVE | qualquer item |

Um guia cujo assunto é um produto pode descrever os recursos necessários dele, sem fixar a versão. Um guia sobre CVEs pode citar os produtos e as versões afetadas, porque a CVE se define por eles (hoje, `auditar_cves_dependencias`).

## Regra
1. Nota abstrata não cita ferramenta, produto, serviço ou empresa específica, nem no texto, nem no diagrama, nem em campos de relação.
2. Nota abstrata não cita versão específica de linguagem, biblioteca, protocolo ou produto.
3. A direção da referência é do concreto para o abstrato: a nota atômica (ferramenta, serviço, modelo, skill) aponta para o fundamento, o padrão, a técnica, a categoria ou o caso de uso. A página do abstrato mostra quem aponta em "Referenciado por".
4. Categorias e casos de uso não listam ferramentas nem modelos. Quem declara a relação é a ferramenta ou o modelo, em `categorias` e `casosDeUso`. O destaque "essencial", "custo-benefício" ou "qualidade máxima" também é declarado por ela, em `destaques`, com o critério usado.
5. Preço fica em `content/data/precos`, por produto, com plano, unidade, fonte e data. A categoria não guarda "mais barata": o site calcula pelos planos, comparando só a mesma unidade. Notas e linhas de tabela não têm campo de preço (`precoUSD`, `fontePreco` e `preco` foram removidos): o esquema recusa o campo.
6. Conteúdo específico de uma stack ou provedor vai em nota própria (stack, guia por stack ou ferramenta).
7. Texto de `content/` sem travessões e sem emojis.

## Exceções
- `fontes`: a citação identifica quem publicou e a edição consultada.
- `fonte_ids`: a nota abstrata cita uma referência do catálogo (`content/guide/catalogos/fontes.yaml`) só por esse campo. Wikilink para a referência no texto continua proibido.
- Nota cujo assunto é uma referência com edição (por exemplo, uma lista OWASP) nomeia a edição.
- Nome de linguagem ou de plataforma no texto de uma categoria que existe por causa dela (por exemplo, frameworks de backend por linguagem) é aceito. O que não vale é ligar a nota concreta.
- Nota de fundamento com a tag `linguagens`, cujo assunto são as linguagens de programação, pode citar nomes de linguagens como exemplo, sem link e sem versão. Ferramenta, framework e empresa continuam proibidos.
- Os slots de uma stack podem listar ferramentas, porque a stack é concreta.

## Como é conferido
`npm run validate` falha quando item abstrato ou guia aponta por wikilink ou `tabela:` para item concreto (check `nivel`) e quando há travessão ou emoji (check `estilo`). `npm run relatorio:nivel` mostra também os nomes em texto simples que merecem revisão, e `npm run relatorio:nivel -- --ligar` liga a primeira menção de nomes permitidos.
