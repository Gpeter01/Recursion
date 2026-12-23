export { fibs }

function checkValidity(number) {
  return Number.isInteger(number);
}

function fibs(number) {
  if (!checkValidity(number)) throw new Error('Enter a number');
  if (number < 0) return undefined;

  let firstNumber = 0;
  let secondNumber = 1;

  const fibs = [];

  for (let i = 1; i <= number; i++) {
    if (i === 1) {
      fibs.push(firstNumber);
      continue;
    }
    if (i === 2) {
      fibs.push(secondNumber);
      continue;
    }
    const next = firstNumber + secondNumber;
    fibs.push(next);
    [firstNumber, secondNumber] = [secondNumber, next];
  }

  return fibs;
}