import type { APIRoute, GetStaticPaths } from 'astro';
import { FLOUR_GROUND_TILES, flourGroundSvg, type FlourGroundTile } from '../../../lib/flourGround';

// The three dust tiles of the flour ground (F-Staub b), drawn at build time:
// /assets/textures/flour-ground-still.svg, -air-a.svg, -air-b.svg.
export const getStaticPaths: GetStaticPaths = () =>
  Object.keys(FLOUR_GROUND_TILES).map((tile) => ({ params: { tile } }));

export const GET: APIRoute = ({ params }) =>
  new Response(flourGroundSvg(params.tile as FlourGroundTile), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
