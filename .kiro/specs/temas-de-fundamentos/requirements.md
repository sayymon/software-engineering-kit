# Requirements: temas de Fundamentos

Estado: concluída em 2027-01-02. Os 11 temas estão na tela e as notas novas entraram nos dois idiomas, nos lotes editoriais até o 18.

## Objetivo

Fundamentos é a essência do kit, e a página de entrada não mostra isso: cada pasta do repositório virou uma seção, sem ninguém decidir os temas. Esta spec organiza o que já existe em temas que fazem sentido para quem chega, tira as repetições e completa o que falta.

O pedido do dono, em 2027-01-02: seções pobres, com um item só; seções infladas, como Técnicas e Padrões; e Multi-tenancy sozinho, sem o par natural dele.

## Situação medida (2027-01-02, `main` em 8ffb270c)

- 30 seções no mesmo nível. Nove têm um item só: Acessibilidade, Aprendizado, Complexidade, Concorrência, MLOps, Design de software, Armazenamento, Testes e Multi-tenancy.
- Técnicas tem 179 itens numa lista única, em ordem alfabética. Padrões tem 122, e 8 deles são tipos de malware.
- Há conteúdo escondido: Testes mostra 1 item, e as técnicas de teste estão em Técnicas; Design de software mostra 1, e os padrões clássicos estão em Padrões.
- Quatro nomes têm duas páginas: Roadmap por resultado, Modelagem de ameaças, Menor privilégio e DDD estratégico. Outras sete técnicas (RBAC, ABAC, ACL, Circuit breaker, Rate limiting, Middleware e Multi-agent) já abrem a página do padrão e não se repetem.
- Defeitos de tela: títulos crus ("licenses", "distribuido-arquitetura"), "1 itens", a aba do navegador com o caminho da pasta, e Referências listada como se fosse um fundamento.

## Requirements

### Requirement 1: Temas na entrada

**User Story:** Como pessoa que chega sem saber o que procurar, quero ver poucos temas com uma frase cada, para escolher um caminho.

1. THE página Fundamentos SHALL mostrar 11 temas, cada um com nome, uma frase, a quantidade de itens e os grupos que traz.
2. THE página SHALL mostrar Referências, Glossário e as listas completas de Técnicas e Padrões à parte, sem contar como tema.
3. THE textos SHALL existir em pt-BR e en.

### Requirement 2: Página do tema

**User Story:** Como pessoa que escolheu um tema, quero saber por onde começar e ver os itens em grupos com nome.

1. THE cada tema SHALL ter uma página em `fundamentals/temas/<id>`, com "Comece por aqui" (até três itens) e os grupos.
2. THE página SHALL ter a busca local das listagens.
3. THE trilha do topo de cada nota de Fundamentos SHALL levar ao grupo do tema dela.

### Requirement 3: Nada se perde

1. THE endereços atuais, de notas e de seções, SHALL continuar os mesmos.
2. THE página de uma seção antiga SHALL apontar para o tema a que ela pertence.
3. THE `npm run validate` SHALL falhar se um item de Fundamentos ficar sem tema, cair em dois grupos, ou se um grupo ficar vazio. Referências fica de fora.

### Requirement 4: Um conceito, uma página

1. THE quatro nomes repetidos SHALL ter uma página só, com redirecionamento no endereço antigo.
2. THE fluxos que citam a técnica SHALL continuar funcionando.

### Requirement 5: Notas que faltam

**User Story:** Como pessoa que estuda um tema, quero que ele cubra o básico, sem buracos.

1. THE notas da tabela do design SHALL existir, no formato "A ideia" com diagrama, com fontes relidas e sem ferramenta nem empresa no texto.
2. THE nota nova SHALL não repetir o que outra já explica. Quando o assunto é uma seção de uma nota existente, a seção vira um resumo com link.
3. THE cada lote SHALL seguir o livro de lotes da spec `sessao-editorial`.

## Fora de escopo

- Mover pastas ou trocar endereços.
- Mudar o Catálogo em lista ou o data center 3D.
