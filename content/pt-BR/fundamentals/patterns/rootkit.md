---
id: rootkit
tipo: padrao
nome: Rootkit
descricao: Conjunto de componentes que busca ocultar presença ou manter acesso privilegiado.
exemplo: "O servidor diz que não há conexões abertas, mas o equipamento de rede mostra dados saindo dele toda madrugada."
problema: "Depois de tomar a máquina, o invasor altera as ferramentas que mostrariam a presença dele."
quando_usar:
  - "A máquina e a rede contam histórias diferentes"
  - "Registros sumiram ou têm buracos"
  - "Alguém teve poder de administrador sem autorização"
quando_evitar:
  - "Ninguém chegou a ter controle do sistema: comece pela causa mais simples"
tradeoffs:
  - "Ganha: registros guardados fora mostram o que a máquina esconde; paga: volume e custo de guardar"
  - "Ganha: reinstalar dá certeza; paga: perda do que não estava copiado e tempo fora do ar"
fonte_ids:
  - nist_rootkit
status: publicado
familia: seguranca
fontes:
  - id: nist_rootkit
    tipo: artigo
    titulo: NIST CSRC Rootkit
    link: https://csrc.nist.gov/glossary/term/rootkit
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:malware
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Rootkit
<!-- padrao:gen -->

## A ideia
O invasor já entrou e agora se **esconde**. Ele altera o próprio sistema para que as ferramentas digam "está tudo bem".

```mermaid
flowchart TD
  A["Invasor já tem controle da máquina"]:::ruim --> E["Altera o sistema para esconder os rastros"]:::ruim
  E --> P{"Quem você consulta?"}:::foco
  P -- "a própria máquina" --> M["Ela responde que está tudo bem"]:::ruim
  P -- "registros guardados fora" --> V["A diferença aparece"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Não se pergunta a um suspeito se ele é culpado: procure a prova **fora** da máquina.

## Como se proteger
- Envie os registros para outro lugar na hora em que acontecem.
- Ligue a inicialização verificada, que confere cada peça do sistema ao iniciar.
- Limite quem tem poder de administrador. Sem ele, esconder-se é muito mais difícil.
- Tenha a imagem limpa pronta para reinstalar.

## Erros comuns
- Rodar um verificador na máquina suspeita e confiar no resultado.
- Tentar limpar. Você não tem como saber se tirou tudo.
- Restaurar a partir de uma cópia feita depois da invasão.

## Para quem já tem experiência
- É uma técnica que abusa de recursos do próprio sistema, difícil de impedir. Invista em detectar e em trocar a máquina.
- Compare duas visões: as conexões que a máquina diz ter com as que a rede vê.
- Máquinas que vivem pouco e renascem de uma imagem conferida tiram o valor de se esconder.
- Preserve uma cópia do disco e da memória antes de reinstalar, se a investigação precisar.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
