---
id: programacao_embarcada
tipo: abordagem
nome: "Programação embarcada"
descricao: "Escrever o programa que vive dentro de um aparelho, como um sensor, um portão ou um carro, com pouca memória e contato direto com o mundo físico."
exemplo: "O termostato lê a temperatura a cada segundo e liga o aquecedor abaixo de 20 graus. Faz só isso, por anos, sem ninguém reiniciar."
quando_usar:
  - "Quando o programa controla ou mede algo físico"
  - "Quando o aparelho precisa funcionar sem internet ou com bateria"
quando_evitar:
  - "Quando um computador comum, ou um mini PC, resolve: é muito mais simples de programar e atualizar"
status: publicado
fonte_ids:
  - livro_rust_embarcado
  - ambiente_sem_sistema
  - micropython_em_microcontrolador
fontes:
  - id: livro_rust_embarcado
    tipo: artigo
    titulo: "The Embedded Rust Book, Introduction"
    link: https://docs.rust-embedded.org/book/intro/index.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ambiente_sem_sistema
    tipo: artigo
    titulo: "A no_std Rust Environment (The Embedded Rust Book)"
    link: https://docs.rust-embedded.org/book/intro/no-std.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: micropython_em_microcontrolador
    tipo: artigo
    titulo: "MicroPython on microcontrollers"
    link: https://docs.micropython.org/en/latest/reference/constrained.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - programacao
  - linguagens
---
# Programação embarcada

## A ideia
Programar um computador é cozinhar numa cozinha de restaurante. Programar um aparelho é cozinhar **numa barraca de acampamento**: pouco espaço, pouco gás, e **ninguém por perto para socorrer**. Você leva só o que vai usar.

```mermaid
flowchart TD
  L["Ligou"]:::base --> P["Prepara os pinos e os sensores"]:::base
  P --> S["Lê o sensor"]:::foco
  S --> D{"Abaixo de 20 graus?"}:::foco
  D -- "sim" --> A["Liga o aquecedor"]:::bom
  D -- "não" --> B["Desliga o aquecedor"]:::base
  A --> E["Espera um segundo"]:::base
  B --> E
  E --> S
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Repare: **não há fim**. O programa roda enquanto houver energia.

## O que muda em relação a um computador
- **Microcontrolador:** processador, memória e pinos num chip só, barato e econômico.
- **Memória:** de alguns milhares a alguns milhões de bytes. Uma foto do seu celular pode não caber.
- **Sistema operacional:** muitas vezes não há nenhum. O seu programa é o único.
- **Pinos:** o código liga e lê eletricidade. Ligou um deles, acendeu uma luz.
- **Tempo:** chegar certo e atrasado pode ser chegar errado. Pense num airbag.

## Que linguagem usar
- **C e C++:** as mais usadas. Quase todo chip tem ferramentas para elas.
- **Rust:** mesmo alcance, com mais proteção contra erro de memória. Confira antes se o seu chip é atendido.
- **MicroPython:** Python para aparelhos. Ótimo para aprender e para protótipo, e ocupa mais memória.
- **Assembly:** só em trechos pequenos e muito específicos.

## Como começar
1. Compre uma placa de estudo simples, com entrada USB.
2. Faça uma luz piscar. É o "olá, mundo" daqui.
3. Leia um botão. Depois, um sensor de temperatura.
4. Junte os dois: o sensor decide, a luz responde.
5. Tire do computador e ligue na bateria. Quanto tempo dura?

Trabalhe com baixa tensão. Nada ligado na tomada sem alguém que entenda disso.

## Erros comuns
- Parar tudo para esperar. Durante a espera, o aparelho não vê o botão.
- Achar que um aperto de botão é um sinal só. O contato treme e gera vários.
- Entregar sem um jeito de atualizar. O defeito vai morar lá para sempre.
- Usar a mesma senha de fábrica em todos os aparelhos.

## Para quem já tem experiência
- Interrupção deve ser curta: anote que aconteceu e trate no laço principal. Proteja o que os dois lados leem.
- Evite pedir memória durante o uso. Depois de meses, ela se fragmenta e um pedido falha.
- Ligue o **watchdog**, que reinicia o aparelho se o programa travar. Só avise que está vivo quando o trabalho de fato avançou.
- Atualização à distância pede assinatura, duas cópias e volta automática. Queda de energia no meio é caso normal.
- Mais de uma tarefa com prazo? Considere um sistema de tempo real antes de inventar um escalonador.

## Próximo passo
Entenda o que o sistema operacional faz por você quando ele existe: [[processo_e_memoria|Processo e memória]].

Relacionado: [[do_codigo_a_maquina|Do código à máquina]], [[linguagens_de_programacao|Tipos de linguagem]] e [[condicao_de_corrida|Condição de corrida]].
