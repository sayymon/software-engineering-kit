---
id: cobertura_de_teste
tipo: abordagem
nome: "Cobertura de teste"
descricao: "A parte do código que os testes fizeram rodar. Mostra com certeza o que ninguém testou, mas não diz se o resto foi bem testado."
exemplo: "O relatório mostra 92%. Os 8% que faltam são justamente o estorno do pagamento, e ninguém tinha percebido."
quando_usar:
  - "Para achar partes importantes que nenhum teste alcança"
  - "Ao revisar uma mudança: as linhas novas foram exercitadas?"
quando_evitar:
  - "Como meta de gente ou de time: o número sobe sem a qualidade subir"
  - "Para provar que o sistema não tem defeito"
status: publicado
fonte_ids:
  - fowler_cobertura_de_teste
  - boas_praticas_de_cobertura
  - teste_de_mutacao_na_pratica
fontes:
  - id: fowler_cobertura_de_teste
    tipo: artigo
    titulo: "Test Coverage (Martin Fowler)"
    link: https://martinfowler.com/bliki/TestCoverage.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: boas_praticas_de_cobertura
    tipo: artigo
    titulo: "Code Coverage Best Practices (Google Testing Blog)"
    link: https://testing.googleblog.com/2020/08/code-coverage-best-practices.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: teste_de_mutacao_na_pratica
    tipo: artigo
    titulo: "Mutation Testing (Google Testing Blog)"
    link: https://testing.googleblog.com/2021/04/mutation-testing.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - testes
  - qualidade
---
# Cobertura de teste

## A ideia
Um mapa mostra **por quais ruas a ronda passou**. Rua sem marca é certeza: ninguém olhou. Rua marcada diz só que alguém passou, e **não que olhou com atenção**.

```mermaid
flowchart TD
  L["Uma linha do código"]:::base --> Q{"Algum teste passou por ela?"}:::foco
  Q -- "não" --> X["Certeza: ninguém testou"]:::ruim
  Q -- "sim" --> C{"O teste conferiu o resultado?"}:::foco
  C -- "não" --> F["Conta como coberta, e não prova nada"]:::ruim
  C -- "sim" --> B["Coberta e testada"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## O que se mede
- **Linha:** a linha rodou ao menos uma vez.
- **Desvio (branch):** cada "se" foi testado com sim **e** com não. Diz mais que linha.

Exemplo: "se a compra passa de 200, o frete é zero". Um teste com 250 cobre todas as linhas. O caso de 100 nunca foi testado, e só a medida por desvio mostra.

## Passo a passo
1. Rode o relatório e **ignore o número** por enquanto.
2. Olhe o que está sem marca. Ordene por risco: dinheiro, permissão, dado que se perde.
3. Escreva testes para os três trechos que mais assustam.
4. Na revisão de código, olhe a cobertura **das linhas que mudaram**.
5. Impeça que caia. É mais útil que exigir um número alto de uma vez.

## Que número é bom?
Não existe número certo. Uma referência conhecida chama 60% de aceitável, 75% de bom e 90% de exemplar. Abaixo da metade é sinal de problema. Perto de 100%, desconfie: alguém pode estar escrevendo teste para o número.

## Erros comuns
- Teste sem nenhuma conferência, só para pintar a linha.
- Cobrar 80% de todo mundo na segunda-feira. O time testa o que é fácil, e não o que é arriscado.
- Excluir do relatório o arquivo difícil.
- Comparar times pelo percentual.

## Para quem já tem experiência
- Para saber se os testes **pegam** defeito, use mutação: mude o código de propósito e veja se alguém reclama. Comece só pelas linhas da mudança, porque é cara.
- Some a cobertura de unidade e a de integração. Separadas, as duas enganam.
- Código legado: exija das linhas novas e deixe o resto subir com o uso.
- Linha que nunca é coberta nem usada talvez deva ser apagada.
- Dois sinais valem mais que o percentual: poucos defeitos escapam para a produção, e ninguém tem medo de mudar o código.

## Próximo passo
Ponha os testes à prova com o [[tec_mutation_testing|Teste de mutação]].

Relacionado: [[niveis_de_teste|Níveis de teste]], [[dubles_de_teste|Dublês de teste]], [[teoria_de_testes|Teoria de testes]] e [[tec_risk_based_testing|Teste baseado em risco]].
