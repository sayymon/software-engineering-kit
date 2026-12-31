# PRD: Software Engineering Kit

"Software Engineering Kit" é o nome do produto (D22, decidido em 2026-12-05). O repositório e os identificadores técnicos usam `software-engineering-kit` desde 2026-12-09 (spec `renomeacao-software-engineering-kit`).

Este documento define o problema, o objetivo, as métricas e o escopo do kit. A visão de produto e os princípios de experiência ficam em `.kiro/steering/product.md`. Cada entrega detalha seus requisitos em `.kiro/specs/<nome>/`.

## Problema do usuário

Engenheiros de software trabalham hoje cercados de ferramentas, metodologias e técnicas em quantidade crescente. Esse volume deixa o cenário difuso: falta clareza sobre o que fazer e o que usar para aplicar engenharia de fato e garantir qualidade, escalabilidade e performance.

A dúvida vale também para os demais envolvidos no ciclo de engenharia. Cada papel precisa saber o que deve e o que pode fazer em cada etapa. Perguntas-chave, fundamentos e conceitos também ficam espalhados e sem ordem de leitura.

## Personas e papéis

Persona e papel são conceitos diferentes. A persona é quem usa o kit. O papel é a função que a pessoa exerce dentro de uma demanda, e uma mesma pessoa exerce vários papéis ao longo do ciclo.

- **Persona primária:** engenheiro de software (D1, decidido em 2026-12-05). Pessoas que constroem com IA (vibe coders) vêm depois, como caminho natural até "vibe engineer".
- **Personas secundárias:** QA, PM, gerente de engenharia, tech lead e demais participantes do ciclo.
- **Papéis:** definidos em `content/guide/catalogos/papeis.yaml` (chave `papeis`) e compartilhados entre as personas. Os fluxos, o RACI e os ritos apontam para esses papéis, e o kit nunca os duplica.

## Objetivo

Prover um kit navegável e interativo que guia o engenheiro em todos os tipos de demanda. Para cada demanda, o kit mostra:

- as ferramentas e técnicas a considerar;
- as perguntas-chave que precisam ser respondidas;
- quem faz o quê em cada etapa.

## Estratégia de sustentabilidade e monetização futura

O núcleo do kit permanece aberto, bilíngue, utilizável offline e sem exigir conta. A receita futura financia a manutenção e a evolução do conteúdo, sem vender uma cópia do catálogo público nem condicionar o acesso ao conhecimento essencial.

A evolução comercial segue a evidência de uso e começa por ofertas que adicionam execução, contexto e suporte:

- **Parcerias e afiliação editorial:** links de afiliação para ferramentas SaaS e outras ferramentas podem existir quando forem úteis à decisão. Cada vínculo comercial deve ser identificado de forma visível, trazer fonte e data de verificação, e jamais alterar a recomendação, a ordem ou os critérios editoriais do catálogo.
- **Publicidade preservando a experiência:** publicidade só entra depois de validar que financia valor real ao leitor. Ela fica fora do fluxo de leitura, de diagramas, de busca e de decisões. O site não usa intersticiais, reprodução automática, bloqueio de conteúdo, dark patterns ou rastreamento desnecessário. O formato, a frequência, a segmentação e os limites de desempenho exigem uma decisão documentada e métricas de impacto antes de adoção.
- **Ofertas educacionais e de distribuição:** cursos, templates, workshops, cohorts e outros infoprodutos podem ser vendidos em plataformas adequadas, incluindo marketplaces de infoprodutos. YouTube e outros canais servem para ensinar, demonstrar casos de uso e levar pessoas ao kit e às ofertas, sem transformar o conteúdo editorial em publicidade disfarçada.
- **Ofertas para times:** diagnóstico, adaptação de fluxos, playbooks executáveis, templates e agentes especializados podem transformar o conhecimento aberto em implementação assistida para equipes.
- **Módulo pago para equipes, posterior:** uma oferta privada pode acompanhar projetos e demandas dentro de ferramentas de trabalho, como Jira, e em clientes de IA, como Claude e ChatGPT. Ela pode expor o conhecimento por MCP, registrar evidências e artefatos, orientar fluxos e medir adoção. A forma de distribuição, os marketplaces disponíveis e as regras de monetização dependem das políticas vigentes de cada plataforma e serão avaliadas antes de qualquer compromisso comercial.

