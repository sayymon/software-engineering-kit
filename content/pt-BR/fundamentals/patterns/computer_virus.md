---
id: computer_virus
tipo: padrao
nome: Vírus de computador
descricao: Malware que se replica ao anexar-se a arquivos ou programas hospedeiros.
exemplo: "Uma planilha com macro infectada circula por e-mail. Cada pessoa que abre infecta as próprias planilhas e as envia adiante."
problema: "O programa malicioso se espalha junto com arquivos legítimos, sem que as pessoas percebam."
quando_usar:
  - "O sistema recebe e distribui arquivos de terceiros"
  - "Pessoas trocam documentos com macros"
quando_evitar:
  - "O programa se espalha pela rede sem ninguém abrir nada: isso é um worm"
  - "O programa finge ser útil e não se copia: isso é um trojan"
tradeoffs:
  - "Ganha: examinar arquivos recebidos barra o que é conhecido; paga: demora na entrega e alarme falso"
  - "Ganha: permitir só programas conhecidos; paga: cada programa novo precisa de liberação"
fonte_ids:
  - nist_computer_virus
status: publicado
familia: seguranca
fontes:
  - id: nist_computer_virus
    tipo: artigo
    titulo: "NIST CSRC Glossary, virus"
    link: https://csrc.nist.gov/glossary/term/virus
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:malware
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Vírus de computador
<!-- padrao:gen -->

## A ideia
Como o vírus do corpo, ele precisa de um **hospedeiro**. Ele se gruda num arquivo ou programa, e só age quando alguém o abre.

```mermaid
flowchart TD
  A["Arquivo infectado chega"]:::ruim --> P{"Alguém abre?"}:::foco
  P -- "não" --> N["Nada acontece"]:::bom
  P -- "sim" --> I["Copia a si mesmo em outros arquivos"]:::ruim
  I --> E["Os arquivos são compartilhados"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

**Nem todo programa malicioso é vírus.** Programa malicioso é malware; vírus é um tipo dele.

## Qual é qual
- **Vírus:** gruda num arquivo e precisa que alguém o abra.
- **[[worm|Worm]]:** anda sozinho pela rede.
- **[[trojan|Trojan]]:** finge ser algo útil e não se copia.

## Como se proteger
- Sistema e programas atualizados.
- Conta do dia a dia sem poder de administrador.
- Proteção do computador ligada, atualizada e com alguém olhando os alertas.
- Macros de documentos vindos de fora desligadas.

## Erros comuns
- Achar que limpar um arquivo resolve. Procure os outros e a porta de entrada.
- Confiar porque veio de alguém conhecido. A pessoa pode não saber.
- Levar o arquivo suspeito para outra máquina "para testar".

## Para quem já tem experiência
- Em servidor, prefira trocar a máquina por uma imagem limpa a tentar limpar.
- Permitir só programas conhecidos protege mais do que procurar os ruins, onde o uso é previsível.
- Se o seu sistema recebe arquivos, examine antes de entregar a outras pessoas e guarde fora da área que executa.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
