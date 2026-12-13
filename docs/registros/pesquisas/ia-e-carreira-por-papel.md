# Fontes primárias: IA e trabalho em software (leitura em 2026-12-08)

Base da spec `ia-e-carreira-por-papel`. Primeiro passe, feito por leitura automatizada das páginas; conferir cada número na fonte antes de publicar.

## Fontes de 2026 (segundo passe, 2026-12-08)

O dono pediu fontes mais atuais. Estas vêm antes das do primeiro passe.

### Medido
| Fonte | Recorte e método | O que diz |
|---|---|---|
| Brynjolfsson, Chandar e Chen, "Canaries in the Coal Mine?" (agosto de 2026) https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf | EUA, folha de pagamento da ADP até junho de 2026 | Sem deslocamento amplo na economia. Jovens de 22 a 25 anos em ocupações expostas estão 19% abaixo do esperado frente a pares menos expostos, sobretudo por menos contratação; experientes sem diferença comparável. Queda concentrada onde o uso substitui tarefas. Os autores chamam de indício descritivo, não causal |
| Daniel Duque, FGV IBRE (2026-04-27) https://blogdoibre.fgv.br/posts/inteligencia-artificial-generativa-e-mercado-de-trabalho-no-brasil-evidencias-iniciais-sobre | **Brasil**, PNAD Contínua 2022T1 a 2025T2, diferenças em diferenças | Entre 18 e 29 anos, queda relativa de ocupação e renda nos perfis mais expostos; 30 a 59 anos sem efeito robusto na maior parte do período. Artigo de blog de pesquisador |
| ILO, "The impact of GenAI on jobs, productivity and work organization" (maio de 2026) https://www.ilo.org/sites/default/files/2026-06/Research%20Brief_The%20impact%20of%20GenAi%20on%20jobs%20and%20work%20organization%20a%20review%20of%20empirical%20evidence.pdf | Revisão de experimentos, dados de empresas e pesquisas representativas de sete países | Ganhos de produtividade reais, porém desiguais; deslocamento em larga escala ainda limitado; risco de perda de oportunidades para jovens. Entre desenvolvedores, os estudos divergem sobre quem ganha mais, iniciantes ou experientes |
| Stack Overflow Developer Survey (2026-10-06) https://stackoverflow.co/company/press/archive/stack-overflow-annual-developer-survey-ai-trust-conditional/ | Mundial, mais de 30 mil respostas, autodeclarado | 66% usam assistentes ou agentes de código no trabalho; só 6,6% confiam em decisões importantes |

### Exposição estimada (não é impacto)
- Brasil, 3º trimestre de 2025: cerca de 29,6% da população ocupada em ocupações com alguma exposição (Peruchetti, Barbosa Filho e Feijó, citado pela FGV IBRE).

### Expectativa de empregadores (fonte secundária)
- WEF, relatório de 2026-12-03, lido pela Euronews porque o site do WEF recusa leitura automatizada: https://www.euronews.com/2026/12/03/world-economic-forum-projects-89-million-more-jobs-by-2032-despite-ai-disruption . Mais de 1.500 empresas com 500 ou mais pessoas, 55 economias. Até 2032: desenvolvimento web -22% e teste de software -16%, com a IA como principal fator; funções como full stack e fintech com alta média de cerca de 18%. **Conferir no relatório original antes de publicar.**

### Divergência a mostrar
Para teste de software, o BLS (EUA, 2025-35) projeta +6% e o WEF (global, até 2032, expectativa de empregadores) -16%. Métodos, recortes e prazos diferentes: o conteúdo mostra os dois.

## Terceiro passe (2026-12-12): BLS por ocupação próxima e releitura

Projeções do Occupational Outlook Handbook, EUA, 2025 a 2035, média de todas as ocupações 3%. Páginas em `https://www.bls.gov/ooh/`. São projeções de ocupações, não dos papéis do kit.

