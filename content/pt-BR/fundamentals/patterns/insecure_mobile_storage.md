---
id: insecure_mobile_storage
tipo: padrao
nome: Armazenamento móvel inseguro
descricao: Dados ou credenciais sensíveis são armazenados no dispositivo sem proteção adequada ao risco.
exemplo: "Um aplicativo de banco grava o token num arquivo comum. Alguém com acesso a uma cópia de segurança do celular abre a conta sem senha."
problema: "O aparelho sai do controle de quem fez o aplicativo, e o que fica gravado nele pode ser lido."
quando_usar:
  - "O aplicativo guarda token, dado pessoal ou documento no aparelho"
  - "O aplicativo funciona sem internet"
  - "Registros ou cópias de segurança podem levar dado sensível"
quando_evitar:
  - "O dado fica só no servidor e o aplicativo apenas mostra"
tradeoffs:
  - "Ganha: menos dado no aparelho, menos dano na perda; paga: menos recursos sem internet"
  - "Ganha: área segura protege a chave; paga: tratar aparelhos antigos e a troca de celular"
fonte_ids:
  - owasp_mobile_2024
  - owasp_mobile_m9_2024
status: publicado
familia: seguranca
fontes:
  - id: owasp_mobile_m9_2024
    tipo: guia
    titulo: "OWASP Mobile Top 10, M9 Insecure Data Storage"
    link: https://owasp.github.io/www-project-mobile-top-10/2023-risks/m9-insecure-data-storage.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
  - "[[owasp_mobile_top_10_2024|OWASP Mobile Top 10]]"
---
# Armazenamento móvel inseguro
<!-- padrao:gen -->

## A ideia
O celular não é um cofre. Ele é perdido, emprestado, copiado e às vezes alterado. O que o aplicativo grava de qualquer jeito, outra pessoa pode ler.

```mermaid
flowchart TD
  D["Dado que o app quer guardar"]:::base --> P{"Precisa ficar no aparelho?"}:::foco
  P -- "não" --> S["Fica só no servidor"]:::bom
  P -- "sim, e é sensível" --> C["Área segura do sistema"]:::bom
  P -- "sim, e é comum" --> A["Área privada do app"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

A melhor proteção é **não guardar**.

## Lugares que a gente esquece
- Registros de depuração.
- Foto da tela que o sistema guarda ao trocar de aplicativo.
- Área de transferência, depois de copiar uma senha.
- Cópia de segurança automática na nuvem.
- Cache de imagens e de respostas da rede.

## Erros comuns
- Cifrar o arquivo e deixar a chave dentro do aplicativo. Quem abre o aplicativo acha a chave.
- Guardar a senha. Guarde um token que o servidor possa cancelar.
- Colocar chave de serviço no aplicativo. Ela não é segredo: todo mundo que instala recebe uma cópia.
- Confiar que a pessoa não alterou o aparelho.

## Para quem já tem experiência
- Gere a chave dentro da área segura do aparelho e, no que é mais sensível, exija a presença da pessoa para usá-la.
- Marque o que não deve ir para a cópia de segurança nem para outro aparelho.
- Ao sair da conta, apague no aparelho **e** cancele no servidor.
- Instale, use e procure: uma cópia dos arquivos do aplicativo mostra o que ele deixou para trás.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
