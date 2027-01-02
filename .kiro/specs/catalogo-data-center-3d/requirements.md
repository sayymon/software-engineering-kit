# Requirements: catálogo como data center em 3D

Estado: ativa desde 2026-12-30. A visita em primeira pessoa foi aprovada pelo dono e publicada na 2.21.0, em 2027-01-01. Faltam a chamada do SEK AI Bot para as salas (3.1 a 3.2b), a medição num celular real, a trava de peso no build e o fechamento (fase 5).

## Ideia do dono

O catálogo ganha um ambiente 3D, feito com Three.js: um data center com salas e racks de servidores. O SEK Bot recebe a pessoa, pergunta o que ela procura e a leva até a sala certa. Cada sala tem um tema ligado às categorias:

- um coworking com devs;
- uma sala de livros com os conceitos;
- uma sala de aprendizagem com sites úteis;
- uma sala com robôs e chatbots para a parte de IA;
- uma sala só de servidores para as ferramentas;
- HDs para os bancos de dados;
- uma parte de redes e comunicação;
- uma parte de serviços de nuvem.

## Objetivo

Hoje o catálogo abre com uma lista de mais de 2.000 itens, sem pista de por onde começar. O data center dá um lugar a cada assunto: a pessoa entra, diz o que procura, vê o que existe por perto e chega à nota.

## Situação de partida (medida em 2026-12-30, no build local)

- **Catálogo:** 2.221 itens publicados. São 194 categorias em 16 grupos, e 189 delas têm pelo menos um item.
- **Tamanho das categorias:** de 1 item (Registro de schema) a 76 (Modelo fundacional).
- **SEK Bot:** já existe em todas as páginas como "SEK AI Bot" (spec `autoavaliacao-com-ia-local`). Conversa por botões e texto livre, responde só com itens do kit e funciona sem download.
- **Three.js:** já é dependência (0.187.0), usada na Home e no Ecossistema. O módulo pesa 145 kB com gzip.
- **Ecossistema 3D:** mostra as relações entre todas as entidades, em grafo. Não organiza o catálogo por assunto.
- **Conceitos não têm categoria:** padrões, algoritmos, técnicas e afins se distinguem pelo tipo. Por isso a sala deles é definida por tipo.

## Salas

