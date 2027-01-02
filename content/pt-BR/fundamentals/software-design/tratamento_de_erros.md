---
id: tratamento_de_erros
tipo: abordagem
nome: "Tratamento de erros"
descricao: "Decidir, para cada coisa que pode dar errado, quem resolve, o que a pessoa vê e o que fica registrado."
exemplo: "O cartão foi recusado: a tela diz para tentar outro. O banco de dados caiu: a tela mostra uma mensagem fixa com um código, e o detalhe vai para o registro."
quando_usar:
  - "Ao escrever qualquer código que lê entrada, arquivo, banco ou rede"
  - "Quando o sistema falha em silêncio ou mostra detalhe técnico para quem usa"
quando_evitar:
  - "Como desculpa para checar tudo em todo lugar: isso só espalha código difícil de testar"
status: publicado
fonte_ids:
  - ousterhout_erros
  - falhar_cedo
  - owasp_tratamento_de_erros
fontes:
  - id: ousterhout_erros
    tipo: artigo
    titulo: "CS 190, Exception Handling (notas de aula de John Ousterhout)"
    link: https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=exceptions
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: falhar_cedo
    tipo: artigo
    titulo: "Fail Fast (Jim Shore, IEEE Software)"
    link: https://martinfowler.com/ieeeSoftware/failFast.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: owasp_tratamento_de_erros
    tipo: artigo
    titulo: "Error Handling Cheat Sheet (OWASP)"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - design
  - codigo
---
# Tratamento de erros

## A ideia
Um alarme de incêndio que toca baixinho é pior do que nenhum. Erro bom **aparece cedo, no lugar certo e para a pessoa certa**.

```mermaid
flowchart TD
  E["Algo deu errado"]:::foco --> Q{"Era esperado?"}:::foco
  Q -- "sim: cartão recusado" --> U["Diga como resolver"]:::bom
  Q -- "não: o banco caiu" --> C["Um lugar central cuida"]:::base
  C --> M["Para quem usa: mensagem fixa e um código"]:::bom
  C --> L["Para o time: o detalhe, no registro"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Três tipos de erro
- **De quem usa:** campo vazio, data impossível. Explique o que corrigir, e mostre todos os problemas de uma vez.
- **Do mundo lá fora:** rede, disco, outro serviço. Às vezes vale repetir, com limite. Depois, avise.
- **Do próprio código:** um defeito. Pare, registre e corrija. Seguir em frente espalha o estrago.

## Regras que funcionam
1. Confira a entrada na borda do sistema. Lá dentro, confie no que já foi conferido.
2. Falhe cedo. Uma configuração que falta deve impedir o início, e não virar um valor inventado.
3. Capture só o que você sabe resolver. O resto sobe até um lugar central.
4. Ao falhar no meio, desfaça o que ficou pela metade.
5. Se a checagem de permissão der erro, negue o acesso.

## O que nunca mostrar
Rastro da pilha, consulta ao banco, caminho de arquivo e versão de programa ajudam quem ataca. Mostre uma mensagem escrita por você e um código de referência. O registro também precisa de cuidado: nada de senha nem dado sensível nele.

## Erros comuns
- Capturar o erro e não fazer nada. O problema reaparece longe dali, sem pista.
- Registrar o mesmo erro em cada camada. Um problema vira dez linhas.
- Dizer "Algo deu errado" quando a pessoa poderia corrigir sozinha.
- Repetir sem limite. Isso derruba de vez um serviço que já estava mal.

## Para quem já tem experiência
- O melhor erro é o que deixa de existir. Apagar algo que já não existe pode ser sucesso.
- Agrupe os erros por **como serão tratados**, e não por onde nasceram. Menos casos, e cada um mais exercitado.
- Código de erro quase nunca roda. Force as falhas em teste, senão a primeira vez será em produção.
- O tratador central não vê tudo: tarefas em segundo plano, outra linha de execução e resposta já iniciada escapam dele.

## Próximo passo
Falha de rede? Veja [[timeout|Timeout]] e [[retry_backoff_exponencial|Retry com backoff]].

Relacionado: [[tec_degradacao_controlada|Degradação controlada]], [[design_de_api|Design de API]] e [[depuracao_sistematica|Depuração sistemática]].
