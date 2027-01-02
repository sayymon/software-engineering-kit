---
id: dubles_de_teste
tipo: abordagem
nome: "Dublês de teste"
descricao: "Peças que entram no lugar das reais durante o teste, para não cobrar um cartão de verdade nem depender da internet."
exemplo: "Para testar \"cartão recusado\", ninguém precisa de um cartão sem limite: o dublê do pagamento responde \"recusado\"."
quando_usar:
  - "Quando a parte real é lenta, paga, instável ou perigosa de usar no teste"
  - "Para provocar situações raras, como um serviço fora do ar"
quando_evitar:
  - "Quando a parte real é rápida e previsível: use a real"
  - "Para substituir a própria regra que você quer testar"
status: publicado
fonte_ids:
  - fowler_tipos_de_duble
  - fowler_mocks_e_stubs
  - dubles_no_livro_de_engenharia
fontes:
  - id: fowler_tipos_de_duble
    tipo: artigo
    titulo: "Test Double (Martin Fowler)"
    link: https://martinfowler.com/bliki/TestDouble.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: fowler_mocks_e_stubs
    tipo: artigo
    titulo: "Mocks Aren't Stubs (Martin Fowler)"
    link: https://martinfowler.com/articles/mocksArentStubs.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: dubles_no_livro_de_engenharia
    tipo: artigo
    titulo: "Test Doubles, Software Engineering at Google"
    link: https://abseil.io/resources/swe-book/html/ch13.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - testes
  - qualidade
---
# Dublês de teste

## A ideia
Na cena perigosa do filme, entra o **dublê**: parecido o bastante para a câmera, e sem risco para o ator. No teste, ele entra no lugar do pagamento, do e-mail ou do relógio. Mas **se todos em cena são dublês, não há filme**.

```mermaid
flowchart TD
  T["Teste"]:::base --> R["A regra que você quer provar: sempre a real"]:::foco
  R --> Q{"A peça que ela usa é rápida e previsível?"}:::foco
  Q -- "sim" --> V["Use a real"]:::bom
  Q -- "não" --> D["Use um dublê"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Os tipos, do mais simples ao mais exigente
- **Dummy:** só ocupa o lugar. Ninguém usa.
- **Stub:** devolve uma resposta pronta. "Diga que o cartão foi recusado."
- **Fake:** funciona de verdade, de um jeito simples. Um banco que vive na memória.
- **Spy:** responde e anota o que pediram a ele.
- **Mock:** já sabe quais chamadas deve receber, e reclama se for diferente.

No dia a dia, muita gente chama todos de "mock". Saber a diferença ajuda a escolher.

## Passo a passo
1. Tente com a peça real primeiro.
2. Não dá? Procure um **fake** pronto, de preferência feito por quem mantém a peça.
3. Não há? Use um **stub** só com a resposta de que o teste precisa.
4. Confira o **resultado**: o pedido ficou "não pago". Evite conferir só que uma função foi chamada.
5. Confira a chamada apenas quando ela **é** o resultado: "o e-mail foi enviado uma vez".
6. Tenha pelo menos um teste com a peça real, para saber se o dublê ainda se parece com ela.

## Erros comuns
- Dublê que responde algo que o serviço real nunca responderia. O teste passa, e a produção quebra.
- Repetir no teste cada passo do código. Qualquer arrumação quebra tudo.
- Um dublê que devolve outro dublê, que devolve outro. É sinal de peças coladas demais.
- Esperar o relógio de verdade passar. Troque o relógio.

## Para quem já tem experiência
- Não faça dublê direto da biblioteca de terceiros. Crie uma camada sua, fina, e troque essa camada.
- Rode a mesma lista de testes contra o fake e contra a peça real. É o que mantém os dois parecidos.
- Consulta se confere pelo que devolve. Comando, pelo estado que deixou. Mock sobra para o que só se vê de fora.
- Dificuldade de trocar uma peça é aviso sobre o desenho: ela deveria entrar por fora, e não ser criada lá dentro.

## Próximo passo
Os testes existem. Eles alcançam o que importa? Veja [[cobertura_de_teste|Cobertura de teste]].

Relacionado: [[niveis_de_teste|Níveis de teste]], [[acoplamento_e_coesao|Acoplamento e coesão]], [[teoria_de_testes|Teoria de testes]] e [[tec_contract_testing|Teste de contrato]].
