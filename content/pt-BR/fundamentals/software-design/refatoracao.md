---
id: refatoracao
tipo: abordagem
nome: "Refatoração"
descricao: "Mudar a forma do código por dentro, em passos pequenos, sem mudar o que ele faz para quem usa."
exemplo: "Antes de criar o cupom de frete, a pessoa separa o cálculo do desconto numa função. Os testes seguem iguais. Só depois entra o cupom."
quando_usar:
  - "Quando a próxima mudança ficaria mais fácil se o código tivesse outra forma"
  - "Quando você precisou de tempo para entender um trecho"
quando_evitar:
  - "Sem testes que mostrem se algo quebrou; escreva os testes primeiro"
  - "Em código que ninguém precisa mudar"
status: publicado
fonte_ids:
  - fowler_definicao_refatoracao
  - fowler_refatoracao_oportuna
  - fowler_mau_cheiro
fontes:
  - id: fowler_definicao_refatoracao
    tipo: artigo
    titulo: "Definition Of Refactoring (Martin Fowler)"
    link: https://martinfowler.com/bliki/DefinitionOfRefactoring.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: fowler_refatoracao_oportuna
    tipo: artigo
    titulo: "Opportunistic Refactoring (Martin Fowler)"
    link: https://martinfowler.com/bliki/OpportunisticRefactoring.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: fowler_mau_cheiro
    tipo: artigo
    titulo: "Code Smell (Martin Fowler)"
    link: https://martinfowler.com/bliki/CodeSmell.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - design
  - codigo
---
# Refatoração

## A ideia
Refatorar é arrumar a cozinha antes de cozinhar. O jantar é o mesmo, mas agora dá para achar a panela. Se o prato mudou, não foi refatoração.

```mermaid
flowchart TD
  V["Testes passando"]:::bom --> P["Um passo pequeno"]:::foco
  P --> Q{"Continuam passando?"}:::foco
  Q -- "sim" --> S["Salve e siga para o próximo"]:::bom
  S --> P
  Q -- "não" --> D["Desfaça o passo"]:::ruim
  D --> V
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O segredo é usar **um chapéu de cada vez**: ou você muda a forma, ou muda o que o código faz. Nunca os dois juntos.

## Por onde começar
1. Escolha o trecho que a sua próxima tarefa vai tocar.
2. Garanta testes sobre ele. Se não há, escreva alguns sobre o que ele faz hoje.
3. Dê um passo: renomear, extrair uma função, mover para perto de quem usa.
4. Rode os testes e salve.
5. Pare quando a tarefa ficar fácil.

## Sinais de que vale a pena
São pistas, e não provas. Olhe mais fundo antes de mexer.
- A função não cabe na tela.
- O mesmo trecho aparece em três lugares.
- Um comentário explica o que um nome melhor diria sozinho.
- Uma mudança pequena pede edição em muitos arquivos.

## Erros comuns
- Misturar refatoração e funcionalidade na mesma revisão. Ninguém consegue conferir.
- Começar por uma grande reforma. Ela fica semanas sem entrar e briga com o trabalho de todos.
- Refatorar com teste falhando. Você não saberá o que quebrou.
- Arrumar por gosto um código que funciona e que ninguém toca.

## Para quem já tem experiência
- Pequenas melhorias em cada visita se acumulam onde mais importa: nas partes que mudam muito.
- Reserve poucas refatorações planejadas. Quando elas viram uma fase, quase sempre é sinal de que o dia a dia parou de cuidar.
- Para trocar algo grande, mantenha o novo e o velho lado a lado e migre um uso por vez, sempre entregando.
- Mudar um contrato público não é refatoração, porque alguém de fora percebe. Trate como mudança de contrato.
- Com um agente de IA, peça primeiro os testes do comportamento atual e depois um passo por vez.

## Próximo passo
Sem testes ainda? Comece por [[escrever_testes|Como escrever testes]].

Relacionado: [[conceito_de_divida_tecnica|Dívida técnica]], [[strangler_fig|Strangler Fig]] e [[acoplamento_e_coesao|Acoplamento e coesão]].
