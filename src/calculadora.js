function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  return a - b; //Bug intencional
}

module.exports = { sumar, restar, multiplicar, dividir };
