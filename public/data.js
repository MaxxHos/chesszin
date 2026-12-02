// side = cor que você treina. moves em SAN.
export const OPENINGS = [
  { name: 'Italiana (Giuoco Piano)', side: 'w', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2' },
  { name: 'Ruy López (Espanhola)', side: 'w', moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3' },
  { name: 'Gambito da Dama Recusado', side: 'w', moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4' },
  { name: 'Sistema Londres', side: 'w', moves: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 c5 c3 Nc6 Nbd2 Bd6 Bg3' },
  { name: 'Siciliana Najdorf', side: 'b', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6' },
  { name: 'Defesa Francesa', side: 'b', moves: 'e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7' },
  { name: 'Caro-Kann', side: 'b', moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7' },
  { name: 'Índia do Rei', side: 'b', moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6' },
  { name: 'Escandinava', side: 'b', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5' },
];

// sol em UCI: lances alternados seus / do adversário. Último lance seu: qualquer mate vale.
export const PUZZLES = [
  { name: 'Mate no corredor', fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', sol: ['a1a8'] },
  { name: 'Mate pastor', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', sol: ['h5f7'] },
  { name: 'Mate sufocado da capivara', fen: '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', sol: ['g5f7'] },
  { name: 'Mate do louco', fen: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2', sol: ['d8h4'] },
  { name: 'Mate árabe', fen: '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1', sol: ['a7h7'] },
  { name: 'Corredor das pretas', fen: '3r2k1/8/8/8/8/8/5PPP/6K1 b - - 0 1', sol: ['d8d1'] },
  { name: 'Mate de Légal (mate em 2)', fen: 'rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6', sol: ['c4f7', 'e8e7', 'c3d5'] },
  { name: 'Legado de Philidor (mate em 2)', fen: 'r6k/6pp/7N/8/8/1Q6/8/6K1 w - - 0 1', sol: ['b3g8', 'a8g8', 'h6f7'] },
  { name: 'Armadilha Blackburne', fen: 'r1b1kbnr/pppp1Npp/8/8/3nq3/8/PPPPBP1P/RNBQKR2 b Qkq - 1 7', sol: ['d4f3'] },
];
