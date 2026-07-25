const { test } = require("node:test");
const assert = require("node:assert/strict");

const { fooBar } = require("./foobar");

test("numeri normali restituiscono il numero come stringa", () => {
  assert.equal(fooBar(1), "1");
  assert.equal(fooBar(2), "2");
  assert.equal(fooBar(7), "7");
});

test("i multipli di 3 restituiscono Foo", () => {
  assert.equal(fooBar(3), "Foo");
  assert.equal(fooBar(6), "Foo");
  assert.equal(fooBar(9), "Foo");
});

test("i multipli di 5 restituiscono Bar", () => {
  assert.equal(fooBar(5), "Bar");
  assert.equal(fooBar(10), "Bar");
  assert.equal(fooBar(20), "Bar");
});

test("i multipli di 3 e 5 restituiscono FooBar", () => {
  assert.equal(fooBar(15), "FooBar");
  assert.equal(fooBar(30), "FooBar");
  assert.equal(fooBar(90), "FooBar");
});
