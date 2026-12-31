---
id: green_software
tipo: abordagem
nome: Green software
descricao: Projetar e operar software para reduzir energia e carbono por unidade de trabalho, sem perder o resultado que o produto entrega.
exemplo: Mover processamento em lote para uma região e horário com energia mais limpa reduz a intensidade de carbono da mesma tarefa.
quando_usar:
  - Ao escolher arquitetura, região, horário de lote ou retenção
  - Ao revisar custo e eficiência de recurso ocioso
  - Ao responder a meta de sustentabilidade ou relatório de emissão
quando_evitar:
  - Como marketing sem medição
  - Para cortar confiabilidade ou experiência em nome de número verde
status: rascunho
fonte_ids:
  - sci
  - green_principles
fontes:
  - id: sci
    tipo: artigo
    titulo: Software Carbon Intensity Specification
    link: https://sci.greensoftware.foundation/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: green_principles
    tipo: artigo
    titulo: Green Software Principles
    link: https://principles.green/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - sustentabilidade
  - custo
---
# Green software
Software não consome energia sozinho; ele demanda CPU, memória, rede, armazenamento e dispositivo. A métrica útil é carbono por unidade de trabalho, não carbono total isolado.

## Onde o impacto aparece
- Uso de CPU e GPU, incluindo ocioso.
- Memória alocada e retida.
- Transferência e armazenamento de dado.
- Fabricação e troca de hardware.
- Região e horário em que a carga roda.
- Retenção e reprocessamento desnecessário.

## Princípios
- Eficiência: fazer o mesmo com menos recurso.
- Intensidade de carbono: escolher energia e região mais limpas.
- Consciência de hardware: usar melhor o que já existe e prolongar a vida.
- Consciência de demanda: evitar trabalho que ninguém consome.
- Medição: sem dado, a decisão vira estimativa.

## Como aplicar
1. Defina a unidade de trabalho e a fronteira de medição.
2. Meça consumo e intensidade de carbono no cenário real.
3. Priorize ocioso, reprocessamento e transferência evitável.
4. Ajuste região, horário, cache e retenção.
5. Verifique o efeito no custo, na latência e na confiabilidade.

## Trade-offs
- Região mais limpa pode ter latência maior.
- Processar em lote à noite pode atrasar resultado.
- Comprimir mais economiza rede e gasta CPU.
- Retenção menor reduz carbono e pode afetar auditoria.
- [[finops_e_custo_unitario|FinOps]] e green software se reforçam, mas não são a mesma coisa.

## Sinais de alerta
- Recurso ocioso ligado 24 horas.
- Pipeline que reprocessa tudo sem necessidade.
- Dado duplicado e retido sem uso.
- Relatório de carbono sem unidade e sem fronteira.
- Meta ambiental que ignora experiência e confiabilidade.

Relacionado: [[finops_e_custo_unitario|FinOps e custo unitário]], [[plataforma_e_devex|Plataforma e experiência de desenvolvimento]] e [[storage_engines|Motores de armazenamento]].
