# Critério de publicação

Quando uma nota ou item do guia pode sair de "Rascunho". O kit publica o rascunho com o selo à vista (D16), e só troca o selo por "Curado" depois da revisão.

## Regras automáticas

O `npm run validate` recusa um item fora de `rascunho` que quebre alguma delas e cita a regra pelo número. A implementação está em `lib/common/editorial.ts`.

1. **Campos preenchidos.** O que o tipo pede: descrição, exemplo, pelo menos dois casos em `quando_usar` e um em `quando_evitar`. A técnica também tem `como_aplicar` e `resultado_esperado`; o padrão, `problema` e `tradeoffs`. O artefato é entregue por algum passo com papel.
2. **Fonte em dia.** Pelo menos uma fonte, nenhuma pendente e nenhuma com a revisão vencida. Papel, variável, categoria de ferramenta, requisito e demanda são o modelo do próprio kit e não precisam.
3. **Sem expressão Dataview** no texto.
4. **Sem código cru na tela.** Toda família tem rótulo, e toda variação citada por id existe.
5. **Sem nome de produto** em nota abstrata. A implementação de referência pode citar a linguagem dela.
6. **Sem travessão e sem emoji.** O check `estilo` já vale para todo o conteúdo.

Se um nome da regra 5 for uma palavra comum naquela nota, registre a exceção no lote, com o motivo.

## Revisão de precisão

Passar nas regras não basta: elas não sabem se o texto está certo. Uma revisão confere o conteúdo na fonte e fica registrada num lote.

- O agente do papel revisa e propõe. O dono aprova no merge.
- Cada lote é um PR com até 60 itens e um arquivo em `content/data/editorial/lotes/`.
- O arquivo cita o papel, nunca o nome de uma pessoa.

```yaml
lote: 1
nome: erros-do-registro
data: 2026-12-10
papel: arquiteto
itens:
  - id: singleton
    estado: publicado
    fontes_relidas: [{ id: src_exemplo, data: 2026-12-09 }]
    correcoes: ["Exemplo sem contêiner de injeção de dependência"]
  - id: observer
    estado: rascunho
    rebaixado: "O exemplo ainda cita uma biblioteca"
```

| Estado | O que quer dizer | Selo no site |
|---|---|---|
| `rascunho` | Ninguém revisou, ou a revisão achou um erro | Rascunho |
| `revisado` | Passou, com pendência registrada no lote | Curado, com pendência |
| `publicado` | Passou, sem pendência | Curado |

## Por onde começar

```bash
npm run relatorio:editorial              # quanto já foi revisado e quais regras falham
npm run relatorio:editorial -- --lote 20 # os próximos 20 itens, por papel revisor
```

A ordem é a do uso: primeiro o que os fluxos, as stacks e os guias mais citam.
