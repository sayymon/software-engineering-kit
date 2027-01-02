---
id: injection
tipo: padrao
nome: Injeção
descricao: Entrada controlada pelo atacante altera a interpretação de uma consulta, comando ou template.
exemplo: "Uma busca monta a consulta colando o nome digitado. Alguém digita um trecho de consulta e recebe a lista de todos os clientes."
problema: "Dado vindo de fora é misturado ao comando, e o interpretador não sabe separar os dois."
quando_usar:
  - "O código monta consulta, comando ou modelo juntando textos"
  - "Há busca, filtro ou ordenação escolhidos pela pessoa"
  - "Um relatório interno aceita trecho de consulta"
quando_evitar:
  - "O texto vira código no navegador de outra pessoa: isso é XSS"
  - "O texto muda o comportamento de um modelo de linguagem: isso é prompt injection"
tradeoffs:
  - "Ganha: consulta com parâmetro fecha a falha na origem; paga: consulta muito dinâmica exige listas fixas de colunas"
  - "Ganha: conta de banco limitada reduz o dano; paga: mais contas para administrar"
fonte_ids:
  - owasp_sqli
  - owasp_secure_coding
status: publicado
familia: seguranca
dataVerificacao: 2027-01-02
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
  - "[[owasp_top_10_2025|OWASP Top 10]]"
---
# Injeção
<!-- padrao:gen -->

## A ideia
O sistema monta uma ordem colando o que a pessoa digitou. Se ela digitar um pedaço de ordem, ele obedece.

```mermaid
flowchart TD
  P["Pessoa digita na busca"]:::base --> C{"Como o texto entra na consulta?"}:::foco
  C -- "colado no comando" --> R["O texto vira comando"]:::ruim
  C -- "como parâmetro" --> B["O texto continua sendo texto"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O parâmetro viaja **separado** do comando. O banco sabe o que é ordem e o que é dado, não importa o que foi digitado.

## Não é só banco de dados
O mesmo erro aparece em comando do sistema operacional, modelo de página, consulta a diretório e expressão avaliada na hora. A regra é a mesma: não misture dado com instrução.

## Erros comuns
- Filtrar aspas e apóstrofos. Recusa nomes legítimos e não fecha a falha.
- Confiar que a biblioteca de banco protege sempre. Ela não protege a consulta que você escreveu colando texto.
- Usar parâmetro na tela e esquecer no relatório interno.
- Mostrar o erro do banco na tela. Ele ensina a quem ataca.
- Confiar no dado porque veio do seu próprio banco. Ele entrou por algum lugar.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: envia entrada que mistura dado e comando"]:::ataque
  A1["Ataque: a aplicação concatena a entrada na consulta ou comando"]:::ataque
  A2["Ataque: o interpretador executa a instrução alterada"]:::ataque
  A3["Ataque: lê ou altera dados em volume"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: validar tipo, formato e tamanho na borda"):::defesa
  D0 -.-> A0
  D1("Defesa: consultas parametrizadas e APIs sem shell"):::defesa
  D1 -.-> A1
  D2("Defesa: conta de banco e processo com menor privilégio"):::defesa
  D2 -.-> A2
  D3("Defesa: alerta de erro e de volume anômalo"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

1. **Envia entrada que mistura dado e comando.** Defesa: validar tipo, formato e tamanho na borda. Veja [[input_validation|Validação de entradas]].
2. **A aplicação concatena a entrada na consulta ou comando.** Defesa: consultas parametrizadas e APIs sem shell. Veja [[input_validation|Validação de entradas]].
3. **O interpretador executa a instrução alterada.** Defesa: conta de banco e processo com menor privilégio. Veja [[least_privilege|Menor privilégio]].
4. **Lê ou altera dados em volume.** Defesa: alerta de erro e de volume anômalo. Veja [[security_logging_monitoring|Logging e monitoramento de segurança]].

## O que a defesa não cobre
Parametrização não cobre nomes de tabela ou coluna montados dinamicamente: use lista de permitidos.

## Para quem já tem experiência
- Ordenação e nome de coluna não aceitam parâmetro. Converta a escolha da pessoa num valor de uma lista fixa no código.
- Chame programas passando a lista de argumentos, sem passar por um interpretador de comandos.
- A conta do banco usada pela aplicação não precisa criar nem apagar tabela.
- Uma regra de análise estática que proíbe montar consulta com texto evita que a falha volte.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
