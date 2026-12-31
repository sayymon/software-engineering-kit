# Design: primeira parte, menu lateral e link compartilhável

Escopo aprovado pelo dono em 2026-12-27: o menu à direita e o link da configuração, com o contexto que já está no ar. Os eixos e as variantes vêm na segunda parte, com design próprio, e o que este documento reserva para eles está no fim.

## O que muda para quem usa

| Hoje | Depois |
|---|---|
| A seção "O que cabe no seu contexto" fica embaixo do diagrama | As perguntas ficam num menu à direita do diagrama |
| As respostas somem ao recarregar | As respostas ficam no endereço da página |
| Só o passo aparece marcado no desenho | Cada etapa mostra também quantos passos são dispensáveis |
| Não há como compartilhar | "Copiar link" leva a configuração inteira |

Nesta parte ainda não há +2 nem −1, porque o contexto não adiciona nem remove passo: só diz o que pode ser dispensado. O sinal chega com as variantes.

## Situação medida

- **Regras:** 10 das 20 demandas têm regras de contexto, 19 no total. A feature tem 6, em 4 das 26 etapas, e as outras têm 1 ou 2.
- **Perguntas:** de 2 a 4 por demanda.
- **Demandas sem regra:** incidente, segurança, descontinuação, proposta, mentoria, sustentação de produto, formação de time, criação de unidade, projeto e programa.

## Decisões

### 1. Layout

- A barra de demanda e as abas das etapas continuam na largura toda.
- Abaixo delas, uma grade de duas colunas: à esquerda, o resumo da etapa, o diagrama e a legenda; à direita, o menu, com 20rem.
- O menu acompanha a rolagem e rola por dentro quando não cabe na tela.
- As vistas da visão geral ficam abaixo da grade, na largura toda.
- **Demanda sem regra:** não mostra menu, e o diagrama usa a largura toda. "Copiar link" aparece nas 20 demandas, na barra de cima.

O menu fica fora do bloco que só aparece com JavaScript, para as regras continuarem legíveis sem ele.

### 2. Conteúdo do menu

De cima para baixo:

1. **Sua configuração:** as respostas dadas, cada uma com botão de remover, o total de dispensáveis e "Limpar". Sem resposta, uma frase curta convida a escolher.
2. **Contexto:** as perguntas de hoje, nos mesmos campos.
3. **Dispensáveis no seu contexto:** só os passos que se aplicam. Cada um abre motivo, risco, recomendação e fonte, e tem "Ver no fluxo", que destaca o passo no diagrama.
4. **Todas as regras:** recolhido, com as que não se aplicam ou ainda dependem de resposta.

### 3. Três formas do mesmo menu

É um elemento só, que muda de forma:

| Situação | Forma |
|---|---|
| Tela a partir de 64rem | Coluna à direita, com "Recolher menu" |
| Tela mais estreita | Botão "Configurar" junto do diagrama, com o número de respostas; abre um painel que sobe de baixo |
| Diagrama em tela expandida | O mesmo botão, na barra flutuante; abre uma gaveta à direita |

- O painel e a gaveta não bloqueiam a página: o diagrama continua visível e muda junto.
- Ao abrir, o foco entra no painel. `Esc` ou "Ver o fluxo" fecha, e o foco volta ao botão.
- Na tela expandida, o primeiro `Esc` fecha a gaveta e o segundo sai da tela expandida.
- "Recolher menu" fica salvo no navegador e não vai no link.

### 4. Endereço da página

Chave nova no fragmento que a página já usa:

```text
#view=geral&persp=mermaid&ctx=porte:startup,impacto:baixo
```

- `state.ts` guarda `ctx` como texto, do mesmo jeito que já faz com `f`. Quem confere perguntas e opções é o menu, que conhece as da demanda.
- As respostas seguem a ordem das perguntas, então a mesma configuração gera sempre o mesmo endereço.
- **Cada resposta entra no histórico.** Voltar desfaz a última, como já acontece com o caminho mínimo.
- **Ao trocar de demanda,** vão junto porte, estrutura do time e relação com o cliente. Complexidade e impacto são daquela demanda e ficam para trás.

### 5. Copiar link

- O link copiado sempre traz `view` e `persp`, mesmo nos valores iniciais. Sem isso, quem abre veria a visão salva no próprio navegador, e não a de quem mandou.
- O link leva também o papel escolhido e o passo aberto, que já fazem parte do endereço.
- O botão confirma com "Link copiado" por alguns segundos, também para leitor de tela.
- Se o navegador negar a cópia, aparece um campo com o link já selecionado.
- **Opção que não existe mais:** a página ignora só ela, avisa no topo do menu e corrige o endereço.

### 6. Contagem por etapa

