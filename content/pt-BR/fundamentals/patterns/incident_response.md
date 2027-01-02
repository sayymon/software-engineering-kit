---
id: incident_response
tipo: padrao
nome: Resposta a incidentes
descricao: Coordena detecção, contenção, erradicação, recuperação e aprendizado após um evento de segurança.
exemplo: "Às 22h alguém nota acessos estranhos. Em dez minutos há uma pessoa no comando, a conta foi bloqueada e a linha do tempo começou a ser escrita."
problema: "Sem papéis e passos combinados, as primeiras horas se perdem, e o estrago cresce."
quando_usar:
  - "O sistema tem clientes ou dados pessoais"
  - "No último incidente ninguém sabia quem decidia"
quando_evitar:
  - "Como documento que ninguém ensaia: vale mais uma página testada"
fonte_ids:
  - nist_sp_800_61r3
status: publicado
familia: seguranca
fontes:
  - id: nist_sp_800_61r3
    tipo: artigo
    titulo: "NIST SP 800-61 Rev. 3, Incident Response Recommendations"
    link: https://csrc.nist.gov/pubs/sp/800/61/r3/final
    status_revisao: revisada
    proxima_revisao: 2028-01-02
tradeoffs:
  - "Ganha: contenção mais rápida e papéis claros; paga: treino e escala mantidos em dia"
  - "Ganha: aprendizado registrado; paga: tempo do time depois do incidente"
sinais:
  compensa:
    - "O sistema tem usuários fora da empresa"
    - "No último incidente ninguém sabia quem decidia"
  nao_compensa:
    - "O plano seria escrito e nunca ensaiado"
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Resposta a incidentes
<!-- padrao:gen -->

## A ideia
Incêndio não é hora de procurar o extintor. O plano existe para que, no pior dia, as pessoas saibam **quem decide** e **o primeiro passo**.

```mermaid
flowchart TD
  D["Percebe"]:::base --> C["Contém: impede de piorar"]:::foco --> E["Remove a causa"]:::base --> R["Volta ao normal, observando"]:::bom --> A["Aprende e corrige"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Conter vem antes de entender tudo.

## O mínimo para ter hoje
- Como relatar uma suspeita, num canal só e sem culpa.
- Quem comanda e quem substitui.
- Como cortar um acesso, trocar uma chave e isolar uma máquina, com o passo a passo testado.
- Quem avisa clientes, autoridades e imprensa.
- Tudo isso num lugar que funciona se os seus sistemas caírem.

## Na primeira hora
1. Dê o comando a **uma** pessoa. Ela coordena e não mexe no teclado.
2. Comece uma linha do tempo: hora, fato, decisão.
3. Contenha, guardando as evidências.
4. Use um canal que quem atacou não lê.

## Erros comuns
- Reiniciar ou apagar tudo na pressa. Some a prova de como entraram.
- Consertar a entrada óbvia e não procurar outras.
- Esperar ter certeza para chamar ajuda.
- Procurar o culpado em vez da causa.

## Para quem já tem experiência
- Os prazos de aviso começam a contar cedo, e mudam por lei e por contrato. Deixe o jurídico no plano, e não na surpresa.
- Nem sempre se corta na hora: às vezes, observar por pouco tempo mostra o alcance. Isso é decisão de quem comanda.
- Ensaie duas vezes por ano, com as pessoas reais e um caso provável.
- A revisão só termina quando as ações têm dono, prazo e prova de que funcionaram.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
