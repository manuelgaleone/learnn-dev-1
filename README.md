# Learnn – Primo step di selezione

Soluzione ai due problemi di programmazione, scritta in **JavaScript puro** (Node.js).
Nessuna libreria esterna: per i test uso il test runner integrato di Node (`node:test`).

## Requisiti

- Node.js 18 o superiore (per il test runner integrato).

## 1 – FooBar

Stampa i numeri da 1 a 100, sostituendo:

- i multipli di 3 con `Foo`
- i multipli di 5 con `Bar`
- i multipli di 3 e 5 con `FooBar`

Esecuzione:

```bash
npm run foobar
# oppure
node foobar/foobar.js
```

La logica è isolata nella funzione pura `fooBar(n)`, facile da testare.

## 2 – Carta, Forbice e Sasso

Gioco a riga di comando che soddisfa gli acceptance criteria:

- Umano vs Computer
- Computer vs Computer
- Nuova partita al termine della precedente

Esecuzione:

```bash
npm run rps
# oppure
node rock-paper-scissors/cli.js
```

### Struttura (pensata per l'estendibilità)

- `rules.js` – le regole come **dati**: per ogni mossa, cosa batte.
- `engine.js` – motore generico: date due mosse, decide chi vince. Non conosce
  le mosse specifiche.
- `players.js` – giocatori (umano / computer) con la stessa interfaccia.
- `cli.js` – interfaccia utente.

Grazie a questa separazione, passare alla variante **Rock, Paper, Scissors,
Lizard, Spock** richiede solo una nuova tabella di regole (già inclusa in
`rules.js` come `LIZARD_SPOCK`): il motore non cambia.

## Test

```bash
npm test
# oppure
node --test
```
