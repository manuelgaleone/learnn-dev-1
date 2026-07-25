/**
 * Giocatori.
 *
 * Un "giocatore" è semplicemente un oggetto con un nome e un metodo
 * `chooseMove(moves)` che, date le mosse disponibili, ne restituisce una.
 * In questo modo il gioco tratta allo stesso modo umano e computer, e supportare
 * Umano vs Computer o Computer vs Computer diventa banale.
 */

/**
 * Giocatore controllato dal computer: sceglie una mossa a caso.
 */
function createComputerPlayer(name = "Computer") {
  return {
    name,
    isHuman: false,
    chooseMove(moves) {
      const index = Math.floor(Math.random() * moves.length);
      return moves[index];
    },
  };
}

/**
 * Giocatore umano: la mossa arriva dall'esterno (dalla CLI).
 * `chooseMove` non chiede input da solo per restare una funzione semplice e
 * testabile; l'interfaccia (cli.js) si occupa di leggere il tasto premuto.
 */
function createHumanPlayer(name = "Umano") {
  return {
    name,
    isHuman: true,
    chooseMove() {
      throw new Error(
        "La mossa del giocatore umano va fornita dall'interfaccia (CLI)."
      );
    },
  };
}

module.exports = { createComputerPlayer, createHumanPlayer };
