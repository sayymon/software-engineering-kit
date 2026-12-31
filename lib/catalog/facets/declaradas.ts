// SPDX-License-Identifier: MIT
// The only list of filter dimensions of the Catalogo (spec atributos-e-filtros, Requirement 3). A front matter field becomes
// a filter only by being listed here, in this order. `faixaPreco` is computed by the catalog API.
export const FACETAS_DECLARADAS = [
  'tipo',
  'fonte_tipo',
  'categorias',
  'casosDeUso',
  'formasDeEntrega',
  'plataformas',
  'linguagens',
  'porte',
  'segmentos',
  'modeloContratacao',
  'faixaPreco',
  'licenca',
  'empresa',
  'papeis',
  'tecnicas',
  'colecao',
] as const;
