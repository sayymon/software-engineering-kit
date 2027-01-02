# Design: temas de Fundamentos

## Decisões

1. **O tema é dado, e não pasta.** O mapa vive em `content/data/temas-fundamentos.json`, com nome e frase nos dois idiomas. Mover pastas quebraria endereços, e o mesmo padrão pertence a temas diferentes conforme a família.
2. **Como um item entra num grupo.** O grupo lista `ids` e `seletores` (`pasta`, com `subfamilia`, `familia`, `area` ou `tag` opcionais). O id ganha do seletor. Técnicas entram só por id: assim, técnica nova obriga alguém a escolher o tema.
3. **Um item, um grupo.** Facilita achar e contar. Ligações entre temas ficam nos links das notas.
4. **Cálculo puro** em `lib/catalog/temas.ts` (`distribuirPorTema`), usado pelo site e pelo check `temas`.
5. **Rotas novas** em `fundamentals/temas/<id>`. As seções antigas continuam, com um link para o tema.
6. **Contagem no singular:** `count.item` para um item.

## Os temas

| Tema | O que junta |
|---|---|
| Como o trabalho acontece | Processo, produto, métodos, planejamento, aprendizado |
| Projetar software | Princípios, requisitos, domínio, padrões clássicos, antipadrões, decisões |
| Escrever e testar código | Qualidade, controle de versão, testes, investigação de defeitos, engenharia reversa |
| Computação e algoritmos | Complexidade, concorrência, estruturas de dados, algoritmos |
| Dados e armazenamento | Modelagem, bancos, motores, qualidade e privacidade |
| Arquitetura e sistemas distribuídos | Estilos, redes, integração, mensageria, consistência, resiliência, isolamento de clientes |
| Entregar e operar | Plataforma, liberação de versão, confiabilidade, observabilidade, incidentes, custo |
| Segurança | Conceitos, acesso, defesas, testes, vulnerabilidades, ataques, malware |
| Inteligência artificial | Uso de modelos, busca com contexto, agentes, qualidade, custo, operação |
| Interface e acessibilidade | Acessibilidade e pesquisa com pessoas |
| Licenças | Licenças de código e de conteúdo |

## Notas novas (etapa 3)

A lista é o ponto de partida. Antes de escrever, cada item é conferido com as notas vizinhas (Requirement 5.2).

| Tema | Notas |
|---|---|
| Projetar software | Acoplamento e coesão, modularidade, tratamento de erros, refatoração, dívida técnica, design de API |
| Escrever e testar código | Níveis de teste, dublês de teste, cobertura de teste; e o grupo Fundamentos de programação: a arte de codar, lógica, variáveis e tipos, operadores, decisões e repetições, funções, do código à máquina, tipos de linguagem, linguagens do navegador e programação embarcada |
| Computação e algoritmos | Condição de corrida, deadlock, modelos de execução, programação assíncrona, processo e memória, máquina virtual e contêiner |
| Dados e armazenamento | Bloco, arquivo e objeto; backup; replicação; linha e coluna; isolamento de transações; índices; tipos de banco |
| Arquitetura e sistemas distribuídos | DNS, TLS, balanceamento e CDN, single-tenancy, como escolher o isolamento de clientes |
| Entregar e operar | Observabilidade |
| Inteligência artificial | Como funciona um modelo de linguagem, embeddings, avaliação e deriva |
| Interface e acessibilidade | Princípios de acessibilidade, teclado e foco, leitor de tela, contraste e cor, internacionalização |

## Repetições (etapa 2)

As quatro técnicas repetidas passam a abrir a nota do conceito, do mesmo jeito que RBAC e Circuit breaker já fazem hoje.
