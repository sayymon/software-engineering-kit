---
id: supply_chain_compromise
tipo: padrao
nome: Comprometimento de supply chain
descricao: Dependência, ferramenta ou artefato confiável introduz comportamento vulnerável ou malicioso.
exemplo: "A conta de quem mantém uma biblioteca é tomada, e uma versão com código escondido é publicada. Builds sem versão travada a instalam no mesmo dia e entregam as chaves do pipeline."
problema: "O sistema confia em código e ferramentas de terceiros, que também podem ser atacados."
quando_usar:
  - "O build baixa pacotes da internet"
  - "Uma dependência usada por você anuncia um incidente"
  - "O pipeline guarda segredos com muito acesso"
quando_evitar:
  - "A dependência tem uma falha comum, sem ninguém mal-intencionado: trate como atualização de vulnerabilidade"
tradeoffs:
  - "Ganha: versão travada evita surpresa; paga: alguém precisa atualizar de propósito"
  - "Ganha: build isolado contém o dano; paga: mais trabalho para montar e manter"
fonte_ids:
  - owasp_vdm
  - nist_ssdf
  - owasp_cadeia_de_software
status: publicado
familia: seguranca
fontes:
  - id: owasp_cadeia_de_software
    tipo: guia
    titulo: "OWASP Software Supply Chain Security Cheat Sheet"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
  - "[[owasp_top_10_2025|OWASP Top 10]]"
  - "[[owasp_llm_top_10_2026|OWASP Top 10 for LLM Applications]]"
  - "[[owasp_mobile_top_10_2024|OWASP Mobile Top 10]]"
---
# Comprometimento de supply chain
<!-- padrao:gen -->

## A ideia
Ninguém arrombou a sua porta: o problema veio **dentro** de algo em que você confia. Uma biblioteca, uma ferramenta de build, uma extensão.

```mermaid
flowchart TD
  F["Biblioteca usada por muita gente"]:::base --> T["Alguém toma a conta de quem a mantém"]:::ruim
  T --> N["Versão nova com código escondido"]:::ruim
  N --> Q{"Seu build pega a última sozinho?"}:::foco
  Q -- "sim" --> X["Entra no seu sistema"]:::ruim
  Q -- "não, versão travada" --> B["Você tem tempo de saber"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O seu código pode estar perfeito e mesmo assim publicar a falha de outro.

## Primeiras horas, se aconteceu
1. Descubra onde a versão está: inventário, arquivos de trava, imagens já publicadas.
2. Pare os builds que a usam e volte para a versão anterior.
3. **Troque os segredos** que o build ou a máquina alcançava. Considere que foram lidos.
4. Veja o que saiu da rede no período.

## Erros comuns
- Só remover o pacote e não trocar os segredos.
- Atualizar tudo no minuto em que sai. Esperar alguns dias deixa outros descobrirem o problema.
- Nunca atualizar. Aí o risco passa a ser a falha antiga, já conhecida.
- Instalar por um nome parecido. Confira o nome exato do pacote.
- Esquecer as ações do pipeline e as extensões do editor.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: publica pacote malicioso ou uma falha crítica é divulgada numa dependência"]:::ataque
  A1["Ataque: o build baixa a versão comprometida"]:::ataque
  A2["Ataque: script de instalação ou código roda no build"]:::ataque
  A3["Ataque: o artefato vulnerável chega à produção"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: inventário (SBOM) e alerta de vulnerabilidade"):::defesa
  D0 -.-> A0
  D1("Defesa: versões travadas, lockfile e registro confiável"):::defesa
  D1 -.-> A1
  D2("Defesa: build isolado e sem segredos desnecessários"):::defesa
  D2 -.-> A2
  D3("Defesa: portão no pipeline e atualização priorizada por severidade e explorabilidade"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

1. **Publica pacote malicioso ou uma falha crítica é divulgada numa dependência.** Defesa: inventário (SBOM) e alerta de vulnerabilidade. Veja [[dependency_supply_chain_security|Segurança de dependências e supply chain]].
2. **O build baixa a versão comprometida.** Defesa: versões travadas, lockfile e registro confiável. Veja [[dependency_supply_chain_security|Segurança de dependências e supply chain]].
3. **Script de instalação ou código roda no build.** Defesa: build isolado e sem segredos desnecessários. Veja [[least_privilege|Menor privilégio]] e [[secrets_management|Gestão de segredos]].
4. **O artefato vulnerável chega à produção.** Defesa: portão no pipeline e atualização priorizada por severidade e explorabilidade. Veja [[security_testing|Testes de segurança]].

## O que a defesa não cobre
Scanner só conhece o que já foi publicado: pacote malicioso novo passa.

## Para quem já tem experiência
- Trave pelo conteúdo, e não só pelo número da versão. Uma etiqueta pode ser movida.
- Scripts de instalação desligados por padrão tiram o caminho mais usado.
- Proveniência diz **como e onde** o artefato foi feito. Não diz que ele é bom. Veja [[sbom_provenance|SBOM e proveniência]].
- Separe o build que usa segredo do que só compila e testa.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