| Ocupação (página) | Projeção | O que a página diz sobre IA ou automação |
|---|---|---|
| Desenvolvedores de software; QA e testadores (`computer-and-information-technology/software-developers.htm`) | +10%; +6% | Expansão de software para IA como motor |
| Suporte ao usuário (`.../computer-support-specialists.htm`) | -3% | Ferramentas automatizadas, como chatbots, reduzem a demanda |
| Analistas de segurança da informação (`.../information-security-analysts.htm`) | +21% | Uso de IA entre as razões da alta |
| Administradores de redes e sistemas (`.../network-and-computer-systems-administrators.htm`) | -4% | Automação de rotinas; parte das tarefas passa a desenvolvedores com foco em DevOps |
| Administradores e arquitetos de banco de dados (`.../database-administrators.htm`) | 0% e +9% | Arquitetos crescem com a adoção de IA; a nuvem limita a administração |
| Desenvolvedores web e designers digitais (`.../web-developers.htm`) | +5% no grupo; designers de interface +6% | IA pode frear o crescimento no grupo de desenvolvimento web |
| Analistas de sistemas (`.../computer-systems-analysts.htm`) | +8% | IA entre os motores (não usada nas notas) |
| Gerentes de sistemas de informação (`management/computer-and-information-systems-managers.htm`) | +16% | IA entre os motores de infraestrutura |
| Especialistas em gestão de projetos (`business-and-financial/project-management-specialists.htm`) | +7% | Não cita IA |

Releitura do piloto no mesmo dia: Stanford (PDF) confirma os 19% para 22 a 25 anos, sem lacuna para experientes, dados até junho de 2026 e caráter descritivo; FGV IBRE confirma o recorte de 18 a 29 anos; Stack Overflow confirma 66% e 6,6%, sem deixar claro se os 6,6% são sobre todos os respondentes.

## Quarto passe (2026-12-13): OIT por ocupação e pesquisa brasileira

### OIT Working Paper 140, PDF lido (maio de 2025)
https://www.ilo.org/sites/default/files/2025-05/WP140_web.pdf . **Exposição potencial estimada, não é efeito medido.** A nota vai de 0 a 1; o gradiente 4 é o mais alto e o mais homogêneo entre as tarefas. Ocupações pela classificação ISCO-08; o PDF não traz número do Brasil por ocupação.

| Ocupação (ISCO-08) | Gradiente | Nota média |
|---|---|---|
| Desenvolvedores web e multimídia (2513) | 4 | 0,60 |
| Programadores de aplicações (2514) | 3 | 0,57 |
| Projetistas e administradores de banco de dados (2521) | 3 | 0,57 |
| Administradores de sistemas (2522) | 3 | 0,57 |
| Desenvolvedores e analistas não classificados em outro lugar, grupo que inclui testadores (2519) | 3 | 0,55 |
| Desenvolvedores de software (2512) | 3 | 0,53 |
| Analistas de sistemas (2511) | 2 | 0,49 |
| Suporte de TI ao usuário (3512) | 2 | 0,47 |

### Código Fonte TV, Pesquisa Salarial de Programadores 2026 (**Brasil**)
https://pesquisa.codigofonte.com.br/2026 . Lida em 2026-12-13. 17.046 respostas entre 2026-02-23 e 2026-06-09, por formulário aberto e anônimo divulgado nos canais do Código Fonte TV. Amostra por conveniência e autodeclarada: a própria pesquisa avisa que a audiência do canal tende a estar super-representada. Inclui quem atua no exterior. A página diz "Todos os direitos reservados": citar números com fonte e data, sem copiar gráficos.

