/**
 * Le regole del gioco sono descritte come DATI, non come codice.
 *
 * Ogni mossa è una chiave, il cui valore è la lista delle mosse che essa BATTE.
 * Il motore di gioco (engine.js) è generico e non sa nulla di "carta" o "sasso":
 * legge semplicemente queste tabelle. Per aggiungere una variante basta quindi
 * definire un nuovo oggetto di regole, senza toccare la logica del gioco.
 */

const CLASSIC = {
  rock: ["scissors"],
  paper: ["rock"],
  scissors: ["paper"],
};

// Estensione "Rock, Paper, Scissors, Lizard, Spock".
// Aggiungere questa variante non richiede alcuna modifica al motore.
const LIZARD_SPOCK = {
  rock: ["scissors", "lizard"],
  paper: ["rock", "spock"],
  scissors: ["paper", "lizard"],
  lizard: ["spock", "paper"],
  spock: ["scissors", "rock"],
};

module.exports = { CLASSIC, LIZARD_SPOCK };
