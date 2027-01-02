---
id: security_misconfiguration
tipo: padrao
nome: Configuração insegura
descricao: Configuração padrão, permissiva ou inconsistente amplia a superfície de ataque.
exemplo: "Um banco de teste vai ao ar com a senha de fábrica e uma cópia dos dados reais. Um programa que varre a internet o encontra."
problema: "Sistemas vêm prontos para facilitar o início, e não para ficar expostos. O que ninguém revisa continua aberto."
quando_usar:
  - "O sistema usa nuvem, contêiner ou servidor configurado à mão"
  - "Os ambientes são diferentes entre si e ninguém sabe por quê"
  - "Erros detalhados aparecem para quem usa"
quando_evitar:
  - "A falha está numa regra de negócio do código: trate como erro de projeto ou de controle de acesso"
tradeoffs:
  - "Ganha: configuração repetível e revisada; paga: ninguém mais ajusta direto no servidor"
  - "Ganha: conferência automática acha o que abriu; paga: tempo para tratar alertas e exceções"
fonte_ids:
  - owasp_top10
  - owasp_a02_2025
status: publicado
familia: seguranca
fontes:
  - id: owasp_a02_2025
    tipo: guia
    titulo: "OWASP Top 10:2025, A02 Security Misconfiguration"
    link: https://top10.owasp.org/2025/A02_2025-Security_Misconfiguration/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
  - "[[owasp_top_10_2025|OWASP Top 10]]"
  - "[[owasp_api_security_top_10_2023|OWASP API Security Top 10]]"
  - "[[owasp_mobile_top_10_2024|OWASP Mobile Top 10]]"
---
# Configuração insegura
<!-- padrao:gen -->

## A ideia
O código está certo, mas a porta ficou aberta: senha de fábrica, painel exposto, pasta pública, erro detalhado na tela.

```mermaid
flowchart TD
  C["Alguém configura à mão"]:::base --> D["Cada ambiente fica diferente"]:::foco --> X["Um deles fica aberto"]:::ruim
  A["Configuração escrita e revisada"]:::base --> V["O pipeline confere"]:::foco --> B["Todos saem iguais e fechados"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## O que conferir primeiro
1. Alguma conta ainda usa a senha de fábrica?
2. Que endereços da empresa respondem na internet? Algum não deveria?
3. Alguma pasta de arquivos na nuvem está pública?
4. Um erro mostra detalhes do sistema para quem usa?
5. O modo de depuração está desligado em produção?

## Erros comuns
- Corrigir na mão e não no arquivo de configuração. A falha volta na próxima publicação.
- Copiar um exemplo da internet com tudo liberado "só para testar".
- Instalar o pacote completo quando só uma parte é usada.
- Deixar o ambiente de teste aberto com dados reais.

## Qual escolher
- **Conferir antes:** regras no pipeline que recusam configuração aberta.
- **Conferir depois:** varredura do que está no ar, porque alguém sempre muda à mão.
- **Os dois:** é o recomendado. Um não vê o que o outro vê.

## Para quem já tem experiência
- Ambientes iguais, com credenciais diferentes em cada um.
- Uma base segura pronta, usada por todos os times, vale mais que um manual de 50 páginas.
- Trate a exceção como dívida: com dono, motivo e data para acabar.
- Ao atualizar, leia o que mudou nos padrões. Recursos novos de segurança podem vir desligados.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
