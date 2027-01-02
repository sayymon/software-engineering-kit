# Implementation Plan

Os fluxos em 3D (decisão 7) saíram na 2.19.0, e o dono liberou o protótipo em 2026-12-30.

Cada fase termina com algo que o dono pode abrir e avaliar. A fase 2 só começa depois da aprovação do protótipo.

## Tasks

### Fase 0: decisões e protótipo

- [x] 0.1 Levar as decisões 1 a 7 ao dono e registrar as respostas em `requirements.md` (2026-12-30). _Decisões 1 a 7_
- [x] 0.1b Rever o design com o que os fluxos em 3D entregaram: câmera, rótulos e medidas no celular. _Decisão 7_
- [x] 0.2 Protótipo descartável, fora de `site/`: recepção, sala de Armazenamento e o caminho do bot até um rack, com dados reais. Saiu com as 11 salas (2026-12-30). _Requirements 1, 2, 3_
- [ ] 0.3 Medir no protótipo as chamadas de desenho, os quadros por segundo num celular real e quantas ações levam até um item. O dono decide se segue. O dono decidiu seguir em 2026-12-30. Falta medir no celular real; o resto está em `requirements.md`. _Requirement 7_

- [x] 0.4 Levar ao dono os quatro pontos que o protótipo mudou e ajustar os requisitos 3 e 7. _Requirements 3, 7_

### Fase 1: salas sem 3D

Já é útil sozinha: a página funciona sem WebGL.

- [x] 1.1 `salas.ts` com o mapa, as exceções e `lugarDoItem`, com testes. A `catalogo-tela-inicial-por-grupos` usa o mesmo mapa: quem começar primeiro faz esta tarefa. _Requirement 3, decisão 6_
- [x] 1.2 Check no `npm run validate`: grupo sem sala e exceção para categoria que não existe. _Requirement 3_
- [x] 1.3 `payload.ts` e `api/datacenter/<sala>.json`, com esquema e teste do limite de 60 kB por sala. _Requirements 7, 8_
- [x] 1.4 Página `datacenter.astro` com a lista de salas em HTML, textos em pt-BR e en, e links de ida e volta com o catálogo. _Requirements 1, 6, 8_
- [x] 1.5 `estado.ts`: endereço, histórico e aviso de lugar que não existe mais. _Requirement 4_
- [x] 1.6 Painel do rack e do item, com "Ver na lista". _Requirement 1_

### Fase 2: a cena

- [x] 2.1 `planta.ts`: posição de salas, racks e unidades, com teste de sobreposição. _Requirement 3_
- [x] 2.2 `renderer.ts` e `renderer-3d.ts`: recepção, esqueleto de sala, racks em instâncias, câmera e limpeza da memória. _Requirements 1, 3, 7_
- [x] 2.3 Rótulos em HTML, teclado, anúncio ao leitor de tela, pausa e menos movimento. _Requirement 5_
- [x] 2.4 Primeiras salas completas: Armazenamento, Biblioteca e Coworking. _Requirement 3_
- [x] 2.5 Troca entre cena e lista, falta de WebGL e falha de carga. _Requirement 6_
- [x] 2.6 Refazer a cena em primeira pessoa: saguão, corredor, portas, caminhada guiada e visita guiada (2026-12-31). _Decisão 9_
- [x] 2.7 Balcão: conversa com o SEK Bot, procura por racks e itens e sugestões. _Decisão 9, Requirement 2_

### Fase 3: o SEK Bot na cena

- [ ] 3.1 Página `datacenter` em `pagina.ts`, com saudação e salas como botões. _Requirement 2_
- [ ] 3.2 "Me leve até lá" nos cartões e o evento `guia:levar`. _Requirement 2_
- [ ] 3.2b No painel do SEK AI Bot (no balcão já está feito): busca do bot por nome e texto do rack, e apelidos em português nas categorias que só têm nome em inglês. _Requirement 2_
- [x] 3.3 Personagem 3D e a pergunta no balcão. _Requirement 2_

### Fase 4: as demais salas

- [x] 4.1 Laboratório de IA, com as cinco alas. _Requirement 3_
- [x] 4.2 Aprendizagem, Servidores, Redes e Nuvem. _Requirement 3_
- [x] 4.3 Cofre, Estúdio e Bancada (decisão 2). _Requirement 3_
- [x] 4.4 Entrada do Catálogo e dos botões 3D, conversa pelo clique no bot e passagens para o Ecossistema. _Decisão 10_
- [x] 4.5 Página inicial pelo avesso na recepção e porta de saída em todas as salas. _Decisão 11_
- [x] 4.6 Visita guiada no SEK AI Bot e na campainha, robô segurança e controles em ícones. _Decisão 12_
- [x] 4.7 Painel de saúde dos provedores na recepção, na Sala de Servidores e na lista. _Decisão 13_
- [x] 4.8 Sala Segurança, caminhada mais calma e cartaz que leva ao repositório. _Decisão 14_
- [x] 4.9 Pinça, olhar vertical com o dedo e enquadramento da estante e do SEK Bot no celular. _Decisão 15_

### Fase 5: fechamento

- [ ] 5.1 Testes de navegador e axe, na área `experience`. _Requirements 1 a 6_
- [ ] 5.2 Níveis de qualidade e trava de peso no build. _Requirement 7_
- [ ] 5.3 O dono mede num celular real. Registrar em `docs/registros/reviews/`. _Requirement 7_
- [ ] 5.4 Atualizar `docs/produto/mapa-do-site.md`, `docs/arquitetura/visao-geral.md` e o índice das specs. _Requirement 8_
