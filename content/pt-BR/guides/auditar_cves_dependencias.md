---
id: auditar_cves_dependencias
tipo: guia-pratico
nome: Como auditar CVEs das dependências
sigla: cve
descricao: Caminho para inventariar dependências, priorizar vulnerabilidades por risco, corrigir ou mitigar e comprovar o resultado.
exemplo: 'Uma falha crítica é publicada numa biblioteca de registro de eventos: o time consulta os inventários, acha os serviços afetados, atualiza os expostos primeiro e confirma pelo novo inventário.'
quando_usar:
- Um scanner ou aviso aponta uma vulnerabilidade em dependência.
- Antes de um release e em revisões periódicas.
quando_evitar:
- 'Quando há exploração em andamento: comece pela resposta a incidentes.'
fonte_ids:
- cvss
- kev
- first_epss
- nvd
- osv
fontes:
- id: cvss
  tipo: artigo
  titulo: 'FIRST: CVSS'
  link: https://www.first.org/cvss/
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
- id: kev
  tipo: artigo
  titulo: CISA Known Exploited Vulnerabilities
  link: https://www.cisa.gov/known-exploited-vulnerabilities-catalog
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
- id: nvd
  tipo: artigo
  titulo: NIST National Vulnerability Database
  link: https://nvd.nist.gov
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
- id: osv
  tipo: artigo
  titulo: OSV
  link: https://osv.dev
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
status: rascunho
raias:
- id: cve_orq
  nome: Orquestração da auditoria
  responsabilidade: Orquestração da auditoria
  cor: '#607D8B'
  orquestradora: true
- id: cve_ctx
  nome: Inventário
  responsabilidade: Inventário
  cor: '#0072B2'
  orquestradora: false
- id: cve_ent
  nome: Triagem e correção
  responsabilidade: Triagem e correção
  cor: '#009E73'
  orquestradora: false
nos:
- id: cve_orq_s0
  raia: cve_orq
  tipo: inicio
  rotulo: Vulnerabilidade apontada ou auditoria periódica
  proximo:
  - para: cve_orq_c1
    condicao: ''
- id: cve_orq_c1
  raia: cve_orq
  tipo: chamada
  rotulo: Inventariar e detectar
  proximo:
  - para: cve_orq_c2
    condicao: inventariado
  raia_chamada: cve_ctx
- id: cve_orq_c2
  raia: cve_orq
  tipo: chamada
  rotulo: Triar e corrigir
  proximo:
  - para: cve_orq_e1
    condicao: pronta
  raia_chamada: cve_ent
- id: cve_orq_e1
  raia: cve_orq
  tipo: fim
  rotulo: Vulnerabilidades tratadas e registradas
  proximo: []
  retorno: pronta
- id: cve_ctx_s0
  raia: cve_ctx
  tipo: inicio
  rotulo: Início do inventário
  proximo:
  - para: cve_ctx_t1
    condicao: ''
- id: cve_ctx_t1
  raia: cve_ctx
  tipo: tarefa
  rotulo: Gerar SBOM e rodar a análise no pipeline
  proximo:
  - para: cve_ctx_e1
    condicao: ''
  passos:
  - ctx.inventario_sbom
  - prep.analise_continua
- id: cve_ctx_e1
  raia: cve_ctx
  tipo: fim
  rotulo: Inventário e achados disponíveis
  proximo: []
  retorno: inventariado
- id: cve_ent_s0
  raia: cve_ent
  tipo: inicio
  rotulo: Início da triagem
  proximo:
  - para: cve_ent_t1
    condicao: ''
- id: cve_ent_t1
  raia: cve_ent
  tipo: tarefa
  rotulo: Priorizar
  proximo:
  - para: cve_ent_g1
    condicao: ''
  passos:
  - exec.triar_por_risco
- id: cve_ent_g1
  raia: cve_ent
  tipo: bifurcacao
  rotulo: Há correção publicada e aplicável?
  proximo:
  - para: cve_ent_t2
    condicao: sim
  - para: cve_ent_t3
    condicao: não
  eixo: prazo_entrega
  pergunta: q.ha_correcao_aplicavel
- id: cve_ent_t2
  raia: cve_ent
  tipo: tarefa
  rotulo: Atualizar e provar
  proximo:
  - para: cve_ent_t4
    condicao: ''
  passos:
  - exec.corrigir_ou_mitigar
  - val.verificar_e_regredir
- id: cve_ent_t3
  raia: cve_ent
  tipo: tarefa
  rotulo: Mitigar enquanto não há correção
  proximo:
  - para: cve_ent_t4
    condicao: ''
  passos:
  - exec.corrigir_ou_mitigar
- id: cve_ent_t4
  raia: cve_ent
  tipo: tarefa
  rotulo: Publicar e registrar
  proximo:
  - para: cve_ent_e1
    condicao: ''
  passos:
  - ops.publicar_e_registrar
- id: cve_ent_e1
  raia: cve_ent
  tipo: fim
  rotulo: Tratamento concluído
  proximo: []
  retorno: pronta
perguntasDecisao:
- id: q.ha_correcao_aplicavel
  pergunta: Existe versão corrigida compatível que possa ser aplicada no prazo?
  eixo: prazo_entrega
- id: q.ha_exploracao_conhecida
  pergunta: A vulnerabilidade consta como explorada ou há prova de conceito pública?
  eixo: compliance_dados
- id: q.o_componente_e_alcancavel
  pergunta: O código vulnerável é carregado e alcançável por entrada externa?
  eixo: compliance_dados