Cada categoria com itens fica em uma única sala. A divisão abaixo foi conferida com o catálogo publicado: as 189 categorias têm sala. O mapa completo está no [design](design.md#mapa-das-salas).

| Sala | O que se vê | O que guarda | Categorias |
|---|---|---|---|
| Recepção | Balcão, SEK Bot e o mapa das salas | Entrada e busca | 0 |
| Coworking | Mesas, telas e devs trabalhando | Desenvolvimento, frameworks, bibliotecas e stacks | 31 |
| Biblioteca | Estantes de livros | Conceitos: padrões, antipadrões, técnicas, abordagens, algoritmos, estruturas de dados e licenças | por tipo |
| Aprendizagem | Sala de aula com telões | Sites úteis, repositórios e guias práticos | 17 |
| Laboratório de IA | Robôs e painéis de conversa | Agentes, modelos, benchmarks, RAG, MCP, skills e IA no dia a dia | 40 |
| Servidores | Corredor de racks | SaaS e plataformas de negócio | 19 |
| Armazenamento | Gavetas de HDs | Bancos, cache, dados analíticos, vetores e objetos | 22 |
| Redes e comunicação | Switches, cabos e antenas | Gateways, mensageria, CDN, DNS e comunicação de equipe | 10 |
| Nuvem | Plataforma suspensa com contêineres | Nuvem pública, PaaS, contêineres, infraestrutura como código e CI/CD | 10 |
| Segurança | Porta-forte e câmeras | Segurança, segredos, identidade e privacidade | 15 |
| Estúdio | Câmeras, mesa de som e telas | Criação de imagem, vídeo, áudio e 3D | 9 |
| Bancada | Celulares, notebooks e relógios | Aplicativos por dispositivo e dispositivos inteligentes | 16 |

Segurança (antes Cofre), Estúdio e Bancada não estavam na ideia original. O dono as aprovou (decisão 2) porque 40 categorias não cabiam nos temas citados.

## Requisitos

### 1. Entrada e navegação

- WHEN a pessoa abre o data center, THE página SHALL mostrar a recepção, com o SEK Bot e a vista das salas.
- THE pessoa SHALL chegar a uma sala por três caminhos: pelo bot, pela porta na cena ou pela lista de salas.
- THE percurso SHALL ter três níveis: recepção, sala e rack (ou estante). Cada nível SHALL ter o caminho de volta à vista.
- WHEN a pessoa escolhe um rack, THE página SHALL mostrar a categoria com a descrição e os itens dela.
- WHEN a pessoa escolhe um item, THE página SHALL mostrar o resumo e o link da nota.
- THE página SHALL oferecer "Ver na lista", que abre o catálogo atual já filtrado pela categoria ou pelo tipo.
- THE página do catálogo em lista SHALL NOT ter atalho próprio para o data center (decisão 8). O menu e os botões 3D levam a ele (decisão 10).
- THE câmera SHALL ir sozinha ao destino escolhido. A pessoa SHALL NOT precisar andar com teclas nem mirar para chegar a um item.

### 2. SEK Bot como guia

- THE data center SHALL usar o SEK AI Bot que já existe, com a mesma conversa e a mesma memória da aba. A conversa do balcão só procura lugares do data center e passa para o SEK AI Bot o que não achar (decisão 9).
- WHEN a página abre, THE bot SHALL aparecer na recepção como personagem 3D e perguntar o que a pessoa procura.
- THE bot SHALL oferecer sugestões como botões e aceitar texto livre. As portas do corredor e a lista levam às salas.
- WHEN a pessoa aceita uma sugestão, THE bot SHALL ir na frente pelo corredor até a sala, com um botão para pular a caminhada.
- THE pessoa SHALL poder pedir uma visita guiada, que passa por todas as salas e para quando ela quiser.
- WHEN o bot responde com um item do kit, THE resposta SHALL oferecer "Me leve até lá", além do link da nota.
- WHEN a pessoa aceita, THE câmera SHALL ir até o rack, com o item destacado.
- WHEN a resposta não tem lugar no data center (uma demanda ou uma jornada, por exemplo), THE bot SHALL oferecer só o link.
- THE pergunta do bot SHALL NOT roubar o foco nem impedir o uso das portas e da lista.
- THE regras de privacidade do bot SHALL continuar valendo: o texto da pessoa não sai do aparelho.

### 3. Salas e racks

- THE categoria com itens SHALL ficar em exatamente uma sala.
- WHEN uma categoria nova entra no conteúdo, THE sala SHALL vir do grupo dela, sem editar a cena.
- IF um grupo novo não tiver sala, THEN THE `npm run validate` SHALL falhar com o nome do grupo.
- THE rack de uma categoria SHALL guardar ferramentas, modelos, benchmarks e skills, com os produtos das tabelas que ainda não têm nota.
- THE conceito, o guia prático e a stack SHALL ficar na estante do tipo, mesmo quando têm categoria.
- THE empresa, o caso de uso, a funcionalidade, o mapa e a fonte SHALL NOT aparecer no data center.
- THE categoria sem itens SHALL NOT virar rack.
- THE quantidade de unidades do rack SHALL representar os itens da categoria. Categoria com mais de 40 itens SHALL ocupar mais de um rack.
- THE ordem dos racks e dos itens SHALL ser alfabética, sem destaque por popularidade nem selo.
- THE personagens (devs e robôs) SHALL ser genéricos, sem representar pessoa real.
- THE cena SHALL NOT usar logotipo de empresa. O nome do item aparece em texto.

### 4. Estado e link

- THE endereço SHALL guardar a sala, o rack e o item, para compartilhar e para o botão Voltar do navegador funcionar.
- WHEN o endereço traz um lugar que não existe mais, THE página SHALL abrir no nível anterior que existir e avisar.

### 5. Acessibilidade

- THE nome de sala, rack e item SHALL ser texto HTML, legível em qualquer escala e pelo leitor de tela.
- THE percurso inteiro SHALL funcionar só com teclado, com foco visível, e Esc SHALL voltar um nível.
- THE mudança de sala SHALL ser anunciada ao leitor de tela.
- WHEN a pessoa pede menos movimento, THE câmera SHALL trocar de lugar sem animação, e personagens e luzes SHALL ficar parados.
- THE cena SHALL ter um controle para pausar o que se move.
- THE cor SHALL NOT ser a única diferença entre salas.
- THE página SHALL passar no axe, nas regras WCAG 2.2 A e AA.

### 6. Sem 3D

- WHEN não há WebGL, ou a cena falha ao carregar, THE página SHALL mostrar as mesmas salas, categorias e itens em HTML, com o mesmo endereço.
- WHEN não há JavaScript, THE página SHALL listar as salas e as categorias com links.
- THE pessoa SHALL poder trocar entre a cena e a lista de salas a qualquer momento.

### 7. Peso e fluidez

- THE outras páginas do site SHALL NOT carregar a cena nem o Three.js por causa desta spec.
- THE JavaScript da página, com o Three.js, SHALL ter no máximo 200 kB com gzip.
- THE dados de cada sala SHALL ter no máximo 60 kB com gzip, e SHALL ser baixados só quando a pessoa abre um rack dela.
- THE cena SHALL ter no máximo 150 chamadas de desenho por quadro em qualquer sala.
- THE cena SHALL parar de desenhar quando nada muda e quando a aba está escondida.
- THE cena SHALL manter 30 quadros por segundo no celular, medido pelo dono num aparelho real. Hoje: não verificado.

### 8. Conteúdo e idioma

- THE textos novos SHALL existir em pt-BR e en.
- THE data center SHALL ler o conteúdo publicado e SHALL NOT copiar texto de nota.
- THE nome e a descrição das salas SHALL ser texto da interface, sem criar nota nem tipo novo.

## Decisões do dono (2026-12-30)

1. **A lista continua sendo a entrada do catálogo.** O data center fica em página própria. O link nos dois sentidos foi revisto pela decisão 8.
2. **As salas Cofre, Estúdio e Bancada entram.**
3. **Servidores guarda SaaS e plataformas de negócio.** Ferramentas de desenvolvimento, frameworks e bibliotecas ficam no Coworking.
4. **Câmera guiada,** com giro livre ao arrastar. A parte que dizia não haver primeira pessoa foi revista pela decisão 9.
5. **Visual em formas simples geradas por código,** sem modelos 3D prontos.
6. **A spec `catalogo-tela-inicial-por-grupos` continua,** com as mesmas salas no lugar dos 16 grupos.
7. **Os fluxos em 3D (`variantes-e-fluxos-3d`) vêm antes.** Esta spec começa depois deles, ao contrário da recomendação, que era fazer primeiro o protótipo do data center. Eles saíram na 2.19.0, no mesmo dia, e o dono liberou o protótipo.
8. **O catálogo em lista não tem atalho para o data center** (2026-12-31). A lista segue como o catálogo original, e o data center passa a ser a experiência em 3D. O "Ver na lista" do data center continua.

9. **O data center é uma visita em primeira pessoa** (2026-12-31). O dono viu a primeira cena, uma maquete vista de cima, e recusou: o bot parecia um boneco mal acabado e faltavam imersão e detalhe. Ele pediu uma recepção em que o SEK Bot pergunta o que a pessoa procura e sugere um lugar, corredores que levam às salas, animação guiada e cada sala bem construída com o seu tema, como leitores biométricos e telas de código no Cofre, e bancadas com notebooks, quadros e post-its no Coworking.

10. **O data center é a entrada do Catálogo** (2026-12-31). "Catálogo" no menu e os botões 3D da página inicial e do menu abrem o data center, que tem o link para a lista. A lista segue em `/catalog/`, com os filtros e os links que já existiam. A visão 3D do Ecossistema virou surpresa: abre na antena do SEK Bot e nas redes neurais das salas. Clicar no corpo do bot abre o SEK AI Bot. O contorno de luz em volta do que está sob o ponteiro saiu, porque atrapalhava a cena.

11. **O que fica atrás da pessoa** (2026-12-31). Na recepção, quem se vira vê a página inicial do site pelo avesso, com o texto espelhado, como se tivesse entrado por ela; um clique volta para lá. Em toda sala, a parede de trás tem a porta por onde a pessoa entrou, e um clique nela volta à recepção.

12. **Visita guiada, campainha e segurança** (2026-12-31). A visita guiada sai dos controles da cena e fica no painel do SEK AI Bot, ao lado de "Sobre mim", em qualquer página; durante a visita, a cena mostra "Parar a visita". A campainha do balcão pergunta se a pessoa quer a visita, que só começa com o sim. Com mais de três toques o SEK Bot fica vermelho de raiva e um robô segurança leva a pessoa para fora, pela página inicial. Pausa e tela cheia são ícones com nome acessível.

13. **Painel de saúde dos provedores** (2026-12-31). O painel da esquerda da recepção e o do fundo da Sala de Servidores abrem a mesma experiência: a pessoa caminha até a tela, que mostra a saúde dos provedores de nuvem e dos serviços do catálogo, no espírito do Downdetector, e as ferramentas de monitoramento do catálogo, com filtro. Os dados são os das páginas oficiais de status, lidos pelo navegador só quando o painel abre. Provedor que não permite a leitura, como a Azure, mostra o link oficial, sem estado estimado. O botão "Saúde dos provedores" abre o painel também na lista.

14. **Sala Segurança, caminhada mais calma e cartaz do código** (2026-12-31). A sala Cofre passa a se chamar Segurança; o id `cofre` continua nos endereços, para não quebrar links. A caminhada até a porta e a entrada na sala ficam quase duas vezes mais lentas. O cartaz "Leia o código" abre o repositório no GitHub em outra aba, com o convite para deixar uma estrela.
15. **Toque e enquadramento no celular** (2027-01-01). Na cena, a pinça aproxima e afasta (de 0,75 a 4 vezes), e o dedo olha para os lados, para cima e para baixo: a cena acompanha o dedo, como num mapa. Um dedo na cena não rola a página; a rolagem fica na conversa, no painel e fora do palco. Com o painel embaixo, a câmera se afasta até a estante caber inteira na parte livre, e o SEK Bot fica ao lado dela. O zoom volta a 1 a cada caminhada.

## O que o protótipo mostrou (2026-12-30)

Ele fica fora do repositório, em `private/prototipo-data-center/`. Tem a recepção, as 11 salas com móveis próprios, o bot, a lista e o painel do item, com dados reais.

| Medida | Resultado | Limite |
|---|---|---|
| Chamadas de desenho | até 12 | 150 |
| JavaScript, com gzip | 150 kB | 200 kB |
| Dados sem resumo, com gzip | 60 kB | 60 kB |
| Quadros por segundo (GeForce GT 730, 1280 x 800) | 60 | 30 no celular |
| Ações até um item pela lista | 3 (sala, rack, item) | sem limite definido |

O axe não achou violação na recepção, no bot, no painel do item e na versão sem WebGL. **Não medido:** quadros por segundo num celular real.

O protótipo mudou quatro pontos, e **o dono confirmou os quatro em 2026-12-30**:

1. **O rack só guarda ferramenta, modelo, benchmark e skill.** Com tudo o que cita a categoria, "Banco relacional" misturava produtos com guias, stacks e padrões. Conceitos vão para a Biblioteca, guias práticos para Aprendizagem e stacks para o Coworking, mesmo quando têm categoria.
2. **Os 1.095 produtos das tabelas (`content/data/tabela`) entram nos racks.** Sem eles, "Banco relacional" tinha 3 itens, sem MySQL, e 13 categorias ficavam sem rack. Eles não têm nota, então o painel abre o site oficial.
3. **Os itens são carregados por sala.** Num arquivo só, os dados chegavam ao limite de 60 kB. O limite passa a valer para cada sala.
4. **Empresas, casos de uso, funcionalidades, hubs e fontes ficam fora da cena.** Seguem na lista.

A busca atual do bot não basta para levar a um rack: "fila de mensagens" não trazia "Mensageria e streaming". O protótipo soma uma busca pelo nome e pelo texto dos racks. "Banco para vetores" só funciona com um apelido, porque a categoria "Vector store" não tem apelido em português.

## Fora do escopo

- Trocar ou remover o Ecossistema 3D.
- Som, realidade virtual e presença de outras pessoas na cena.
- Voz e modelo gerativo no bot.
- Demandas, jornadas e certificações como salas: elas têm áreas próprias, e o bot leva até elas por link.
- Empresas, casos de uso, funcionalidades e fontes como racks: seguem como filtros da lista.
- Mudar os grupos ou as categorias do conteúdo.

## Specs ligadas

- `autoavaliacao-com-ia-local`: o bot e as regras da conversa.
- `experiencia-ecossistema-3d` e `experiencia-home-imersiva`: Three.js no site e as medidas de desempenho.
- `variantes-e-fluxos-3d`: vem antes (decisão 7). Rótulo em HTML sobre a cena, câmera e carga só quando a pessoa pede são reaproveitados de lá.
- `catalogo-tela-inicial-por-grupos`: a entrada do catálogo em lista, com as mesmas salas (decisão 6).
- `acessibilidade-wcag`: regras de acessibilidade do site.
