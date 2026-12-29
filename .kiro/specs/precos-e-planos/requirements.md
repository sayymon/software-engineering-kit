# Requirements Document

## Introduction

Hoje o preço de uma ferramenta é um número (`precoUSD`) e uma lista de formas de contratação. Isso não descreve produtos com várias ofertas. Exemplo verificado em 2026-11-28 nas páginas oficiais: o agente OpenCode é gratuito (MIT), e à parte existem o Go, por assinatura (US$ 10, US$ 40 e US$ 20 por pessoa), e o Console, cobrado por uso com créditos. No SonarQube há plano gratuito, Team a partir de US$ 34 por mês por linhas de código, e edições anuais sem preço público na mesma página.

O preço também envelhece sem aviso: a nota guarda uma data de verificação, e nada acusa quando ela fica velha.

Estado: superada em 2026-12-29 por `precos-refinados` e `precos-automatizados`, que entregaram os planos por produto e o relatório de frescor. O que falta segue em `precos-revisao-dos-mecanismos`.

## Requirements

### Requirement 1: Planos
**User Story:** Como quem compara ferramentas, quero ver as ofertas e como cada uma cobra.
1. THE nota de ferramenta SHALL aceitar uma lista `planos`, cada um com nome, forma de cobrança (gratuito, assinatura, por usuário, por uso, sob consulta), valor, moeda, unidade (por mês, por pessoa, por milhão de tokens, por mil linhas), período de faturamento, limites principais, fonte e data de verificação.
2. IF um valor não estiver na fonte oficial THEN o plano SHALL registrar "não verificado", nunca zero.
3. THE produto cobrado à parte do principal (por exemplo, um gateway ou assinatura de modelos) SHALL ser um plano identificado como adicional.
4. THE `precoUSD` SHALL ser o menor preço pago do plano principal, ou zero quando há plano gratuito, e SHALL ser conferido contra `planos`.

### Requirement 2: Atualidade
**User Story:** Como leitor, quero saber se o preço ainda vale.
1. THE cada plano SHALL ter data de verificação e prazo de revisão, com padrão por forma de cobrança (preço por uso vence antes de assinatura).
2. WHEN o prazo vencer THE página e o card SHALL marcar o preço como "a confirmar", com a data da última verificação.
3. THE `npm run validate` SHALL avisar sobre preços vencidos sem falhar o build.
4. THE um relatório SHALL listar os vencidos, do mais antigo ao mais novo, com o link da fonte.
5. THE verificação automática, se houver, SHALL apenas propor mudanças para revisão humana, nunca publicar preço sozinha.

### Requirement 3: Exibição
1. THE catálogo SHALL mostrar o preço de entrada e a forma de cobrança, e o modal a lista de planos.
2. THE filtros de preço e contratação SHALL continuar derivados dos planos.

## Perguntas em aberto

- Modelos (`precoEntradaUSD`, `precoSaidaUSD`) entram no mesmo formato?
- Quais prazos de revisão por forma de cobrança?
- A verificação periódica roda em CI agendado ou manualmente?
