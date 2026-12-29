---
id: sast_dast_sca
tipo: abordagem
nome: SAST, DAST e SCA
glossario: true
aliases:
  - "SAST"
  - "DAST"
  - "SCA"
descricao: 'Três análises complementares: do código sem executar, da aplicação em execução e das dependências.'
exemplo: Cada pull request roda análise estática e de composição; o ambiente de teste recebe análise dinâmica.
quando_usar:
- Ao montar os portões de segurança do pipeline.
- Ao explicar o que um achado significa e o que ficou sem cobertura.
quando_evitar:
- Como substituto de revisão humana ou de teste de autorização.
status: rascunho
publico: false
fonte_ids:
- owasp_vdm
fontes:
- id: owasp_vdm
  tipo: artigo
  titulo: OWASP Vulnerable Dependency Management
  link: https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
dataVerificacao: '2026-11-30'
tags:
- seguranca
- fundamentos
---
# SAST, DAST e SCA
| Análise | Olha | Encontra | Não encontra |
| --- | --- | --- | --- |
| SAST | código-fonte ou binário | padrões inseguros | falhas de configuração em execução |
| DAST | aplicação em execução | falhas observáveis de fora | caminhos não exercitados |
| SCA | dependências | vulnerabilidades já publicadas | pacote malicioso ainda desconhecido |

Relacionado: [[security_testing|Testes de segurança]], [[sbom_provenance|SBOM e proveniência]].
