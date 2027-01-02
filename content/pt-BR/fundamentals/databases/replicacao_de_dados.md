---
id: replicacao_de_dados
tipo: abordagem
nome: "Replicação de dados"
descricao: "Manter cópias do banco em outras máquinas, sempre atualizadas, para continuar no ar quando uma cai e para dividir a leitura."
exemplo: "A pessoa muda a foto do perfil, recarrega a página e vê a antiga. A leitura foi para uma réplica que ainda não tinha recebido a mudança."
quando_usar:
  - "Quando o sistema não pode parar junto com uma máquina"
  - "Quando há muito mais leitura do que gravação"
quando_evitar:
  - "Como cópia de segurança: um dado apagado por engano some também da réplica"
  - "Para aguentar mais gravação: todas as cópias recebem todas as gravações"
status: publicado
fonte_ids:
  - solucoes_de_replicacao
  - replica_em_espera
fontes:
  - id: solucoes_de_replicacao
    tipo: artigo
    titulo: "Comparison of Different Solutions (PostgreSQL Documentation)"
    link: https://www.postgresql.org/docs/current/different-replication-solutions.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: replica_em_espera
    tipo: artigo
    titulo: "Log-Shipping Standby Servers (PostgreSQL Documentation)"
    link: https://www.postgresql.org/docs/current/warm-standby.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - banco-de-dados
  - confiabilidade
---
# Replicação de dados

## A ideia
Alguém dita, e outras pessoas copiam. Se quem dita passa mal, uma delas continua. A dúvida é: quem dita **espera todos anotarem** antes de seguir, ou **segue e confia**?

```mermaid
flowchart TD
  G["Gravação"]:::base --> P["Principal"]:::foco
  P -- "espera confirmar" --> S["Réplica síncrona: não perde, demora mais"]:::bom
  P -- "manda e segue" --> A["Réplica assíncrona: rápida, pode estar atrasada"]:::base
  L["Leituras"]:::base --> A
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Síncrona ou assíncrona
- **Síncrona:** a gravação só vale depois que a réplica confirmou. Se a principal cai, nada confirmado se perde. Em troca, toda gravação espera a rede, e uma réplica fora do ar pode segurar todo mundo.
- **Assíncrona:** a principal não espera. É rápida, mas os últimos instantes podem sumir se ela cair.

Muita gente usa uma síncrona por perto e outras assíncronas mais longe.

## O atraso, e como conviver com ele
1. Depois de gravar, leia da principal por alguns segundos, ou só o que a própria pessoa mudou.
2. Mantenha cada pessoa na mesma réplica. Assim o tempo nunca anda para trás na tela dela.
3. Meça o atraso e tire do uso a réplica que ficou muito para trás.

## Quando a principal cai
1. Confirme que ela caiu mesmo, e não só a rede até ela.
2. Impeça a antiga de voltar gravando. Duas principais criam duas verdades.
3. Promova a réplica mais atualizada.
4. Aponte o sistema para ela.
5. Ensaie isso antes de precisar.

## Erros comuns
- Tratar réplica como cópia de segurança.
- Ler da réplica logo depois de gravar, e achar que o sistema perdeu o dado.
- Usar a réplica até o limite. Quando ela vira principal, não aguenta.
- Nunca ter testado a troca.

## Para quem já tem experiência
- Síncrona pode querer dizer "recebeu", "gravou no disco" ou "já aparece na leitura". Confirme qual é a sua.
- Mais de um lugar aceitando gravação pede uma regra para conflito. "Vale o último" perde dado em silêncio.
- Uma consulta longa na réplica disputa com a aplicação das mudanças: uma das duas vai ceder.
- Replicar linhas, em vez do arquivo inteiro, permite versões diferentes dos dois lados. Serve para atualizar o banco quase sem parar.

## Próximo passo
Réplica não basta. Veja [[backup_e_restauracao|Backup e restauração]].

Relacionado: [[consistencia_e_consenso|Consistência e consenso]], [[failover|Estratégias de failover]], [[sharding|Sharding]] e [[confiabilidade_e_dr|Confiabilidade e recuperação]].