A contagem nasce das respostas e do grafo: cada passo dispensável já sabe a etapa dele. Aparece em três lugares:

| Onde | Como |
|---|---|
| Aba da etapa | Número com borda tracejada |
| Diagrama, na etapa recolhida ou no título da aberta | "3 dispensáveis" |
| Texto, no título da etapa | "3 dispensáveis" |

- No diagrama, a contagem é desenhada por cima do SVG pronto. O Mermaid não refaz o desenho, então zoom e posição continuam onde estavam.
- O nome lido pelo leitor de tela ganha a contagem ("Especificação, 3 passos dispensáveis").
- Sem resposta, não há contagem nem marca.

### 7. Transição

A marca e a contagem entram em 160 ms, só com opacidade. Quem pede menos movimento vê a mudança na hora.

## Peças

| Arquivo | Mudança |
|---|---|
| `site/src/flows/client/state.ts` | Chave `ctx` na leitura, na escrita e na normalização |
| `site/src/flows/client/configuracao.ts` (novo) | Funções puras: texto da chave para respostas e de volta, opções inválidas, contagem por etapa, link completo |
| `site/src/flows/client/contexto.ts` | Vira o menu: respostas vindas do endereço, lista do que se aplica, marcas e contagem |
| `site/src/flows/client/contagem.ts` (novo) | Contagem nas abas, por cima do desenho e no texto |
| `site/src/flows/client/menu.ts` (novo) | As três formas: recolher, painel, gaveta, foco e `Esc` |
| `site/src/flows/client/copiar-link.ts` (novo) | Botão, confirmação e campo de reserva |
| `site/src/flows/client/island.ts` | Liga as peças; Voltar reaplica as respostas; troca de demanda leva o contexto geral |
| `site/src/flows/client/interaction.ts` | Botão na barra da tela expandida e ordem do `Esc` |
| `site/src/flows/render/contexto.ts`, `flow.ts` | Marcação do menu e da grade |
| `site/src/common/styles/` | Estilos do menu, só com as variáveis de cor atuais |
| `site/src/common/i18n/pt-BR.json`, `en.json` | Textos nos dois idiomas |

Nenhuma dependência nova e nenhuma requisição a mais.

## Cuidados

- **Laço de redesenho:** `contexto.ts` observa o palco e reage a nós novos. A contagem também é um nó novo, então a função só escreve quando o valor muda.
- **Voltar sem redesenhar:** hoje Voltar sempre redesenha o palco. Quando só `ctx` muda, a página troca as marcas e mantém o desenho.
- **Desenho guardado:** o SVG em cache é salvo sem contagem, para uma configuração não vazar para outra.
- **Lente por papel e caminho mínimo:** as marcas convivem no mesmo passo; o teste cobre os três juntos.
- **Dado vindo do endereço:** as respostas passam pela lista de opções da demanda antes de qualquer uso e entram na página só como texto.
- **Endereço antigo:** links sem `ctx` abrem como hoje.

## Testes

| O que | Onde |
|---|---|
| Leitura e escrita de `ctx`, ordem estável, opção inválida, link completo, contagem | Unidade: `tests/flow-app/state.test.ts` e `configuracao.test.ts` (novo) |
| Voltar desfaz só a resposta; trocar de demanda leva só o contexto geral | Unidade: `tests/flow-app/contexto-ilha.test.ts` (novo) |
| Menu ao lado do diagrama, contagem nas três formas, demanda sem regra | Navegador: `tests/browser/contexto.spec.ts` |
| Link aberto em outro navegador, com outra visão salva, mostra a mesma tela | Navegador: `tests/browser/link-da-configuracao.spec.ts` (novo) |
| Painel no celular, gaveta na tela expandida, foco, `Esc`, teclado | Navegador: `tests/browser/menu-da-demanda.spec.ts` (novo) |
| Zoom e posição iguais antes e depois de responder | Navegador: `menu-da-demanda.spec.ts` |
| Sem JavaScript, todas as regras em texto | Navegador: `contexto.spec.ts`, teste que já existe |

Os testes novos entram na área `flows` de `tests/areas.ts`.

## Reservado para a segunda parte

- **Endereço:** a chave `var` guarda as variantes, no mesmo formato de `ctx`.
- **Menu:** os eixos entram entre "Sua configuração" e "Contexto".
- **Contagem:** +2 e −1 entram antes dos dispensáveis, no mesmo lugar.
- **Etapa aberta:** a lista do que mudou, passo a passo, vem com as variantes.

## O que fica de fora

- Variantes, deltas, eixos e conflitos.
- Mudança nas variáveis do guia e no sek-mcp.
- Comparar duas configurações.
- Modelo de trabalho e 3D.
