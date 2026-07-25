/**
 * Interfaccia a riga di comando (CLI).
 *
 * Mette insieme regole + motore + giocatori e gestisce l'interazione con
 * l'utente: scelta della modalità, svolgimento di un round e possibilità di
 * giocare una nuova partita. Nessuna libreria esterna: uso solo `readline`,
 * incluso in Node.
 *
 * Avvio:  node rock-paper-scissors/cli.js
 */

const readline = require("node:readline");

const RULE_SETS = require("./rules");
const { decideRound, movesFor, isValidMove, PLAYER_1, DRAW } = require("./engine");
const { createHumanPlayer, createComputerPlayer } = require("./players");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Coda delle righe lette dall'input.
// Serve perché, con input reindirizzato (pipe), le righe arrivano tutte insieme:
// bufferizzandole non ne perdiamo nessuna. Con la tastiera il comportamento è lo
// stesso, una riga alla volta.
const lineQueue = [];
const waiters = [];

rl.on("line", (line) => {
  const waiter = waiters.shift();
  if (waiter) waiter(line.trim());
  else lineQueue.push(line.trim());
});

// Se l'input finisce (EOF), sblocca eventuali attese con `null`.
rl.on("close", () => {
  while (waiters.length) waiters.shift()(null);
});

function nextLine() {
  return new Promise((resolve) => {
    const buffered = lineQueue.shift();
    if (buffered !== undefined) resolve(buffered);
    else waiters.push(resolve);
  });
}

// Stampa la domanda e attende la prossima riga di input.
function ask(question) {
  process.stdout.write(question);
  return nextLine();
}

async function chooseMode() {
  console.log("\nModalità di gioco:");
  console.log("  1) Umano vs Computer");
  console.log("  2) Computer vs Computer");
  const choice = await ask("Scegli (1/2): ");
  return choice === "2" ? "cvc" : "hvc";
}

async function chooseVariant() {
  console.log("\nVariante:");
  console.log("  1) Classica (rock, paper, scissors)");
  console.log("  2) Lizard/Spock (rock, paper, scissors, lizard, spock)");
  const choice = await ask("Scegli (1/2): ");
  return choice === "2" ? RULE_SETS.LIZARD_SPOCK : RULE_SETS.CLASSIC;
}

/**
 * Chiede la mossa all'utente finché non ne inserisce una valida.
 */
async function askHumanMove(moves) {
  const options = moves.join(", ");
  while (true) {
    const answer = await ask(`\nLa tua mossa (${options}): `);
    if (answer === null) return null; // input terminato
    const move = answer.toLowerCase();
    if (isValidMove(mapFromMoves(moves), move)) return move;
    console.log(`Mossa non valida. Scegli tra: ${options}`);
  }
}

// Piccolo helper: costruisce un oggetto "regole fittizie" con le sole chiavi,
// così da riusare isValidMove per validare l'input umano.
function mapFromMoves(moves) {
  return Object.fromEntries(moves.map((m) => [m, []]));
}

/**
 * Ottiene la mossa di un giocatore: dall'utente se umano, casuale se computer.
 */
async function getMove(player, moves) {
  if (player.isHuman) return askHumanMove(moves);
  const move = player.chooseMove(moves);
  console.log(`${player.name} ha giocato: ${move}`);
  return move;
}

async function playRound(rules, player1, player2) {
  const moves = movesFor(rules);

  const move1 = await getMove(player1, moves);
  const move2 = await getMove(player2, moves);

  const outcome = decideRound(rules, move1, move2);

  console.log(`\n${player1.name}: ${move1}  vs  ${player2.name}: ${move2}`);
  if (outcome === DRAW) {
    console.log("Risultato: pareggio!");
  } else {
    const winner = outcome === PLAYER_1 ? player1 : player2;
    console.log(`Risultato: vince ${winner.name}!`);
  }
}

async function main() {
  console.log("=== Carta, Forbice e Sasso ===");

  let playAgain = true;
  while (playAgain) {
    const mode = await chooseMode();
    const rules = await chooseVariant();

    const player1 =
      mode === "cvc" ? createComputerPlayer("Computer 1") : createHumanPlayer("Tu");
    const player2 = createComputerPlayer(mode === "cvc" ? "Computer 2" : "Computer");

    await playRound(rules, player1, player2);

    const again = (await ask("\nVuoi giocare un'altra partita? (s/n): ")) || "n";
    const answer = again.toLowerCase();
    playAgain = answer === "s" || answer === "si" || answer === "y";
  }

  console.log("\nGrazie per aver giocato!");
  rl.close();
}

main();
