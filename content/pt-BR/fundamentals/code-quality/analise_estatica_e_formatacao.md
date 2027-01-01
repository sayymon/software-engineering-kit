---
id: analise_estatica_e_formatacao
tipo: abordagem
nome: Análise estática e formatação
descricao: 'Verificar o código-fonte sem executá-lo e padronizar o layout automaticamente, para que o review discuta comportamento e não estilo.'
exemplo: O editor formata ao salvar, o pipeline roda a formatação, o lint e a checagem de tipos em cada pull request e bloqueia o merge quando algo falha; o review deixa de comentar espaços e ordem de imports.
quando_usar:
  - Em todo código com mais de uma pessoa ou agente escrevendo.
  - Ao adotar regras de arquitetura, como fronteiras entre módulos e direção das dependências.
  - Quando o review gasta tempo com estilo ou com erros que uma regra encontraria.
quando_evitar:
  - 'Como substituto de testes: a análise estática não prova que o comportamento está certo.'
  - Com regras demais ou opinativas sem acordo do time, que passam a ser desativadas linha a linha.
status: publicado
fonte_ids:
  - owasp_ferramentas_de_analise
  - eng_practices_o_que_revisar
  - git_blame_ignorar
fontes:
  - id: owasp_ferramentas_de_analise
    tipo: artigo
    titulo: "OWASP Source Code Analysis Tools"
    link: https://owasp.org/www-community/Source_Code_Analysis_Tools
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: eng_practices_o_que_revisar
    tipo: artigo
    titulo: "Google Engineering Practices, What to look for in a code review"
    link: https://google.github.io/eng-practices/review/reviewer/looking-for.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: git_blame_ignorar
    tipo: artigo
    titulo: "git blame, opção de ignorar revisões"
    link: https://git-scm.com/docs/git-blame
    status_revisao: revisada
    proxima_revisao: 2028-01-01
dataVerificacao: 2027-01-01
tags:
  - qualidade-de-codigo
  - fundamentos
---
# Análise estática e formatação

São duas práticas que andam juntas e resolvem problemas diferentes. A máquina cuida do que é mecânico, e a revisão entre pessoas fica para o que importa: o comportamento.

## O mínimo para começar
- **Formatação** muda só a aparência: espaços, quebras de linha, aspas. Ela acaba com a discussão de estilo porque não deixa escolha.
- **Análise estática** lê o código sem executá-lo e aponta problemas: variável não usada, comparação suspeita, import que cruza uma fronteira proibida. A forma mais comum se chama **lint**.
- **Checagem de tipos** confere se os valores combinam com o que foi declarado.
- **Comece assim:** ligue a formatação ao salvar no editor, adote o conjunto de regras recomendado da ferramenta e rode as mesmas verificações no pipeline.

Cuidado com a ordem dos imports: quando um módulo faz algo só por ser carregado, mudar a ordem pode mudar o comportamento.

## Camadas

| Camada | Pergunta que responde | Exemplo de achado |
|---|---|---|
| Formatação | O código está no layout combinado? | indentação, quebra de linha |
| Lint de estilo e correção | Há padrões que costumam ser erro? | variável não usada, `==` onde se esperava igualdade estrita, código inalcançável |
| Checagem de tipos | Os valores combinam com os tipos declarados? | campo ausente, chamada com argumento errado |
| Regras de arquitetura | O código respeita as fronteiras do projeto? | camada de domínio importando a interface, ciclo entre módulos |
| Análise de segurança (SAST) | Há padrões inseguros conhecidos? | dado de entrada chegando a uma consulta sem parâmetro |

As camadas se somam, e nenhuma prova que o programa faz o que deveria: a formatação não encontra bugs, o lint não entende tipos que não vê, e a checagem de tipos não conhece as fronteiras do projeto. A análise de segurança acha bem alguns padrões, como consulta montada com texto, mas erra para os dois lados: dá alarme falso e quase não vê falha de autenticação ou de permissão. Veja [[sast_dast_sca|SAST, DAST e SCA]].

## Onde rodar

```mermaid
flowchart LR
  E["editor: formata ao salvar e mostra o lint"] --> C["antes do commit: só os arquivos alterados"]
  C --> P["pipeline: projeto inteiro, bloqueia o merge"]
```

O pipeline é a fonte da verdade. Editor e gancho de commit só antecipam o aviso, e quem os pula ainda é barrado no merge.

## Como adotar em código existente

1. Escolher o formatador e aplicar a formatação inteira num commit isolado, sem outra mudança, e marcá-lo para ser ignorado no histórico de autoria (`blame`).
2. Ligar as regras em modo de relatório e medir os achados.
3. Corrigir ou aceitar explicitamente o que já existe (linha de base), e só então tornar a regra um erro no pipeline.
4. Cada exceção no código leva o motivo no comentário.

## Trade-offs

| Escolha | A favor | Contra |
|---|---|---|
| Uma ferramenta para formatação e lint | uma configuração, menos dependências, execução rápida | menos regras e extensões que um ecossistema maduro de plugins |
| Ferramentas separadas com plugins | mais regras, inclusive as que usam informação de tipo | mais configuração, versões que precisam ser compatíveis, cadeia maior de dependências |
| Regras estritas desde o início | menos dívida nova | muitos achados de uma vez e resistência do time |
| Linha de base e endurecimento gradual | adoção sem bloquear entregas | a dívida antiga fica visível por mais tempo |

## Erros comuns
- Ligar centenas de regras de uma vez e o time aprender a ignorar os avisos.
- Desativar a regra na linha sem dizer por quê.
- Misturar a formatação do projeto inteiro com uma mudança de comportamento. Ninguém consegue revisar.
- Confiar só no gancho de commit, que qualquer pessoa pode pular.

## Pratique
Num projeto seu, formate tudo num commit separado. Ligue o lint recomendado, leia dez avisos e classifique cada um: defeito de verdade, melhoria ou alarme falso. Ajuste as regras com base no que achou e ponha o comando no pipeline.

## Relacionado
- [[sast_dast_sca|SAST, DAST e SCA]]: a camada de segurança.
- [[analise_estatica|Análise estática de artefatos]]: a mesma ideia aplicada a binários, em engenharia reversa.
