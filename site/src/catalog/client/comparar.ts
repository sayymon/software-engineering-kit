// SPDX-License-Identifier: MIT
// Filters, choice of up to four models and cost of a task in the model comparison. The state lives in the URL, so a link
// opens the same view. Without this script the page still shows the whole table.
const FILTROS = ['uso', 'modalidade', 'acesso'] as const;

export function montarComparacao(raiz: HTMLElement, win: Window = window): void {
  const doc = raiz.ownerDocument;
  const form = raiz.querySelector<HTMLFormElement>('form');
  const tabela = raiz.querySelector<HTMLTableElement>('.cmp-tabela table');
  const estado = raiz.querySelector<HTMLElement>('[data-estado]');
  const lado = raiz.querySelector<HTMLElement>('[data-lado-a-lado]');
  const cabecaDoCusto = raiz.querySelector<HTMLElement>('th[data-coluna="custo"]');
  if (!form || !tabela || !estado || !lado || !cabecaDoCusto) return;
  const limite = Number(raiz.dataset.limite);
  const linhas = [...tabela.tBodies[0]!.rows];
  const seletor = (f: string) => form.querySelector<HTMLSelectElement>(`[data-filtro="${f}"]`)!;
  const tokens = (f: string) => form.querySelector<HTMLInputElement>(`[data-tokens="${f}"]`)!;
  const caixas = [...tabela.querySelectorAll<HTMLInputElement>('[data-escolher]')];
  const idioma = doc.documentElement.lang || 'pt-BR';

  for (const linha of linhas) {
    const td = linha.insertCell();
    td.dataset.coluna = 'custo';
  }

  const ler = (): void => {
    const p = new URLSearchParams(win.location.search);
    for (const f of FILTROS) seletor(f).value = p.get(f) ?? '';
    // A value the list does not have leaves the select empty: back to "all".
    for (const f of FILTROS) if (seletor(f).selectedIndex < 0) seletor(f).value = '';
    tokens('entrada').value = p.get('te') ?? '';
    tokens('saida').value = p.get('ts') ?? '';
    const ids = (p.get('m') ?? '').split(',').filter((id) => caixas.some((c) => c.dataset.escolher === id));
    for (const c of caixas) c.checked = ids.slice(0, limite).includes(c.dataset.escolher!);
  };

  const gravar = (): void => {
    const url = new URL(win.location.href);
    const por = (k: string, v: string): void => (v ? url.searchParams.set(k, v) : url.searchParams.delete(k));
    for (const f of FILTROS) por(f, seletor(f).value);
    por('te', tokens('entrada').value);
    por('ts', tokens('saida').value);
    por(
      'm',
      caixas
        .filter((c) => c.checked)
        .map((c) => c.dataset.escolher)
        .join(','),
    );
    win.history.replaceState(win.history.state, '', url);
  };

  const custos = (): void => {
    const [te, ts] = [tokens('entrada'), tokens('saida')].map((i) => Math.max(0, Number(i.value) || 0)) as [number, number];
    const ligado = te + ts > 0;
    cabecaDoCusto.hidden = !ligado;
    for (const linha of linhas) {
      const td = linha.querySelector<HTMLElement>('td[data-coluna="custo"]')!;
      td.hidden = !ligado;
      // A price that is not verified comes as an empty attribute: no cost, instead of zero.
      const precos = [te > 0 ? linha.dataset.entrada : '0', ts > 0 ? linha.dataset.saida : '0'];
      td.textContent = precos.some((x) => !x)
        ? cabecaDoCusto.dataset.vazio!
        : `US$ ${((te * Number(precos[0]) + ts * Number(precos[1])) / 1e6).toLocaleString(idioma, { maximumSignificantDigits: 3 })}`;
    }
  };

  const ladoALado = (): void => {
    const escolhidas = linhas.filter((l) => l.querySelector<HTMLInputElement>('[data-escolher]')!.checked);
    lado.hidden = escolhidas.length === 0;
    const destino = lado.querySelector('table')!;
    destino.replaceChildren();
    if (!escolhidas.length) return;
    const titulos = [...tabela.tHead!.rows[0]!.cells];
    titulos.forEach((titulo, i) => {
      if (titulo.hidden) return;
      const linha = destino.insertRow();
      const th = doc.createElement('th');
      th.scope = 'row';
      th.textContent = titulo.textContent;
      linha.append(th);
      for (const l of escolhidas) {
        const copia = l.cells[i]!.cloneNode(true) as HTMLElement;
        copia.querySelector('.cmp-escolher')?.remove();
        if (i === 0) copia.setAttribute('scope', 'col');
        linha.append(copia);
      }
    });
  };

  const aplicar = (): void => {
    const uso = seletor('uso').value;
    let visiveis = 0;
    for (const linha of linhas) {
      const cabe = FILTROS.every((f) => !seletor(f).value || (linha.dataset[f] ?? '').split(' ').includes(seletor(f).value));
      linha.hidden = !cabe;
      if (cabe) visiveis++;
      // With a use case chosen, only the benchmarks that measure it stay.
      for (const li of linha.querySelectorAll<HTMLElement>('.cmp-resultados li'))
        li.hidden = Boolean(uso) && !(li.dataset.casos ?? '').split(' ').includes(uso);
    }
    const marcadas = caixas.filter((c) => c.checked).length;
    for (const c of caixas) c.disabled = !c.checked && marcadas >= limite;
    custos();
    ladoALado();
    estado.textContent = `${estado.dataset.texto!.replace('{n}', String(visiveis)).replace('{total}', String(linhas.length))}${marcadas >= limite ? ` ${estado.dataset.cheio}` : ''}`;
  };

  const mudou = (): void => {
    gravar();
    aplicar();
  };
  form.hidden = false;
  for (const l of tabela.querySelectorAll<HTMLElement>('.cmp-escolher')) l.hidden = false;
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('input', mudou);
  form.addEventListener('reset', () => {
    for (const c of caixas) c.checked = false;
    // The fields go back to their initial value only after this event.
    win.setTimeout(mudou);
  });
  tabela.addEventListener('change', mudou);
  win.addEventListener('popstate', () => {
    ler();
    aplicar();
  });
  ler();
  aplicar();
}
