---
id: single_tenancy
tipo: abordagem
nome: "Single-tenancy"
descricao: "Cada cliente tem a própria cópia do sistema, sem dividir aplicação nem banco com os outros."
exemplo: "Um hospital exige que os dados dele fiquem em ambiente separado. Ele recebe uma instalação só dele, com a mesma versão dos demais."
quando_usar:
  - "Quando contrato ou lei exige ambiente separado"
  - "Quando há poucos clientes, grandes e que pagam pelo isolamento"
quando_evitar:
  - "Com muitos clientes pequenos: o custo por cliente não fecha"
  - "Sem instalação automática: cada cliente novo vira um projeto"
status: publicado
fonte_ids:
  - modelos_de_locacao
  - isolamento_em_silo
fontes:
  - id: modelos_de_locacao
    tipo: artigo
    titulo: "Tenancy models for a multitenant solution (Microsoft Learn)"
    link: https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: isolamento_em_silo
    tipo: artigo
    titulo: "Silo isolation, SaaS Lens (AWS Well-Architected)"
    link: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-isolation.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - arquitetura
  - multi-tenant
---
# Single-tenancy

## A ideia
Em vez do prédio de apartamentos, **uma casa para cada cliente**. O barulho do vizinho não chega, e a chave dele não abre nada seu. Em troca, **cada casa tem o próprio telhado para consertar**.

```mermaid
flowchart TD
  V["Uma só versão do sistema"]:::foco --> A["Cópia do cliente A: aplicação e banco"]:::bom
  V --> B["Cópia do cliente B: aplicação e banco"]:::bom
  V --> C["Cópia do cliente C: aplicação e banco"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## O que você ganha
- Um erro de consulta não mostra o dado de outro cliente, porque ele não está ali.
- Pico ou falha de um fica com ele.
- Dá para saber exatamente quanto cada cliente custa.
- Restaurar, mover ou apagar um cliente é mexer numa cópia só.

## O que você paga
- Máquina parada em cada cópia, mesmo sem uso.
- Atualizar 50 clientes são 50 publicações.
- Problema que aparece só em um, e ninguém sabe o que ele tem de diferente.

## Como fazer sem afundar
1. **Uma versão só do código.** Diferença entre clientes é configuração, nunca um ramo à parte.
2. Crie o ambiente com um comando, do zero, e sem passo manual.
3. Publique em ondas: um cliente de teste, alguns, e depois todos.
4. Junte saúde, versão e custo de todos num painel só.
5. Limite quantas versões podem conviver. Duas já dão trabalho.

## Erros comuns
- Fazer "só um ajuste" no código para um cliente. É assim que nascem cinquenta sistemas.
- Prometer ambiente dedicado sem colocar o custo no preço.
- Usar a mesma senha de administrador em todas as cópias. O isolamento acaba ali.
- Achar que dedicado já é seguro. Cinquenta cópias sem atualização são cinquenta portas.

## Para quem já tem experiência
- "Dedicado" tem graus: conta, rede, banco, chave de cifra. Escreva no contrato qual deles você entrega.
- O que continua comum, como login, cobrança, publicação e suporte, é o caminho entre os clientes. Proteja-o primeiro.
- Limites de conta do provedor chegam cedo com muitas cópias. Divida os clientes entre contas antes disso.
- Mudança de banco precisa conviver com a versão anterior, porque as ondas demoram.

## Próximo passo
Ainda em dúvida entre a casa e o apartamento? Abra [[como_escolher_isolamento_de_clientes|Como escolher o isolamento de clientes]].

Relacionado: [[multi_tenancy|Multi-tenancy]], [[cell_based_architecture|Arquitetura baseada em células]] e [[least_privilege|Menor privilégio]].
