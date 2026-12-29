---
id: depuracao_sistematica
tipo: abordagem
nome: Depuração sistemática
descricao: "Um método para achar a causa de um defeito com hipóteses e experimentos, no lugar de mudar o código até parecer que funcionou."
exemplo: "O total sai errado só para alguns pedidos. A pessoa reproduz com um pedido de um item, supõe que o arredondamento vem antes do desconto, testa essa conta isolada e confirma."
quando_usar:
  - Quando o comportamento observado difere do esperado e a causa não é óbvia.
  - Quando uma correção anterior não resolveu ou o defeito voltou.
quando_evitar:
  - Durante um incidente em curso, antes de conter o dano; primeiro reduza o impacto.
  - Quando a mensagem de erro já aponta a linha e a causa.
status: rascunho
publico: false
fonte_ids:
  - sre_book_troubleshooting
fontes:
  - id: sre_book_troubleshooting
    tipo: livro
    titulo: "Site Reliability Engineering, Effective Troubleshooting"
    link: https://sre.google/sre-book/effective-troubleshooting/
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - qualidade
  - depuracao
---
# Depuração sistemática
Depurar é responder a uma pergunta: o que precisa ser verdade para isto acontecer? Cada resposta possível é uma hipótese, e cada hipótese pede um experimento que possa derrubá-la.

## O mínimo para começar
- **Sintoma:** o que aconteceu, o que era esperado, onde e quando.
- **Reprodução:** o menor conjunto de passos e dados que mostra o defeito.
- **Hipótese:** uma causa possível, escrita numa frase que pode ser falsa.
- **Experimento:** uma mudança ou observação de cada vez, com o resultado previsto antes.
- **Conclusão:** o que o experimento confirmou ou derrubou.
- **Regressão:** um teste que falha com o defeito e passa com a correção.

## O ciclo
1. Leia a mensagem inteira, inclusive o fim do rastro. Ela costuma dizer mais do que parece.
2. Reproduza. Se não consegue, junte mais evidência antes de mexer no código.
3. Divida o caminho ao meio: o dado está certo aqui? Repita na metade errada.
4. Pergunte o que mudou por último: código, configuração, dado, carga ou dependência.
5. Escreva a hipótese e o que você espera ver se ela for verdadeira.
6. Teste uma coisa só. Desfaça o que não ajudou.
7. Corrija a causa, não o sintoma, e guarde o teste.

## Quando travar
- Explique o problema em voz alta, do começo, para alguém ou por escrito.
- Confira o que você deu como certo: a versão em uso, o ambiente, o arquivo que está sendo lido.
- Compare com um caso que funciona e liste as diferenças.
- Marque um tempo. Passado o prazo, peça ajuda levando o que já foi descartado.

## Erros comuns
- Mudar várias coisas de uma vez e não saber qual resolveu.
- Procurar só o que confirma a primeira ideia.
- Tratar coincidência como causa: duas coisas no mesmo horário podem não ter ligação.
- Corrigir sem teste, e o defeito voltar no mês seguinte.

## Pratique
Pegue um projeto seu que funciona e peça a alguém para esconder nele um defeito pequeno. Ache a causa anotando cada hipótese, o experimento e o resultado. No fim, conte quantos experimentos derrubaram uma ideia: esses também foram progresso.

Relacionado: [[tec_reproducao_minima]], [[tec_bisect]], [[tec_teste_regressao]] e [[investigar_bug|Como investigar um bug]].
