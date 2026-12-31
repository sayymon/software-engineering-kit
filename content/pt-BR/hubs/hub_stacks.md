---
id: hub_stacks
tipo: hub
nome: Mapa de Stacks de Engenharia
tags:
  - conhecimento
  - stacks
  - mapa
  - engenharia
camada: stacks
ordem: 5
---
# Mapa de Stacks de Engenharia
## Informações
- **Tipo:** Tecnológico
- **Área:** Engenharia de Software
- **Relevância Atual:** Sim
## Descrição
Hub das stacks do kit. Uma stack é um arquétipo agnóstico: um conjunto de slots (categorias do catálogo com as 3 faixas), as condições para adotá-lo em 7 eixos, um checklist de setup por domínio, os padrões que aplica e os casos de uso que atende. Instâncias de mercado (por exemplo uma sigla conhecida) aparecem dentro do arquétipo e só com fonte oficial. Cada stack é uma nota `tipo: Stack` (modelo Template-Stack), e o contrato de campos está em `docs/arquitetura/contrato-de-conteudo.md`. Ferramentas ficam em [[hub_tools|Mapa de Ferramentas de Engenharia]] e [[hub_ai_tools|Mapa de Ferramentas de IA]], e os padrões em [[hub_patterns|Mapa de Padrões de Engenharia]].
## Stacks
- [[servico_rust_alto_desempenho|Serviço Rust de alto desempenho]]: API de alto desempenho em Rust com framework de rotas sobre runtime assíncrono, acesso a dados assíncrono e binário único de implantação.
- [[entrega_continua_gitops|Entrega contínua com GitOps]]: o repositório guarda o estado de cada ambiente, e um controlador aplica e corrige sozinho.
- [[monolito_jvm_corporativo|Monólito JVM corporativo]]: Monólito transacional em Java com Spring Boot, Hibernate, JUnit 5 e Maven, para domínios corporativos com regras ricas e integrações legadas.
## Relacionamentos
- **Mapas:** [[hub_tools|Mapa de Ferramentas de Engenharia]], [[hub_ai_tools|Mapa de Ferramentas de IA]], [[hub_patterns|Mapa de Padrões de Engenharia]]
- **Área:** Engenharia de Software
- **Guias práticos:** [[hub_guides|Mapa de Guias Práticos]]
