/**
 * Motore di gioco generico.
 *
 * Non conosce le mosse specifiche: riceve una tabella di regole (vedi rules.js)
 * e sa solo dire, date due mosse, chi vince. Questo lo rende riutilizzabile per
 * la versione classica e per qualsiasi variante (es. Lizard/Spock).
 */

const PLAYER_1 = "player1";
const PLAYER_2 = "player2";
const DRAW = "draw";

/**
 * Restituisce l'elenco delle mosse valide per una tabella di regole.
 */
function movesFor(rules) {
  return Object.keys(rules);
}

/**
 * Verifica se `move` è una mossa valida per le regole date.
 */
function isValidMove(rules, move) {
  return Object.prototype.hasOwnProperty.call(rules, move);
}

/**
 * Indica se moveA batte moveB secondo le regole date.
 */
function beats(rules, moveA, moveB) {
  return rules[moveA].includes(moveB);
}

/**
 * Decide l'esito di un round tra due mosse.
 * Ritorna PLAYER_1, PLAYER_2 oppure DRAW.
 */
function decideRound(rules, move1, move2) {
  if (!isValidMove(rules, move1)) {
    throw new Error(`Mossa non valida per il giocatore 1: "${move1}"`);
  }
  if (!isValidMove(rules, move2)) {
    throw new Error(`Mossa non valida per il giocatore 2: "${move2}"`);
  }

  if (move1 === move2) return DRAW;
  return beats(rules, move1, move2) ? PLAYER_1 : PLAYER_2;
}

module.exports = {
  PLAYER_1,
  PLAYER_2,
  DRAW,
  movesFor,
  isValidMove,
  beats,
  decideRound,
};
