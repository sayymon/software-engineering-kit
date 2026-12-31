---
id: teoria_de_testes
tipo: abordagem
nome: Teoria de testes
descricao: Por que um teste existe, como saber se ele realmente verifica o comportamento e como distribuir esforço entre unidades, integrações e ponta a ponta.
exemplo: Um teste que só confirma que a função foi chamada não prova o resultado; um teste que compara o recibo gerado com a regra de imposto prova.
quando_usar:
  - Ao decidir o que testar, em qual nível e com qual dublê.
  - Ao investigar teste frágil, lento ou que passa sem provar nada.
  - Ao revisar uma mudança com regra de negócio, integração ou risco de regressão.
quando_evitar:
  - Como meta de cobertura ou quantidade; teste sem risco coberto é custo.
  - Para substituir revisão, teste exploratório ou validação em produção quando o risco pede.
status: rascunho
fonte_ids:
  - myers
  - goos
  - fowler_test_pyramid
fontes:
  - id: myers
    tipo: livro
    titulo: The Art of Software Testing
    link: https://www.wiley.com/en-us/The+Art+of+Software+Testing%2C+3rd+Edition-p-9781118031964
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: goos
    tipo: livro
    titulo: Growing Object-Oriented Software, Guided by Tests
    link: https://www.growing-object-oriented-software.com/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: fowler_test_pyramid
    tipo: artigo
    titulo: The Practical Test Pyramid
    link: https://martinfowler.com/articles/practical-test-pyramid.html
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - testes
  - qualidade
---
# Teoria de testes
Teste é uma comparação entre o comportamento observado e o comportamento esperado. Sem oráculo claro, o teste vira teatro: executa código e passa sem provar nada.

## Por que testar
- Reduz risco de regressão em uma área que muda.
- Dá feedback rápido sobre o desenho e o contrato.
- Documenta a regra com um exemplo executável.
- Protege a evolução de quem não participou da mudança original.

## Oráculo
- Especificação: o resultado esperado vem do requisito ou da regra.
- Propriedade: a relação deve valer para qualquer entrada válida.
- Invariante: o estado precisa continuar consistente antes e depois.
- Comparação: o resultado novo bate com uma referência conhecida.
- Sem oráculo, o teste só confirma que o código rodou.

## Dublês
- Stub devolve uma resposta controlada.
- Fake implementa uma versão simplificada, como um repositório em memória.
- Spy registra chamadas para inspeção.
- Mock verifica interação, e por isso acopla o teste ao desenho.
- Prefira dublê no limite do sistema; dublê demais testa a maquete, não o comportamento.

## Níveis
| Nível | Prova | Custo e fragilidade |
|---|---|---|
| Unidade | Regra isolada, com dependências controladas | Baixo e rápido |
| Integração | Contrato entre componentes reais | Médio |
| Contrato | Acordo entre consumidor e provedor | Médio, com boa cobertura de interface |
| Ponta a ponta | Jornada completa | Alto, lento e mais frágil |

A distribuição depende do risco. Muita unidade com pouca integração esconde falha de contrato; muita ponta a ponta deixa a suíte lenta e instável.

## Técnicas
- Exemplo concreto para regra de negócio.
- Teste baseado em propriedade para entradas amplas.
- Teste de mutação para medir a força do oráculo.
- Fuzzing para entrada hostil ou malformada.
- Teste de regressão para o defeito que já aconteceu.
- Teste exploratório para descobrir o que o script não previu.
- Teste de contrato para integrar times sem subir o sistema inteiro.

## Testabilidade
- Separe regra de infraestrutura para permitir teste sem rede e sem banco.
- Controle tempo, aleatoriedade e identificadores.
- Prepare e limpe estado de forma determinística.
- Um teste deve falhar por um motivo claro e apontar para a regra quebrada.

## Teste frágil
- Dependência de ordem, relógio, rede ou dado compartilhado.
- Espera fixa em vez de condição observável.
- Seletor acoplado ao layout em vez do comportamento acessível.
- Teste que passa quando o código está errado.
- Trate como defeito: isole, corrija ou remova; quarentena sem prazo vira dívida.

## Cobertura
- Cobertura de linha mostra o que executou, não o que foi verificado.
- Cobertura de ramo é melhor, mas ainda não prova regra.
- Cobertura de comportamento e de risco orienta o esforço.
- Meta de cobertura sem critério incentiva teste vazio.

## Em produção
- Canário e liberação gradual reduzem o raio de impacto.
- Observabilidade mostra o que o teste não conseguiu prever.
- Teste em produção exige proteção, reversão e dado controlado.
- Aprendizado do incidente volta para a suíte como regressão.

Relacionado: [[security_testing|Testes de segurança]], [[sast_dast_sca|SAST, DAST e SCA]], [[incident_response|Resposta a incidentes]] e [[concorrencia_e_paralelismo|Concorrência e paralelismo]].
