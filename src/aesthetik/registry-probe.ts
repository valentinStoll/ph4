/**
 * Switch probe of the aesthetics round (agent 20): `?stil=0a` sets
 * `data-stil-0="a"` and changes nothing else. It exists so the switch, the
 * page swap and the panel can be tested before any proposal is built
 * (tests/aesthetik-infra.spec.ts). Listed in the panel, not in the gallery.
 */
import type { StyleProposal } from './types';

export const STYLES_PROBE: StyleProposal[] = [
  {
    number: 0,
    title: 'Schalter-Probe',
    summary: 'Setzt nur das Attribut am html-Element, ändert nichts an der Seite.',
    area: 'probe',
    tryPath: '/',
    versions: [{ id: 'a', label: 'nur das Attribut, keine Wirkung', built: true }],
  },
];
