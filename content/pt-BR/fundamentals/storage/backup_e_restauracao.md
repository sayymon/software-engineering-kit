---
id: backup_e_restauracao
tipo: abordagem
nome: "Backup e restauração"
descricao: "Guardar cópias do dado em outro lugar e provar, de tempos em tempos, que dá para voltar a partir delas."
exemplo: "Alguém apagou a tabela de clientes às 15h. A cópia das 3h existe e volta em 40 minutos, mas as 12 horas entre as duas se perderam."
quando_usar:
  - "Desde o primeiro dado que faria falta"
  - "Antes de uma migração ou de qualquer mudança que apague dados"
quando_evitar:
  - "Para dado que você consegue gerar de novo mais barato do que guardar"
status: publicado
fonte_ids:
  - cisa_opcoes_de_backup
  - cisa_guia_ransomware
fontes:
  - id: cisa_opcoes_de_backup
    tipo: artigo
    titulo: "Data Backup Options (CISA)"
    link: https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: cisa_guia_ransomware
    tipo: artigo
    titulo: "StopRansomware Guide (CISA)"
    link: https://www.cisa.gov/stopransomware/ransomware-guide
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - armazenamento
  - confiabilidade
---
# Backup e restauração

## A ideia
Uma chave reserva dentro do carro trancado não serve. Backup é a mesma coisa: precisa estar **em outro lugar**, e você precisa **já ter aberto a porta com ela**.

```mermaid
flowchart TD
  D["O dado sumiu ou foi cifrado por um invasor"]:::ruim --> Q{"Há cópia fora do alcance do problema?"}:::foco
  Q -- "não" --> P["Perdeu"]:::ruim
  Q -- "sim" --> T{"Alguém já testou restaurar?"}:::foco
  T -- "sim" --> V["Volta no tempo previsto"]:::bom
  T -- "não" --> R["Descobre agora, na pior hora"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Duas perguntas antes da ferramenta
1. **Quanto posso perder?** Se a resposta é "uma hora", cópia diária não serve. O nome técnico é RPO.
2. **Em quanto tempo preciso voltar?** O nome técnico é RTO. Conte também o tempo de baixar a cópia.

Quem responde é o negócio, e não só o time técnico.

## A regra 3-2-1
- **3** cópias: a original e duas reservas.
- **2** tipos de lugar diferentes, para o mesmo defeito não pegar todas.
- **1** longe dali, fora do prédio ou da conta principal.

Hoje vale somar: uma cópia que **ninguém consiga apagar**, nem com a senha de administrador. Quem invade costuma procurar os backups primeiro.

## Passo a passo
1. Liste o que faria falta: banco, arquivos enviados, configurações e chaves.
2. Automatize a cópia e mande para outra conta ou outro lugar.
3. Cifre, e guarde a chave separada da cópia.
4. Crie um alerta para quando a cópia **não** acontecer.
5. Restaure em um ambiente à parte uma vez por mês. Confira os dados e anote o tempo.

## Erros comuns
- Achar que réplica é backup. O erro é copiado junto, em segundos.
- Ter cópia e nunca ter restaurado.
- Guardar tudo na mesma conta que pode ser invadida ou encerrada.
- Esquecer a chave que abre a cópia.
- Guardar para sempre. Dado pessoal velho é risco, e a lei pede prazo.

## Para quem já tem experiência
- Cópia completa mais o registro contínuo de mudanças permite voltar para um minuto antes do erro.
- Copiar os arquivos do banco com ele ligado pode gerar uma cópia quebrada. Use o método do próprio banco.
- Banco e arquivos copiados em horas diferentes não combinam. Decida qual manda e prepare a conferência.
- O pedido de apagar dados de uma pessoa também alcança os backups. Ao restaurar, aplique de novo as exclusões.
- Meça o tempo com o volume de hoje. O ensaio do ano passado tinha metade dos dados.

## Próximo passo
Marque na agenda a primeira restauração de teste. Depois monte o plano completo em [[confiabilidade_e_dr|Confiabilidade e recuperação]].

Relacionado: [[replicacao_de_dados|Replicação de dados]], [[bloco_arquivo_e_objeto|Bloco, arquivo e objeto]] e [[privacidade_no_ciclo_de_vida_do_dado|Privacidade no ciclo de vida do dado]].
