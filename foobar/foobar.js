/**
 * FooBar (variante di FizzBuzz).
 *
 * Regole:
 *  - multiplo di 3        -> "Foo"
 *  - multiplo di 5        -> "Bar"
 *  - multiplo di 3 e di 5 -> "FooBar"
 *  - altrimenti           -> il numero stesso
 */

/**
 * Restituisce la stringa FooBar per un singolo numero.
 * È una funzione pura: stesso input -> stesso output, nessun effetto collaterale.
 * Questo la rende semplice da testare.
 */
function fooBar(n) {
  const divisibleBy3 = n % 3 === 0;
  const divisibleBy5 = n % 5 === 0;

  if (divisibleBy3 && divisibleBy5) return "FooBar";
  if (divisibleBy3) return "Foo";
  if (divisibleBy5) return "Bar";
  return String(n);
}

/**
 * Stampa la sequenza FooBar da `start` a `end` (inclusi), una per riga.
 */
function printFooBar(start = 1, end = 100) {
  for (let n = start; n <= end; n++) {
    console.log(fooBar(n));
  }
}

// Esegue la stampa solo quando il file viene lanciato direttamente
// (es. `node foobar/foobar.js`) e non quando viene importato dai test.
if (require.main === module) {
  printFooBar(1, 100);
}

module.exports = { fooBar, printFooBar };
