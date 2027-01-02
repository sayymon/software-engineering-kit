---
id: wiper
tipo: padrao
nome: Wiper
descricao: Malware cujo comportamento principal destrói ou torna indisponíveis dados ou sistemas.
exemplo: "Um programa apaga o início dos discos e mostra um pedido de resgate. Quem paga descobre que não existia chave."
problema: "O objetivo do ataque é parar a operação, e não ganhar dinheiro. Não há com quem negociar."
quando_usar:
  - "Uma única conta pode apagar o sistema e as cópias"
  - "O plano de recuperação só prevê falha de equipamento"
quando_evitar:
  - "Os dados estão trancados e existe chave: trate como ransomware, mas confirme antes"
tradeoffs:
  - "Ganha: cópia que não pode ser apagada garante a volta; paga: armazenamento por todo o prazo"
  - "Ganha: exigir segunda pessoa para apagar em massa; paga: manutenção mais lenta"
fonte_ids:
  - mitre_whispergate
  - mitre_destruicao_de_dados
status: publicado
familia: seguranca
fontes:
  - id: mitre_whispergate
    tipo: artigo
    titulo: MITRE ATT&CK WhisperGate
    link: https://attack.mitre.org/software/S0689/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: mitre_destruicao_de_dados
    tipo: guia
    titulo: "MITRE ATT&CK, Data Destruction (T1485)"
    link: https://attack.mitre.org/techniques/T1485/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:malware
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Wiper
<!-- padrao:gen -->

## A ideia
Parece um sequestro de dados, mas não há chave para comprar. O objetivo é **destruir**.

```mermaid
flowchart TD
  A["Dados somem ou ficam ilegíveis"]:::ruim --> Q{"Dá para recuperar com a chave?"}:::foco
  Q -- "talvez" --> R["Ransomware: querem dinheiro"]:::foco
  Q -- "nunca" --> W["Wiper: querem parar você"]:::ruim
  W --> C["Só resta reconstruir a partir da cópia"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Alguns até mostram um pedido de resgate, só para confundir.

## Como se proteger
- Cópia de segurança que ninguém consegue apagar antes do prazo, nem o administrador.
- Receita para reconstruir o ambiente do zero, guardada **fora** dele.
- Poucas contas que possam apagar em massa, com confirmação de uma segunda pessoa.
- Restauração completa ensaiada, e não só a de um arquivo.

## Erros comuns
- Planejar só para falha de disco. Aqui alguém destrói de propósito, inclusive as cópias.
- Guardar o código da infraestrutura só no sistema que foi destruído.
- Negociar antes de saber se existe volta.

## Para quem já tem experiência
- O mesmo estrago cabe em poucos comandos de quem controla a nuvem ou o sistema de publicação. Proteja esse acesso como o mais crítico.
- Réplica não é cópia de segurança: ela repete a destruição em segundos.
- Alerte sobre exclusão em massa e sobre mudança no prazo de retenção das cópias.
- Defina o mínimo que mantém a empresa de pé e reconstrua por aí.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
