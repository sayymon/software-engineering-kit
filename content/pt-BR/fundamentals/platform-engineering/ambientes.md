---
id: ambientes
tipo: abordagem
nome: "Ambientes"
glossario: true
aliases:
  - "staging"
  - "homologação"
  - "produção"
  - "ambiente"
descricao: "Cópias do sistema com finalidades diferentes: uma para desenvolver, uma para testar e uma para as pessoas usarem."
exemplo: "A mudança funciona na máquina de quem fez, falha no ambiente de testes por falta de uma permissão, e é corrigida antes de chegar a quem usa."
quando_usar:
  - "Quando um erro em uso real custa caro"
  - "Quando várias pessoas testam mudanças ao mesmo tempo"
quando_evitar:
  - "Criar um ambiente por hábito; cada cópia custa dinheiro e manutenção"
status: publicado
fonte_ids:
  - doze_fatores
fontes:
  - id: doze_fatores
    tipo: artigo
    titulo: "The Twelve-Factor App, Dev/prod parity"
    link: https://12factor.net/dev-prod-parity
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - plataforma
---
# Ambientes

## A ideia
Antes da estreia, a peça tem ensaio, e o último é com figurino e luz. Ambientes são **cópias do sistema** com a mesma lógica: errar onde ninguém se machuca.

```mermaid
flowchart TD
  D["Desenvolvimento: onde a mudança nasce"]:::base --> T["Testes: parecido com o real"]:::foco --> P["Produção: o que as pessoas usam"]:::bom
  T -. "falhou? volta" .-> D
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Os mais comuns
- **Desenvolvimento:** onde a mudança nasce.
- **Testes ou homologação (staging):** parecido com o real, para conferir antes.
- **Produção:** o que as pessoas usam.

## O que cuidar
- **Semelhança:** quanto mais diferente do real, menos o teste prova.
- **Dados:** não copie dados pessoais da produção para testar.
- **Acesso:** poucas pessoas devem poder mexer direto na produção.

## Para quem já tem experiência
- A diferença entre os ambientes é o que o teste não vê. Anote as que você aceita, como volume e integrações.
- Um ambiente por mudança, criado e apagado sozinho, acaba com a fila do ambiente único de testes.
- Mesma versão empacotada em todos, e só a configuração muda. Recompilar para produção joga o teste fora.
- Algumas coisas só aparecem no real. Libere aos poucos e observe.

## Próximo passo
Vai levar uma mudança até a produção? Veja [[implantacao|Implantação]].

Relacionado: [[implantacao|Implantação]] e [[infraestrutura_como_codigo|Infraestrutura como código]].
