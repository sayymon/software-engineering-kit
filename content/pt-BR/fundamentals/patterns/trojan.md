---
id: trojan
tipo: padrao
nome: Trojan
descricao: Malware que se apresenta como software ou conteúdo legítimo para obter execução ou acesso.
exemplo: "Alguém procura um editor de vídeo, clica num anúncio e instala uma cópia que funciona. Junto, vem um programa que copia as senhas salvas no navegador."
problema: "A pessoa instala por vontade própria algo que parece legítimo, e isso passa por várias defesas."
quando_usar:
  - "Pessoas instalam programas ou extensões por conta própria"
  - "O instalador vem de anúncio, mensagem ou site que não é o oficial"
quando_evitar:
  - "O programa se copia sozinho para outras máquinas: isso é um worm"
tradeoffs:
  - "Ganha: catálogo de programas aprovados reduz o risco; paga: alguém avalia cada pedido"
  - "Ganha: conta sem poder de administrador limita o dano; paga: mais chamados de suporte"
fonte_ids:
  - nist_trojan_horse
status: publicado
familia: seguranca
fontes:
  - id: nist_trojan_horse
    tipo: artigo
    titulo: NIST CSRC Trojan horse
    link: https://csrc.nist.gov/glossary/term/trojan_horse
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:malware
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Trojan
<!-- padrao:gen -->

## A ideia
É o cavalo de Troia: um presente que traz algo escondido. O programa parece útil, às vezes até funciona, e é **você** quem o coloca para dentro.

```mermaid
flowchart TD
  P["Programa grátis num site parecido com o oficial"]:::ruim --> O{"Confere de onde veio?"}:::foco
  O -- "não" --> I["Instala e dá as permissões"]:::ruim --> A["A parte escondida age"]:::ruim
  O -- "sim" --> N["Baixa do lugar oficial"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Ele não precisa de falha no sistema. Precisa da sua confiança.

## Como se proteger
- Baixe do lugar oficial, digitando o endereço, e não por um anúncio.
- Desconfie de programa pago oferecido de graça.
- Não dê poder de administrador a quem pede sem motivo.
- Na empresa, ofereça um catálogo de programas aprovados. Sem ele, cada um procura o seu.

## Erros comuns
- Achar que funcionou, então é bom. A parte útil é o disfarce.
- Confiar só no antivírus. Um programa novo ainda não é conhecido.
- Esquecer extensão de navegador, extensão do editor e pacote de código.

## Para quem já tem experiência
- Assinatura diz quem publicou. Não diz que o conteúdo é seguro.
- Quem desenvolve é alvo valioso: a máquina tem chaves, código e acesso ao pipeline.
- Observe o comportamento depois de instalar: um leitor de PDF não deveria abrir conexões para fora.
- Se aconteceu, troque as senhas a partir de **outra** máquina.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
