---
id: worm
tipo: padrao
nome: Worm
descricao: Malware capaz de se propagar entre sistemas sem depender de anexar-se a um arquivo hospedeiro.
exemplo: "Um notebook infectado entra na rede do escritório. Em minutos, todas as máquinas sem a correção do mês estão infectadas, sem ninguém abrir nada."
problema: "Máquinas ligadas entre si e com a mesma falha deixam um programa passar de uma para outra sozinho."
quando_usar:
  - "Há máquinas sem correção expostas na rede"
  - "Uma máquina tenta falar com muitas outras em pouco tempo"
quando_evitar:
  - "Alguém precisa abrir um arquivo para a infecção andar: isso é um vírus"
tradeoffs:
  - "Ganha: rede dividida contém a propagação; paga: mais regras para manter"
  - "Ganha: correção rápida fecha a porta; paga: janelas de manutenção e teste"
fonte_ids:
  - nist_worm
status: publicado
familia: seguranca
fontes:
  - id: nist_worm
    tipo: artigo
    titulo: NIST CSRC Worm
    link: https://csrc.nist.gov/glossary/term/worm
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:malware
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Worm
<!-- padrao:gen -->

## A ideia
Um worm anda **sozinho**. Ele acha outra máquina com a mesma falha, entra, se copia e recomeça. Ninguém precisa clicar em nada.

```mermaid
flowchart TD
  M["Uma máquina infectada"]:::ruim --> R{"As outras têm a falha e estão ao alcance?"}:::foco
  R -- "sim" --> T["Infecta várias, e cada uma repete"]:::ruim
  R -- "não, corrigidas ou separadas" --> P["Para aqui"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O perigo é a **velocidade**: não dá tempo de reagir à mão.

## Como se proteger
- Corrija rápido o que fica exposto na rede. É a defesa principal.
- Divida a rede em partes que só conversam o necessário.
- Desligue serviços que ninguém usa.
- Tenha pronto o jeito de isolar uma máquina em minutos.

## Erros comuns
- Proteger só a entrada da rede. Um computador infectado já chega por dentro.
- Esquecer o que ninguém atualiza: impressora, câmera, máquina antiga.
- Religar a máquina limpa na mesma rede, com a mesma falha.

## Para quem já tem experiência
- Ordene as correções pelo que está exposto e já é explorado, e não só pela nota de gravidade.
- Sinal típico: uma máquina tenta falar com muitas outras em pouco tempo, na mesma porta.
- Teste o isolamento antes de precisar. Saiba quem pode decidir desligar uma rede.
- Registro de pacotes e pipelines também espalham código sozinhos. Veja [[supply_chain_compromise|Comprometimento de supply chain]].

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
