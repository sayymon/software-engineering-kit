---
id: processo_e_memoria
tipo: abordagem
nome: "Processo e memória"
descricao: "O que acontece quando um programa roda: o sistema dá a ele uma memória própria e divide o processador entre todos."
exemplo: "Duas abas abertas são dois processos. Uma trava e é fechada, e a outra continua como se nada tivesse acontecido."
quando_usar:
  - "Ao investigar um programa lento, travado ou que consome memória sem parar"
  - "Antes de estudar concorrência, contêineres ou desempenho"
quando_evitar:
  - "Como motivo para ajustar memória à mão antes de medir"
status: publicado
fonte_ids:
  - ostep_processo
  - ostep_memoria
fontes:
  - id: ostep_processo
    tipo: artigo
    titulo: "Operating Systems, Three Easy Pieces: The Abstraction, The Process"
    link: https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ostep_memoria
    tipo: artigo
    titulo: "Operating Systems, Three Easy Pieces: The Abstraction, Address Spaces"
    link: https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - sistema-operacional
  - memoria
---
# Processo e memória

## A ideia
Um programa no disco é uma receita no livro. **Processo** é a receita sendo feita: tem bancada, ingredientes abertos e um ponto em que você parou. Duas pessoas podem fazer a mesma receita, cada uma na sua bancada.

```mermaid
flowchart TD
  P["Programa: um arquivo parado"]:::base --> A["Processo 1"]:::bom
  P --> B["Processo 2"]:::bom
  A --> MA["Memória só dele"]:::bom
  B --> MB["Memória só dele"]:::bom
  A -. "não enxerga" .-> MB
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O sistema operacional é quem entrega as bancadas e decide **quem usa o fogão agora**.

## O que há na memória de um processo
- **Código:** as instruções do programa.
- **Pilha:** o que cada função em andamento está usando. Some quando a função termina. Uma função que chama a si mesma sem parar estoura a pilha.
- **Monte:** o que precisa viver mais que uma função, como uma lista que cresce. Alguém precisa liberar: você ou a linguagem.

## Os três estados
1. **Rodando:** está usando o processador.
2. **Pronto:** quer rodar e espera a vez.
3. **Bloqueado:** espera algo de fora, como disco ou rede. Não gasta processador.

O sistema troca de um para outro tão rápido que tudo parece acontecer junto.

## Processo ou thread?
Uma **thread** é mais uma pessoa na mesma bancada. Começar é mais barato e a conversa é fácil, mas uma pode mexer no que a outra está usando. Processos separados não se atrapalham, e por isso precisam mandar recado para conversar.

## Como ler os sinais
| O que você vê | Primeira suspeita |
|---|---|
| Lento e com processador alto | Está calculando demais |
| Lento e com processador baixo | Está esperando disco, rede ou uma trava |
| Memória que só sobe | Algo é guardado e nunca solto |
| Sumiu sem mensagem | O sistema encerrou por falta de memória |

## Erros comuns
- Guardar tudo em memória "para ficar rápido", sem limite nem descarte.
- Confiar em dado na memória do processo depois que ele reinicia.
- Comprar mais processador para um programa que só espera a rede.

## Para quem já tem experiência
- O endereço que o programa vê é virtual. O sistema o traduz, e é isso que impede um processo de ler o outro.
- Memória reservada não é memória em uso. Olhe as páginas que estão de fato na memória física antes de concluir que há vazamento.
- Toda troca entre processos custa. O preço maior costuma ser o cache frio, e não a troca em si.
- Ao encerrar, trate o sinal de parada: pare de aceitar, termine o que está em andamento e saia.

## Próximo passo
Veja como isolar um programa inteiro em [[maquina_virtual_e_conteiner|Máquina virtual e contêiner]].

Relacionado: [[modelos_de_execucao|Modelos de execução]], [[concorrencia_e_paralelismo|Concorrência e paralelismo]] e [[tec_profiling_e_flame_graph|Profiling]].
