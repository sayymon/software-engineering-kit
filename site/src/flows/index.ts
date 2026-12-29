// SPDX-License-Identifier: MIT
// Public API of the flows context in the site (ADR 0008). The islands are mounted by `components/FlowIsland.astro`
// and `components/FluxosPalco.astro`.
export * from './render/flow';
export * from './render/api';
export { matrizDePapeis } from './render/papel';
export { cicloDoPrograma } from './render/ritos';
export { renderPlantao, rotaDoPlantao, temPlantao } from './render/plantao';
export { NOTAS_FLOWS } from './render/notas';
