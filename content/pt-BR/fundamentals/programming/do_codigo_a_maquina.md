---
id: do_codigo_a_maquina
tipo: abordagem
nome: "Do código à máquina"
descricao: "Como o texto que você escreve vira instruções que o processador executa, e o que muda entre linguagem compilada e interpretada."
exemplo: "Você escreve \"total = preço + frete\". O processador recebe: busque este número, busque aquele, some, guarde."
quando_usar:
  - "Quando quiser entender por que um programa precisa ser \"compilado\" e outro não"
  - "Ao escolher como entregar um programa: um executável, ou o código mais o que o executa"
quando_evitar:
  - "Para decidir qual linguagem é mais rápida só pelo rótulo: meça o seu caso"
status: publicado
fonte_ids:
  - mapa_dos_interpretadores
  - ciclo_de_instrucao
  - glossario_python
fontes:
  - id: mapa_dos_interpretadores
    tipo: artigo
    titulo: "A Map of the Territory (Crafting Interpreters)"
    link: https://craftinginterpreters.com/a-map-of-the-territory.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ciclo_de_instrucao
    tipo: artigo
    titulo: "Instruction cycle (Wikipedia)"
    link: https://en.wikipedia.org/wiki/Instruction_cycle
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: glossario_python
    tipo: artigo
    titulo: "Glossary (Python Documentation)"
    link: https://docs.python.org/3/glossary.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - programacao
  - linguagens
---
# Do código à máquina

## A ideia
O processador só entende **números que são ordens**. Alguém precisa traduzir. Dá para **traduzir o livro inteiro antes** e entregar pronto (**compilar**), ou levar um **intérprete** que traduz enquanto você fala (**interpretar**).

```mermaid
flowchart TD
  C["Seu código, em texto"]:::base --> Q{"Quando traduzir?"}:::foco
  Q -- "antes de rodar" --> K["Compilador gera o executável"]:::base
  Q -- "ao rodar" --> I["Interpretador lê e executa"]:::base
  K --> P["O processador executa as instruções"]:::bom
  I --> P
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## O que o processador faz o dia inteiro
Três passos, bilhões de vezes por segundo:

1. **Buscar** a próxima instrução na memória.
2. **Decodificar:** é uma soma? Uma comparação? Um salto?
3. **Executar** e ir para a próxima.

Um `se` vira "compare e, se der diferente, pule para tal ponto". Um laço vira "pule de volta". É só isso, muito rápido.

## Como o texto é entendido
1. **Separar as palavras:** `total`, `=`, `preco`, `+`, `frete`.
2. **Montar a frase:** é uma soma, e o resultado vai para `total`. Aqui aparece o **erro de sintaxe**.
3. **Conferir o sentido:** essas variáveis existem? Os tipos combinam?
4. **Gerar** as instruções, ou executar direto.

## Os três caminhos mais comuns
- **Compilada:** C, C++, Rust e Go geram um executável. Roda rápido e não precisa de mais nada, mas vale para aquele tipo de máquina. Mudou o código, compile de novo.
- **Interpretada:** Python e Ruby rodam a partir do código. Testar é imediato. Quem for rodar precisa ter o interpretador.
- **No meio:** Java e C# compilam para um código intermediário, o **bytecode**, que uma máquina virtual executa em qualquer sistema. Enquanto roda, ela traduz para o processador os trechos mais usados. Isso se chama **JIT**.

A linha entre eles é borrada: Python também gera bytecode por dentro. **Compilar ou interpretar é uma escolha de quem constrói a ferramenta, e não da linguagem em si.**

## Erros comuns
- Achar que passou na compilação e por isso está certo. O compilador confere a forma, e não a sua intenção.
- "Interpretada é lenta", sem medir. Quase sempre quem demora é o banco ou a rede.
- Compilar na sua máquina e estranhar que não roda no servidor, que tem outro processador.

## Para quem já tem experiência
- Compilação tem etapas: traduzir cada arquivo e depois **ligar** tudo com as bibliotecas. "Símbolo não encontrado" é erro de ligação, e não de sintaxe.
- JIT precisa aquecer. Meça depois de alguns segundos, e leve isso em conta em processo que nasce e morre a cada pedido.
- O compilador reordena e remove código sem mudar o resultado de uma thread. Entre threads, é preciso sincronizar.
- Acesso à memória costuma pesar mais que a conta. Dado lado a lado ganha de dado espalhado.

## Próximo passo
Agora compare as famílias: [[linguagens_de_programacao|Tipos de linguagem]].

Relacionado: [[processo_e_memoria|Processo e memória]], [[modelos_de_execucao|Modelos de execução]], [[maquina_virtual_e_conteiner|Máquina virtual e contêiner]] e [[arte_de_codar|A arte de codar]].
