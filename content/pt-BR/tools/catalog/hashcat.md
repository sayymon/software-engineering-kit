---
id: hashcat
tipo: ferramenta
nome: hashcat
formasDeEntrega:
- UTILITARIO
empresa: '[[hashcat_mantenedores|hashcat (mantenedores)]]'
aliases:
- hashcat
website: https://hashcat.net/hashcat/
categorias:
- '[[seguranca_ofensiva|Segurança ofensiva]]'
funcionalidades: []
casosDeUso: []
modelos: []
modeloContratacao:
- open-source
- free
plataformas:
- cli
linguagens:
- agnostica
porte:
- freelance
- pequena
- media
- grande
segmentos:
- seguranca
restricoes:
- use somente em sistemas próprios ou com autorização escrita
dataVerificacao: '2026-11-30'
licenca: []
tags:
- ferramenta
- seguranca
---
# hashcat
## Informações Básicas
- **Empresa/Fabricante:** [[hashcat_mantenedores|hashcat (mantenedores)]]
- **Website:** https://hashcat.net/hashcat/
- **Preço (USD):** gratuito; licença no repositório (SPDX não verificado), lido em 2026-11-30
## Descrição
Recuperação de senhas a partir de hashes.
## Contramedida
Use algoritmos lentos com sal para senhas e exija MFA.
## Quando NÃO utilizar
- Contra sistemas de terceiros sem autorização.
## Fundamentos que apoia
- [[authentication_failure|Falha de autenticação]]
- [[cryptography_at_rest_transit|Criptografia em trânsito e repouso]]
## Relacionamentos
- **Categorias:** [[seguranca_ofensiva|Segurança ofensiva]]
- **Mapa:** [[hub_seguranca|Mapa de Segurança]]
