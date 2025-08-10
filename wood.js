/**
 * chair--->3 cft
 * table-->10 cft
 * bed--> 50 cft
 */

function woodQuantity(chairQuantity,tableQuantity,bedQuantity) {
  const perChairWood = 3;
  const perTableWood = 10;
  const perBedWood = 50;

  const chairTotalWood = chairQuantity * perChairWood;
  const tableTotalWood = tableQuantity * perTableWood;
  const bedTotalWood = bedQuantity * perBedWood;

  const totalWood = chairTotalWood + tableTotalWood + bedTotalWood;

  return totalWood;
}

const wood = woodQuantity(6, 3, 7);
console.log('wood needed:', wood)

/**
 * Homework
 * Shirt price ---> 500;
 * Pant price---> 300;
 * Shoe price--->900;
 */

function priceQuantity(shirtQuantity, pantQuantity, shoeQuantity) {
  const perShirtPrice = 500;
  const perPantPrice = 300;
  const perShoePrice = 900;

  const shirtTotalPrice = shirtQuantity * perShirtPrice;
  const pantTotalPrice = pantQuantity * perPantPrice;
  const shoeTotalPrice = shoeQuantity * perShoePrice;

  const totalPrice = shirtTotalPrice + pantTotalPrice + shoeTotalPrice;

  return totalPrice;
}

const price = priceQuantity(5, 7, 8);
console.log('Price of the object is',price)
