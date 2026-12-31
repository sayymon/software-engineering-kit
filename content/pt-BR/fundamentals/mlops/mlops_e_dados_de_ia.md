---
id: mlops_e_dados_de_ia
tipo: abordagem
nome: MLOps e dados de IA
descricao: Levar modelo e dado de IA da experimentação à produção com versão, avaliação, monitoramento e retorno controlado.
exemplo: Um modelo aprovado em laboratório entra em sombra, é comparado com a versão atual e só recebe tráfego depois de métrica e guardrail estáveis.
quando_usar:
  - Ao colocar modelo, RAG ou agente em produção
  - Ao investigar queda de qualidade, custo ou deriva de dado
  - Ao definir avaliação, aprovação e retorno de versão
quando_evitar:
  - Como burocracia para protótipo descartável
  - Para prometer qualidade sem conjunto de avaliação e linha de base
status: rascunho
fonte_ids:
  - huyen_ml
  - ml_debt
fontes:
  - id: huyen_ml
    tipo: livro
    titulo: Designing Machine Learning Systems
    link: https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: ml_debt
    tipo: artigo
    titulo: Hidden Technical Debt in Machine Learning Systems
    link: https://papers.nips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - ia
  - mlops
---
# MLOps e dados de IA
Modelo é uma parte do sistema. Dado, avaliação, serving, custo e feedback decidem se ele continua bom. MLOps é o conjunto de práticas que torna essa mudança observável e reversível.

## Ciclo
1. Problema e métrica de sucesso, com linha de base.
2. Dado: origem, qualidade, rótulo, privacidade e recorte.
3. Treino ou configuração reproduzível, com versão de dado e código.
4. Avaliação offline com conjunto representativo e casos difíceis.
5. Implantação gradual, com sombra, canário e rollback.
6. Monitoramento de qualidade, deriva, custo e segurança.
7. Retreino ou ajuste com critério, não por calendário cego.

## Dados
- Qualidade do dado limita a qualidade do modelo.
- Vazamento de dado de teste infla resultado.
- Recorte de treino pode excluir grupo e criar viés.
- Dado pessoal exige base legal, minimização e retenção.
- Linhagem e contrato tornam a origem rastreável.
- Mudança de distribuição é sinal para revisar o modelo.

## Modelo e avaliação
- Versione modelo, prompt, configuração e dependência.
- Avaliação precisa de métrica, conjunto e critério de aprovação.
- Compare com linha de base simples antes de comemorar.
- [[llm_as_judge|LLM as judge]] ajuda, mas precisa de calibração humana.
- Guardrail mede o que não pode piorar, não só a média.
- Avaliação offline não substitui observação em produção.

## Serving
- Batch, online e streaming têm custo e latência diferentes.
- [[model_cascade|Model cascade]] usa modelo caro só quando necessário.
- [[semantic_caching|Cache semântico]] reduz custo e repetição.
- Fallback e degradação mantêm o produto de pé.
- [[human_in_the_loop|Human in the loop]] entra quando o erro custa caro.
- Custo por requisição e por resultado faz parte do SLO.

## Operação e governança
- Monitorar entrada, saída, latência, erro, custo e feedback.
- Deriva de dado e de comportamento pede investigação, não retreino automático.
- [[guardrails_llm|Guardrails]] e [[rag|RAG]] mudam o risco e precisam de teste.
- Aprovação, auditoria e explicação dependem do risco e da regulação aplicável.
- Incidente de modelo tem runbook, contenção e comunicação.
- Desligar modelo e voltar versão anterior é parte do plano.

## Sinais de alerta
- Modelo em produção sem versão e sem avaliação.
- Métrica offline boa e produto pior.
- Dado de treino sem dono e sem linhagem.
- Custo por requisição sem visibilidade.
- Retreino automático sem guardrail.
- Feedback do usuário descartado.

Relacionado: [[teoria_de_testes|Teoria de testes]], [[consistencia_e_consenso|Consistência e consenso]] e [[plataforma_e_devex|Plataforma e experiência de desenvolvimento]].
