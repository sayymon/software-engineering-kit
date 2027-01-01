---
id: controle_de_versao
tipo: abordagem
nome: Controle de versão
descricao: "Como guardar a história de um projeto em passos pequenos, trabalhar em paralelo e juntar o resultado sem perder o que já funcionava."
exemplo: "Uma pessoa corrige um defeito num ramo próprio enquanto outra termina uma tela. As duas mudanças entram na linha principal em momentos diferentes, e cada uma pode ser desfeita sozinha."
quando_usar:
  - Em todo projeto com código, texto ou configuração que muda, mesmo com uma pessoa só.
  - Ao precisar saber quando, por que e por quem uma linha mudou.
quando_evitar:
  - Como cópia de segurança de arquivos grandes e gerados; guarde o que gera o arquivo, não o arquivo.
  - Para guardar senha, chave ou dado pessoal; a história mantém o que foi apagado depois.
status: publicado
fonte_ids:
  - pro_git
  - pro_git_rebase
  - git_merge
fontes:
  - id: pro_git_rebase
    tipo: livro
    titulo: "Pro Git, Rebasing"
    link: https://git-scm.com/book/en/v2/Git-Branching-Rebasing
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: git_merge
    tipo: artigo
    titulo: "git merge, documentação"
    link: https://git-scm.com/docs/git-merge
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: pro_git
    tipo: livro
    titulo: "Pro Git, Branching and Merging"
    link: https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2027-01-01
tags:
  - fundamentos
  - controle-de-versao
---
# Controle de versão
O controle de versão guarda fotografias do projeto ao longo do tempo. Cada fotografia tem autor, data, mensagem e um vínculo com a anterior. Com isso dá para voltar atrás, comparar e trabalhar em paralelo.

## O mínimo para começar
- **Commit** é uma fotografia com uma mensagem. Faça um por ideia: se a mensagem precisa de "e também", são dois.
- **Histórico** é a sequência de commits. A mensagem diz o porquê; o conteúdo já mostra o quê.
- **Ramo** (branch) é uma linha de trabalho separada. Criar é barato, então crie um para cada mudança.
- **Junção** (merge) traz um ramo para outro e mantém as duas histórias.
- **Conflito** acontece quando os dois lados mudaram o mesmo trecho. A ferramenta marca o lugar, e uma pessoa decide o resultado.
- **Remoto** é a cópia compartilhada. Enviar publica os seus commits; receber traz os dos outros.
- **Etiqueta** (tag) dá um nome fixo a um commit, como o de uma versão entregue.

## Juntar ou reescrever
Há duas formas de atualizar um ramo com o que entrou na linha principal:
- **Juntar** cria um commit de junção. A história fica fiel ao que aconteceu.
- **Reaplicar** (rebase) refaz os seus commits em cima da linha principal. A história fica reta, mas os commits passam a ser outros.

Não reaplique commits que já estão na cópia compartilhada e que alguém pode ter usado. Quem baseou trabalho neles fica com duas versões da mesma mudança.

## Resolver um conflito
1. Leia os dois lados e entenda a intenção de cada um.
2. Escreva o resultado certo, que pode não ser nenhum dos dois.
3. Rode os testes antes de concluir a junção.
4. Se perdeu o fio, cancele a junção e comece de novo. Para isso ser seguro, faça commit do seu trabalho **antes** de juntar: o que não estava num commit pode se perder.

## Erros comuns
- Guardar uma semana de trabalho num commit só. Ninguém revisa bem, e desfazer leva tudo junto.
- Escrever "ajustes" como mensagem.
- Resolver conflito ficando sempre com o próprio lado, e apagar a correção de outra pessoa.
- Apagar um segredo num commit novo e achar que ele sumiu. Ele continua no histórico: troque o segredo.

## Pratique
Crie um projeto de teste com um arquivo de texto. Abra dois ramos, mude a mesma linha nos dois de formas diferentes e junte ambos na linha principal. Resolva o conflito, veja o histórico e desfaça a última junção.

Relacionado: [[tec_estrategia_de_branches]], [[tec_commits_convencionais]], [[tec_bisect]] e [[secrets_management|Gestão de segredos]].
