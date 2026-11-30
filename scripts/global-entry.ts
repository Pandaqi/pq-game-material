/* Entry for the standalone browser build (`dist/pq-game-material.global.js`).
 *
 * It exposes the whole library as `window.PQ_GAME_MATERIAL`, which is what a page that loads one
 * <script> tag and calls `PQ_GAME_MATERIAL.loadGame(config)` expects. Bundlers should import the
 * package instead: they get the same code without the global.
 */
import * as pqGameMaterial from "../src/index";

(globalThis as any).PQ_GAME_MATERIAL = pqGameMaterial;
