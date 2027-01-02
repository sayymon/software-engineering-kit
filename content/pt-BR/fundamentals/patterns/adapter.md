---
id: adapter
tipo: padrao
nome: Adapter
aliases: []
descricao: Converte a interface de uma classe na interface que o cliente espera, permitindo que classes incompatíveis trabalhem juntas.
fonte_ids:
  - gof_adapter
  - book_gof
exemplo: O sistema pede para pagar um valor em reais, e o adaptador converte o pedido para o formato e a unidade que a biblioteca do provedor espera.
quando_usar:
  - Integrar bibliotecas ou APIs de terceiros
  - Isolar o domínio de detalhes de um provedor
  - Reaproveitar código legado com nova interface
quando_evitar:
  - Quando é possível alterar a interface original
  - Quando o adaptador só repassa chamadas sem traduzir nada
status: publicado
fontes:
  - id: gof_adapter
    tipo: artigo
    titulo: Adapter (refactoring.guru)
    link: https://refactoring.guru/design-patterns/adapter
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[clientes_http_api|Clientes HTTP e API]]"
  - "[[orm_acesso_dados|ORM e acesso a dados]]"
familia: gof
subfamilia: Estrutural
problema: Uma biblioteca ou sistema existente tem uma interface diferente da que o código cliente usa, e alterar qualquer um dos dois é inviável.
tradeoffs:
  - "Ganha: reuso sem alterar o código existente; paga: uma camada extra de indireção"
  - "Ganha: troca de fornecedor em um ponto; paga: o adaptador precisa acompanhar mudanças da API adaptada"
consequencias:
  - É a base dos adaptadores da Arquitetura Hexagonal
  - O adaptador isola o domínio do provedor, o que facilita testes com fakes
padroes:
  - "[[anti_corruption_layer|Anti-Corruption Layer]]"
  - "[[arquitetura_hexagonal|Arquitetura Hexagonal]]"
  - "[[bridge|Bridge (GoF)]]"
  - "[[facade|Facade (GoF)]]"
  - "[[proxy|Proxy (GoF)]]"
casosDeUso:
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Adapter
<!-- padrao:gen -->

## A ideia
É o adaptador de tomada. A tomada não muda, o aparelho também não, e uma peça no meio faz os dois se encaixarem.

```mermaid
flowchart TD
  S["Seu código: pagar 50 reais"]:::bom --> A["Adaptador"]:::foco --> F["Biblioteca do provedor: charge, 5000 centavos, BRL"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Trocou de provedor? Troca a peça do meio. O seu código continua pedindo para "pagar".

## Erros comuns
- Deixar escapar o tipo do outro lado. Se o erro ou a resposta do provedor chega ao seu código, o encaixe vazou.
- Pôr regra de negócio na peça. Ela só converte.
- Criar adaptador para código seu. Muitas vezes é mais simples mudar a interface.

## Qual escolher
- **Adapter:** uma interface existe e não serve; você a converte.
- **[[facade|Facade (GoF)]]:** várias peças, e você quer uma entrada simples.
- **[[decorator|Decorator (GoF)]]:** a interface já serve, e você quer acrescentar algo.
- **[[proxy|Proxy (GoF)]]:** a interface é a mesma, e você quer controlar o acesso.
- **[[anti_corruption_layer|Anti-Corruption Layer]]:** além da interface, o **significado** é diferente.

## Para quem já tem experiência
- Escreva a interface pelo que o seu código precisa, e não copiando a do provedor. Senão, o segundo provedor não cabe.
- Teste o adaptador contra o serviço de verdade em ambiente de teste. Só o de mentira não pega a mudança do outro lado.
- É a peça que liga o mundo externo na [[arquitetura_hexagonal|Arquitetura Hexagonal]].

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
