---
id: ssrf
tipo: padrao
nome: Server-Side Request Forgery (SSRF)
descricao: Uma aplicação é induzida a realizar requisições para destinos que o usuário não deveria alcançar.
exemplo: "Um site aceita o link de uma foto de perfil. Alguém informa o endereço de um painel interno, e o servidor busca a página que só existe dentro da rede."
problema: "O servidor busca endereços informados por terceiros e tem acesso a lugares que eles não têm."
quando_usar:
  - "O sistema busca um endereço informado pela pessoa"
  - "Clientes cadastram um endereço para receber avisos"
  - "O servidor consegue alcançar a rede interna ou os metadados da nuvem"
quando_evitar:
  - "É o navegador da pessoa que faz a chamada, e não o servidor"
tradeoffs:
  - "Ganha: lista de destinos permitidos fecha a falha; paga: cada destino novo precisa de cadastro"
  - "Ganha: serviço de busca isolado contém o dano; paga: mais um componente para operar"
fonte_ids:
  - owasp_ssrf
  - owasp_top10
status: publicado
familia: seguranca
fontes:
  - id: owasp_ssrf
    tipo: artigo
    titulo: "OWASP SSRF Prevention"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
  - "[[owasp_top_10_2025|OWASP Top 10]]"
---
# Server-Side Request Forgery (SSRF)
<!-- padrao:gen -->

## A ideia
Você pede ao sistema para buscar um endereço, e ele vai **por você**. Só que ele está dentro da empresa e alcança lugares que você não alcança.

```mermaid
flowchart TD
  P["Pessoa informa um endereço de imagem"]:::base --> S["Servidor vai buscar"]:::foco
  S --> C{"O destino está na lista permitida?"}:::foco
  C -- "não confere" --> I["Alcança um sistema interno"]:::ruim
  C -- "confere" --> B["Só busca onde pode"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O nome oficial quer dizer "requisição forjada do lado do servidor".

## Onde costuma aparecer
Importar foto por link, pré-visualizar um site, avisar um endereço cadastrado pelo cliente, gerar PDF a partir de uma página.

## Erros comuns
- Conferir o texto do endereço e não o destino real. O nome pode apontar para dentro da rede.
- Conferir uma vez e seguir redirecionamentos sem conferir de novo.
- Bloquear uma lista de endereços proibidos. Há muitas formas de escrever o mesmo endereço.
- Devolver à pessoa a resposta crua do que foi buscado.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: envia uma URL para a aplicação buscar"]:::ataque
  A1["Ataque: a aplicação resolve e segue a URL"]:::ataque
  A2["Ataque: alcança a rede interna ou o serviço de metadados"]:::ataque
  A3["Ataque: usa credenciais obtidas"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: validar esquema e destino contra lista de permitidos"):::defesa
  D0 -.-> A0
  D1("Defesa: conferir o IP resolvido e não seguir redirecionamentos sem revalidar"):::defesa
  D1 -.-> A1
  D2("Defesa: controle de saída e segmentação; metadados protegidos"):::defesa
  D2 -.-> A2
  D3("Defesa: identidade de serviço com escopo mínimo e alerta"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

1. **Envia uma URL para a aplicação buscar.** Defesa: validar esquema e destino contra lista de permitidos. Veja [[input_validation|Validação de entradas]].
2. **A aplicação resolve e segue a URL.** Defesa: conferir o IP resolvido e não seguir redirecionamentos sem revalidar. Veja [[input_validation|Validação de entradas]].
3. **Alcança a rede interna ou o serviço de metadados.** Defesa: controle de saída e segmentação; metadados protegidos. Veja [[least_privilege|Menor privilégio]].
4. **Usa credenciais obtidas.** Defesa: identidade de serviço com escopo mínimo e alerta. Veja [[least_privilege|Menor privilégio]] e [[security_logging_monitoring|Logging e monitoramento de segurança]].

## O que a defesa não cobre
Lista de bloqueio de IPs falha com mudança de DNS e formatos alternativos de endereço.

## Para quem já tem experiência
- Conecte no endereço que você conferiu. Resolver o nome duas vezes abre espaço para ele mudar no meio.
- Se os destinos são poucos e conhecidos, receba um identificador e monte o endereço no servidor.
- Quando o destino é livre, isole o serviço que busca: sem acesso à rede interna e sem credencial.
- Exija a versão protegida do serviço de metadados da nuvem. É o alvo clássico.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
