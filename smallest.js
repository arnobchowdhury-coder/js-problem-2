//homework: min number

const value = [55, 66, 58, 32, 74, 40, 59, 98];

function getMin(numbers) {
   let min = numbers[0];
  for (const num of numbers) {
    if (num < min) {
      min = num;
    }
  }
  return min;
}

const min = getMin(value);
console.log('min value is', min)