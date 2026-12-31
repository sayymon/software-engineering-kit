---
id: gpl_3_0
tipo: licenca
nome: GNU General Public License v3.0
aliases:
- GPLv3
- GPL-3.0
descricao: 'Copyleft forte: quem distribui o programa ou obras derivadas deve oferecer o código-fonte completo sob a mesma licença, com concessão explícita de patentes.'
spdx: GPL-3.0-only
tipoLicenca: copyleft forte
permissoes:
- Uso comercial
- Modificação
- Distribuição
- Uso de patentes dos contribuidores
- Uso privado
condicoes:
- Disponibilizar o código-fonte completo ao distribuir
- Manter a mesma licença nas obras derivadas
- Incluir o aviso de copyright e a licença
- Documentar as mudanças
limitacoes:
- Sem garantia
- Sem responsabilidade por danos
clausulaPatentes: 'Concessão explícita: cada contribuidor concede licença sobre as patentes essenciais usadas em sua versão.'
compatibilidade:
- Obras derivadas e combinadas precisam sair sob GPL-3.0 (ou compatível)
- 'Apache-2.0 pode ser combinada em obras GPL-3.0 (afirmação da FSF: não verificado nesta leitura)'
- O identificador SPDX atual diferencia GPL-3.0-only e GPL-3.0-or-later; o identificador GPL-3.0 está marcado como obsoleto na lista SPDX
quando_usar:
- Projetos que querem garantir que toda melhoria distribuída volte para a comunidade
- Aplicações finais e ferramentas de linha de comando
- Quando o titular aceita afastar adotantes que não podem abrir o código
quando_evitar:
- Bibliotecas que desejam adoção ampla em produtos fechados (prefira LGPL, MPL ou licenças permissivas)
- Serviços de rede em que se quer exigir a abertura do código servido (veja AGPL-3.0)
aprovacaoOSI: true
aprovacaoFSF: true
website: https://www.gnu.org/licenses/gpl-3.0.html
fonte_ids:
- spdx_gpl_3_0_only
- choosealicense_gpl3
- gnu_gpl3
fontes:
- id: spdx_gpl_3_0_only
  tipo: artigo
  titulo: 'SPDX License List: GPL-3.0-only'
  link: https://spdx.org/licenses/GPL-3.0-only.html
  status_revisao: revisada
  proxima_revisao: '2027-11-24'
- id: choosealicense_gpl3
  tipo: artigo
  titulo: 'choosealicense.com: gpl-3.0'
  link: https://choosealicense.com/licenses/gpl-3.0/
  status_revisao: revisada
  proxima_revisao: '2027-11-24'
- id: gnu_gpl3
  tipo: artigo
  titulo: GNU General Public License v3.0 (texto oficial)
  link: https://www.gnu.org/licenses/gpl-3.0.html
  status_revisao: revisada
  proxima_revisao: '2027-11-24'
status: rascunho
dataVerificacao: '2026-11-24'
tags:
- licenca
- fundamentos
- copyleft-forte
---
# GNU General Public License v3.0
## Em resumo
A GPL-3.0 transforma a liberdade do código em obrigação: quem distribui deve oferecer o código-fonte sob os mesmos termos. Para uso interno sem distribuição, as obrigações de abertura não são acionadas.

## Variantes SPDX
`GPL-3.0-only` aceita somente a versão 3. `GPL-3.0-or-later` aceita a versão 3 e as posteriores. Escolha a variante de forma explícita no cabeçalho dos arquivos.

## Parentes próximos
[[lgpl_3_0|LGPL-3.0]] abre espaço para uso em produtos fechados. [[agpl_3_0|AGPL-3.0]] estende a obrigação a serviços de rede.

## Relacionamentos
- **Guia:** [[guia_de_escolha_de_licenca|Guia de escolha de licença]]
- **Mapa:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]]
- **Aviso:** esta nota é educativa e não é aconselhamento jurídico.
