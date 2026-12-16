// Openings to practise: the main moves, what they're for, and a common trap. Moves are standard theory.
// "tag" links each opening to the Lichess puzzle collection, so you can also do that opening's puzzles.
export const OPENINGS = [
  {
    id: 'italian', name: 'Italian Game', side: 'w', tag: 'Italian_Game', family: ['Italian Game', 'Giuoco Piano', 'Two Knights'],
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'O-O', 'O-O'],
    idea: 'Fast development: knight and bishop out, bishop aims at f7, castle early, then build the centre with pawns to c3 and d4.',
    plans: ['Castle early, then push the pawns to c3 and d3 (or d4).', 'Bring the queen\'s knight to d2, f1 and g3.', 'Watch f7: it\'s Black\'s weakest square.'],
    trap: 'If Black plays knight to d4 early and you grab the e5 pawn with knight takes e5, queen to g5 hits your knight and the g2 pawn at once.',
  },
  {
    id: 'ruy', name: 'Ruy Lopez', side: 'w', tag: 'Ruy_Lopez', family: ['Ruy Lopez'],
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O', 'Be7', 'Re1', 'b5', 'Bb3', 'd6', 'c3', 'O-O'],
    idea: 'The bishop pressures the knight that defends e5. White castles, then builds a big centre with pawns to c3 and d4.',
    plans: ['Castle, put the rook on e1 and prepare the pawn push to d4.', 'Keep the bishop on b3 aiming at f7.', 'Push the h-pawn to h3 before d4, so bishop to g4 can\'t pin your knight.'],
    trap: 'Taking on e5 too early (bishop takes c6, then knight takes e5) lets Black win the pawn back with queen to d4 or queen to g5.',
  },
  {
    id: 'london', name: 'London System', side: 'w', tag: 'Queens_Pawn_Game', family: ['London System', "Queen's Pawn Game"],
    moves: ['d4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nf3', 'c5', 'c3', 'Nc6', 'Nbd2', 'Bd6', 'Bg3', 'O-O', 'Bd3'],
    idea: 'The same simple setup against almost anything: pawn to d4, bishop to f4, pawn to e3, knight to f3, pawn to c3, the other knight to d2 and bishop to d3. Solid and easy to learn.',
    plans: ['Get the dark-squared bishop out to f4 before pushing the pawn to e3.', 'Castle kingside and aim for knight to e5, backed up by the f-pawn later.', 'If Black plays queen to b6 hitting your b2 pawn, defend with queen to b3 or queen to c1.'],
    trap: 'Forgetting about b2: after Black\'s pawn to c5 and queen to b6, your b2 pawn can fall if you\'re not careful.',
  },
  {
    id: 'qg', name: "Queen's Gambit", side: 'w', tag: 'Queens_Gambit_Declined', family: ["Queen's Gambit"],
    moves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'h6', 'Bh4'],
    idea: 'Offer the c-pawn to pull Black\'s d-pawn away from the centre. Most players decline and defend with pawn to e6.',
    plans: ['Develop knights to c3 and f3, bishop to g5 to pin the f6 knight.', 'Put pressure on d5.', 'Later, the "minority attack": push your b-pawn to b4 and b5 to weaken Black\'s queenside pawns.'],
    trap: 'If Black has a knight on d7, grabbing the d5 pawn with your knight loses a piece: Black takes back, you take the queen, but bishop to b4 with check wins your queen back and Black stays a piece up.',
  },
  {
    id: 'scotch', name: 'Scotch Game', side: 'w', tag: 'Scotch_Game', family: ['Scotch Game'],
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'e5', 'Qe7', 'Qe2'],
    idea: 'Open the centre right away with the pawn to d4. Your pieces get free, open lines quickly.',
    plans: ['Take back on d4 with the knight.', 'Develop quickly: knight to c3, bishop to d3 or c4, then castle.', 'Use the open centre to attack.'],
    trap: 'If Black plays queen to h4 early, it attacks e4 and f2 at once: answer with knight to c3 (or knight to b5) and don\'t grab material.',
  },
  {
    id: 'vienna', name: 'Vienna Game', side: 'w', tag: 'Vienna_Game', family: ['Vienna Game'],
    moves: ['e4', 'e5', 'Nc3', 'Nf6', 'Bc4', 'Nc6', 'd3', 'Bc5', 'f4', 'd6', 'Nf3'],
    idea: 'Knight to c3 first, then an early pawn push to f4 to attack Black\'s centre and open the f-file.',
    plans: ['Push the pawn to f4 to fight for e5.', 'Castle kingside and use the f-file.', 'The bishop on c4 targets f7.'],
    trap: 'If Black grabs your e4 pawn with the knight early, queen to h5 hits f7 and the knight at the same time.',
  },
  {
    id: 'sicilian', name: 'Sicilian Defence', side: 'b', tag: 'Sicilian_Defense', family: ['Sicilian Defense'],
    moves: ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'a6', 'Be2', 'e5', 'Nb3', 'Be7'],
    idea: 'Fight for d4 from the side with the pawn to c5. Trade a side pawn for White\'s centre pawn and play for the win.',
    plans: ['Take on d4 with the c-pawn.', 'Use the half-open c-file for your rook.', 'The pawn to a6 keeps White\'s knight and bishop off b5 and prepares your own pawn push to b5.'],
    trap: 'Watch the holes on d5 and e6: a white knight landing on d5 is White\'s main idea. Keep that square covered.',
  },
  {
    id: 'french', name: 'French Defence', side: 'b', tag: 'French_Defense', family: ['French Defense'],
    moves: ['e4', 'e6', 'd4', 'd5', 'Nc3', 'Nf6', 'e5', 'Nfd7', 'f4', 'c5', 'Nf3', 'Nc6', 'Be3'],
    idea: 'A solid pawn chain on e6 and d5. Then attack White\'s centre from the side with pawn pushes to c5 and f6.',
    plans: ['Hit the d4 pawn with pawn to c5, knight to c6 and queen to b6.', 'Break with the pawn to f6 to open the f-file.', 'Your light bishop is stuck behind e6: find it a job or trade it.'],
    trap: 'Don\'t castle kingside too early when White has a bishop on d3 and the queen can come to h5: the "Greek gift" (bishop takes h7 with check) can follow.',
  },
  {
    id: 'carokann', name: 'Caro-Kann Defence', side: 'b', tag: 'Caro-Kann_Defense', family: ['Caro-Kann Defense'],
    moves: ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Bf5', 'Ng3', 'Bg6', 'h4', 'h6', 'Nf3', 'Nd7'],
    idea: 'Like the French, but your light-squared bishop gets out first (to f5) before the pawn goes to e6. Very solid.',
    plans: ['Get the bishop to f5 before pushing the pawn to e6.', 'Develop: knight to d7, the other knight to f6, pawn to e6, then castle.', 'Trade pieces: the endgame is often good for you.'],
    trap: 'After knight to d7, if White\'s queen is on e2, putting the other knight on f6 can lose at once to knight to d6, checkmate. Watch that square.',
  },
  {
    id: 'e5', name: 'Open Game (answering e4 with e5)', side: 'b', tag: 'Italian_Game', family: ['Italian Game', 'Two Knights', "King's Pawn Game"],
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'd3', 'Bc5', 'O-O', 'd6', 'c3', 'O-O'],
    idea: 'Answer the pawn to e4 with your own pawn to e5 and develop naturally: knights out, bishop to c5, castle.',
    plans: ['Defend e5 with knight to c6 and pawn to d6.', 'Castle quickly.', 'Look for the pawn push to d5 when it\'s safe, to free your game.'],
    trap: 'When White\'s bishop is on c4 and a knight jumps to g5, defend f7 (pawn to d5 is the usual answer). Don\'t let the knight take on f7.',
  },
  {
    id: 'scandi', name: 'Scandinavian Defence', side: 'b', tag: 'Scandinavian_Defense', family: ['Scandinavian Defense'],
    moves: ['e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'c6', 'Bc4', 'Bf5'],
    idea: 'Hit e4 immediately with the pawn to d5. The queen comes out early, but to a safe square (a5), and Black develops quickly.',
    plans: ['When White\'s knight comes to c3 and hits your queen, move it to a5 (or d6).', 'The pawn to c6 gives the queen a way home.', 'Develop the light bishop to f5 or g4.'],
    trap: 'Watch out for bishop to d2 and knight jumps to d5 or b5 against your queen on a5. Make sure it always has a safe square.',
  },
  {
    id: 'qgd', name: "Queen's Gambit Declined", side: 'b', tag: 'Queens_Gambit_Declined', family: ["Queen's Gambit Declined"],
    moves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'Nbd7', 'Rc1', 'c6'],
    idea: 'Hold the d5 point with the pawn to e6. Solid, classical and hard to break.',
    plans: ['Keep the pawn on d5.', 'Castle, then free your game with a pawn push to c5 or e5.', 'Trade pieces with knight to e4 when possible.'],
    trap: 'The "elephant trap": if White grabs your d5 pawn with the knight, you take back, they take your queen, and bishop to b4 with check wins everything back plus a piece. Know it so you can spring it.',
  },
  {
    id: 'slav', name: 'Slav Defence', side: 'b', tag: 'Slav_Defense', family: ['Slav Defense'],
    moves: ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5', 'e3', 'e6', 'Bxc4', 'Bb4'],
    idea: 'Defend d5 with the pawn to c6 and keep the light-squared bishop free to come out to f5.',
    plans: ['Get the bishop to f5 before pushing the pawn to e6.', 'Take on c4 when White can\'t easily win it back.', 'Castle and break with a pawn push to c5 or e5.'],
    trap: 'Trying to hold the extra pawn on c4 with pawn to b5 can leave your queenside full of holes. Usually let it go.',
  },
  {
    id: 'kid', name: "King's Indian Defence", side: 'b', tag: 'Kings_Indian_Defense', family: ["King's Indian Defense"],
    moves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6', 'Nf3', 'O-O', 'Be2', 'e5', 'O-O', 'Nc6'],
    idea: 'Let White build a big centre, then attack it with the pawn to e5 and later f5, and go for White\'s king.',
    plans: ['Put the bishop on g7 (behind the g6 pawn) and castle.', 'Strike in the centre with the pawn to e5.', 'When the centre closes, push the f-pawn to f5 and attack on the kingside.'],
    trap: 'Grabbing the e4 pawn too early with your knight often just loses the knight after White takes back.',
  },
  {
    id: 'alapin', name: 'Alapin (against the Sicilian)', side: 'w', tag: 'Sicilian_Defense', family: ['Sicilian Defense'], against: 'Sicilian Defense',
    moves: ['e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'Nf6', 'Nf3', 'e6', 'Be2', 'Nc6', 'O-O'],
    idea: 'Against the Sicilian, push the pawn to c3 first, then the pawn to d4. You get a strong centre and avoid the long, tricky Sicilian main lines.',
    plans: ['Pawn to c3, then pawn to d4: two pawns in the centre.', 'If their queen comes to d5 early, develop with gain of time (knight to f3, bishop to e2, castle).', 'Later, knight to c3 can chase the queen away.'],
    trap: 'Don\'t bring your queen out early to chase theirs: develop your knights and bishops first and castle.',
  },
  {
    id: 'advfrench', name: 'Advance (against the French)', side: 'w', tag: 'French_Defense', family: ['French Defense'], against: 'French Defense',
    moves: ['e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3'],
    idea: 'Against the French, push your e-pawn to e5 to grab space. Black\'s light-squared bishop gets stuck behind its own pawns.',
    plans: ['Support the pawn on d4 with the pawn to c3 and knight to f3.', 'Push the pawn to a3, then b4, to gain space on the queenside.', 'Keep the pawn chain on d4 and e5 strong: everything Black does attacks d4.'],
    trap: 'Black\'s queen on b6 hits b2 and d4. Don\'t leave d4 short of defenders, or it falls.',
  },
  {
    id: 'advcaro', name: 'Advance (against the Caro-Kann)', side: 'w', tag: 'Caro-Kann_Defense', family: ['Caro-Kann Defense'], against: 'Caro-Kann Defense',
    moves: ['e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3'],
    idea: 'Against the Caro-Kann, push the pawn to e5 for space, develop calmly and castle. Simple and safe.',
    plans: ['Knight to f3, bishop to e2 and castle.', 'Bishop to e3 protects the pawn on d4.', 'Later, the pawn to c4 can open the centre on your terms.'],
    trap: 'If Black pushes the pawn to c5 and you take on c5 too early, your e5 pawn can become weak. Keep it supported.',
  },
  {
    id: 'vsscandi', name: 'Against the Scandinavian', side: 'w', tag: 'Scandinavian_Defense', family: ['Scandinavian Defense'], against: 'Scandinavian Defense',
    moves: ['e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'Bf5', 'Bc4', 'e6', 'Bd2', 'c6'],
    idea: 'Take the pawn on d5, then hit their queen with the knight to c3. Every time the queen has to move, you get a free developing move.',
    plans: ['Knight to c3 with tempo on the queen.', 'Pawn to d4, knight to f3, bishop to c4 and castle.', 'Bishop to d2 can set up a discovered attack on the queen on a5.'],
    trap: 'With bishop to d2, a knight jump to d5 or b5 can uncover an attack on the queen on a5. Look for it.',
  },
  {
    id: 'vslondon', name: 'Against the London System', side: 'b', tag: 'Queens_Pawn_Game', family: ['London System', "Queen's Pawn Game"], against: 'London System',
    moves: ['d4', 'd5', 'Bf4', 'Nf6', 'e3', 'c5', 'c3', 'Nc6', 'Nd2', 'e6', 'Ngf3', 'Bd6', 'Bg3', 'O-O', 'Bd3'],
    idea: 'Against the London, hit the centre with the pawn to c5 and get your knights and bishops out quickly. Offer to trade your bishop on d6 for their strong bishop.',
    plans: ['Pawn to d5 and pawn to c5: pressure on d4.', 'Bishop to d6 to trade off the London bishop.', 'Queen to b6 can hit b2 if White forgets it.'],
    trap: 'If White plays knight to e5 and you ignore it, the attack with queen to f3 and h4 can come fast. Castle in time and trade the knight.',
  },
];

/** Check the move lists once (used by the tests): every move must be legal in order. */
export function validate(Chess) {
  const bad = [];
  for (const o of OPENINGS) {
    const c = new Chess();
    for (const m of o.moves) { try { c.move(m); } catch { bad.push(`${o.id}: ${m}`); break; } }
  }
  return bad;
}
