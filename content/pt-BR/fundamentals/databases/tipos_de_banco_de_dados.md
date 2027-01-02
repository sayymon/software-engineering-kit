---
id: tipos_de_banco_de_dados
tipo: abordagem
nome: "Tipos de banco de dados"
descricao: "As famílias de banco e o tipo de pergunta que cada uma responde bem: relacional, documento, chave e valor, grafo, série temporal e busca."
exemplo: "Uma loja guarda pedidos num banco relacional, a sessão de quem navega num de chave e valor, e a busca de produtos num índice de texto."
quando_usar:
  - "Ao começar um sistema e escolher onde guardar os dados"
  - "Quando uma consulta importante ficou lenta ou difícil de escrever"
quando_evitar:
  - "Para trocar de banco por moda: mudar depois custa caro, e um índice pode resolver"
status: publicado
fonte_ids:
  - modelos_de_banco
  - persistencia_poliglota
fontes:
  - id: modelos_de_banco
    tipo: artigo
    titulo: "Understand data store models (Microsoft Learn)"
    link: https://learn.microsoft.com/en-us/azure/architecture/data-guide/technology-choices/understand-data-store-models
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: persistencia_poliglota
    tipo: artigo
    titulo: "Polyglot Persistence (Martin Fowler)"
    link: https://martinfowler.com/bliki/PolyglotPersistence.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - banco-de-dados
  - arquitetura
---
# Tipos de banco de dados

## A ideia
Você guarda roupa no cabide, tempero no pote e foto no álbum. Não existe um móvel melhor: existe **o que combina com o jeito que você vai procurar**. Com banco de dados é igual.

```mermaid
flowchart TD
  Q{"Como você vai procurar o dado?"}:::foco
  Q -- "de vários jeitos, ou ainda não sei" --> R["Relacional"]:::bom
  Q -- "de um jeito só" --> E{"Qual?"}:::foco
  E -- "pela chave" --> K["Chave e valor"]:::base
  E -- "por palavras" --> B["Busca"]:::base
  E -- "por ligações" --> G["Grafo"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Na dúvida, **comece pelo relacional**. Ele aceita perguntas que você ainda não imaginou.

## As famílias
- **Relacional:** tabelas ligadas entre si, com regras que o banco garante. Pedidos, pagamentos, cadastro.
- **Documento:** cada registro é uma ficha completa, e as fichas podem ser diferentes. Catálogo de produtos variados.
- **Chave e valor:** dá a chave, recebe o valor, muito rápido. Sessão, cache, contador.
- **Família de colunas:** muita gravação, espalhada em muitas máquinas. Exige saber as consultas antes.
- **Grafo:** a ligação importa mais que o item. Quem conhece quem, detecção de fraude.
- **Série temporal:** medidas com hora, que só se acumulam. Sensores, métricas.
- **Busca:** acha palavras parecidas e ordena por relevância.
- **Vetorial:** acha o que tem significado parecido. Usado com modelos de IA.
- **Analítico:** soma milhões de linhas para um relatório. Veja [[linha_e_coluna|Linha e coluna]].

## Como escolher
1. Escreva as cinco consultas mais importantes, em português.
2. Marque o que não pode dar errado, como saldo e estoque. Isso pede transação.
3. Estime o volume de hoje e o de daqui a dois anos.
4. Veja se o banco que o time já opera resolve. Muitos relacionais também guardam documentos, texto e vetores.
5. Só então pense em mais um.

## Erros comuns
- Escolher pelo volume que você sonha ter, e não pelo que tem.
- Achar que "sem esquema" é não ter regra. A regra só saiu do banco e foi para o código.
- Usar o índice de busca como única cópia do dado.
- Um banco por novidade. Cada um precisa de cópia de segurança, atualização e alguém que entenda dele.

## Para quem já tem experiência
- O custo de um segundo banco está em manter os dois de acordo. Defina qual é a fonte da verdade e como o outro é refeito do zero.
- Em documento, desenhe pela consulta. Mudou a consulta principal, mudou o desenho.
- "Não relacional" não quer dizer "sem transação". Leia qual é o alcance: uma ficha, uma partição ou tudo.
- Antes de trocar, tente nesta ordem: consulta, índice, cache e réplica de leitura.

## Próximo passo
Ficou com o relacional? Siga para [[modelagem_indices_e_transacoes|Modelagem, índices e transações]].

Relacionado: [[storage_engines|Motores de armazenamento]], [[cache_aside|Cache-aside]], [[sharding|Sharding]] e [[database_per_service|Um banco por serviço]].
