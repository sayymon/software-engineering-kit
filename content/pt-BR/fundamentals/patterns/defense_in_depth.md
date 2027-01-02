---
id: defense_in_depth
tipo: padrao
nome: Defesa em profundidade
descricao: Camadas independentes de controle, para que a falha de uma não comprometa o sistema.
exemplo: "Uma senha vaza. O segundo fator segura. Se não segurasse, a conta só veria os próprios dados, e o acesso fora do comum geraria um alerta."
problema: "Qualquer controle sozinho pode falhar, ser mal configurado ou ser contornado."
quando_usar:
  - "O sistema guarda dinheiro, saúde ou dado pessoal"
  - "Um único controle separa a internet do dado"
quando_evitar:
  - "Quando as camadas repetem o mesmo mecanismo no mesmo lugar"
fonte_ids:
  - owasp_secure_design
  - nist_defesa_em_profundidade
status: publicado
familia: seguranca
fontes:
  - id: owasp_secure_design
    tipo: artigo
    titulo: OWASP Secure Product Design
    link: https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: nist_defesa_em_profundidade
    tipo: guia
    titulo: "NIST CSRC Glossary, defense-in-depth"
    link: https://csrc.nist.gov/glossary/term/defense_in_depth
    status_revisao: revisada
    proxima_revisao: 2028-01-02
tradeoffs:
  - "Ganha: a falha de um controle não expõe o sistema inteiro; paga: mais controles para configurar e manter"
  - "Ganha: mais chance de detectar o ataque no caminho; paga: investigação mais trabalhosa, com registros em vários pontos"
sinais:
  compensa:
    - "O sistema guarda dinheiro, dado pessoal ou segredo"
    - "Hoje um único controle separa a internet do dado"
  nao_compensa:
    - "As camadas repetem o mesmo controle no mesmo ponto"
    - "Ninguém acompanha os alertas das camadas que já existem"
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - '[[least_privilege|Menor privilégio]]'
  - '[[input_validation|Validação de entradas]]'
  - '[[security_logging_monitoring|Logging e monitoramento de segurança]]'
---
# Defesa em profundidade
<!-- padrao:gen -->

## A ideia
Um castelo tem fosso, muro, portão e guarda. Se um falha, ainda há outro. Nenhum controle é perfeito; juntos, eles dão **tempo** de perceber.

```mermaid
flowchart TD
  A["Ataque"]:::ruim --> L["Login com segundo fator"]:::bom
  L -. "se falhar" .-> P["A conta só alcança o que precisa"]:::bom
  P -. "se falhar" .-> C["O dado está cifrado"]:::bom
  C -. "se falhar" .-> R["O alerta avisa, e alguém responde"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## O que faz uma camada valer
Pergunte: **se a anterior cair, esta continua de pé?** Duas defesas que usam a mesma senha, o mesmo servidor ou a mesma lista caem juntas. Contam como uma.

## Por onde começar
Escolha o dado mais valioso e siga o caminho de fora até ele. Anote cada controle. Onde só existe um, está a próxima melhoria.

## Erros comuns
- Comprar mais ferramentas do mesmo tipo, no mesmo ponto.
- Afrouxar uma camada porque "a outra pega".
- Só prevenir. Sem perceber e responder, as camadas apenas atrasam.
- Somar tantas barreiras que as pessoas inventam atalhos.

## Para quem já tem experiência
- Simule a queda de cada camada, uma por vez, e veja o que segura.
- Procure o ponto comum escondido: o provedor de identidade, o pipeline, a conta de administração.
- Varie o tipo: impedir, perceber, conter e recuperar.
- Cada camada tem custo e dono. Retire a que ninguém consegue explicar.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
