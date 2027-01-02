---
id: prototype
tipo: padrao
nome: Prototype
aliases: []
descricao: Cria novos objetos copiando (clonando) uma instância existente, sem depender da classe concreta.
fonte_ids:
  - gof_prototype
  - book_gof
exemplo: Um editor gráfico duplica uma forma configurada com cor e estilo clonando-a em vez de montá-la de novo.
quando_usar:
  - Objetos caros de inicializar, copiados a partir de um modelo
  - Variações de uma configuração-base
  - Quando o tipo concreto só é conhecido em tempo de execução
quando_evitar:
  - Objetos com referências circulares ou recursos externos difíceis de clonar
  - Objetos baratos de criar
status: publicado
fontes:
  - id: gof_prototype
    tipo: artigo
    titulo: Prototype (refactoring.guru)
    link: https://refactoring.guru/design-patterns/prototype
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_frontend_web|Frameworks de frontend web]]"
familia: gof
subfamilia: Criacional
problema: Criar um objeto do zero é caro ou exige conhecer detalhes internos, e o cliente só tem uma referência à interface.
tradeoffs:
  - "Ganha: cópia sem acoplar à classe concreta; paga: clonagem profunda correta pode ser complexa"
  - "Ganha: evita inicializações caras; paga: exige cuidado com estado compartilhado"
consequencias:
  - Linguagens baseadas em protótipos usam o nome para outra coisa, porque o objeto consulta o protótipo em vez de ser uma cópia dele
  - A cópia profunda nativa da linguagem cobre os casos comuns
padroes:
  - "[[abstract_factory|Abstract Factory (GoF)]]"
  - "[[builder|Builder (GoF)]]"
  - "[[factory_method|Factory Method (GoF)]]"
  - "[[flyweight|Flyweight (GoF)]]"
  - "[[memento|Memento (GoF)]]"
  - "[[singleton|Singleton (GoF)]]"
casosDeUso:
  - "[[prototipacao_de_front_end|Prototipação de front-end]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[testes_de_software_e_qa|Testes de software e QA]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Prototype
<!-- padrao:gen -->

## A ideia
Em vez de montar do zero, copie um que já está pronto e mude só o que for diferente.

```mermaid
flowchart TD
  M["Modelo: cartaz com fonte, cor e margens"]:::foco --> C1["Cópia: muda o título"]:::bom
  M --> C2["Cópia: muda a data"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O ponto delicado é o que vai dentro. Se a cópia e o modelo usarem a mesma lista, mexer numa altera a outra.

## Cópia rasa ou profunda?
- **Rasa:** copia os campos, e o que está dentro continua compartilhado. Rápida, e segura quando o conteúdo não muda.
- **Profunda:** copia tudo o que está dentro também. Independente, porém mais cara.

## Erros comuns
- Achar que a cópia é independente quando ela é rasa. É o erro mais comum.
- Copiar também o identificador. Dois registros passam a ser "o mesmo".
- Copiar o que não se copia, como uma conexão ou um arquivo aberto.

## Qual escolher
- **Prototype:** o objeto pronto é caro ou trabalhoso de configurar.
- **[[builder|Builder (GoF)]]:** cada objeto é bem diferente do outro.
- **[[memento|Memento (GoF)]]:** a cópia serve para voltar atrás, e não para criar outro.

## Para quem já tem experiência
- Substitui subclasses que só mudam a configuração: guarde modelos prontos e copie.
- Referência circular complica a cópia profunda. Teste esse caso.
- Com objetos imutáveis, a cópia com um campo trocado já resolve, e compartilhar o resto é seguro.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
