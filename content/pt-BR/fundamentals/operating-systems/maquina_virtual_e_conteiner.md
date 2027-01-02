---
id: maquina_virtual_e_conteiner
tipo: abordagem
nome: "Máquina virtual e contêiner"
descricao: "Duas formas de rodar programas separados no mesmo computador: uma imita um computador inteiro, a outra isola só o programa."
exemplo: "A loja roda em um contêiner com a versão certa da linguagem. O mesmo pacote roda no notebook de quem desenvolve e no servidor."
quando_usar:
  - "Quando funciona na sua máquina e falha no servidor"
  - "Ao escolher onde um sistema vai rodar"
quando_evitar:
  - "Num programa pequeno que a sua plataforma já sabe rodar direto"
status: publicado
fonte_ids:
  - nist_conteineres
  - o_que_e_conteiner
  - ostep_maquina_virtual
fontes:
  - id: nist_conteineres
    tipo: artigo
    titulo: "NIST SP 800-190, Application Container Security Guide"
    link: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: o_que_e_conteiner
    tipo: artigo
    titulo: "What is a container? (Docker Docs)"
    link: https://docs.docker.com/learn/content/what-is-a-container/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ostep_maquina_virtual
    tipo: artigo
    titulo: "Operating Systems, Three Easy Pieces: Virtual Machine Monitors"
    link: https://pages.cs.wisc.edu/~remzi/OSTEP/vmm-intro.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - sistema-operacional
  - infraestrutura
---
# Máquina virtual e contêiner

## A ideia
**Máquina virtual** é uma casa no terreno: tem encanamento e luz próprios. **Contêiner** é um apartamento: tem porta e chave, mas divide o encanamento do prédio. O encanamento, aqui, é o **núcleo do sistema operacional**.

```mermaid
flowchart TD
  Q{"O que você precisa separar?"}:::foco
  Q -- "só o meu programa e as dependências dele" --> C["Contêiner: leve, divide o núcleo"]:::bom
  Q -- "outro sistema, ou gente em quem não confio" --> V["Máquina virtual: pesada, núcleo próprio"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Um contêiner não é um computador pequeno. É **um processo comum, com paredes em volta**. Os dois também andam juntos: é comum rodar contêineres dentro de uma máquina virtual.

## Três palavras que confundem
- **Imagem:** o pacote pronto, com o programa e tudo de que ele precisa. Não muda.
- **Contêiner:** a imagem rodando. Pode haver dez da mesma imagem.
- **Registro:** o lugar onde as imagens ficam guardadas para outros baixarem.

## Comparando
| | Máquina virtual | Contêiner |
|---|---|---|
| Traz | Um sistema inteiro | O programa e as dependências |
| Núcleo | Próprio | Dividido com os vizinhos |
| Para iniciar | Precisa ligar um sistema | Só inicia um processo |
| Separação | Mais forte | Mais fraca |

## Boas práticas para começar
1. Um contêiner, um trabalho.
2. Guarde os dados fora dele. Apagou o contêiner, apagou o que estava dentro.
3. Para mudar algo, gere uma imagem nova. Não conserte por dentro um que está rodando.
4. Use uma base pequena, com versão fixa, e atualize com frequência.
5. Rode sem usuário administrador e com limite de memória e de processador.
6. Nunca ponha senha dentro da imagem. Quem baixa a imagem lê a senha.

## Erros comuns
- Achar que o contêiner protege tanto quanto uma máquina virtual.
- Usar a versão "mais recente" e receber outra coisa no mês seguinte.
- Adotar um orquestrador para três contêineres. O custo de operar vem junto.

## Para quem já tem experiência
- O isolamento vem do próprio núcleo: um recurso limita o que o processo **vê**, outro limita quanto ele **usa**. Falha no núcleo atinge todos os vizinhos.
- Para código de terceiros, some uma máquina virtual leve por carga ou um núcleo intermediário.
- Ordene a imagem do que muda menos para o que muda mais. A construção reaproveita as camadas até a primeira que mudou.
- Construa em duas etapas: uma com as ferramentas, outra só com o resultado. Menos peso e menos falhas para corrigir.
- Sem limite de memória, um vizinho guloso derruba os outros.

## Próximo passo
Quer colocar no ar? Siga [[fazer_deploy|Como fazer deploy]].

Relacionado: [[processo_e_memoria|Processo e memória]], [[sidecar|Sidecar]], [[ambientes|Ambientes]] e [[least_privilege|Menor privilégio]].
