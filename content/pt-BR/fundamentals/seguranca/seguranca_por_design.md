---
id: seguranca_por_design
tipo: abordagem
nome: Segurança por design
descricao: Decidir segurança junto com requisito, arquitetura e código, em vez de adicionar controle no fim e torcer para o teste pegar.
exemplo: Uma rota nova nasce com autorização por recurso, validação de entrada, limite de taxa e log de auditoria no mesmo desenho, não em um patch depois do incidente.
quando_usar:
  - Ao desenhar uma funcionalidade, integração, permissão ou fluxo de dado pessoal.
  - Ao revisar uma mudança que expõe interface, credencial ou dado sensível.
  - Ao definir o caminho de verificação e resposta antes de publicar.
quando_evitar:
  - Como substituto de teste, revisão especializada ou resposta a incidente.
  - Para tratar segurança como checklist único no fim do projeto.
status: publicado
fonte_ids:
  - saltzer_schroeder
  - owasp_threat_modeling
  - owasp_top10
  - nist_ssdf
  - owasp_asvs
fontes:
  - id: saltzer_schroeder
    tipo: artigo
    titulo: "The Protection of Information in Computer Systems (Saltzer e Schroeder, 1975)"
    link: https://web.mit.edu/Saltzer/www/publications/protection/Basic.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
dataVerificacao: 2027-01-01
tags:
  - fundamentos
  - seguranca
---
# Segurança por design
Segurança por design é decidir, antes de construir, quem pode fazer o quê, com qual dado, e o que acontece quando algo dá errado. Consertar depois custa mais, e às vezes o dado já vazou.

## O mínimo para começar
Cinco hábitos evitam boa parte dos problemas:

1. **Não confie no que chega de fora.** Formulário, endereço, arquivo e resposta de outro sistema podem ser manipulados. Confira no servidor, sempre.
2. **Confira a permissão em cada pedido.** Estar logado não basta: a pessoa pode ver **este** pedido, ou só os dela?
3. **Dê só o acesso necessário.** Vale para pessoas, serviços e chaves.
4. **Segredo fica fora do código.** Nem no repositório, nem no log. Veja [[secrets_management|Gestão de segredos]].
5. **Na dúvida, negue.** Se a verificação falhar, o resultado é "não".

Dois termos que se confundem: **autenticação** prova quem é a pessoa; **autorização** decide o que ela pode fazer.

## Quatro perguntas para qualquer mudança
É a essência da [[threat_modeling|modelagem de ameaças]], e cabe em quinze minutos:

1. **No que estamos trabalhando?** Desenhe as partes, os dados e por onde eles passam. Marque onde a confiança muda: internet, parceiro, rede interna, operador.
2. **O que pode dar errado?** Quem ganharia algo abusando disto, e como?
3. **O que vamos fazer?** Para cada ameaça: reduzir, eliminar, transferir ou aceitar, com responsável.
4. **Fizemos um bom trabalho?** Confira se a proteção existe e funciona. Refaça quando o desenho mudar.

## Princípios
Os seis primeiros vêm de um artigo de 1975 e continuam atuais.

| Princípio | Na prática |
|---|---|
| Menor privilégio | O serviço de relatório só lê, e só o que precisa |
| Padrão que nega | Rota nova nasce fechada até alguém liberar |
| Mediação completa | Toda leitura e escrita passa pela verificação, inclusive a interna |
| Economia de mecanismo | Um só caminho de autorização, pequeno e revisável |
| Projeto aberto | A proteção depende da chave, e não de ninguém conhecer o código |
| Fácil de usar certo | Se o caminho seguro é difícil, as pessoas desviam dele |
| Defesa em profundidade | Se uma barreira falhar, há outra |
| Superfície mínima | Menos rotas, portas, permissões e dados guardados |

## Dados
- Pergunte primeiro se precisa guardar. O dado que você não tem não vaza.
- Classifique: público, interno, pessoal, sensível. A proteção depende disso.
- Cifre no caminho e em repouso, e planeje a troca das chaves.
- Defina por quanto tempo guarda e como apaga.
- Registre quem fez o quê, sem copiar para o log o conteúdo sensível.

## Dependências
Cada biblioteca é código de outra pessoa rodando com os seus acessos. Mantenha a lista do que usa, atualize com frequência e desconfie do que foi abandonado. Veja [[sbom_provenance|SBOM e proveniência]].

## Em cada etapa
| Etapa | O que fazer |
|---|---|
| Requisito | Escrever também o abuso: "o que acontece se trocarem o número no endereço?" |
| Desenho | As quatro perguntas, com a decisão registrada |
| Código | Revisão, [[sast_dast_sca|análise automática]] e teste de permissão |
| Entrega | [[security_testing|Testes de segurança]] conforme o risco |
| Operação | Alerta, plano de resposta e aprendizado |

## Erros comuns
- Validar só no navegador. Quem ataca não usa o seu formulário.
- Esconder o botão e deixar a rota aberta.
- Dar permissão ampla para resolver um caso e nunca mais voltar.
- Mostrar o erro completo para quem está de fora.
- Aceitar um risco sem dono nem prazo.

## Pratique
Num projeto seu com login, crie dois usuários. Entre como o primeiro, copie o endereço de um item dele e abra como o segundo. Se abrir, você achou uma falha de controle de acesso, a primeira da [[owasp_top_10_2025|lista da OWASP]]. Corrija no servidor e deixe um teste que tente de novo.

Relacionado: [[threat_modeling|Modelagem de ameaças]], [[defense_in_depth|Defesa em profundidade]], [[least_privilege|Menor privilégio]], [[zero_trust|Confiança zero]], [[fail_secure|Falhar fechado]], [[aplicacoes_perifericas|Aplicações periféricas]] e [[incident_response|Resposta a incidentes]].
