---
id: cryptography_at_rest_transit
tipo: padrao
nome: Criptografia em trânsito e repouso
descricao: Protege dados com algoritmos e gerenciamento de chaves adequados ao contexto.
exemplo: "Uma cópia do banco vaza. Os números de documento estavam cifrados, com a chave em outro serviço, e quem levou a cópia não consegue lê-los."
problema: "Quem escuta a rede ou leva uma cópia dos dados lê tudo o que não foi protegido."
quando_usar:
  - "O dado passa por rede, disco, cópia de segurança ou fila"
  - "Há dado pessoal, de saúde, de pagamento ou segredo"
quando_evitar:
  - "Para guardar senhas: use um resumo próprio para isso"
  - "Para barrar quem já tem acesso legítimo: o controle é de permissão"
fonte_ids:
  - owasp_cryptographic
  - owasp_tls
status: publicado
familia: seguranca
fontes:
  - id: owasp_cryptographic
    tipo: artigo
    titulo: OWASP Cryptographic Storage Cheat Sheet
    link: https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: owasp_tls
    tipo: guia
    titulo: "OWASP Transport Layer Security Cheat Sheet"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
tradeoffs:
  - "Ganha: cópia, disco ou tráfego capturado não revela o dado; paga: gestão de chaves"
  - "Ganha: atende exigência de lei e de contrato; paga: busca e índice limitados no campo cifrado"
sinais:
  compensa:
    - "Há dado pessoal, de pagamento ou segredo"
    - "Cópias de segurança saem do ambiente principal"
  nao_compensa:
    - "A chave ficaria guardada ao lado do dado"
    - "O risco é de quem já tem acesso legítimo, que a cifra não barra"
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Criptografia em trânsito e repouso
<!-- padrao:gen -->

## A ideia
**Em trânsito** é a carta lacrada no correio. **Em repouso** é o documento no cofre. Nos dois casos, o que vale é **onde você guarda a chave**.

```mermaid
flowchart TD
  L["Alguém leva uma cópia do banco"]:::ruim --> C{"Onde estava a chave?"}:::foco
  C -- "junto com os dados" --> X["Lê tudo"]:::ruim
  C -- "em outro lugar, com outro acesso" --> B["Leva só texto embaralhado"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Cada proteção cobre um caso
- **Trânsito:** quem escuta a rede no caminho.
- **Disco cifrado:** quem leva o equipamento.
- **Campo cifrado pela aplicação:** quem copia o banco.
- **Nenhuma delas:** quem entra com uma conta que tem acesso.

## Por onde começar
1. Tudo por conexão cifrada, inclusive entre os seus serviços.
2. Ligue a cifra do disco e das cópias de segurança.
3. Cifre à parte os poucos campos mais sensíveis.
4. Não guarde o que não precisa.

## Erros comuns
- Inventar o próprio algoritmo. Use a biblioteca conhecida, com as opções recomendadas.
- **Cifrar senha.** Senha não se recupera: usa-se um resumo lento, próprio para isso.
- Deixar a chave no código ou no mesmo banco.
- Desligar a conferência do certificado "só para funcionar".
- Perder a chave. Os dados vão junto.

## Para quem já tem experiência
- Use uma chave para os dados e outra para cifrar essa chave. Trocar a segunda não exige regravar tudo.
- Prefira um modo que também acusa alteração, e nunca repita o valor único de cada cifragem.
- Guarde a versão da chave junto do dado. Sem isso, a troca vira mutirão.
- Buscar em campo cifrado pede um resumo com chave, que revela quais valores são iguais.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
