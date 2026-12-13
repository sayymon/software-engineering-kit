# Requirements: IA e carreira por papel

Estado: concluída em 2026-12-13 (ativa desde 2026-12-08, pedida e aprovada pelo dono; PR #262). As fontes que não foram lidas ficam na dívida DT-37.

## Objetivo

Cada pessoa vê, para o seu papel: como a IA muda o trabalho, o que passa a valer mais, quais riscos de mercado existem e quais caminhos há para permanecer ou migrar. A resposta ajuda a decidir; não prevê o futuro de ninguém.

## Requisitos

### 1. Quatro perspectivas na página do papel
- **Como a IA muda o trabalho:** por tipo de contexto (demanda e variáveis de contexto, como porte e ponto de partida), o que a pessoa passa a delegar, revisar e decidir.
- **O que se torna mais relevante:** competências que ganham peso, ligadas às competências, jornadas e certificações do kit.
- **Riscos:** tarefas do papel mais expostas à automação, riscos de qualidade e de dependência, e o que se sabe sobre o mercado.
- **Caminhos:** permanecer (aprofundar, ampliar) ou migrar (papéis próximos, o que já se aproveita e o que falta aprender).

### 2. Evidência e honestidade
- THE afirmação sobre mercado de trabalho SHALL ter fonte pública, ano e recorte (país, período, população). Sem fonte, não entra.
- THE texto SHALL separar três níveis e marcar qual é cada um: **medido** (dado publicado), **projeção** (de quem e com que método) e **leitura do kit** (opinião, assinada como tal).
- THE kit SHALL NOT dar nota ou probabilidade de extinção de um papel, nem prometer empregabilidade.
- WHEN fontes divergem, THE texto SHALL mostrar as duas.
- THE dado de fora do Brasil SHALL dizer que é de fora; a ausência de dado brasileiro SHALL ser dita.
- THE conteúdo SHALL ter data de verificação e voltar a revisão em até 6 meses.

### 3. Linguagem
- THE tom SHALL ser direto e sem alarme: risco vem sempre com o que fazer.
- Exposição é de **tarefas**, não de pessoas.

### 4. Conteúdo no padrão do kit
- Nota abstrata sem ferramenta, empresa ou versão; exemplos concretos em notas concretas.
- pt-BR é a fonte; en é overlay.

### 5. Tarefa por tarefa
- THE tarefa do papel SHALL ser marcada como "a IA substitui", "a IA complementa" ou "segue humana", com o nível de evidência da marca.
- WHEN não há dado para a tarefa, THE marca SHALL ser "leitura do kit".
- THE marca SHALL usar as tarefas que já existem nos fluxos, sem criar outra lista.

### 6. Momento de carreira
- THE orientação SHALL ter dois recortes, "começando" e "experiente", com riscos e caminhos próprios.
- THE texto SHALL dizer que a evidência medida de 2026 se concentra em quem está começando.

### 7. Selo de evidência e divergências
- THE selo (medido, projeção ou leitura do kit) SHALL aparecer na tela ao lado da afirmação, e não só nos dados.
- THE projeção por expectativa de empregadores SHALL ser identificada como tal.
- WHEN fontes divergem, THE página SHALL mostrar lado a lado número, recorte, prazo e método de cada uma.
- THE número lido só por fonte secundária SHALL NOT ser publicado antes de conferido no original.

### 8. O que fazer
- THE risco SHALL vir com o que ganha relevância, como praticar e caminhos de migração, ligados a jornadas, competências e certificações do kit.

### 9. Revisão
- THE página SHALL mostrar a data de verificação; o `validate` ou um relatório SHALL apontar o que passou de 6 meses.

## Decisões do dono (2026-12-08, recomendações aprovadas)
1. Onde mostrar: uma seção "IA e o seu papel" na página do papel, com as quatro partes, e um link no fluxo.
2. Piloto: três papéis primeiro (Dev, QA e Suporte), para você calibrar o tom antes dos demais.
3. Quem assina a "leitura do kit": você revisa e aprova cada papel antes de publicar.
4. Relação com a `lacunas-por-papel`: o "como a IA muda por contexto" usa a variação manual ou com IA das subtarefas que aquela spec prevê, sem duplicar texto.
5. Enriquecimento: os seis pontos dos requisitos 5 a 9, aprovados em 2026-12-08 depois do segundo passe de pesquisa.
6. Onde vive: o conteúdo é desta spec; a `experiencia-por-papel` só aponta para ele na página do papel.
7. (2026-12-12, revisão do piloto) Na página, a afirmação que é só leitura do kit não leva selo nem legenda: o que tem selo é dado medido ou projeção. Vale sobre o requisito 7 nesse ponto; o `nivel_de_evidencia` continua nos dados; as tarefas aparecem agrupadas pelo que a IA faz, cada uma com link para o passo no fluxo, sem nível de evidência nem momento na tela (os dois seguem nos dados). "Relacionados" e "Verificado em" (a data mais antiga) aparecem uma vez, e a página tem o índice "Nesta página".
8. (2026-12-12) Na página do papel não se repete o conteúdo: a seção "IA e o seu papel" é só um link para a nota do papel. Substitui a decisão 1 nesse ponto. O link da página da demanda leva à nota de cada papel.
9. (2026-12-13) A Pesquisa Salarial de Programadores 2026, do Código Fonte TV, entra como referência brasileira nas notas de Dev, QA, DevOps, SRE e Segurança, com a ressalva da amostra. O dono deu a spec por concluída.
