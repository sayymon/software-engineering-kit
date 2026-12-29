// SPDX-License-Identifier: MIT
// Pagefind search page script. Loads the index from the built files, no server needed.
import { chaveDeBusca, indexar, type Termo } from '@lib/common/glossario';
import { ordenarPorRelevancia } from './relevancia';

type PagefindResult = { url: string; excerpt: string; content: string; meta: { title?: string } };
/** Results read to classify relevance (D09, D10): the engine order past this point no longer brings whole-word matches. */
const LIDOS = 200;
type PagefindApi = {
  options: (o: Record<string, unknown>) => Promise<void>;
  search: (q: string, o?: Record<string, unknown>) => Promise<{ results: Array<{ data: () => Promise<PagefindResult> }> }>;
};

const form = document.getElementById('search-form') as HTMLFormElement | null;
if (form) {
  const base = form.dataset.base ?? '';
  const status = document.getElementById('search-status') as HTMLElement;
  const list = document.getElementById('search-results') as HTMLOListElement;
  const input = document.getElementById('search-q') as HTMLInputElement;
  const layerSel = document.getElementById('search-layer') as HTMLSelectElement;
  let api: Promise<PagefindApi> | undefined;

  const load = () =>
    (api ??= (async () => {
      const url = `${base}/pagefind/pagefind.js`;
      const mod = (await import(/* @vite-ignore */ url)) as PagefindApi;
      await mod.options({ baseUrl: `${base}/` });
      return mod;
    })());

  let glossario: Promise<Map<string, Termo>> | undefined;
  const definicao = document.getElementById('search-definicao') as HTMLElement;

  /** The term the query names (its name or an acronym), above the results. The search works the same without the glossary. */
  async function mostrarDefinicao(q: string) {
    definicao.hidden = true;
    if (!q) return;
    glossario ??= fetch(`${base}/${form!.dataset.locale}/api/glossario.json`)
      .then((r) => (r.ok ? r.json() : { termos: [] }))
      .then((d: { termos: Termo[] }) => indexar(d.termos))
      .catch(() => new Map<string, Termo>());
    const termo = (await glossario).get(chaveDeBusca(q));
    if (!termo || input.value.trim() !== q) return;
    const link = definicao.querySelector('a') as HTMLAnchorElement;
    link.href = termo.url;
    link.textContent = termo.nome;
    (definicao.querySelector('span') as HTMLElement).textContent = termo.aliases.join(', ');
    (definicao.querySelector('p:last-child') as HTMLElement).textContent = termo.descricao;
    definicao.hidden = false;
  }

  const withBase = (u: string) => (base && !u.startsWith(`${base}/`) ? `${base}${u}` : u);

  async function run() {
    const q = input.value.trim();
    list.textContent = '';
    void mostrarDefinicao(q);
    if (!q) {
      status.textContent = '';
      return;
    }
    status.textContent = form!.dataset.msgLoading ?? '';
    try {
      const pf = await load();
      const layer = layerSel.value;
      const res = await pf.search(q, layer ? { filters: { layer } } : {});
      const lidos = await Promise.all(res.results.slice(0, LIDOS).map((r) => r.data()));
      const { inteiros, prefixos } = ordenarPorRelevancia(
        q,
        lidos,
        (it) => `${it.meta.title ?? ''} ${it.content}`,
        (it) => it.meta.title ?? '',
      );
      const total = inteiros.length + prefixos.length;
      const items = [...inteiros, ...prefixos].slice(0, 50);
      const msg = total === 0 ? form!.dataset.msgNone : inteiros.length === 0 ? form!.dataset.msgPrefix?.replace('{q}', q) : form!.dataset.msgCount;
      status.textContent = (msg ?? '').replace('{n}', String(total));
      status.dataset.casamento = total === 0 ? 'nenhum' : inteiros.length === 0 ? 'prefixo' : 'inteiro';
      for (const it of items) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = withBase(it.url);
        a.textContent = it.meta.title ?? it.url;
        const p = document.createElement('p');
        p.innerHTML = it.excerpt;
        li.append(a, p);
        list.append(li);
      }
    } catch {
      status.textContent = form!.dataset.msgError ?? '';
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const u = new URL(location.href);
    if (input.value.trim()) u.searchParams.set('q', input.value.trim());
    else u.searchParams.delete('q');
    history.replaceState(null, '', u);
    void run();
  });
  input.value = new URLSearchParams(location.search).get('q') ?? '';
  if (input.value) void run();
}
