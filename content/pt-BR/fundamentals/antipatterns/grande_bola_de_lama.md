---
id: grande_bola_de_lama
tipo: antipadrao
nome: "Grande bola de lama"
descricao: "Sistema sem estrutura reconhecível, que cresceu por remendos e em que tudo depende de tudo."
exemplo: "Corrigir o desconto muda a nota fiscal, e ninguém consegue explicar o caminho entre os dois."
sintomas:
  - "Correção num lugar quebra outro sem relação aparente"
  - "Só uma ou duas pessoas têm coragem de mexer"
  - "Estimativa de mudança simples varia demais"
  - "Informação global ou duplicada por todo lado"
causas:
  - "Código descartável que foi para produção"
  - "Crescimento por partes, sem parar para arrumar"
  - "Prazo que sempre vence a estrutura"
consequencias:
  - "Cada mudança custa mais que a anterior"
  - "Defeitos voltam"
  - "Entrada de gente nova é lenta"
saida:
  - "Cobrir com testes o comportamento da parte que mais muda"
  - "Separar um módulo por vez, começando por ela"
  - "Fechar a fronteira do módulo com um contrato e uma regra que o build verifica"
  - "Trocar por partes, sem parar o sistema para reescrever tudo"
corrigidoPor:
  - "[[monolito_modular|Monolito Modular]]"
  - "[[strangler_fig|Strangler Fig]]"
  - "[[bounded_context|Contexto delimitado]]"
  - "[[arquitetura_hexagonal|Arquitetura Hexagonal]]"
status: publicado
fonte_ids:
  - foote_yoder_lama
fontes:
  - id: foote_yoder_lama
    tipo: artigo
    titulo: "Big Ball of Mud (Brian Foote e Joseph Yoder)"
    link: https://www.laputan.org/mud/mud.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - antipadrao
---
# Grande bola de lama

## A ideia
Uma gaveta em que tudo foi jogado por anos. Para tirar **um** fio, vêm todos juntos.

```mermaid
flowchart TD
  D["Mudar o desconto"]:::base --> N["A nota fiscal quebra"]:::ruim
  D --> R["O relatório quebra"]:::ruim
  D --> L["O login quebra?"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Ninguém planejou assim. Foi um remendo por vez, cada um com um bom motivo. A saída também é **uma parte por vez**.

## Para quem já tem experiência
- Não reescreva tudo. O sistema antigo guarda regras que ninguém lembra, e o negócio não espera.
- Escolha por onde começar cruzando o que **mais muda** com o que **mais dói**. Lama que ninguém toca pode ficar.
- Testes que registram o comportamento atual, mesmo o estranho, vêm antes de qualquer arrumação.
- Uma regra de importação no build segura a fronteira nova. Combinado verbal não segura.
- Os autores do termo lembram que esse estilo é comum porque funciona por um tempo. Entender as forças ajuda mais do que culpar alguém.

## Próximo passo
Vai trocar por partes? Veja [[strangler_fig|Strangler Fig]].
