---
id: threat_modeling
tipo: padrao
nome: Modelagem de ameaças
descricao: Identifica ativos, limites de confiança, ameaças e controles antes e durante a evolução do sistema.
exemplo: "Antes de criar o envio de documentos, o time desenha o caminho do arquivo e nota que qualquer pessoa com o link conseguiria abri-lo. A correção entra no projeto."
problema: "Falhas de projeto não aparecem na análise do código, e custam caro depois de prontas."
quando_usar:
  - "Nasce uma entrada, uma integração ou um dado sensível novo"
  - "A arquitetura mudou desde a última conversa"
quando_evitar:
  - "Mudança de texto ou de aparência, sem caminho novo para o dado"
fonte_ids:
  - owasp_threat_modeling
  - threat_modeling_manifesto
status: publicado
familia: seguranca
tradeoffs:
  - "Ganha: risco discutido antes de o código existir; paga: horas de pessoas experientes"
  - "Ganha: controles escolhidos pelo risco real; paga: o modelo envelhece e precisa ser revisto"
sinais:
  compensa:
    - "A mudança cria entrada nova, integração ou dado sensível"
    - "A arquitetura mudou desde a última análise"
  nao_compensa:
    - "Ajuste visual ou texto, sem novo fluxo de dado"
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
guia_ids:
  - tec_modelagem_de_ameacas
---
# Modelagem de ameaças
<!-- padrao:gen -->

## A ideia
Antes de construir a casa, alguém olha a planta e pergunta: "**por onde eu entraria?**". Mudar a planta é barato. Mudar a parede, não.

```mermaid
flowchart TD
  P["Pessoa"]:::base --> A["Aplicação"]:::foco
  A --> B["Banco"]:::base
  A --> F["Serviço de fora"]:::base
  Q["Em cada seta, pergunte: o que pode dar errado aqui?"]:::bom -.-> A
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Não precisa de especialista para começar. Precisa de quem conhece o sistema, um desenho e uma hora.

## Faça agora, em 30 minutos
1. Desenhe a funcionalidade nova com caixas e setas.
2. Risque onde o dado passa de um lugar menos confiável para outro mais confiável.
3. Em cada risco, escreva duas coisas que podem dar errado.
4. Escolha as três piores. Cada uma ganha um controle, um dono e um teste.

## As quatro perguntas
1. **No que estamos trabalhando?** Desenhe o fluxo de dados.
2. **O que pode dar errado?** Procure ameaças em cada parte do desenho.
3. **O que vamos fazer?** Escolha reduzir, evitar, transferir ou aceitar cada ameaça.
4. **Fizemos um trabalho bom o bastante?** Confira se cada controle tem uma prova.

## O desenho
Um diagrama de fluxo de dados basta: quem está de fora, os processos, onde o dado fica guardado e por onde ele passa. Marque as fronteiras de confiança, que são os pontos em que o dado passa de um lugar menos confiável para outro mais confiável. É nelas que a maior parte das ameaças aparece.

## STRIDE
Seis tipos de ameaça, cada um contra uma propriedade que o sistema deveria ter. Passe os seis em cada processo, dado guardado e fronteira do desenho.

- **Falsificação de identidade:** finge ser outra pessoa ou outro sistema. Fere a autenticidade.
- **Adulteração:** muda um dado ou um código sem permissão. Fere a integridade.
- **Repúdio:** nega o que fez, e não há registro que prove. Fere o não repúdio.
- **Vazamento de informação:** lê o que não deveria. Fere a confidencialidade.
- **Negação de serviço:** deixa o sistema fora do ar. Fere a disponibilidade.
- **Elevação de privilégio:** ganha uma permissão que não tinha. Fere a autorização.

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

## Para quem já tem experiência
- Guarde o modelo junto do código e revise no mesmo pedido de mudança que altera a arquitetura.
- Risco aceito tem nome, motivo e prazo. Sem isso, é risco esquecido.
- Meça pelo que mudou no desenho, e não pelo número de ameaças listadas.
- Comece cada sessão pela pergunta da vez passada: o que achamos e ainda não fizemos?

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
