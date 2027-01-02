---
id: botnet
tipo: padrao
nome: Botnet
descricao: Conjunto de dispositivos comprometidos sob controle coordenado de terceiros.
exemplo: "Num domingo, a loja recebe login de 20 mil endereços, com poucas tentativas de cada um. São aparelhos domésticos infectados testando senhas vazadas."
problema: "Muitos aparelhos agindo juntos passam pelas defesas que olham para um endereço de cada vez."
quando_usar:
  - "O tráfego cresce vindo de muitos endereços sem relação entre si"
  - "A empresa tem câmeras, sensores ou roteadores com senha de fábrica"
quando_evitar:
  - "O pico vem de uma campanha ou de uma notícia: confira antes de bloquear quem é cliente"
tradeoffs:
  - "Ganha: proteção antes do servidor absorve o volume; paga: custo e dependência de um fornecedor"
  - "Ganha: limite por conta e por ação pega o ataque espalhado; paga: risco de barrar gente legítima"
fonte_ids:
  - nist_botnet
status: publicado
familia: seguranca
fontes:
  - id: nist_botnet
    tipo: artigo
    titulo: NIST CSRC Botnet
    link: https://csrc.nist.gov/glossary/term/botnet
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:malware
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Botnet
<!-- padrao:gen -->

## A ideia
Milhares de aparelhos infectados que obedecem a uma pessoa só. Os donos nem percebem, e o conjunto vira uma **arma de aluguel**.

```mermaid
flowchart TD
  C["Quem controla dá uma ordem"]:::ruim --> A["Câmeras, roteadores e computadores infectados"]:::ruim
  A --> D["Derrubam um site"]:::ruim
  A --> S["Testam senhas vazadas"]:::ruim
  A --> F["Fraudam cliques e cadastros"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Você pode estar dos dois lados: ser o **alvo** ou ter um aparelho **participando**.

## Se você é o alvo
- Um limite por endereço ajuda pouco: cada aparelho manda poucos pedidos. Limite também por conta e por ação. Veja [[rate_limiting|Rate Limiting]].
- Contra volume grande, a proteção precisa estar **antes** do seu servidor, no provedor ou na rede de distribuição.
- Combine o contato do provedor antes do ataque, e não durante.

## Se um aparelho seu participa
- Troque a senha de fábrica e atualize o aparelho. Se não há mais atualização, troque o aparelho.
- Separe câmeras e sensores da rede de trabalho.
- Procure conexões regulares para um destino que ninguém reconhece.

## Erros comuns
- Confundir o conjunto com o que ele faz. Botnet é o meio; derrubar um site é um dos usos.
- Bloquear endereços um por um. Há milhares, e muitos são de pessoas comuns.
- Achar que um aparelho simples não interessa a ninguém.

## Para quem já tem experiência
- Separe o que é caro de atender, como busca e login, e proteja com regra própria.
- Aumentar a capacidade sozinho transforma o ataque em conta alta. Ponha teto de gasto.
- Tenha um modo reduzido do serviço, com páginas prontas, para continuar no ar.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