| Pergunta | Todos | Júnior | Sênior |
|---|---|---|---|
| Utiliza IA no trabalho | 98,5% sim | | |
| Sensação de mais produtividade com IA | 77,2% sim, 20,0% em parte, 2,8% não | | |
| Confia na qualidade do código gerado por IA | 36,9% sim, 46,2% em parte, 16,9% não | 37,6 / 47,5 / 14,9 | 37,4 / 45,2 / 17,4 |
| "Seremos substituídos?" | 10,9% sim, 53,1% em parte, 36,0% não | 10,3 / 51,4 / 38,3 | 11,0 / 53,9 / 35,1 |
| Implementou funcionalidades com IA generativa | 68,6% sim | | |
| Mercado da própria área está em expansão | 50,3% sim, 29,7% não, 20,0% indiferente | | |
| Demissão nos últimos 12 meses | 10,8% sim | | |

Há recorte por área. Uso de IA e "mercado em expansão": QA 97,9% e 51,9% (339 respostas); DevOps 98,5% e 52,6% (331); SRE 99,3% e 57,5% (146); dados 97,1% e 78,4% (682); segurança 99,2% e 57,6% (118); UX/UI 96,7% e 40% (30, amostra pequena).

Citada nas notas de Dev, QA, DevOps, SRE e Segurança. Percepção de quem respondeu, não medida de emprego. Não comparar "confia" com os 6,6% do Stack Overflow: as perguntas são diferentes.

### Ainda não lido
- DORA 2025, relatório completo: o download pede formulário com dados pessoais. https://cloud.google.com/resources/content/2025-dora-ai-assisted-software-development-report?hl=pt-br
- WEF, relatório original, e OECD: o site recusa leitura automatizada.

## Primeiro passe: medido e projetado

| Fonte | Recorte | Medido | Projeção |
|---|---|---|---|
| BLS, Software Developers, QA Analysts, and Testers (atualizada em 2026-11-30) https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm | EUA, 2025 e 2025-35 | Empregos em 2025: 1.717.800 em desenvolvimento e 187.600 em QA e teste. Mediana anual em maio de 2025: US$ 135.980 e US$ 104.300 | Desenvolvimento +10%, QA e teste +6%, média das ocupações +3%. O texto cita a expansão de software para IA como motor de demanda |
| BLS, Computer Support Specialists (2026-08-27) https://www.bls.gov/ooh/computer-and-information-technology/computer-support-specialists.htm | EUA, 2025 e 2025-35 | Suporte ao usuário em 2025: 750.600 empregos; mediana US$ 61.860 | Suporte ao usuário -3%; o texto aponta ferramentas automatizadas, como chatbots, como razão. As vagas anuais projetadas vêm de reposição |
| ILO Working Paper 140, índice de exposição à IA generativa (2025-05-20) https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure | Global, 436 ocupações | Não é medida de adoção nem de perda de emprego | Estimativa de **exposição potencial**: um em quatro trabalhadores em ocupação com alguma exposição; 3,3% do emprego no grau mais alto; ocupações administrativas são as mais expostas |
| DORA, State of AI-assisted Software Development 2025 https://dora.dev/research/2025/dora-report/ | Amostra e método não informados nas páginas lidas | A IA atua como amplificador das forças e fraquezas da organização | Não se aplica |

## O que não foi possível ler
- WEF Future of Jobs 2025 e OECD: o site recusou a leitura (HTTP 403).
- IPEA: página sem conteúdo. IBGE: nenhum dado sobre IA e ocupações de TI nas páginas lidas.
- Anthropic Economic Index: os dados carregam de forma dinâmica e não foram lidos.
- ILO: o PDF completo foi lido no quarto passe. Relatório completo do DORA não.

## Cuidados para o conteúdo
- **Há evidência brasileira por idade e exposição (FGV IBRE), mas não por ocupação de software.** Os números de emprego por ocupação são dos EUA ou globais; a pesquisa do Código Fonte TV traz percepção brasileira por área.
- BLS projeta crescimento para desenvolvimento e teste e queda para suporte ao usuário. São projeções, não efeitos medidos da IA.
- Entre os parceiros de pesquisa do DORA há fornecedores de plataformas de desenvolvimento.
