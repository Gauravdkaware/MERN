function addition(a, b) {
  return a + b;
}

function substraction(a, b) {
  return a - b;
}

function multiplication(a, b) {
  return a * b;
}

function division(a, b) {
  if (b == 0) {
    return "Can't divided by ZERO";
  } else {
    return a / b;
  }
}

// module.exports = math
module.exports = { addition, substraction, division, multiplication };
