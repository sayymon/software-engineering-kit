---
id: tokenizacao_pii
tipo: padrao
nome: Tokenização de dados pessoais
descricao: Substitui o dado sensível por um identificador sem significado, com o original guardado em um serviço restrito.
exemplo: "O sistema de vendas guarda uma ficha no lugar do documento. Só a emissão de nota consegue pedir o número real, e cada pedido fica registrado."
problema: "Dados pessoais se copiam por bancos, filas, registros e ambientes de teste, e cada cópia pode vazar."
quando_usar:
  - "O mesmo dado sensível aparece em vários sistemas"
  - "Relatórios ou testes usam o dado só para ligar registros"
quando_evitar:
  - "Um único sistema guarda e usa o dado: cifre ali mesmo"
  - "O dado não é necessário: não guarde"
fonte_ids:
  - nist_pseudonimizacao
status: publicado
familia: seguranca
tradeoffs:
  - "Ganha: a maioria dos sistemas deixa de guardar o dado real; paga: um cofre essencial para operar"
  - "Ganha: escopo menor de auditoria; paga: consulta ao cofre quando o dado real é preciso"
sinais:
  compensa:
    - "O mesmo dado sensível está copiado em vários sistemas"
    - "Relatórios usam o dado só como identificador"
  nao_compensa:
    - "Um único sistema guarda e usa o dado"
fontes:
  - id: nist_pseudonimizacao
    tipo: guia
    titulo: "NIST CSRC Glossary, pseudonymization"
    link: https://csrc.nist.gov/glossary/term/pseudonymization
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - '[[cryptography_at_rest_transit|Criptografia em trânsito e repouso]]'
  - '[[least_privilege|Menor privilégio]]'
  - '[[secrets_management|Gestão de segredos]]'
---
# Tokenização de dados pessoais
<!-- padrao:gen -->

## A ideia
É a chapelaria do teatro: você entrega o casaco e recebe uma **ficha**. A ficha circula; o casaco fica guardado. Quem acha a ficha não ganha o casaco.

```mermaid
flowchart TD
  C["Documento da pessoa"]:::base --> S["Cofre guarda e devolve uma ficha"]:::foco
  S --> V["Vendas usa a ficha"]:::bom
  S --> R["Relatórios usam a ficha"]:::bom
  N["Emissão de nota pede o original, com permissão"]:::base -.-> S
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Se o banco de vendas vazar, vazam fichas sem valor.

## Ficha não é cifra
- **Ficha:** sorteada. Não há conta que leve ao original; só o cofre sabe.
- **Cifra:** calculada. Quem tem a chave volta ao original.
- **Máscara:** mostra só um pedaço, para exibir na tela.
- **Dado anônimo:** ninguém consegue voltar à pessoa. Ficha **não** é isso: o dado continua pessoal, e a lei continua valendo.

## Erros comuns
- Gerar a ficha com um resumo simples do documento. Há poucos números possíveis, e um programa testa todos.
- Trocar o documento e deixar nome, endereço e nascimento ao lado.
- Deixar qualquer sistema pedir o original.
- Guardar o original no registro "só na entrada".

## Qual escolher
- **Ficha:** muitos sistemas usam o dado só para ligar uma coisa à outra.
- **[[cryptography_at_rest_transit|Cifra]]:** um sistema guarda e usa o valor.
- **Não guardar:** sempre a primeira pergunta.

## Para quem já tem experiência
- A mesma pessoa com a mesma ficha permite juntar tabelas, mas também permite seguir a pessoa entre elas. Use fichas diferentes por finalidade quando puder.
- O cofre vira parada única. Planeje a queda, o volume e a cópia de segurança.
- Registre cada volta ao original, com o motivo, e alerte sobre volume fora do comum.
- Apagar o original do cofre ajuda no descarte. Confira antes o que mais identifica a pessoa. Veja [[privacidade_no_ciclo_de_vida_do_dado|Privacidade no ciclo de vida do dado]].

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
