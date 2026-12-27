# Design: passos e gates por contexto

A forma final está em "O que mudou na implementação" do `requirements.md`. O avaliador das condições é `lib/flows/contexto.ts`: uma resposta que falta nunca dispensa um passo.

## Regra no passo (decisão 2)

```yaml
- id: feat_rev_g1
  tipo: bifurcacao
  rotulo: Revisão de arquitetura aprovada?
  dispensavel_quando:
    - quando: { todos: [{ var: porte, em: [freelance, startup] }, { var: complexidade, igual: baixa }] }
      motivo: Mudança pequena, com uma pessoa ou um time pequeno que já conhece o sistema.
      risco: Decisão de arquitetura sem segunda opinião; acoplamento difícil de desfazer depois.
      recomendacao: Registrar a decisão num ADR curto e pedir revisão assíncrona se tocar em dados ou integração.
      fontes: [tec_adrs]
```

## Caminho resultante

- O build resolve as regras para cada contexto, e o caminho continua ligado: o gate dispensado passa direto para a saída "sim".
- O site e a `guide_demand` mostram uma seção "Filtrado pelo seu contexto": passo, motivo, risco, recomendação e fonte.
- O diagrama mostra o gate com estilo de dispensado.

## Validação

- **Gate marcado como indispensável:** o `validate` falha se esse gate tiver `dispensavel_quando`.
- **Gate de segurança, privacidade, dados pessoais, obrigação legal ou mudança irreversível:** o `validate` avisa quando o gate parece desses domínios pelo papel aprovador (Segurança, DPO, jurídico) e não está marcado.
- **Regra incompleta:** cada regra precisa de motivo, risco, recomendação e fonte.

## Testes

- Para cada demanda coberta, dois contextos opostos.
  - O teste confere os passos que saem, os que ficam e a seção de filtrados.
  - O teste confere que o caminho continua do início ao fim.
