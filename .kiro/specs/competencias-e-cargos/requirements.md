# Requirements: competências e cargos

Estado: rascunho. Aberta em 2027-01-01, por ideia do dono, depois da 2.21.0. Espera as decisões 1 a 8 e não começa antes delas.

## Ideia do dono (2027-01-01)

- Levar para Jornadas e competências uma experiência à altura da que o catálogo ganhou com o data center.
- Renomear a área de "Jornadas e competências" para "Competências e cargos". O foco passa a ser um mapa de competências para cada trilha, dentro dos cargos.
- A pessoa escolhe o cargo atual e aonde quer chegar, ou o que já conhece e o que quer aprender. O kit monta uma trilha com os conceitos, fundamentos, técnicas e ferramentas que apoiam o caminho.
- Depois vêm as recomendações de conteúdos e certificações para alcançar o objetivo.
- Competência é a soma de conhecimento, prática e domínio. A recomendação atende os três, com links de como fazer isso em cada competência. Este é o desafio maior.
- O lugar pode ser a sala Aprendizagem do data center ou uma experiência própria, como um centro de treinamento.

## Objetivo

Responder a uma pergunta: **"estou aqui e quero chegar ali; o que falta, e como eu aprendo, pratico e mostro que domino?"**

## Situação medida (2027-01-01, `main` na 2.21.0)

| O que existe | Quanto | O que falta |
|---|---|---|
| Cargos | 85 em 11 trilhas, com 229 níveis | Nenhum cargo aponta para uma competência |
| Nível de competência esperado | Em 185 dos 229 níveis | É um valor geral (`competenciaEsperada`), sem dizer em qual competência |
| Próximo passo de carreira | Declarado em 93 níveis | É a base para calcular um caminho |
| Competências | 5 mapas, com 37 itens | Não há mapa de produto, design, dados, suporte nem gestão |
| Itens com nota do kit | 8 dos 37, todos em Fundamentos | 29 itens são só um nome e um detalhe (DT-31) |
| Evidências de nível | 45, sendo 9 por mapa | São do mapa inteiro, e não de cada item |
| Jornadas | 10, das quais 9 têm cargo de destino | Chegam a 5 dos 85 cargos. Só uma declara quando cada etapa está pronta |
| Certificações | 68 | Ligam-se ao mapa, e não ao item. `habilidadesRelacionadas` está vazio em todas |
| Formações | 8 | Não se ligam a competências |
| Prática | Não existe como dado | É a maior lacuna: nenhum campo aponta um exercício ou projeto |

## Os três pilares

| Pilar | Pergunta | O que o kit recomenda | Como a pessoa sabe que cumpriu |
|---|---|---|---|
| **Conhecimento** | Eu entendo? | Notas do kit, na ordem de estudo, e fontes externas: documentação, curso, livro | Explica com as próprias palavras e responde à aferição |
| **Prática** | Eu já fiz? | Exercício, laboratório ou projeto com enunciado, resultado esperado e link | Tem o resultado em mãos e confere pelos critérios |
| **Domínio** | Faço bem, sozinho e em situação nova? | Situação de trabalho real e evidências observáveis do nível | Tem evidências de uso em contexto real e a revisão de outra pessoa |

A certificação não é um quarto pilar nem prova de domínio. Em geral ela comprova conhecimento. Quando o exame é prático, comprova também prática.

## Requisitos

### 1. Competência como unidade
- THE item de competência SHALL ser um conceito próprio, com id estável, descrição, níveis e ligação com as notas do kit que o explicam.
- THE item SHALL ser agnóstico: não cita ferramenta, empresa nem versão. Ferramentas chegam pela categoria ligada.
- THE item SHALL existir uma vez só. Cargos, jornadas e certificações apontam para ele.

### 2. Três pilares em cada competência
- THE competência publicada SHALL ter, em cada nível, ao menos uma recomendação de conhecimento, uma de prática e uma evidência de domínio.
- THE recomendação SHALL ter link, tipo, idioma, se é gratuita, fonte e data de verificação.
- WHEN falta um pilar, THE página SHALL dizer que falta, e THE `npm run validate` SHALL impedir a competência de ser publicada.
- THE prática SHALL dizer o que fazer, o que entregar e como conferir o resultado.

### 3. Mapa do cargo
- THE nível de cargo SHALL declarar as competências que pede e o nível esperado em cada uma.
- THE mapa SHALL ter fonte, como escada de carreira pública ou estrutura reconhecida. O que for leitura do kit SHALL ser marcado como tal.
- THE página do cargo SHALL mostrar o mapa e a diferença para o nível seguinte.

