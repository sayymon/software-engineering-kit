---
id: tls_e_certificados
tipo: abordagem
nome: "TLS e certificados"
descricao: "O que o cadeado do navegador garante: a conversa vai cifrada, chega inteira e é mesmo com o endereço que você digitou."
exemplo: "O certificado venceu no domingo de madrugada. O servidor estava perfeito, e mesmo assim toda visita via uma tela de aviso."
quando_usar:
  - "Em todo site e toda API, inclusive os internos"
  - "Quando o navegador ou um programa recusa a conexão por causa do certificado"
quando_evitar:
  - "Como prova de que o site é honesto: um golpe também pode ter cadeado"
status: publicado
fonte_ids:
  - mdn_tls
  - owasp_tls
  - emissao_de_certificado
  - certificados_de_45_dias
fontes:
  - id: mdn_tls
    tipo: artigo
    titulo: "Transport Layer Security (MDN)"
    link: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: owasp_tls
    tipo: artigo
    titulo: "Transport Layer Security Cheat Sheet (OWASP)"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: emissao_de_certificado
    tipo: artigo
    titulo: "How It Works (Let's Encrypt)"
    link: https://letsencrypt.org/how-it-works/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: certificados_de_45_dias
    tipo: artigo
    titulo: "Decreasing Certificate Lifetimes to 45 Days (Let's Encrypt)"
    link: https://letsencrypt.org/2025/12/02/from-90-to-45
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - redes
  - seguranca
---
# TLS e certificados

## A ideia
Você liga para o banco. Duas dúvidas: **é mesmo o banco?** E **alguém está ouvindo?** O certificado é o crachá, emitido por uma entidade em que o seu navegador já confia. Conferido o crachá, os dois combinam um segredo que só vale para aquela ligação.

```mermaid
flowchart TD
  N["Navegador: quero falar com exemplo.com"]:::base --> C["Servidor mostra o certificado"]:::base
  C --> Q{"É desse nome, está no prazo e veio de quem confio?"}:::foco
  Q -- "sim" --> S["Combinam um segredo e conversam cifrado"]:::bom
  Q -- "não" --> X["Conexão interrompida"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## O que ele garante, e o que não garante
- **Garante:** ninguém no caminho lê nem altera a conversa, e do outro lado está quem controla aquele endereço.
- **Não garante:** que o site seja honesto, que o dado esteja seguro depois de chegar, nem que a pessoa tenha permissão.

## Passo a passo
1. Emita um certificado. Você prova que controla o domínio publicando um arquivo no site ou um registro no [[resolucao_de_nomes_dns|DNS]].
2. Automatize a renovação **desde o primeiro dia**.
3. Mande toda visita sem cifra para a versão cifrada.
4. Aceite só as versões 1.3 e 1.2. As anteriores estão aposentadas.
5. Ligue o **HSTS**, que faz o navegador usar sempre a versão cifrada. Comece com prazo curto: se algo der errado, você não volta atrás enquanto ele valer.
6. Crie um alerta para quando faltarem poucos dias para vencer, vindo de fora do seu servidor.

## Erros comuns
- Renovar à mão. Os prazos estão encolhendo: certificados públicos de 90 dias caminham para 45 até 2028.
- Renovar o arquivo e esquecer de recarregar o servidor, que segue usando o velho.
- Desligar a conferência "só para testar". O teste vira produção, e qualquer um no caminho pode se passar pelo servidor.
- Enviar só o seu certificado, sem o intermediário. Funciona no seu navegador e falha em outros programas.
- Guardar a chave privada no repositório.

## Para quem já tem experiência
- Saiba onde a cifra termina. Do balanceador até o serviço, a conversa segue aberta ou é cifrada de novo?
- Entre serviços, os dois lados podem apresentar certificado. Resolve "quem chama", mas não "o que pode fazer".
- Mandar dados já no primeiro pacote (0-RTT) economiza uma ida e volta, e permite que alguém repita o pedido. Só para leitura.
- Certificado público fica em registro aberto. Não ponha nome de projeto secreto no endereço, e vigie emissões que você não pediu.
- Diga no DNS quais entidades podem emitir para o seu domínio, com o registro CAA.

## Próximo passo
Com o caminho protegido, distribua as visitas: [[balanceamento_de_carga|Balanceamento de carga]].

Relacionado: [[cryptography_at_rest_transit|Criptografia em trânsito e repouso]], [[fundamentos_de_redes|Fundamentos de redes]] e [[service_mesh|Service mesh]].
