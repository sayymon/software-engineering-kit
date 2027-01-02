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
status: publicado
fonte_ids:
  - fowler_piramide_de_testes
  - fowler_dubles
  - fowler_cobertura
  - fowler_testes_nao_deterministicos
fontes:
  - id: fowler_dubles
    tipo: artigo
    titulo: "Test Double (Martin Fowler)"
    link: https://martinfowler.com/bliki/TestDouble.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: fowler_cobertura
    tipo: artigo
    titulo: "Test Coverage (Martin Fowler)"
    link: https://martinfowler.com/bliki/TestCoverage.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
dataVerificacao: 2027-01-01
tags:
  - fundamentos
  - testes
  - qualidade
---
# Teoria de testes

## A ideia
Imagine uma balança que mostra 70 kg para todo mundo. Ela sempre dá uma resposta, e não serve para nada. Um teste é igual: só vale se ele **reclama quando o resultado está errado**.

```mermaid
flowchart TD
  P["Preparar: compra de 250"]:::base --> A["Agir: calcular o frete"]:::base
  A --> C{"Conferir: deu zero, como diz a regra?"}:::foco
  C -- "sim" --> B["Passa"]:::bom
  C -- "não" --> X["Falha e mostra onde olhar"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Um teste compara o que o código fez com o que ele deveria fazer. Se não está claro o que deveria acontecer, o teste executa código e passa sem provar nada.

## O mínimo para começar
- **Caso:** uma situação com entrada conhecida e resultado esperado.
- **Preparar, agir, conferir:** monte a situação, execute uma ação e compare o resultado. Um teste, uma razão para falhar.
- **Comece por três casos:** o comum, o limite (zero, vazio, último dia) e o erro.
- **Veja falhar primeiro:** teste que nunca falhou pode não estar testando nada.
- **Teste o resultado,** e não como o código chegou nele. Assim dá para reorganizar o código sem reescrever os testes.
- **Regressão:** todo defeito corrigido deixa um teste que falharia se ele voltasse.

## Como saber o que é certo
A referência que diz se o resultado está correto se chama **oráculo**. Ela pode ser:
- **uma regra:** o requisito diz que o frete é grátis acima de 200;
- **uma propriedade:** ordenar duas vezes dá o mesmo que ordenar uma;
- **algo que nunca muda:** o saldo total é o mesmo antes e depois da transferência;
- **uma comparação:** o cálculo novo bate com o antigo.

## Níveis
Um teste pode provar uma regra, algumas partes juntas ou a jornada inteira. Quanto mais alto o nível, mais confiança e mais custo. Teste cada coisa no nível mais baixo em que o erro aparece. Como escolher: [[niveis_de_teste|Níveis de teste]].

## Dublês
Dublê é o que entra no lugar de uma parte real durante o teste. Use na borda do sistema: rede, relógio, pagamento. Com dublês demais, você testa a maquete e não o prédio. Os tipos e a escolha: [[dubles_de_teste|Dublês de teste]].

## Cobertura
Cobertura mostra o que **não** foi testado, e não diz se o resto foi bem testado. Use para achar buracos, e não como meta. Como ler o relatório: [[cobertura_de_teste|Cobertura de teste]].

## Teste instável
É o que ora passa, ora falha, sem mudança no código. As causas mais comuns são dado compartilhado entre testes, espera por tempo fixo, relógio e serviço externo. Isole o teste para não contaminar a suíte e corrija logo, porque quarentena sem prazo vira esquecimento.

## Além do básico
- **Por propriedade:** gera muitas entradas e confere uma regra que vale para todas.
- **Mutação:** altera o código de propósito e vê se algum teste reclama. Mede a força dos testes.
- **Fuzzing:** manda entrada malformada para achar falha de segurança ou de robustez.
- **Exploratório:** uma pessoa investiga com um objetivo e tempo fixo, e acha o que ninguém previu.
- **Em produção:** liberação gradual e observabilidade pegam o que nenhum teste previu, com proteção e volta rápida.

## Erros comuns
- Conferir só que uma função foi chamada, e não o que ela produziu.
- Testar o que o framework já garante e esquecer a regra de negócio.
- Repetir a conta do código dentro do teste: os dois erram juntos.
- Perseguir uma porcentagem de cobertura.

## Pratique
Escolha uma regra pequena, como "frete grátis acima de 200". Escreva os testes para 199,99, 200 e 200,01, e veja cada um falhar antes de passar. Depois troque `>` por `>=` no código. Se nenhum teste reclamar, falta um caso.

Próximo nível: [[escrever_testes|Como escrever testes]] e [[tec_tdd]].

Relacionado: [[security_testing|Testes de segurança]], [[sast_dast_sca|SAST, DAST e SCA]], [[incident_response|Resposta a incidentes]] e [[concorrencia_e_paralelismo|Concorrência e paralelismo]].
