---
id: registro_de_artefatos
tipo: categoria
nome: Registro de artefatos
aliases: ["registro de contêiner", "repositório de artefatos", "container registry", "artifact registry"]
descricao: Lugar que guarda, com versão e controle de acesso, as imagens de contêiner, os pacotes e os binários que o pipeline gera.
slug: registro-de-artefatos
grupo: Desenvolvimento e entrega
excecao: ""
guia: []
tags:
  - categoria
  - ferramenta
---
# Registro de artefatos
## Descrição
Lugar que guarda, com versão e controle de acesso, as imagens de contêiner, os pacotes e os binários que o pipeline gera.
## O que separa da vizinha
Guarda o que já foi gerado, e não gera. Para compilar, testar e publicar, veja [[ci_cd_deploy|CI-CD e deploy]]. Para arquivos sem versão de pacote, veja [[objetos_cdn|Armazenamento de objetos]].
## Para que serve
- Promover o mesmo artefato entre ambientes, sem compilar de novo a cada um.
- Voltar a uma versão anterior que ainda está guardada.
- Guardar cópia das dependências externas, para o build não parar quando a origem sai do ar.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
