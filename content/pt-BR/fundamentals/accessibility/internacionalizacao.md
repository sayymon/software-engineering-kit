---
id: internacionalizacao
tipo: abordagem
nome: "Internacionalização"
descricao: "Preparar o produto para qualquer idioma e região, de modo que entrar num país novo seja traduzir, e não reescrever o código."
exemplo: "A entrega marcada para 03/04 chegou no dia 4 de março, e não em 3 de abril. Quem escreveu e quem leu estavam em países diferentes."
quando_usar:
  - "Quando o produto vai para outro idioma ou país, ou pode ir um dia"
  - "Ao mostrar data, hora, dinheiro, número ou nome de pessoa"
quando_evitar:
  - "Para traduzir tudo de uma vez sem ter público: prepare o código e traduza o que será usado"
status: publicado
fonte_ids:
  - w3c_i18n_e_l10n
  - w3c_tamanho_do_texto
  - w3c_nomes_de_pessoas
  - cldr_plurais
fontes:
  - id: w3c_i18n_e_l10n
    tipo: artigo
    titulo: "Localization vs. Internationalization (W3C)"
    link: https://www.w3.org/International/questions/qa-i18n
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: w3c_tamanho_do_texto
    tipo: artigo
    titulo: "Text size in translation (W3C)"
    link: https://www.w3.org/International/articles/article-text-size
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: w3c_nomes_de_pessoas
    tipo: artigo
    titulo: "Personal names around the world (W3C)"
    link: https://www.w3.org/International/questions/qa-personal-names
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: cldr_plurais
    tipo: artigo
    titulo: "Plural Rules (Unicode CLDR)"
    link: https://cldr.unicode.org/index/cldr-spec/plural-rules
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - i18n
  - interface
---
# Internacionalização

## A ideia
Uma tomada com adaptador funciona em qualquer país: a viagem muda só a ponta. **Internacionalizar** é fazer o aparelho aceitar o adaptador. **Localizar** é encaixar a ponta de cada lugar: o idioma, a data, a moeda.

```mermaid
flowchart TD
  D["O sistema guarda: 2027-04-03 e 1234.5"]:::foco --> B["Brasil: 03/04/2027 e 1.234,50"]:::bom
  D --> E["Estados Unidos: 4/3/2027 e 1,234.50"]:::bom
  D --> A["Alemanha: 3.4.2027 e 1.234,50"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

**Guarde o dado neutro e mostre do jeito da pessoa.**

## O que muda de um lugar para outro
- **Tamanho do texto:** uma palavra curta em inglês pode ocupar duas ou três vezes mais em outro idioma.
- **Plural:** o português tem "item" e "itens". Outros idiomas têm até seis formas.
- **Direção:** árabe e hebraico se leem da direita para a esquerda, e a tela acompanha.
- **Nome de pessoa:** nem todos têm nome e sobrenome. Um campo só, "Nome completo", serve a mais gente.
- **Endereço, telefone e ordem alfabética** também mudam.

## Passo a passo
1. Tire os textos do código e ponha em arquivos por idioma.
2. Escreva a frase inteira, com espaço para o valor: "Você tem {n} itens". Nunca junte pedaços.
3. Use o formatador pronto da sua linguagem para data, número, moeda e plural.
4. Guarde a hora num padrão único (UTC), e o fuso da pessoa à parte.
5. Teste com textos esticados e cheios de acentos, antes de ter tradução. Tudo o que aparecer normal ficou preso no código.
6. Dê contexto a quem traduz: onde aparece, e o que a palavra quer dizer ali.

## Erros comuns
- Deduzir o idioma pelo país. Deixe a pessoa escolher, e lembre a escolha.
- Usar bandeira para representar idioma. Escreva "Português", "English".
- Converter o preço só trocando o símbolo da moeda.
- Botão com largura fixa.
- Validar nome aceitando só letras sem acento.

## Para quem já tem experiência
- Compromisso no futuro se guarda com a hora local e o **nome** do fuso. As regras de horário de verão mudam, e a conta em UTC fica errada.
- Idioma, região, moeda e fuso são quatro escolhas independentes.
- Comparar e ordenar texto depende do idioma. Combine banco e aplicação na mesma regra.
- Use início e fim, em vez de esquerda e direita, nos estilos. A tela invertida sai quase de graça.
- Falhe na integração quando faltar tradução, e mostre o idioma de origem em produção, nunca a chave.

## Próximo passo
Mostre a tela a uma pessoa daquele país, com a ajuda do [[tec_teste_de_usabilidade|Teste de usabilidade]].

Relacionado: [[principios_de_acessibilidade|Princípios de acessibilidade]], [[leitor_de_tela|Leitor de tela]] e [[input_validation|Validação de entradas]].
