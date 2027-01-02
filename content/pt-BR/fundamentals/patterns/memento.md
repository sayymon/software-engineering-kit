---
id: memento
tipo: padrao
nome: Memento
aliases:
  - Lembrança
descricao: Captura e externaliza o estado interno de um objeto, sem violar o encapsulamento, para restaurá-lo depois.
fonte_ids:
  - gof_memento
  - book_gof
exemplo: Um editor guarda um snapshot do documento a cada edição e o restaura ao desfazer.
quando_usar:
  - Desfazer e refazer em editores
  - Checkpoints e snapshots de estado
  - Transações com rollback local
quando_evitar:
  - Estados muito grandes que tornam os snapshots caros
  - Quando o histórico de eventos permite reconstrução (Event Sourcing)
status: publicado
fontes:
  - id: gof_memento
    tipo: artigo
    titulo: Memento (refactoring.guru)
    link: https://refactoring.guru/design-patterns/memento
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[estado_dados_cliente|Estado e dados no cliente]]"
familia: gof
subfamilia: Comportamental
problema: É preciso desfazer ou voltar a um estado anterior sem expor os detalhes internos do objeto.
tradeoffs:
  - "Ganha: undo sem quebrar o encapsulamento; paga: consumo de memória proporcional ao histórico"
  - "Ganha: restauração simples; paga: snapshots frequentes têm custo de armazenamento"
consequencias:
  - O desfazer de editores é a aplicação mais comum
  - Snapshots de Event Sourcing seguem a mesma ideia
padroes:
  - "[[command|Command (GoF)]]"
  - "[[event_sourcing|Event Sourcing]]"
  - "[[prototype|Prototype (GoF)]]"
  - "[[state|State (GoF)]]"
casosDeUso:
  - "[[depuracao_e_correcao_de_bugs|Depuração e correção de bugs]]"
  - "[[prototipacao_de_front_end|Prototipação de front-end]]"
  - "[[testes_de_software_e_qa|Testes de software e QA]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Memento
<!-- padrao:gen -->

## A ideia
É salvar o jogo antes do chefão. Deu errado? Volte ao ponto salvo.

```mermaid
flowchart TD
  D["Documento"]:::base -- "antes de mudar, salva" --> F["Foto do estado"]:::foco
  F --> H["Histórico guarda, mas não abre"]:::base
  H -- "desfazer" --> V["Documento volta ao que era"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Só o documento sabe ler a própria foto. O histórico apenas a guarda.

## Erros comuns
- Guardar fotos sem limite. Defina quantas ficam.
- Foto que compartilha partes com o original. Ele muda, e a foto muda junto. Veja cópia rasa em [[prototype|Prototype (GoF)]].
- Achar que volta o mundo. A foto restaura o objeto, e não o e-mail enviado nem a cobrança feita.
- Gravar em disco e perder a compatibilidade depois de uma mudança de versão.

## Qual escolher
- **Memento:** guarda o **estado** antes da mudança.
- **[[command|Command (GoF)]]:** guarda a **ação**, e desfaz com a ação contrária.
- **[[event_sourcing|Event Sourcing]]:** guarda **todos** os fatos, e reconstrói qualquer momento.

Para desfazer, os dois primeiros costumam andar juntos: o comando age, e a foto garante a volta.

## Para quem já tem experiência
- Agrupe as mudanças pequenas. Ninguém quer desfazer letra por letra.
- Com estado imutável, a foto é só uma referência ao anterior, quase de graça.
- A foto pode conter dado sensível. Ela segue as mesmas regras de acesso e de descarte.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
