---
id: spyware
tipo: padrao
nome: Spyware
descricao: Malware voltado à coleta não autorizada de informações sobre pessoas, dispositivos ou atividades.
exemplo: "Um aplicativo de lanterna pede acesso a contatos e localização, e envia os dois para uma empresa desconhecida toda noite."
problema: "A coleta é silenciosa, e a pessoa afetada não tem como perceber nem concordar."
quando_usar:
  - "Um aplicativo pede permissões que não combinam com a função"
  - "O seu produto inclui componentes de terceiros que coletam dados"
quando_evitar:
  - "A coleta é informada, necessária e pode ser recusada: isso é telemetria, com regras próprias de privacidade"
tradeoffs:
  - "Ganha: menos permissões, menos coleta possível; paga: revisar cada aplicativo e componente"
  - "Ganha: observar a saída da rede revela o envio; paga: cuidado com a privacidade de quem é observado"
fonte_ids:
  - nist_spyware
status: publicado
familia: seguranca
fontes:
  - id: nist_spyware
    tipo: artigo
    titulo: NIST CSRC Spyware
    link: https://csrc.nist.gov/glossary/term/spyware
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:malware
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Spyware
<!-- padrao:gen -->

## A ideia
Um programa que **observa e conta para alguém**, sem você saber: o que digita, onde está, com quem fala.

```mermaid
flowchart TD
  I["Instalado escondido ou dentro de outro programa"]:::ruim --> C["Coleta senhas, mensagens, localização"]:::ruim
  C --> E["Envia para fora aos poucos"]:::ruim --> D{"Alguém observa o que sai?"}:::foco
  D -- "não" --> X["Continua por meses"]:::ruim
  D -- "sim" --> B["É descoberto"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Ele não quer ser notado. Por isso não trava nem apaga nada.

## Coleta legítima ou espionagem?
Pergunte: a pessoa **sabe**, **entende** para que serve e pode **dizer não**? Se a resposta é não, o seu produto pode estar do lado errado, mesmo sem má intenção.

## Como se proteger
- Revise as permissões dos aplicativos: a lanterna não precisa dos contatos.
- Mantenha o aparelho atualizado.
- Use segundo fator. Uma senha copiada sozinha deixa de bastar.
- Na empresa, acompanhe conexões de saída fora do comum.

## Erros comuns
- Trocar as senhas no próprio aparelho suspeito. Use outro.
- Pôr no aplicativo um componente de terceiros sem saber o que ele coleta.
- Registrar tudo "para o caso de precisar". O que você junta também pode vazar.

## Para quem já tem experiência
- Liste o que cada componente de terceiros envia e para onde. Confira na rede, e não só na política deles.
- Roubo de sessão passa pelo segundo fator. Sessão curta e ligada ao aparelho reduz o prejuízo.
- Se pode haver perseguição de uma pessoa, remover o programa pode aumentar o risco dela. Busque apoio especializado antes.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
