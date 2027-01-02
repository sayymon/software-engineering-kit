---
id: ransomware
tipo: padrao
nome: Ransomware
descricao: Malware que impede o acesso a dados ou sistemas e exige resgate.
exemplo: "Um escritório chega de manhã e nenhum arquivo abre. A cópia de segurança estava ligada na mesma rede e também foi trancada."
problema: "Sem os dados, a empresa para, e quem atacou usa isso para cobrar."
quando_usar:
  - "A cópia de segurança fica na mesma rede e com a mesma senha"
  - "Ninguém nunca restaurou uma cópia para testar"
  - "Há acesso de fora sem segundo fator"
quando_evitar:
  - "Os dados são destruídos sem chance de volta nem cobrança real: isso é um wiper"
tradeoffs:
  - "Ganha: cópia fora do alcance permite recusar a cobrança; paga: custo de guardar e de testar"
  - "Ganha: rede dividida limita o que é trancado; paga: administração mais trabalhosa"
fonte_ids:
  - cisa_ransomware
status: publicado
familia: seguranca
fontes:
  - id: cisa_ransomware
    tipo: artigo
    titulo: "CISA StopRansomware Guide"
    link: https://www.cisa.gov/stopransomware/ransomware-guide
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:malware
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
---
# Ransomware
<!-- padrao:gen -->

## A ideia
Alguém tranca os seus arquivos e cobra pela chave. Hoje, muitas vezes, também copia tudo antes e ameaça publicar.

```mermaid
flowchart TD
  E["Entra por senha vazada ou falha"]:::ruim --> E2["Acha e apaga as cópias de segurança"]:::ruim --> T["Tranca tudo e cobra"]:::ruim
  T --> C{"Há uma cópia fora do alcance e testada?"}:::foco
  C -- "sim" --> R["Limpa e restaura"]:::bom
  C -- "não" --> P["Fica sem opção boa"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Por isso a cópia de segurança precisa ficar **desligada da rede** ou num lugar onde nem o administrador apaga.

## O mínimo para estar preparado
1. Cópia fora do alcance, cifrada, do que é essencial.
2. **Restauração testada**, com o tempo anotado. Cópia nunca restaurada é só uma esperança.
3. Segundo fator em todo acesso de fora.
4. Uma folha, em papel, com quem chamar e quem decide.

## Se aconteceu
1. Isole as máquinas da rede. Não comece formatando: as evidências ajudam a achar a entrada.
2. Chame quem responde por incidente, pelo canal combinado, fora do e-mail da empresa.
3. Ache e feche a entrada **antes** de restaurar. Senão, tudo se repete.
4. Cuide das obrigações de aviso. Dados podem ter sido copiados.

## Erros comuns
- Pagar achando que termina. Não há garantia de receber a chave nem de que os dados não serão publicados.
- Deixar a cópia de segurança com a mesma senha da rede.
- Achar que a cópia resolve tudo. Ela não desfaz o vazamento.

## Para quem já tem experiência
- Separe a conta que administra as cópias da que administra o resto.
- O intervalo entre a entrada e a cobrança é a sua chance: alerte sobre cópia apagada, proteção desligada e conta nova de administrador.
- Ensaie a volta do **conjunto**, na ordem certa: identidade primeiro, depois banco, depois aplicações.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
