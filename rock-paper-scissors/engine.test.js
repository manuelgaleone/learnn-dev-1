const { test } = require("node:test");
const assert = require("node:assert/strict");

const { CLASSIC, LIZARD_SPOCK } = require("./rules");
const { decideRound, movesFor, PLAYER_1, PLAYER_2, DRAW } = require("./engine");

test("classica: mosse uguali -> pareggio", () => {
  assert.equal(decideRound(CLASSIC, "rock", "rock"), DRAW);
  assert.equal(decideRound(CLASSIC, "paper", "paper"), DRAW);
});

test("classica: il giocatore 1 vince", () => {
  assert.equal(decideRound(CLASSIC, "rock", "scissors"), PLAYER_1);
  assert.equal(decideRound(CLASSIC, "paper", "rock"), PLAYER_1);
  assert.equal(decideRound(CLASSIC, "scissors", "paper"), PLAYER_1);
});

test("classica: il giocatore 2 vince", () => {
  assert.equal(decideRound(CLASSIC, "scissors", "rock"), PLAYER_2);
  assert.equal(decideRound(CLASSIC, "rock", "paper"), PLAYER_2);
  assert.equal(decideRound(CLASSIC, "paper", "scissors"), PLAYER_2);
});

test("una mossa non valida lancia un errore", () => {
  assert.throws(() => decideRound(CLASSIC, "lizard", "rock"));
});

test("variante Lizard/Spock: nuove regole senza modificare il motore", () => {
  assert.equal(movesFor(LIZARD_SPOCK).length, 5);
  assert.equal(decideRound(LIZARD_SPOCK, "spock", "scissors"), PLAYER_1);
  assert.equal(decideRound(LIZARD_SPOCK, "lizard", "spock"), PLAYER_1);
  assert.equal(decideRound(LIZARD_SPOCK, "paper", "spock"), PLAYER_1);
  assert.equal(decideRound(LIZARD_SPOCK, "rock", "spock"), PLAYER_2);
  assert.equal(decideRound(LIZARD_SPOCK, "spock", "spock"), DRAW);
});
