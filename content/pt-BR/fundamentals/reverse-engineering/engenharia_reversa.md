---
id: engenharia_reversa
tipo: abordagem
nome: Engenharia reversa
descricao: Entender como um software funciona a partir do que ele entrega e faz, quando o código-fonte ou a documentação não estão disponíveis.
exemplo: 'Um time precisa integrar com um serviço legado sem fonte: observa as chamadas, descompila o cliente autorizado e documenta o protocolo com evidências.'
quando_usar:
  - Um sistema que você opera perdeu o código-fonte ou a documentação.
  - É preciso interoperar, auditar ou analisar um artefato suspeito com autorização.
quando_evitar:
  - Quando não há autorização ou a licença proíbe a análise e não há exceção legal aplicável.
status: rascunho
publico: false
fonte_ids:
  - mastg
  - dmca_1201
  - lei_9609
dataVerificacao: '2026-11-29'
tags:
  - engenharia-reversa
  - fundamentos
---
# Engenharia reversa
> **Não é aconselhamento jurídico.** Confirme licença e lei aplicável antes de analisar software de terceiros.

## Fundamentos
1. **Autorização e escopo** vêm antes da técnica: o que pode ser examinado, por quem e para quê.
2. **Pergunta específica:** responda "como o pedido é assinado?", não "como o sistema todo funciona?".
3. **Hipótese e evidência:** cada conclusão aponta o trecho, a chamada ou o tráfego que a sustenta.
4. **Isolamento:** alvo desconhecido é hostil até prova em contrário.
5. **Níveis de leitura:** artefato (formato, textos, dependências), estrutura (funções e fluxo) e comportamento (execução).

## Processo
Triagem, [[analise_estatica|análise estática]], [[analise_dinamica|análise dinâmica]], registro das evidências e confirmação. O passo a passo está em [[fazer_engenharia_reversa|Como fazer engenharia reversa]].

## Limites legais
- **EUA:** o 17 U.S.C. §1201(f) permite a quem obteve legitimamente o direito de usar uma cópia contornar um controle de acesso com o único fim de identificar o necessário para a interoperabilidade de um programa criado de forma independente, com condições.
- **Brasil:** o artigo 6º da Lei 9.609/1998 lista o que não ofende os direitos do titular (cópia de salvaguarda, citação didática, semelhança funcional e integração para uso próprio). Ele não menciona engenharia reversa nem descompilação: o enquadramento é **não verificado** e pede apoio jurídico.
- Licença e termos de uso podem restringir a análise mesmo quando a ferramenta permite.

## Técnicas
- [[analise_estatica|Análise estática]] e [[descompilacao|descompilação]]
- [[analise_dinamica|Análise dinâmica]]
- [[reconstrucao_clean_room|Reconstrução clean room]]
- [[ofuscacao_e_desofuscacao|Ofuscação e desofuscação]]
