---
id: condicao_de_corrida
tipo: abordagem
nome: "Condição de corrida"
descricao: "Um defeito em que o resultado depende de quem chega primeiro, porque duas tarefas mexem na mesma coisa sem combinar."
exemplo: "Resta um ingresso. Dois pedidos leem \"1\" ao mesmo tempo, os dois vendem, e duas pessoas ficam com a mesma cadeira."
quando_usar:
  - "Quando um defeito aparece às vezes e some quando você tenta repetir"
  - "Ao escrever código que lê um valor, decide e depois grava"
quando_evitar:
  - "Como explicação para todo defeito raro, antes de olhar os registros"
status: publicado
fonte_ids:
  - cwe_corrida
  - detector_de_corrida
fontes:
  - id: cwe_corrida
    tipo: artigo
    titulo: "CWE-362, Race Condition (MITRE)"
    link: https://cwe.mitre.org/data/definitions/362.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: detector_de_corrida
    tipo: artigo
    titulo: "Data Race Detector (Go)"
    link: https://go.dev/doc/articles/race_detector
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - concorrencia
  - qualidade
---
# Condição de corrida

## A ideia
Duas pessoas dividem uma conta com 100 reais. As duas olham o saldo, veem 100 e sacam 80. Nenhuma errou sozinha. O problema está **no intervalo entre olhar e agir**.

```mermaid
flowchart TD
  A["Ana lê: resta 1"]:::base --> A2["Ana vende"]:::base
  B["Caio lê: resta 1"]:::base --> B2["Caio vende"]:::base
  A2 --> X["Dois ingressos vendidos, um existia"]:::ruim
  B2 --> X
  X --> S["Conserto: conferir e vender num passo só"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Onde ela se esconde
- **Ler, decidir, gravar:** estoque, saldo, vaga, cupom de uso único.
- **Criar se não existir:** dois cadastros com o mesmo e-mail.
- **Somar 1:** parece um passo, mas são três: ler, somar, gravar.
- **Clique duplo:** a mesma pessoa manda o mesmo pedido duas vezes.

## Como consertar, da opção mais simples à mais pesada
1. **Não divida.** Cada dado com um dono só, ou dado que nunca muda.
2. **Um passo só.** Peça ao banco "diminua 1 **se** ainda houver" e veja se alguma linha mudou.
3. **Deixe o banco recusar.** Uma regra de valor único impede o segundo cadastro.
4. **Confira a versão ao gravar.** Se alguém mudou antes, leia de novo e refaça.
5. **Trava.** Só um entra por vez. Funciona, mas cria fila e pode gerar [[deadlock|deadlock]].

## Erros comuns
- Pôr uma espera de um segundo para "resolver". Só deixa o defeito mais raro.
- Usar uma trava dentro do programa quando há dois servidores. Cada um tem a sua.
- Conferir na tela e não conferir de novo ao gravar.
- Aceitar "não consegui repetir" como fim da investigação.

## Como testar
Dispare o mesmo pedido muitas vezes ao mesmo tempo e confira o total no fim: vendidos mais restantes tem de dar o que havia no começo.

## Para quem já tem experiência
- Ela também é falha de segurança: entre conferir a permissão e usar o recurso, alguém pode trocar o recurso.
- O detector da linguagem só acusa a corrida que **aconteceu** na execução. Rode-o com carga parecida com a real.
- Um detector de acesso à memória não enxerga a corrida de regra de negócio no banco. Essa pede o teste do total.
- O nível de isolamento da transação decide o que o banco evita por você. O padrão costuma permitir "ler, decidir, gravar" errado.

## Próximo passo
Escolheu usar travas? Leia antes [[deadlock|Deadlock]].

Relacionado: [[concorrencia_e_paralelismo|Concorrência e paralelismo]], [[modelagem_indices_e_transacoes|Transações]] e [[inbox_idempotent_consumer|Consumidor idempotente]].
