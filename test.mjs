// Valida aberturas e prova que cada puzzle é mate forçado com primeiro lance único. Rode: node test.mjs
import assert from 'node:assert';
import { Chess } from './public/chess.js';
import { OPENINGS, PUZZLES } from './public/data.js';

const uci = m => m.from + m.to + (m.promotion || '');
// o lance m força mate em n (contando m)?
function forces(g, m, n) {
  g.move(m);
  const ok = g.isCheckmate() || (n > 1 && !g.isGameOver() && g.moves({ verbose: true }).every(r => { g.move(r); const x = g.moves({ verbose: true }).some(m2 => forces(g, m2, n - 1)); g.undo(); return x; }));
  g.undo();
  return ok;
}

for (const o of OPENINGS) {
  const g = new Chess();
  for (const s of o.moves.split(' ')) assert.ok(g.move(s).san === s, `${o.name}: ${s} não é SAN canônico`);
}
for (const p of PUZZLES) {
  const g = new Chess(p.fen);
  const n = Math.ceil(p.sol.length / 2);
  const winners = g.moves({ verbose: true }).filter(m => forces(g, m, n));
  if (n > 1) assert.deepStrictEqual(winners.map(uci), [p.sol[0]], `${p.name}: primeiro lance não é único/forçado`);
  for (const u of p.sol) g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  assert.ok(g.isCheckmate(), `${p.name}: linha não termina em mate`);
}
console.log(`ok: ${OPENINGS.length} aberturas, ${PUZZLES.length} puzzles`);
