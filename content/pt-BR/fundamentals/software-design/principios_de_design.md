---
id: principios_de_design
tipo: abordagem
nome: Princípios de design de software
descricao: Critérios para decidir fronteira, dependência e abstração de forma que o código continue fácil de entender, testar e mudar.
exemplo: Um módulo profundo esconde um subsistema complexo atrás de uma interface pequena; o consumidor não precisa conhecer o detalhe interno.
quando_usar:
  - Ao criar módulo, interface, camada ou dependência
  - Ao revisar código difícil de testar ou de mudar
  - Ao decidir entre reutilizar, duplicar ou abstrair
quando_evitar:
  - Como dogma aplicado sem contexto
  - Para justificar abstração antes de existir o segundo caso real
status: publicado
fonte_ids:
  - ousterhout_modulos
  - ousterhout_complexidade
  - entrevista_dry
  - fowler_yagni
  - lei_de_demeter
  - martin_solid
fontes:
  - id: ousterhout_modulos
    tipo: artigo
    titulo: "CS 190, Modular Design (notas de aula de John Ousterhout)"
    link: https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=modularDesign
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: ousterhout_complexidade
    tipo: artigo
    titulo: "CS 190, The Nature of Complexity (notas de aula de John Ousterhout)"
    link: https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=complexity
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: entrevista_dry
    tipo: artigo
    titulo: "Orthogonality and the DRY Principle (entrevista com Andy Hunt e Dave Thomas)"
    link: https://www.artima.com/articles/orthogonality-and-the-dry-principle
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: fowler_yagni
    tipo: artigo
    titulo: "Yagni (Martin Fowler)"
    link: https://martinfowler.com/bliki/Yagni.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: lei_de_demeter
    tipo: artigo
    titulo: "Law of Demeter, General Formulation"
    link: https://www2.ccs.neu.edu/research/demeter/demeter-method/LawOfDemeter/general-formulation.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: martin_solid
    tipo: artigo
    titulo: "Solid Relevance (Robert C. Martin)"
    link: https://blog.cleancoder.com/uncle-bob/2020/10/18/Solid-Relevance.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
dataVerificacao: 2027-01-01
tags:
  - fundamentos
  - design
  - codigo
---
# Princípios de design de software
Design é decidir como dividir o código em partes e o que cada parte precisa saber das outras. O critério não é seguir uma sigla: é deixar o código fácil de entender e de mudar.

## O mínimo para começar
- **Módulo** é uma parte com um trabalho: uma função, uma classe ou um pacote.
- **Interface** é tudo o que quem usa o módulo precisa saber: nomes, parâmetros, erros e regras de uso.
- **Coesão** é manter junto o que muda junto.
- **Acoplamento** é o quanto uma mudança aqui obriga a mexer ali. Quanto menos, melhor.
- **Abstração** é uma visão simples que esconde o detalhe sem esconder o que quem usa precisa decidir.
- **Regra de bolso:** se é difícil dar um nome ou escrever um teste, a divisão provavelmente está no lugar errado.

## De onde vem a complexidade
Complexidade é tudo o que dificulta entender ou mudar o sistema. Ela nasce de **dependência** (mudar uma parte obriga a mudar outra) e de **obscuridade** (não dá para ver como funciona, nem por quê). Três sintomas ajudam a reconhecê-la:

| Sintoma | Como aparece |
|---|---|
| Mudança que se espalha | Trocar uma cor exige editar dez arquivos |
| Carga mental | É preciso lembrar de muita coisa para mexer com segurança |
| Desconhecido que ninguém avisa | Falta uma informação, e nada no código mostra que ela falta |

Ela cresce aos poucos, em pequenas concessões. Por isso o cuidado diário vale mais que uma grande reforma.

## Módulos profundos
Um módulo **profundo** entrega muita coisa por uma interface pequena. Ler um arquivo é um exemplo: poucas operações escondem disco, cache e permissões. Um módulo **raso** tem uma interface quase tão complicada quanto o que faz, e só acrescenta uma camada para aprender.

- Deixe cada decisão de projeto num lugar só, fora da interface.
- Divida pelo que cada parte sabe, e não pela ordem em que as coisas acontecem.
- Classe pequena não é objetivo. Muitas classes rasas também são complexidade.

## Princípios clássicos
| Princípio | O que pede | Quando vira exagero |
|---|---|---|
| Responsabilidade única | Um motivo para mudar | Uma classe por linha de regra |
| Aberto e fechado | Variação prevista entra sem reescrever o que existe | Ponto de extensão que ninguém usa |
| Substituição | O subtipo cumpre o que o tipo base promete | |
| Interface segregada | Ninguém depende do que não usa | Uma interface por método |
| Inversão de dependência | A regra de negócio não depende do detalhe técnico | Interface com uma implementação só, sem motivo |
| DRY | Cada **conhecimento** tem uma só representação | Juntar trechos parecidos que mudam por motivos diferentes |
| YAGNI | Não construa o que só talvez seja preciso | Usar como desculpa para não manter o código limpo |
| Lei de Demeter | Fale só com quem está perto | Camada que só repassa chamada |

**DRY não é "nunca repita código".** Duas telas podem ter trechos iguais e regras diferentes. E uma mesma regra pode estar repetida com nomes diferentes, no código, no banco e na documentação: essa é a repetição que custa caro.

## Erros comuns
- Abstrair no primeiro caso. Espere o segundo ou o terceiro para ver o que de fato varia.
- Usar herança só para reaproveitar código. Prefira compor.
- Criar uma classe que faz tudo, ou dois pacotes que dependem um do outro.
- Depender da ordem de chamada sem avisar: chamar `iniciar` antes de `salvar`, por exemplo.
- Aplicar um princípio porque ele tem nome. Diga qual mudança ele deixa mais fácil.

## Pratique
Pegue um código seu e escolha uma mudança provável, como uma nova forma de desconto. Conte quantos arquivos teria de editar. Reorganize para que a decisão fique num lugar só, com os testes passando antes e depois, e conte de novo.

## Para ir mais fundo
O livro "A Philosophy of Software Design", de John Ousterhout, desenvolve a ideia de módulo profundo. As notas de aula dele, nas fontes, são abertas.

## Próximo passo
Uma ideia de cada vez: [[acoplamento_e_coesao|Acoplamento e coesão]], depois [[modularidade|Modularidade]], [[tratamento_de_erros|Tratamento de erros]] e [[design_de_api|Design de API]].

Relacionado: [[clean_architecture|Arquitetura limpa]], [[arquitetura_hexagonal|Arquitetura hexagonal]], [[monolito_modular|Monolito modular]] e [[anti_corruption_layer|Anti-corruption layer]].
