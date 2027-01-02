---
id: implantacao
tipo: abordagem
nome: "Implantação"
glossario: true
aliases:
  - "deploy"
  - "release"
  - "lançamento"
descricao: "Colocar uma versão do sistema para funcionar em um ambiente, como o de testes ou o que as pessoas usam."
exemplo: "A versão nova é implantada à tarde com a função desligada. No dia seguinte, a equipe liga a função para todos."
quando_usar:
  - "Sempre que uma mudança precisa chegar a quem usa"
  - "Ao combinar quando e como a mudança vai ao ar"
quando_evitar:
  - "Sem um caminho para voltar atrás"
  - "Em horário de pico, quando dá para esperar"
status: publicado
fonte_ids:
  - fowler_cd
fontes:
  - id: fowler_cd
    tipo: artigo
    titulo: "Continuous Delivery"
    link: https://martinfowler.com/bliki/ContinuousDelivery.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - plataforma
---
# Implantação

## A ideia
Instalar a lâmpada é uma coisa. **Acender** é outra. Dá para instalar com calma, conferir e só depois acender.

```mermaid
flowchart TD
  V["Versão testada"]:::base --> I["Implantar: instalada, com a função desligada"]:::foco
  I --> S{"Os sinais estão bons?"}:::foco
  S -- "sim" --> L["Lançar: as pessoas usam"]:::bom
  S -- "não" --> R["Voltar, sem ninguém notar"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Implantar e lançar
- **Implantar (deploy)** é instalar a versão no ambiente.
- **Lançar (release)** é deixar as pessoas usarem.

Separar os dois reduz o risco: a versão pode estar instalada e a função continuar desligada.

## Antes de implantar
1. A versão passou pelos testes.
2. Existe um jeito testado de voltar.
3. Alguém vai acompanhar os sinais depois.

Implantações pequenas e frequentes são mais fáceis de entender quando algo dá errado.

## Para quem já tem experiência
- Mudança de banco e de código precisam conviver: a versão antiga e a nova rodam juntas por alguns minutos.
- Voltar a versão não volta o dado. Prepare antes o que fazer com o que já foi gravado.
- Pequeno e frequente facilita achar a causa. Dez mudanças juntas são dez suspeitas.
- A implantação termina quando alguém olhou os sinais, e não quando o pipeline ficou verde.

## Próximo passo
Quer liberar para poucas pessoas primeiro? Veja [[tec_deploy_gradual|Deploy gradual]].

Relacionado: [[ambientes|Ambientes]] e [[tec_rollback|Rollback]].
