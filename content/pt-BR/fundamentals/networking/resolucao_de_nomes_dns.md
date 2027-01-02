---
id: resolucao_de_nomes_dns
tipo: abordagem
nome: "DNS: do nome ao endereço"
descricao: "O serviço que transforma um nome, como exemplo.com, no endereço da máquina que responde por ele, guardando a resposta por um tempo."
exemplo: "O site mudou de servidor às 10h. Parte das pessoas ainda cai no antigo até as 11h, porque a resposta guardada valia por uma hora."
quando_usar:
  - "Ao publicar um site ou trocar de servidor"
  - "Quando o sistema está de pé, mas ninguém consegue chegar nele"
quando_evitar:
  - "Como única forma de desviar de um servidor que caiu: a resposta antiga continua guardada por aí"
status: publicado
fonte_ids:
  - rfc_dns
  - mdn_nome_de_dominio
  - rfc_cache_negativo_dns
fontes:
  - id: rfc_dns
    tipo: artigo
    titulo: "RFC 1034, Domain Names: Concepts and Facilities"
    link: https://www.rfc-editor.org/rfc/rfc1034.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: mdn_nome_de_dominio
    tipo: artigo
    titulo: "What is a domain name? (MDN)"
    link: https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: rfc_cache_negativo_dns
    tipo: artigo
    titulo: "RFC 2308, Negative Caching of DNS Queries"
    link: https://www.rfc-editor.org/rfc/rfc2308.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - redes
  - infraestrutura
---
# DNS: do nome ao endereço

## A ideia
Você guarda o nome da pessoa, e a agenda do telefone sabe o número. O **DNS** é a agenda da internet. Como perguntar toda hora seria lento, **cada um anota a resposta por um tempo**, e é dessa anotação que vêm quase todas as surpresas.

```mermaid
flowchart TD
  N["Você digita exemplo.com"]:::base --> C{"A resposta está anotada e ainda vale?"}:::foco
  C -- "sim" --> E["Usa o endereço anotado"]:::bom
  C -- "não" --> R["Pergunta aos servidores de nomes"]:::base
  R --> A["O dono do domínio responde: endereço e validade"]:::base
  A --> E
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Os registros que você mais vai ver
- **A e AAAA:** o nome aponta para um endereço, no formato antigo (IPv4) ou no novo (IPv6).
- **CNAME:** o nome é apelido de outro nome.
- **MX:** quem recebe o e-mail daquele domínio.
- **TXT:** um texto livre, usado para provar que o domínio é seu e para proteger o e-mail.
- **NS:** quais servidores respondem por aquele domínio.

## Como trocar de servidor sem susto
A validade da anotação se chama **TTL** e é contada em segundos.

1. Dias antes, veja qual é o TTL de hoje.
2. Baixe para uns 5 minutos e espere o TTL **antigo** vencer.
3. Deixe o servidor novo pronto e testado.
4. Troque o endereço.
5. Mantenha o antigo no ar até as visitas dele zerarem.
6. Deu certo? Suba o TTL de novo.

## Erros comuns
- Baixar o TTL na hora da troca. Quem anotou antes ainda usa o prazo antigo.
- Desligar o servidor velho logo depois de trocar.
- Consultar o nome **antes** de criá-lo. A resposta "não existe" também fica anotada.
- Deixar o domínio vencer. Ligue a renovação automática e avise mais de uma pessoa.
- Esquecer um apelido que aponta para um serviço já cancelado. Outra pessoa pode assumir aquele endereço e falar em seu nome.

## Para quem já tem experiência
- "Propagação" é, na prática, anotação vencendo. Pergunte direto a quem responde pelo domínio para separar erro seu de resposta velha.
- Programas também anotam, e alguns guardam o endereço enquanto a conexão estiver aberta. Limite a vida das conexões.
- Nem todo intermediário respeita um TTL muito curto. Conte com uma cauda de visitas no endereço antigo.
- Dê à conta do domínio a proteção mais forte que você tem. Quem a controla leva o site, o e-mail e os certificados.
- Revise os registros como código, com histórico e aprovação.

## Próximo passo
O nome virou endereço. Agora proteja a conversa: [[tls_e_certificados|TLS e certificados]].

Relacionado: [[fundamentos_de_redes|Fundamentos de redes]], [[balanceamento_de_carga|Balanceamento de carga]] e [[failover|Estratégias de failover]].
