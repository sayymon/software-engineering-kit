// SPDX-License-Identifier: MIT
// The stage of the 3D view: loads the scene when the person wants it, switches between scene and list, and keeps the list
// working when there is no WebGL or the scene fails (Requirement 6).
import { menosMovimento } from '../../common/scripts/movimento';
import type { Cena, Estado } from './renderer';
import { criarRotulos } from './rotulos';

const CHAVE = 'software-engineering-kit:datacenter-vista';

const temWebgl = (): boolean => {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
};

export function criarPalco(host: HTMLElement, t: (chave: string) => string) {
  const porId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  const palco = porId('dc-palco');
  const tela = porId('dc-tela');
  const trocar = porId<HTMLButtonElement>('dc-vista');
  const recentrar = porId<HTMLButtonElement>('dc-recentrar');
  const pausa = porId<HTMLButtonElement>('dc-pausa');
  const falha = porId('dc-semcena');
  const rotulos = criarRotulos(porId('dc-rotulos'));
  const lembrar = (v: string) => {
    try {
      localStorage.setItem(CHAVE, v);
    } catch {}
  };
  let querCena = true;
  try {
    querCena = localStorage.getItem(CHAVE) !== 'lista';
  } catch {}

  let cena: Cena | undefined;
  let carga: Promise<void> | undefined;
  let estado: Estado | undefined;
  let parado = false;
  let veioDaCena = false;

  const botao = () => {
    trocar.textContent = t(querCena ? 'dc.ui.soLista' : 'dc.ui.verCena');
    palco.hidden = !querCena;
  };
  const semCena = (erro?: unknown) => {
    if (erro) console.warn(erro);
    cena?.destruir();
    cena = undefined;
    palco.hidden = true;
    trocar.hidden = true;
    falha.hidden = false;
  };

  async function carregar(): Promise<void> {
    if (!temWebgl()) return semCena();
    try {
      const { criarCena } = await import('./renderer-3d');
      cena = criarCena(tela, {
        rotulos,
        perdeu: () => semCena(),
        ir: (href) => {
          veioDaCena = true;
          location.hash = href.slice(href.indexOf('#') + 1);
        },
      });
      pausa.hidden = menosMovimento();
      cena.pausar(parado || menosMovimento());
      if (estado) cena.mostrar(estado, false);
      tela.dataset.pronta = 'true';
    } catch (e) {
      semCena(e);
    }
  }

  trocar.hidden = false;
  botao();
  trocar.onclick = () => {
    querCena = !querCena;
    lembrar(querCena ? '3d' : 'lista');
    botao();
    if (querCena && !cena) carga ??= carregar();
  };
  recentrar.onclick = () => cena?.recentrar();
  pausa.onclick = () => {
    parado = !parado;
    pausa.textContent = t(parado ? 'dc.ui.retomar' : 'dc.ui.pausar');
    cena?.pausar(parado);
  };
  porId('dc-esquerda').onclick = () => cena?.girar(-0.25);
  porId('dc-direita').onclick = () => cena?.girar(0.25);
  tela.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('.dc-rotulo')) veioDaCena = true;
  });
  // A card with the pointer or the focus lights its rack or door.
  const acender = (e: Event) => {
    const c = (e.target as HTMLElement).closest<HTMLElement>('[data-rack], [data-porta], [data-item]');
    cena?.realcar(c?.dataset.rack ?? c?.dataset.porta ?? c?.dataset.item);
  };
  host.addEventListener('focusin', acender);
  host.addEventListener('pointerover', acender);

  return {
    mostrar(novo: Estado): void {
      estado = novo;
      if (cena) cena.mostrar(novo, !menosMovimento());
      else if (querCena && falha.hidden) carga ??= carregar();
    },
    /** True once when the step came from a click in the scene, so the page keeps the scene in view. */
    daCena(): boolean {
      const v = veioDaCena;
      veioDaCena = false;
      return v;
    },
  };
}
