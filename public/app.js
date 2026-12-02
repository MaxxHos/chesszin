import { Chess } from './chess.js';
import { OPENINGS, PUZZLES } from './data.js';

const $ = id => document.getElementById(id);
const NAMES = { k: 'rei', q: 'dama', r: 'torre', b: 'bispo', n: 'capivara', p: 'peão' };

const game = new Chess();
let mode = 'openings', idx = 0, ply = 0, me = 'w', selected = null, hint = null, done = false;
const items = () => mode === 'openings' ? OPENINGS : PUZZLES;
// lista de lances esperados em UCI (aberturas convertidas a partir do SAN)
let line = [];

function toUci(fen, sans) {
  const g = new Chess(fen);
  return sans.map(s => { const m = g.move(s); return m.from + m.to + (m.promotion || ''); });
}

function start() {
  const it = items()[idx];
  if (mode === 'openings') { game.reset(); line = toUci(game.fen(), it.moves.split(' ')); me = it.side; }
  else { game.load(it.fen); line = it.sol; me = game.turn(); }
  ply = 0; selected = hint = null; done = false;
  say(mode === 'openings' ? `Jogue a ${it.name} de ${me === 'w' ? 'brancas' : 'pretas'}.` : `${me === 'w' ? 'Brancas' : 'Pretas'} jogam e dão mate.`);
  render();
  if (game.turn() !== me) setTimeout(reply, 400);
}

function play(u) { return game.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }); }

function reply() { play(line[ply++]); render(); finishIfDone(); }

function finishIfDone() {
  if (ply < line.length) return;
  done = true;
  say(mode === 'openings' ? 'Linha completa! A capivara aprova. 🎉' : 'Mate! Puzzle resolvido. 🎉');
}

function tryMove(from, to) {
  let m;
  try { m = play(from + to); } catch { return false; }
  const u = m.from + m.to + (m.promotion || '');
  const lastOfPuzzle = mode === 'puzzles' && ply === line.length - 1 && game.isCheckmate();
  if (u !== line[ply] && !lastOfPuzzle) {
    game.undo();
    say(mode === 'openings' ? 'Não é a linha teórica. Tente de novo!' : 'Não é o melhor lance. Tente de novo!');
    $('board').classList.remove('shake'); void $('board').offsetWidth; $('board').classList.add('shake');
    return true;
  }
  ply++; hint = null;
  say('Isso!');
  finishIfDone();
  if (!done) setTimeout(reply, 400);
  return true;
}

function click(sq) {
  if (done || game.turn() !== me) return;
  if (selected && tryMove(selected, sq)) { selected = null; return render(); }
  const p = game.get(sq);
  selected = p && p.color === me && sq !== selected ? sq : null;
  render();
}

function render() {
  const board = $('board'), last = game.history({ verbose: true }).at(-1);
  const targets = selected ? game.moves({ square: selected, verbose: true }).map(m => m.to) : [];
  board.innerHTML = '';
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const file = me === 'w' ? c : 7 - c, rank = me === 'w' ? 7 - r : r;
    const sq = 'abcdefgh'[file] + (rank + 1), p = game.get(sq);
    const b = document.createElement('button');
    b.className = `sq ${(file + rank) % 2 ? 'l' : 'd'}`;
    if (last && (sq === last.from || sq === last.to)) b.classList.add('last');
    if (sq === selected) b.classList.add('sel');
    if (sq === hint) b.classList.add('hint');
    if (targets.includes(sq)) b.classList.add('dot');
    if (c === 0 || r === 7) { b.classList.add('coord'); b.dataset.c = (c === 0 ? rank + 1 : '') + (r === 7 ? 'abcdefgh'[file] : ''); }
    b.setAttribute('aria-label', sq + (p ? ` ${NAMES[p.type]} ${p.color === 'w' ? 'branco' : 'preto'}` : ''));
    if (p) b.innerHTML = `<img src="pieces/${p.color}${p.type.toUpperCase()}.svg" alt="">`;
    b.onclick = () => click(sq);
    board.append(b);
  }
  const h = game.history();
  $('history').innerHTML = h.filter((_, i) => i % 2 === 0).map((s, i) => `<li>${s} ${h[2 * i + 1] || ''}</li>`).join('');
}

function say(t) { $('msg').textContent = t; }

function fillPick() {
  $('pick').innerHTML = items().map((it, i) => `<option value="${i}">${it.name}${it.side ? (it.side === 'w' ? ' — brancas' : ' — pretas') : ''}</option>`).join('');
  $('pick').value = idx;
}

document.querySelectorAll('.tab').forEach(t => t.onclick = () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x === t));
  mode = t.dataset.mode; idx = 0; fillPick(); start();
});
$('pick').onchange = e => { idx = +e.target.value; start(); };
$('restart').onclick = start;
$('next').onclick = () => { idx = (idx + 1) % items().length; $('pick').value = idx; start(); };
$('hint').onclick = () => { if (!done && game.turn() === me) { hint = line[ply].slice(0, 2); say('Mexa a peça destacada.'); render(); } };

fillPick();
start();
