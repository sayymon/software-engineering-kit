---
id: bloco_arquivo_e_objeto
tipo: abordagem
nome: "Bloco, arquivo e objeto"
descricao: "Três formas de guardar dados em disco ou na nuvem: pedaços numerados, pastas compartilhadas ou itens com etiqueta."
exemplo: "O banco de dados fica em bloco, a pasta que o time divide fica em arquivo, e as fotos enviadas pelos clientes ficam em objeto."
quando_usar:
  - "Ao decidir onde guardar fotos, vídeos, banco de dados ou cópias de segurança"
  - "Quando a conta de armazenamento cresce sem parar"
quando_evitar:
  - "Para dados que você precisa filtrar e somar: isso é trabalho de banco de dados"
status: publicado
fonte_ids:
  - comparacao_de_armazenamento
  - armazenamento_redhat
fontes:
  - id: comparacao_de_armazenamento
    tipo: artigo
    titulo: "Object, block and file storage compared (AWS)"
    link: https://aws.amazon.com/compare/the-difference-between-block-file-object-storage/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: armazenamento_redhat
    tipo: artigo
    titulo: "File storage, block storage, or object storage? (Red Hat)"
    link: https://www.redhat.com/en/topics/data-storage/file-block-object-storage
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - armazenamento
  - infraestrutura
---
# Bloco, arquivo e objeto

## A ideia
**Bloco** é um caderno em branco: você escreve em qualquer página. **Arquivo** é um armário com pastas que o time divide. **Objeto** é um guarda-volumes: entrega a mala, recebe uma etiqueta, e só mexe nela retirando a mala inteira.

```mermaid
flowchart TD
  Q{"O que você vai guardar?"}:::foco
  Q -- "o disco de um banco ou de uma máquina" --> B["Bloco"]:::bom
  Q -- "pastas que vários programas abrem" --> A["Arquivo"]:::bom
  Q -- "fotos, vídeos, backups, páginas" --> O["Objeto"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Comparando
- **Bloco:** o mais rápido para mudar um pedacinho. Costuma servir a uma máquina por vez, e você paga pelo tamanho reservado.
- **Arquivo:** pastas e permissões que todo programa entende. Várias máquinas ao mesmo tempo. Custa mais para crescer.
- **Objeto:** cresce quase sem limite e custa pouco. Cada item tem um endereço e etiquetas. Para mudar uma parte, grava-se o item de novo.

## Receita para fotos enviadas por clientes
1. Guarde a foto em objeto e, no banco, só o endereço dela.
2. Deixe o espaço **privado**. Para mostrar, gere um link que vence em minutos.
3. Confira tipo e tamanho antes de aceitar.
4. Use um nome gerado por você, e não o que a pessoa mandou.
5. Crie uma regra que apague ou mude para um plano barato o que ficou velho.

## Erros comuns
- Deixar o espaço de objetos aberto para a internet. É assim que muitos dados vazam.
- Guardar fotos dentro do banco. Ele incha, e a cópia de segurança fica lenta.
- Gravar arquivos no disco do contêiner. Some quando ele reinicia.
- Tratar objeto como pasta comum: "renomear" uma pasta copia tudo, item por item.

## Para quem já tem experiência
- No objeto, o preço por gigabyte engana. Some pedidos, saída de dados e tempo mínimo nos planos frios. Milhões de itens minúsculos saem caro em pedidos.
- Envio grande vai em partes, direto do navegador, com link assinado. Apague as partes de envios que não terminaram.
- Ligue versões e trava contra exclusão no que não pode sumir.
- No bloco, olhe operações por segundo e vazão, e não só o tamanho. O limite da máquina pode chegar antes do limite do disco.

## Próximo passo
Guardou? Agora proteja: [[backup_e_restauracao|Backup e restauração]].

Relacionado: [[storage_engines|Motores de armazenamento]], [[claim_check|Claim check]] e [[least_privilege|Menor privilégio]].