A hipótese principal é serviço e produto para times primeiro, seguido de software quando padrões pagos se repetirem. Publicidade e afiliação são receitas complementares e nunca orientam o modelo de domínio, a navegação ou a escolha de ferramenta.

## Métricas de sucesso

### Utilidade e alcance

- Estrelas no GitHub.
- Comentários nos posts de divulgação.
- Cobertura do catálogo: ferramentas, conceitos e técnicas registrados.
- Qualidade do kit quando aplicado em diferentes tipos de projeto.

### Validação de sustentabilidade

- Pessoas que retornam ao kit para decidir ou executar trabalho real.
- Cliques qualificados em parcerias identificadas, sem queda em confiança, desempenho ou sucesso de navegação.
- Conversas, diagnósticos e implementações contratadas por times.
- Receita recorrente e renovação de ofertas para equipes.
- Padrões de dor repetidos que justifiquem transformar serviço em módulo pago.

### Como medir a qualidade (pós-entrega)

Projetos, features e bugs emulados percorrem os fluxos para verificar se o fluxo se sustenta, quais artefatos ele gera e onde há lacunas. Essa medição chega junto com o agente que executa os fluxos, em uma entrega posterior. Até lá, a qualidade é acompanhada pelas issues com o rótulo `lacuna`.

A métrica primária de utilidade para o mantenedor (lacunas abertas por mês) continua em `product.md`.

## Escopo

Entra agora uma tool no servidor MCP que só lê o conteúdo e guia as demandas pelos fluxos (D13, decidido em 2026-12-05). O servidor MCP com escrita, evidências e acompanhamento de projetos continua abaixo, no fora do escopo.

Entra também a distribuição gratuita do kit como plugin para agentes de código (decidido em 2026-12-26, spec `plugin-para-agentes`): skills que orientam o agente da própria pessoa a esclarecer e conduzir uma demanda, com o conteúdo vindo do servidor MCP local ou, onde ele não roda, do `llms.txt`, publicadas em marketplace próprio e nos diretórios das plataformas. O limite do D13 continua: o agente é da pessoa, que confirma o que é gravado no projeto dela e decide os gates. O plugin não aprova, não publica, não escreve em sistema externo e não exige conta do kit.

Site visual, navegável, interativo e imersivo, com:

- fluxos de demanda (tarefas, subtarefas, gateways, papéis e ritos);
- catálogo de ferramentas, técnicas, artefatos e papéis;
- fundamentos, jornadas e competências.

## Artefatos de documentação

- PRD: este arquivo.
- Arquitetura: `docs/arquitetura/visao-geral.md`, com diagramas C4 (contexto, contêineres e componentes).
- Modelo de domínio: `docs/arquitetura/modelo-de-dominio.md`, com contextos delimitados, linguagem ubíqua e diagramas de classes.
- Estrutura do site: `docs/produto/mapa-do-site.md`, com mapa de navegação e relação entre entidades e páginas.
- Casos de uso e funcionalidades: `docs/produto/casos-de-uso.md`.
- Decisões: ADRs em `docs/arquitetura/adr/`.

## Fora do escopo por enquanto

- Um agente que executa o guia (D13, decidido em 2026-12-05: segue fora, como produto futuro), um módulo pago para equipes, agentes que acompanham projetos, integrações com Jira e ofertas pagas em clientes ou marketplaces de IA. Essas capacidades dependem de evidência de uso, definição de permissões, segurança, privacidade, contratos de plataforma e uma entrega futura própria. O conteúdo já nasce estruturado para que agentes possam consumi-lo.
- Contas de usuário, progresso salvo, cobrança, dados privados e backend. O site público continua estático até uma necessidade concreta de colaboração, personalização ou integração justificar esses componentes.
- Publicidade ou afiliação sem uma política editorial, identificação explícita, critérios de qualidade e métricas que comprovem que a experiência do leitor permanece protegida.
