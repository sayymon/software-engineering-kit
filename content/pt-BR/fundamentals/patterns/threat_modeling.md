---
id: threat_modeling
tipo: padrao
nome: Modelagem de ameaças
descricao: Identifica ativos, limites de confiança, ameaças e controles antes e durante a evolução do sistema.
fonte_ids:
  - nist_ssdf
  - owasp_threat_modeling
  - threat_modeling_manifesto
status: rascunho
publico: false
familia: distribuido-arquitetura
tradeoffs:
  - "Ganha: risco discutido antes de o código existir; paga: horas de pessoas experientes"
  - "Ganha: controles escolhidos pelo risco real; paga: o modelo envelhece e precisa ser revisto"
sinais:
  compensa:
    - "A mudança cria entrada nova, integração ou dado sensível"
    - "A arquitetura mudou desde a última análise"
  nao_compensa:
    - "Ajuste visual ou texto, sem novo fluxo de dado"
dataVerificacao: 2026-12-29
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
notaCompleta:
  - "[[threat_modeling|Modelagem de ameaças]]"
---
# Modelagem de ameaças
Olhar o desenho do sistema com os olhos de quem quer abusar dele, para decidir os controles antes de o código existir. É uma prática de prevenção, não uma garantia de ausência de risco.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.

## As quatro perguntas
1. **No que estamos trabalhando?** Desenhe o fluxo de dados.
2. **O que pode dar errado?** Procure ameaças em cada parte do desenho.
3. **O que vamos fazer?** Escolha reduzir, evitar, transferir ou aceitar cada ameaça.
4. **Fizemos um trabalho bom o bastante?** Confira se cada controle tem uma prova.

## O desenho
Um diagrama de fluxo de dados basta: quem está de fora, os processos, onde o dado fica guardado e por onde ele passa. Marque as fronteiras de confiança, que são os pontos em que o dado passa de um lugar menos confiável para outro mais confiável. É nelas que a maior parte das ameaças aparece.

## STRIDE
Seis tipos de ameaça, cada um contra uma propriedade que o sistema deveria ter. Passe os seis em cada processo, dado guardado e fronteira do desenho.

| Ameaça | O que o atacante faz | Propriedade violada |
|---|---|---|
| Falsificação de identidade | Finge ser outra pessoa ou outro sistema | Autenticidade |
| Adulteração | Muda um dado ou um código sem permissão | Integridade |
| Repúdio | Nega o que fez, e não há registro que prove | Não repúdio |
| Vazamento de informação | Lê o que não deveria | Confidencialidade |
| Negação de serviço | Deixa o sistema fora do ar | Disponibilidade |
| Elevação de privilégio | Ganha uma permissão que não tinha | Autorização |

## Quando fazer e quando atualizar
Comece no design, quando mudar ainda é barato. Atualize a parte afetada quando nascer uma entrada, uma integração, um dado sensível ou uma permissão nova, e depois de um incidente. Não é preciso refazer o modelo inteiro.

## A saída
O modelo guarda o escopo, o desenho com as fronteiras, as ameaças, o controle de cada uma, o teste que prova o controle, o risco que sobrou e a data da próxima revisão. O teste vale mais que o documento: ameaça sem teste volta a existir na mudança seguinte.

## Erros comuns
- Deixar a análise para uma pessoa só, sem quem constrói o sistema.
- Parar na lista de ameaças, sem controle nem dono.
- Buscar o diagrama perfeito em vez de achar o que corrigir.
- Fazer uma vez e nunca mais abrir.

## Outros métodos
- **Privacidade (LINDDUN):** perguntas próprias para dado pessoal, que o STRIDE não cobre por inteiro.
- **Árvore de ataque:** parte do objetivo do atacante e abre os caminhos até ele. Boa para uma ameaça grave. Não verificado em fonte nesta nota.
- **Orientado a risco (PASTA):** liga a ameaça ao impacto no negócio, com mais etapas. Não verificado em fonte nesta nota.
