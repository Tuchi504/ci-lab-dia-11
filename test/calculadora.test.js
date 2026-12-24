const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { sumar, restar, multiplicar } = require('../src/calculadora');

describe('calculadora', () => {
  it ('suma dos números correctamente', () => {
    assert.equal(sumar(2, 3), 5);
  });
  
  it ('resta dos números correctamente', () => {
    assert.equal(restar(10, 4), 6);
  });

  it ('multiplica dos números correctamente', () => {
    assert.equal(multiplicar(3, 7), 21);
  });
});
