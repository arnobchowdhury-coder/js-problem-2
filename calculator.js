function add(num1, num2) {
  return num1 + num2;
}

function substract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  return num1 / num2;
}

function calculator(a, b, operation) {
  if (operation === 'add') {
    const result = add(a, b);
    return result;
  }
  
  else if (operation === 'substract') {
    const result = substract(a, b);
    return result;
  }
  else if (operation === 'multiply') {
     return multiply(a, b);
  }
  else if (operation === 'divide') {
     return divide(a, b);
  }
  else {
    return "Only 'add' , 'substract', 'multiply',  'divide' is allowed ";
  }
}

const result = calculator(5, 7, 'multiply');
const mark = calculator(5, 7, 'add');
const total = calculator(5, 7, 'divide');
const value = calculator(5, 7, 'substract');

console.log(result);
console.log(mark);
console.log(total);
console.log(value);