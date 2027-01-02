---
id: linguagens_de_programacao
tipo: abordagem
nome: "Tipos de linguagem de programação"
descricao: "O que muda de uma linguagem para outra: a escrita, o quanto ela esconde da máquina, quando confere os tipos e para que ela é boa."
exemplo: "Para abrir um arquivo, uma linguagem pede uma linha. Outra pede que você reserve a memória, confira o erro e feche no fim."
quando_usar:
  - "Ao escolher a primeira linguagem, ou a de um projeto novo"
  - "Quando duas pessoas discutem qual linguagem é melhor"
quando_evitar:
  - "Para trocar a linguagem de um sistema que funciona só porque surgiu outra"
status: publicado
fonte_ids:
  - mapa_dos_interpretadores
  - mdn_tipagem_estatica
  - mdn_tipagem_dinamica
  - glossario_python
fontes:
  - id: mapa_dos_interpretadores
    tipo: artigo
    titulo: "A Map of the Territory (Crafting Interpreters)"
    link: https://craftinginterpreters.com/a-map-of-the-territory.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: mdn_tipagem_estatica
    tipo: artigo
    titulo: "Static typing (MDN Glossary)"
    link: https://developer.mozilla.org/en-US/docs/Glossary/Static_typing
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: mdn_tipagem_dinamica
    tipo: artigo
    titulo: "Dynamic typing (MDN Glossary)"
    link: https://developer.mozilla.org/en-US/docs/Glossary/Dynamic_typing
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
# Tipos de linguagem de programação

## A ideia
Carro automático ou manual? O **automático** cuida das marchas por você. O **manual** dá mais controle e cobra mais atenção. Os dois chegam. Linguagem de **alto nível** é o automático. De **baixo nível**, o manual.

```mermaid
flowchart TD
  A["Alto nível: perto das pessoas"]:::bom --> M["Cuida da memória por você"]:::base
  M --> S["Sistemas: você controla a memória"]:::base
  S --> B["Assembly: uma linha por instrução"]:::base
  B --> C["Código de máquina: só números"]:::foco
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Alto nível não quer dizer melhor. Quer dizer **mais longe da máquina**.

## Sintaxe e sentido
- **Sintaxe** é a gramática: onde vão as chaves, os dois-pontos, o recuo. Erro aqui impede o programa de rodar.
- **Semântica** é o sentido. "O sofá bebeu a terça-feira" tem gramática perfeita e não diz nada. Em código é igual, e a máquina não avisa.

Aprender outra linguagem é, na maior parte, trocar a sintaxe. As [[arte_de_codar|peças]] você já tem.

## As diferenças que importam
- **Nível:** C e Rust deixam você mandar na memória. Python, JavaScript e Java cuidam dela.
- **Tipos:** conferidos antes de rodar (Java, Go, Rust, TypeScript) ou durante (Python, JavaScript, Ruby).
- **Execução:** [[do_codigo_a_maquina|compilada, interpretada ou no meio]].
- **Jeito de organizar:** por passos, por objetos que juntam dado e ação, ou por funções que transformam dados. A maioria aceita mais de um.

## Para que cada família costuma servir
- **Página na internet:** JavaScript e TypeScript.
- **Dados e IA:** Python. SQL para perguntar ao banco.
- **Sistema de empresa e API:** Java, C#, Go, Python, JavaScript, PHP.
- **Aplicativo de celular:** Kotlin, Swift, Dart.
- **Sistema operacional, motor de jogo, aparelho pequeno:** C, C++, Rust.

## Como escolher
1. **Onde vai rodar?** Muitas vezes isso já decide.
2. O que o time sabe?
3. Há biblioteca madura para o que você precisa?
4. Dá para contratar e manter?
5. O desempenho é mesmo o limite? Meça antes.

**É a sua primeira?** Escolha Python ou JavaScript, veja um resultado no mesmo dia e fique nela por alguns meses.

## Erros comuns
- Escolher pela moda ou pela lista das mais usadas.
- Achar que HTML e CSS são linguagens de programação. Um descreve o conteúdo, e o outro, a aparência. São essenciais, e são outra coisa.
- Escrever uma linguagem com o sotaque da outra. Leia código bom de quem já usa.

## Para quem já tem experiência
- O que se adota é o ecossistema: pacotes, ferramentas de depuração, tempo de compilação e ritmo de versões.
- Coleta automática de memória troca trabalho seu por pausas e mais consumo. Rust troca por regras conferidas na compilação.
- Cada linguagem a mais no time é mais uma esteira, mais um conjunto de alertas de segurança e mais um plantão.
- Com IA escrevendo, tipos conferidos antes de rodar ganham valor: são uma revisão que não cansa.

## Próximo passo
Veja o caso mais visível: [[linguagens_do_navegador|Linguagens do navegador]].

Relacionado: [[variaveis_e_tipos|Variáveis e tipos]], [[programacao_embarcada|Programação embarcada]] e [[consultas_sql|Consultas SQL]].
