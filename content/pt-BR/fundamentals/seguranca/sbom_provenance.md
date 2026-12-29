---
id: sbom_provenance
tipo: abordagem
nome: SBOM e proveniência
glossario: true
aliases:
  - "SBOM"
descricao: Inventário dos componentes de um artefato e evidência de como e onde ele foi construído.
exemplo: Quando uma falha é publicada, o time consulta os inventários e sabe em minutos quais artefatos contêm o componente.
quando_usar:
- Para responder a vulnerabilidades em dependências diretas e transitivas.
- Para verificar a origem de um artefato antes de implantá-lo.
quando_evitar:
- Gerar o inventário uma vez e não atualizá-lo a cada build.
status: rascunho
publico: false
fonte_ids:
- cisa_sbom
- slsa
fontes:
- id: cisa_sbom
  tipo: artigo
  titulo: 'CISA: Software Bill of Materials'
  link: https://www.cisa.gov/sbom
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
- id: slsa
  tipo: artigo
  titulo: SLSA
  link: https://slsa.dev
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
dataVerificacao: '2026-11-30'
tags:
- seguranca
- fundamentos
---
# SBOM e proveniência
## SBOM
Gere a cada build, guarde junto do artefato e compare com as bases de vulnerabilidades.

## Proveniência
Registre origem do código, processo de build e assinatura, e verifique antes de implantar. Assinatura prova origem, não ausência de falhas. Relacionado: [[supply_chain_compromise|Comprometimento de supply chain]].
