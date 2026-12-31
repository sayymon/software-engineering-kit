// SPDX-License-Identifier: MIT
// "Copiar link" of a demand (spec variantes-e-fluxos-3d): copies the address with the whole configuration and says so. When the
// browser refuses the copy, a field shows the link already selected.

export interface CopiarLink {
  readonly elemento: HTMLElement;
  destruir(): void;
}

const DURACAO_MS = 2500;

export function criarCopiarLink(doc: Document, t: (chave: string) => string, link: () => string): CopiarLink {
  const raiz = doc.createElement('div');
  raiz.className = 'flow-copiar';
  const botao = doc.createElement('button');
  botao.type = 'button';
  botao.dataset.flowCopiar = '';
  botao.textContent = t('flow.copiar');
  const estado = doc.createElement('span');
  estado.className = 'sr-only';
  estado.setAttribute('role', 'status');
  const campo = doc.createElement('input');
  campo.type = 'text';
  campo.readOnly = true;
  campo.hidden = true;
  campo.setAttribute('aria-label', t('flow.copiar.campo'));
  raiz.append(botao, estado, campo);
  let relogio: ReturnType<typeof setTimeout> | undefined;

  const voltarAoNormal = (): void => {
    botao.textContent = t('flow.copiar');
    estado.textContent = '';
  };
  const copiar = async (): Promise<void> => {
    const texto = link();
    clearTimeout(relogio);
    try {
      await doc.defaultView!.navigator.clipboard.writeText(texto);
      campo.hidden = true;
      botao.textContent = t('flow.copiar.feito');
      estado.textContent = t('flow.copiar.feito');
      relogio = setTimeout(voltarAoNormal, DURACAO_MS);
    } catch {
      voltarAoNormal();
      campo.value = texto;
      campo.hidden = false;
      campo.focus();
      campo.select();
    }
  };
  const aoClicar = (): void => void copiar();
  botao.addEventListener('click', aoClicar);
  return {
    elemento: raiz,
    destruir() {
      clearTimeout(relogio);
      botao.removeEventListener('click', aoClicar);
      raiz.remove();
    },
  };
}
