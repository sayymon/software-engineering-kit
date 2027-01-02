---
id: least_privilege
tipo: padrao
nome: Menor privilégio
descricao: Limita cada identidade, serviço e processo ao acesso necessário.
exemplo: "O serviço que gera relatórios usa uma conta que só lê a tabela de vendas. Quando ele é invadido, ninguém consegue apagar nada."
problema: "Contas com mais acesso do que precisam transformam um erro pequeno num desastre."
quando_usar:
  - "Ao criar conta de serviço, pipeline ou agente"
  - "Quando alguém entra, sai ou muda de time"
  - "Ao revisar quem pode alterar ou apagar em produção"
quando_evitar:
  - "Como desculpa para travar o trabalho: sem um jeito rápido de pedir acesso, as pessoas contornam a regra"
fonte_ids:
  - owasp_authorization
  - nist_menor_privilegio
status: publicado
familia: seguranca
tradeoffs:
  - "Ganha: conta tomada causa menos dano; paga: pedidos de acesso e revisão frequentes"
  - "Ganha: fica claro quem pode o quê; paga: trabalho para descobrir o acesso mínimo de cada serviço"
sinais:
  compensa:
    - "Contas de serviço têm permissão de administrador"
    - "Quem mudou de função continua com o acesso antigo"
  nao_compensa:
    - "A restrição para o trabalho e não há caminho rápido para pedir acesso"
fontes:
  - id: nist_menor_privilegio
    tipo: guia
    titulo: "NIST CSRC Glossary, least privilege"
    link: https://csrc.nist.gov/glossary/term/least_privilege
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
guia_ids:
  - tec_menor_privilegio
---
# Menor privilégio
<!-- padrao:gen -->

## A ideia
A chave do zelador abre o prédio todo; a do morador, só o apartamento dele. Dê a cada pessoa e a cada programa **só a chave do que precisa**, pelo tempo que precisa.

```mermaid
flowchart TD
  S["Serviço de relatórios é invadido"]:::ruim --> P{"O que a conta dele pode?"}:::foco
  P -- "tudo" --> X["Apagam o banco"]:::ruim
  P -- "só ler vendas" --> B["Veem vendas, e mais nada"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Ele não impede a invasão. Ele decide **o tamanho do estrago**.

## Por onde começar
1. Liste as contas com poder de administrador. Corte as que não têm motivo.
2. Separe a conta do dia a dia da conta de administração.
3. Dê a cada sistema a própria conta, em vez de uma compartilhada.
4. Marque uma data para revisar os acessos.

## Erros comuns
- Dar tudo "para funcionar logo" e nunca voltar.
- Lembrar das pessoas e esquecer dos programas, do pipeline e dos agentes de IA.
- Acumular acessos a cada mudança de time.
- Apertar tanto que todos passam a dividir a senha de quem tem acesso.

## Para quem já tem experiência
- Comece permitindo e registrando o que é usado; depois corte o que nunca apareceu.
- Acesso alto por hora marcada, com motivo registrado, no lugar de acesso permanente.
- Cuidado com a permissão que dá outras: quem altera papéis ou o pipeline alcança tudo.
- Tenha um acesso de emergência, guardado, testado e com alerta quando usado.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
