---
id: acoplamento_e_coesao
tipo: abordagem
nome: "Acoplamento e coesão"
descricao: "Duas perguntas que dizem se o código está bem dividido: mudar uma parte obriga a mudar outra? O que está junto muda junto?"
exemplo: "A regra do frete está na tela, no servidor e no relatório. Mudar o valor mínimo exige três edições, e esquecer uma delas deixa o relatório errado."
quando_usar:
  - "Ao decidir onde colocar um código novo"
  - "Quando uma mudança pequena mexe em muitos arquivos"
quando_evitar:
  - "Como meta de acoplamento zero: partes que não se falam não formam um sistema"
status: publicado
fonte_ids:
  - fowler_acoplamento
  - wiki_coesao
fontes:
  - id: fowler_acoplamento
    tipo: artigo
    titulo: "Reducing Coupling (Martin Fowler, IEEE Software)"
    link: https://martinfowler.com/ieeeSoftware/coupling.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: wiki_coesao
    tipo: artigo
    titulo: "Cohesion (computer science)"
    link: https://en.wikipedia.org/wiki/Cohesion_(computer_science)
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - design
  - codigo
---
# Acoplamento e coesão

## A ideia
Numa cozinha boa, os temperos ficam perto do fogão e as taças perto da mesa. Cada coisa mora **junto do que é usado com ela**. Isso é coesão. Acoplamento é o fio entre dois armários: puxou um, o outro vem junto.

```mermaid
flowchart TD
  P["Pedido: mudar o frete mínimo"]:::foco --> A{"Onde mora a regra?"}:::foco
  A -- "em três lugares" --> R["Três edições, e uma é esquecida"]:::ruim
  A -- "em um lugar" --> B["Uma edição, um teste"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O que se busca é **coesão alta e acoplamento baixo**: o que muda junto mora junto, e o resto se fala pouco.

## Como reconhecer
- **Acoplamento alto:** para mudar A, você precisa abrir B.
- **Coesão baixa:** o arquivo se chama "utilidades" e guarda data, imposto e envio de e-mail.
- **O caso escondido:** a mesma regra copiada em dois lugares. Nada no código liga as cópias, mas mudar uma obriga a mudar a outra.

## Formas de acoplamento, da mais leve à mais pesada
1. Chamar uma função e passar só o dado de que ela precisa.
2. Passar um objeto inteiro para usar um campo.
3. Passar um sinal que muda o que a outra parte faz por dentro.
4. Ler ou alterar direto o dado interno da outra parte.

## Como melhorar
1. Pegue as últimas mudanças e veja quais arquivos sempre mudam juntos.
2. Traga para o mesmo lugar o que muda pelo mesmo motivo.
3. Separe o que muda por motivos diferentes.
4. Faça a dependência apontar para um lado só. Um ciclo entre duas partes faz a mudança voltar para quem começou.

## Erros comuns
- Tentar zerar o acoplamento. Partes que trabalham juntas precisam conversar.
- Juntar dois trechos só porque são parecidos. Se mudam por motivos diferentes, a união vira um fio novo.
- Criar uma camada que só repassa a chamada. O fio continua lá, mais comprido.

## Para quem já tem experiência
- Comece pelos módulos grandes. Acoplamento sem controle no topo custa mais do que dentro de uma classe.
- O histórico de versões mostra o acoplamento real: arquivos que entram juntos na mesma mudança, mesmo sem importação entre eles.
- Entre serviços, procure também o acoplamento de tempo (os dois precisam estar no ar) e o de dado (os dois leem a mesma tabela).
- Uma interface no meio só ajuda se ela muda menos do que aquilo que esconde.

## Próximo passo
Quer saber onde cortar? Veja [[modularidade|Modularidade]].

Relacionado: [[principios_de_design|Princípios de design]], [[banco_compartilhado_como_integracao|Banco compartilhado como integração]] e [[monolito_distribuido|Monolito distribuído]].
