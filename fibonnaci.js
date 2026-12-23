export { fibs, fibsRec }

function checkValidity(number) {
  return Number.isInteger(number);
}

function fibs(number) {
  if (!checkValidity(number)) throw new TypeError('Enter a number(an integer in this case)');
  if (number < 0) return [];
  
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

function fibsRec(number) {
  if (!checkValidity(number)) throw new TypeError('Enter a number(an integer in this case)');
  if (number < 0) return [];
  
  const createFibs = (number, array = [], firstNumber = 0, secondNumber = 1) => {
    if (number === 0) return array;
    if (array.length === 0) {
      array.push(firstNumber);
      return createFibs(--number, array, firstNumber, secondNumber);
    };
    if (array.length === 1) {
      array.push(secondNumber);
      return createFibs(--number, array, firstNumber, secondNumber);
    };

    const next = firstNumber + secondNumber;
    array.push(next);
    return createFibs(--number, array, secondNumber, next);
  }

  return createFibs(number);
}