---
id: plataforma_e_devex
tipo: abordagem
nome: Plataforma e experiência de desenvolvimento
descricao: Como produtos internos, caminhos padrão e automação reduzem o atrito de quem entrega software, sem virar um novo gate burocrático.
exemplo: Um time novo cria serviço, pipeline, observabilidade e ambiente de teste por um caminho padrão em horas, em vez de abrir cinco tickets e descobrir o processo por tentativa.
quando_usar:
  - Quando o tempo de onboarding, a fila de infraestrutura ou o retrabalho de entrega crescem.
  - Quando cada time resolve build, deploy, observabilidade e segurança de um jeito diferente.
  - Ao decidir o que automatizar, padronizar ou deixar sob autonomia do time.
quando_evitar:
  - Como desculpa para centralizar toda decisão e criar dependência de um time.
  - Antes de entender a jornada real de quem desenvolve e os gargalos que mais doem.
status: publicado
fonte_ids:
  - team_topologies
  - dora_plataforma
  - dora_metricas
fontes:
  - id: dora_plataforma
    tipo: artigo
    titulo: "Capabilities: Platform engineering (DORA)"
    link: https://dora.dev/capabilities/platform-engineering/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: dora_metricas
    tipo: artigo
    titulo: "DORA's software delivery performance metrics"
    link: https://dora.dev/guides/dora-metrics/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - plataforma
  - entrega
---
# Plataforma e experiência de desenvolvimento

## A ideia
Uma cozinha de restaurante já tem fogão, facas e ingredientes no lugar. Quem cozinha só cozinha. Plataforma é essa cozinha para **quem faz software**.

```mermaid
flowchart TD
  T["Time precisa de um serviço novo"]:::base --> S{"Existe um caminho pronto?"}:::foco
  S -- "não" --> F["Cinco pedidos, cinco filas"]:::ruim
  S -- "sim" --> P["Cria sozinho, em horas, já seguro"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O caminho pronto precisa ser **o mais fácil**, e não o obrigatório. Experiência de desenvolvimento é o que a pessoa sente nesse percurso.

## Plataforma como produto
- Usuário: o time que entrega software, não a área de infraestrutura.
- Jornada: do primeiro commit ao incidente em produção.
- Caminho padrão: o jeito mais fácil de fazer certo, com segurança e observabilidade embutidas.
- Autoatendimento: o time resolve sem abrir ticket e sem esperar fila.
- Documentação e suporte fazem parte do produto, não são extras.
- Métrica: adoção, tempo de onboarding, retrabalho, lead time, falha e satisfação.

## Caminho padrão
- Template de serviço com build, teste, análise, empacotamento, deploy e alerta.
- Configuração segura por padrão; sair do padrão exige justificativa e dono.
- Guardrails em vez de aprovação manual para o que já é seguro.
- Catálogo com dono, versão, ciclo de vida e custo de cada serviço.
- Documentação viva, próxima do código e testada no fluxo real.

## Experiência de desenvolvimento
- Fluxo: quanto tempo leva para ir da ideia ao feedback em produção.
- Feedback: quão rápido o erro aparece e quão claro ele é.
- Carga cognitiva: quantos sistemas, conceitos e passos a pessoa precisa segurar para entregar.
- Autonomia com responsabilidade: o time decide o como, a plataforma garante o mínimo.
- Atrito escondido: fila, ticket, permissão, ambiente quebrado e processo manual.

## Métricas de entrega
- Tempo de mudança: do commit à produção.
- Frequência de entrega: quantas vezes o time publica.
- Taxa de falha: quantas entregas exigem correção imediata.
- Tempo de recuperação: quanto tempo para se recuperar de uma entrega que falhou.
- Taxa de retrabalho: quantas entregas não planejadas vieram de um incidente.
- Custo por serviço e por time, com visibilidade para quem decide.
- Meça tendência e gargalo, não vaidade; compare o time com ele mesmo.

## Organização
- Topologia de time: time de fluxo, time de plataforma, time de habilitação e time de subsistema complexo.
- Lei de Conway: a arquitetura tende a copiar a comunicação da organização.
- Plataforma pequena e próxima do usuário funciona melhor que comitê distante.
- Habilitação ensina e transfere; não vira dependência permanente.
- Dono claro para cada serviço e cada capacidade da plataforma.

## Anti-padrões
- Plataforma como portal de aprovação.
- Catálogo sem dono, sem versão e sem ciclo de vida.
- Template que ninguém usa porque o caminho manual é mais rápido.
- Automação que esconde o erro e dificulta o diagnóstico.
- Padronização que ignora o caso legítimo e empurra o time para a sombra.
- Métrica de adoção sem métrica de resultado.

## Como começar
1. Mapeie a jornada real e meça onde o tempo se perde.
2. Escolha um gargalo de alto impacto e resolva de ponta a ponta.
3. Transforme a solução em caminho padrão, com documentação e suporte.
4. Meça adoção e resultado, e revise com quem usa.
5. Expanda por demanda, não por catálogo de desejos.

## Para quem já tem experiência
- Comece pela menor plataforma que serve: um caminho, para o trabalho mais comum.
- A pesquisa da DORA registra que plataforma mal cuidada pode **reduzir** a velocidade e a estabilidade. Meça antes e depois.
- Independência é o teste: quantas vezes o time precisou chamar alguém para concluir?
- Deixe uma saída para o caso diferente, com dono e custo claros.
- Converse com quem **não** usa a plataforma. Eles sabem o que falta.

## Próximo passo
Ainda sem entrega automática? Comece pelo guia [[configurar_ci_cd|Configurar CI/CD]].

Relacionado: [[monolito_modular|Monolito modular]], [[microservices|Microsserviços]], [[api_gateway|API gateway]], [[service_mesh|Service mesh]] e [[strangler_fig|Strangler fig]].