objetivo: Tratar vulnerabilidades de dependências por risco, com evidência de que a condição vulnerável deixou de existir.
preRequisitos:
- Acesso ao código, ao pipeline e à lista do que está implantado.
- Responsável por decidir prazo e mitigação.
passos:
- id: ctx.inventario_sbom
  titulo: Inventariar dependências com SBOM
  descricao: Gerar o inventário de diretas e transitivas de cada artefato, a cada build.
  verificacao: Cada artefato implantado tem um SBOM guardado e datado.
  depende: []
- id: prep.analise_continua
  titulo: Analisar continuamente no pipeline
  descricao: Rodar análise de composição no pull request e periodicamente sobre o que já está implantado.
  verificacao: Um achado novo aparece sem ação manual e tem dono.
  depende:
  - ctx.inventario_sbom
- id: exec.triar_por_risco
  titulo: Triar por severidade e explorabilidade
  descricao: Combinar CVSS, exploração conhecida (catálogo KEV), probabilidade (EPSS), alcance do código e exposição.
  verificacao: Cada achado tem prioridade, prazo e justificativa escrita.
  depende:
  - prep.analise_continua
- id: exec.corrigir_ou_mitigar
  titulo: Corrigir ou mitigar
  descricao: Atualizar para a versão corrigida; sem ela, mitigar com patch virtual, desligar a função ou restringir o acesso, com data de revisão.
  verificacao: A condição vulnerável foi removida ou a mitigação tem responsável e prazo.
  depende:
  - exec.triar_por_risco
- id: val.verificar_e_regredir
  titulo: Verificar e testar regressão
  descricao: Confirmar a versão resolvida no inventário e rodar os testes.
  verificacao: O novo SBOM não contém a versão vulnerável e os testes passam.
  depende:
  - exec.corrigir_ou_mitigar
- id: ops.publicar_e_registrar
  titulo: Publicar, monitorar e registrar
  descricao: Implantar com reversão, observar sinais de exploração e registrar a decisão. Se houve exposição, acionar a resposta a incidentes.
  verificacao: A decisão está registrada e o monitoramento não mostra o sinal esperado de exploração.
  depende:
  - exec.corrigir_ou_mitigar
comoFazerHoje: []
checklistRefs: {}
armadilhas:
- Priorizar só pela nota CVSS, ignorando exploração conhecida e exposição.
- Olhar apenas dependências diretas.
- Ignorar um alerta sem registrar a justificativa e a data de revisão.
- Achar que atualizar o manifesto atualizou o artefato implantado.
validacao:
- Cada achado tem decisão, dono e prazo.
- O SBOM posterior comprova a versão corrigida.
- Mitigações temporárias têm data de revisão.
padroes:
- '[[dependency_supply_chain_security|Segurança de dependências e supply chain]]'
- '[[supply_chain_compromise|Comprometimento de supply chain]]'
- '[[defense_in_depth|Defesa em profundidade]]'
categorias:
- '[[sca_resposta_cve|SCA e resposta a CVE]]'
- '[[seguranca_codigo|Análise estática de segurança (SAST)]]'
- '[[ci_cd_deploy|CI-CD e deploy]]'
aliases:
- Auditoria de vulnerabilidades em dependências
grupo: Segurança
stacks: []
ferramentas:
- '[[osv_scanner|OSV-Scanner]]'
- '[[trivy|Trivy]]'
- '[[grype|Grype]]'
- '[[syft|Syft]]'
- '[[renovate|Renovate]]'
- '[[dependabot|Dependabot]]'
casosDeUso:
- '[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]'
variacoes:
- sec-dependencias-sbom
certificacoes: []
dataVerificacao: '2026-11-30'
tags:
- guia-pratico
- seguranca
---
# Como auditar CVEs das dependências

## Casos de estudo
Exemplos históricos, não um boletim. Fontes vivas: [NVD](https://nvd.nist.gov) e [OSV](https://osv.dev). Versões conferidas em 2026-11-30.

| Caso | Classe | Afetado | Correção |
| --- | --- | --- | --- |
| [CVE-2021-44228](https://nvd.nist.gov/vuln/detail/CVE-2021-44228) Log4Shell | [[desserializacao|interpretação insegura]] | Apache Log4j2, de 2.0-beta9 até antes de 2.15.0, com exceção das linhas de correção | 2.15.0 desligou o comportamento por padrão e 2.16.0 o removeu; linhas antigas: 2.12.2 e 2.3.1. Confira avisos posteriores |
| [CVE-2017-5638](https://nvd.nist.gov/vuln/detail/CVE-2017-5638) Apache Struts 2 | interpretação insegura de cabeçalho | 2.3.x antes de 2.3.32 e 2.5.x antes de 2.5.10.1 | 2.3.32 e 2.5.10.1 |
| [CVE-2019-10744](https://nvd.nist.gov/vuln/detail/CVE-2019-10744) lodash | [[prototype_pollution|poluição de protótipo]] | antes de 4.17.12 | 4.17.12 |
| [CVE-2024-3094](https://nvd.nist.gov/vuln/detail/CVE-2024-3094) xz | [[supply_chain_compromise|cadeia de suprimentos]] | código malicioso nos pacotes de origem a partir de 5.6.0 | voltar a uma versão não comprometida, conforme o aviso da distribuição |
| [GHSA-mh6f-8j2x-4483](https://osv.dev/vulnerability/GHSA-mh6f-8j2x-4483) event-stream | cadeia de suprimentos | event-stream a partir de 3.3.6 e flatmap-stream | event-stream 4.0.0 |

## Relacionamentos
- **Proteção no ciclo:** [[proteger_codigo_dependencias_segredos|Proteger código, dependências e segredos]]
- **Fluxo:** [[seguranca|Segurança]], com as técnicas [[tec_cvss|CVSS]] e [[tec_patch_virtual|patch virtual]]
- **Hub:** [[hub_guides|Mapa de Guias Práticos]] e [[hub_seguranca|Mapa de Segurança]]
