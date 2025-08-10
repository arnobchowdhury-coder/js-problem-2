const phones = [
  { name: 'Samsung', price: 20000, camera: '12 mp', color: 'black' },
  { name: 'Xoami', price: 18000, camera: '12 mp', color: 'black' },
  { name: 'Oppo', price: 20000, camera: '12 mp', color: 'black' },
  { name: 'Iphone', price: 100000, camera: '12 mp', color: 'black' },
  { name: 'Walton', price: 31000, camera: '12 mp', color: 'black' },
  { name: 'Vivo', price: 24000, camera: '12 mp', color: 'black' },
]

function getCheapestPhone(phones) {
  let min = phones[0];
  for (const phone of phones) {
    if (phone.price < min.price) {
      min = phone;
    }
  }
  return min;
  
}

const cheap = getCheapestPhone(phones);
console.log("Cheapest phone is:", cheap)


//homework--->highest price of the phone


const mobiles = [
  { name: 'Samsung', price: 20000, camera: '12 mp', color: 'black' },
  { name: 'Xoami', price: 18000, camera: '12 mp', color: 'black' },
  { name: 'Oppo', price: 20000, camera: '12 mp', color: 'black' },
  { name: 'Iphone', price: 100000, camera: '12 mp', color: 'black' },
  { name: 'Walton', price: 31000, camera: '12 mp', color: 'black' },
  { name: 'Vivo', price: 24000, camera: '12 mp', color: 'black' },
]

function getHighestPhone(mobiles) {
  let max = mobiles[0];
  for (const mobile of mobiles) {
    if (mobile.price > max.price) {
      max = mobile;
    }
  }
  return max;
  
}

const high = getHighestPhone(mobiles);
console.log("Highest phone is:", high)