---
id: security_testing
tipo: padrao
nome: Testes de segurança
descricao: Verifica controles e regressões com testes proporcionais ao risco e à superfície.
exemplo: "Um teste automático entra com a conta de Caio e tenta abrir o pedido de Ana. Se um dia isso funcionar, a publicação é barrada."
problema: "Testes comuns provam que o sistema faz o que deve, e não que recusa o que não deve."
quando_usar:
  - "O código muda com frequência"
  - "O sistema tem papéis, clientes ou dados separados"
  - "Uma falha já corrigida voltou"
quando_evitar:
  - "Em sistema que não é seu, sem autorização por escrito"
  - "Como mais uma ferramenta, quando os achados atuais não são tratados"
fonte_ids:
  - owasp_asvs
status: publicado
familia: seguranca
tradeoffs:
  - "Ganha: falha encontrada antes de publicar; paga: tempo no pipeline e triagem de falso positivo"
  - "Ganha: cobertura contínua de erro conhecido; paga: não substitui revisão nem teste por pessoa"
sinais:
  compensa:
    - "O código publica com frequência"
    - "A mesma falha já voltou depois de corrigida"
  nao_compensa:
    - "Os achados atuais não são tratados: mais uma varredura só aumenta a fila"
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Testes de segurança
<!-- padrao:gen -->

## A ideia
O teste comum pergunta "funciona?". O de segurança pergunta "**o que acontece se alguém tentar o que não devia?**".

```mermaid
flowchart TD
  C["Ao escrever: análise do código e busca de segredos"]:::base --> P["No pipeline: dependências e configuração"]:::base
  P --> A["No ar, em teste: a aplicação por fora"]:::foco --> H["De tempos em tempos: uma pessoa experiente"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Cada etapa vê o que a anterior não vê. As primeiras são baratas; a última acha o que nenhuma ferramenta imagina.

## Por onde começar
1. Escreva **testes de negação**: outra conta tenta abrir, sem sessão tenta abrir, papel comum tenta a ação de administrador.
2. Ligue a busca de segredos.
3. Ligue o aviso de dependências.
4. Só então pense em ferramentas maiores.

O primeiro passo usa o que você já tem e pega a falha mais comum.

## Erros comuns
- Ligar três ferramentas e não tratar os achados.
- Confiar no selo verde. Nenhum erro encontrado não quer dizer nenhum erro.
- Achar que a ferramenta entende a regra de negócio. Ela não sabe que Ana não pode ver o pedido de Caio.
- Testar só antes do lançamento.
- Testar sistema dos outros sem **autorização por escrito**.

## Para quem já tem experiência
- Use uma lista de requisitos verificáveis, no nível que o risco pede, e marque o que já tem teste.
- Comece bloqueando só o que é novo e grave. O acúmulo antigo entra num plano.
- Toda falha corrigida ganha um teste que a reproduz.
- Peça ao teste feito por pessoas um caminho completo, e não uma lista de alertas de ferramenta.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
