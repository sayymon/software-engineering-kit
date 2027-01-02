---
id: niveis_de_teste
tipo: abordagem
nome: "Níveis de teste"
descricao: "Quanto do sistema cada teste põe para funcionar: uma regra, algumas partes juntas ou a jornada inteira da pessoa."
exemplo: "A conta do frete tem vinte testes de unidade, a gravação do pedido tem três de integração, e a compra completa tem um de ponta a ponta."
quando_usar:
  - "Ao decidir onde testar uma regra nova"
  - "Quando a suíte ficou lenta, ou falha sem ninguém saber por quê"
quando_evitar:
  - "Para discutir nomes: combine no time o que cada nível pode usar e siga em frente"
status: publicado
fonte_ids:
  - fowler_piramide_de_testes
  - tamanhos_de_teste
  - menos_ponta_a_ponta
  - formatos_de_teste
  - visao_geral_de_testes
fontes:
  - id: tamanhos_de_teste
    tipo: artigo
    titulo: "Test Sizes (Google Testing Blog)"
    link: https://testing.googleblog.com/2010/12/test-sizes.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: menos_ponta_a_ponta
    tipo: artigo
    titulo: "Just Say No to More End-to-End Tests (Google Testing Blog)"
    link: https://testing.googleblog.com/2015/04/just-say-no-to-more-end-to-end-tests.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: formatos_de_teste
    tipo: artigo
    titulo: "On the Diverse And Fantastical Shapes of Testing (Martin Fowler)"
    link: https://martinfowler.com/articles/2021-test-shapes.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: visao_geral_de_testes
    tipo: artigo
    titulo: "Testing Overview, Software Engineering at Google"
    link: https://abseil.io/resources/swe-book/html/ch11.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - testes
  - qualidade
---
# Níveis de teste

## A ideia
Antes de entregar um carro, a fábrica testa **a peça** na bancada, **o motor montado** e, por fim, **o carro na pista**. Se a peça falha na bancada, você sabe na hora qual é. Se o carro para na pista, pode ser qualquer coisa.

```mermaid
flowchart BT
  U["Unidade: uma regra"]:::bom --> I["Integração: partes de verdade juntas"]:::base
  I --> E["Ponta a ponta: a jornada da pessoa"]:::foco
  E -. "falhou aqui? crie um teste lá embaixo" .-> U
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Quanto mais alto, **mais confiança e mais custo**. Por isso, muitos embaixo e poucos em cima.

## Comparando
- **Unidade:** roda em milésimos de segundo e aponta a linha. Não vê se as partes combinam.
- **Integração:** usa o banco ou a fila de verdade. Pega consulta errada, tipo trocado e configuração esquecida.
- **Contrato:** confere se quem chama uma API e quem responde ainda combinam, sem subir os dois juntos.
- **Ponta a ponta:** age como a pessoa. Prova que tudo está ligado, mas é lento e falha por motivos alheios.

## Onde testar cada coisa
1. Escreva o que pode dar errado, em uma frase.
2. Pergunte: **qual é o nível mais baixo em que esse erro aparece?** Teste ali.
3. É conta ou decisão? Unidade.
4. É consulta, gravação ou formato de mensagem? Integração.
5. É uma jornada que, parada, para o negócio? Um teste de ponta a ponta para ela.
6. Um teste de cima achou o erro e nenhum de baixo falhou? Escreva o de baixo.

Um ponto de partida conhecido é 70% unidade, 20% integração e 10% ponta a ponta. É um palpite inicial, e não uma meta.

## Erros comuns
- **Casquinha de sorvete:** quase tudo de ponta a ponta. A suíte leva uma hora, e ninguém confia nela.
- **Ampulheta:** muita unidade, muita ponta a ponta, e nada no meio. As partes funcionam, e a junção não.
- Testar as vinte combinações de desconto clicando na tela.
- Testes que dependem da ordem, ou do dado que o anterior deixou.

## Para quem já tem experiência
- "Unidade" e "integração" mudam de sentido de um time para outro. Defina pelo que o teste **pode usar**: rede, disco, outro processo, quanto tempo.
- Serviço que é quase só banco e mensagem pede mais integração que unidade. O formato segue o risco, e não o desenho.
- Com falha falsa de 0,1% por teste e 10 mil execuções por dia, são 10 investigações à toa por dia. Estabilidade vale mais que quantidade.
- Ponta a ponta entre vários times trava a entrega de todos. Troque por contrato sempre que der.

## Próximo passo
Para testar uma parte sozinha, você troca as outras: [[dubles_de_teste|Dublês de teste]].

Relacionado: [[teoria_de_testes|Teoria de testes]], [[tec_piramide_de_testes|Pirâmide de testes]], [[tec_testing_trophy|Troféu de testes]] e [[tec_contract_testing|Teste de contrato]].
