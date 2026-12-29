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
status: rascunho
publico: false
fonte_ids:
  - fowler_cd
fontes:
  - id: fowler_cd
    tipo: artigo
    titulo: "Continuous Delivery"
    link: https://martinfowler.com/bliki/ContinuousDelivery.html
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - plataforma
---
# Implantação
## Implantar e lançar
- **Implantar (deploy)** é instalar a versão no ambiente.
- **Lançar (release)** é deixar as pessoas usarem.

Separar os dois reduz o risco: a versão pode estar instalada e a função continuar desligada.

## Antes de implantar
1. A versão passou pelos testes.
2. Existe um jeito testado de voltar.
3. Alguém vai acompanhar os sinais depois.

Implantações pequenas e frequentes são mais fáceis de entender quando algo dá errado.

Relacionado: [[ambientes|Ambientes]] e [[tec_rollback|Rollback]].