### 4. Trilha pessoal
- THE pessoa SHALL poder começar de dois jeitos: cargo atual e cargo desejado, ou o que conhece e o que quer aprender.
- THE trilha SHALL listar só a diferença entre os dois pontos, na ordem dos pré-requisitos, e dizer por que cada item está nela.
- THE cálculo SHALL ser por regra, com os dados do kit e sem modelo gerativo. A mesma entrada dá a mesma trilha.
- WHEN há uma jornada curada para o destino, THE trilha SHALL partir dela.
- WHEN o destino ainda não tem mapa, THE página SHALL dizer isso e oferecer o que existe, sem inventar.

### 5. Progresso e domínio
- THE pessoa SHALL marcar, em cada competência, o que já estudou, praticou e domina, com a evidência dela.
- THE kit SHALL mostrar a competência como completa só com os três pilares marcados.
- THE resultado SHALL dizer que é uma leitura da própria pessoa. O kit SHALL NOT certificar, dar nota, comparar pessoas nem recomendar contratação ou demissão (mesma regra de `autoavaliacao-com-ia-local`).

### 6. Experiência
- THE experiência SHALL ter lugar próprio, com entrada pela sala Aprendizagem do data center.
- THE trilha SHALL funcionar inteira sem 3D, por teclado, com leitor de tela e no celular. O 3D é uma camada a mais.
- THE página do data center SHALL NOT ficar mais pesada: ela já usa 199,9 kB dos 200 kB permitidos.

### 7. Privacidade
- THE cargo, as respostas e o progresso SHALL ficar só no navegador, com opção de baixar e de apagar.
- THE link compartilhado SHALL levar só os pontos de partida e de chegada, e nunca o progresso ou as evidências.

### 8. Neutralidade e manutenção
- THE curso ou certificação SHALL seguir o critério de `formacao-e-certificacoes`, sem pagamento por posição e com ao menos uma opção gratuita por pilar, quando houver.
- THE relatório SHALL mostrar a cobertura dos três pilares por cargo, os links quebrados e as verificações vencidas.

### 9. Nome e endereços
- THE área SHALL se chamar "Competências e cargos" no menu, na Home, na busca e no mapa do site, nos dois idiomas.
- THE endereços atuais SHALL continuar funcionando. As jornadas seguem existindo, como caminhos curados dentro da área.

## Decisões para o dono

1. **Onde mora a experiência.** Recomendação: um "Centro de treinamento" próprio, com uma porta na sala Aprendizagem. Dá espaço à ideia e não pesa no data center.
2. **Por onde começar.** Recomendação: uma trilha completa, a de engenharia, do júnior ao sênior, com 12 a 15 competências. Só depois as outras dez. Cobrir tudo de uma vez deixaria os três pilares rasos.
3. **Como tratar o domínio.** Recomendação: a pessoa se declara, com evidências observáveis, e a página sugere a revisão de alguém experiente. O kit mostra "os três pilares completos" e não "você é competente", porque não tem como verificar.
4. **Nova granularidade.** Recomendação: cada um dos 37 itens de hoje é revisto e vira nota própria. Os 5 mapas ficam como agrupamento.
5. **Prática como tipo de conteúdo.** Recomendação: criar a nota `pratica`, com enunciado, entrega, critérios e links, para servir a mais de uma competência.
6. **Conteúdo pago.** Recomendação: pode entrar, com a marca de pago, sem preço e nunca como única opção quando houver gratuita.
7. **Nome em inglês.** Recomendação: "Competencies and careers", porque "roles" já é o nome dos papéis no kit.
8. **Papel do SEK Bot.** Recomendação: ele é o treinador que faz as perguntas do início por botões e comenta o caminho, sem modelo gerativo.

## Dependências

- `sessao-editorial`: nenhum dos 1.050 itens com estado editorial foi revisado. A trilha vai recomendar essas notas, então as da primeira trilha entram antes nos lotes.
- `afericao-enriquece-kit`: a ligação entre item e nota (DT-31) e a aferição do pilar conhecimento. A DT-31 é paga aqui ou lá, e não nas duas.
- `formacao-e-certificacoes`: os cursos e as certificações, com o critério de entrada.
- `autoavaliacao-com-ia-local`: a conversa guiada e a leitura de perfil já existentes são reaproveitadas.
- `lacunas-por-papel`: as tarefas abertas de arquitetura, dados, DevOps, IA, segurança e SRE são conteúdo destas trilhas.

## Fora do escopo

- Emitir certificado ou selo, conta de usuário, servidor e acompanhamento de pessoas por gestores.
- Vaga, salário e comparação entre empresas.
- Hospedar cursos ou vídeos: o kit aponta para eles.

## Critérios de aceite da primeira entrega

1. Uma pessoa júnior escolhe o nível sênior e recebe uma trilha ordenada, com os três pilares e links que abrem em todas as competências.
2. Quem já marca o que domina recebe uma trilha menor, sem esses itens.
3. O mesmo percurso funciona sem 3D, só com o teclado e numa tela de 320 px.
4. Ao recarregar, o progresso continua. Ao apagar, nada fica no navegador.
5. Ao menos três pessoas fora do projeto fazem o percurso e dizem qual é o próximo passo delas.
