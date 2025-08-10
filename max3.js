const jim = 256;
const tim = 389;
const kim = 168;

if (jim > tim && jim > kim) {
  console.log('jim is the ultimate boss');
}
else if (tim > jim && tim > kim) {
  console.log('tim is the boss');
}
else {
  console.log('kim is the kardashian boss')
}

function maxOfThree(num1, num2, num3) {
  if (num1 > num2 && num1 > num3) {
    return num1;
  }
  else if (num2 > num1 && num2 > num3) {
    return num2;
  }
  else {
    return num3;
  }
}

const value = maxOfThree(124, 67, 267);
console.log('the ultimate boss is:', value);


const max = Math.max(12,1,56,65,7,12,99);
console.log('max is using Math.max', max);