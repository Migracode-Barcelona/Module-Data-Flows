let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

let itemTotalPounds = 0;
console.log ("QTY     ITEM              TOTAL");

for (const{quantity,itemName, unitPricePence} of order) {
      // print out properties 
     const itemTotalPence = quantity * unitPricePence;
    //  calculate the total price based on the quantity of each item
     const totalInPounds = (itemTotalPence / 100).toFixed(2);
  // console.log(String(quantity).padEnd(5), itemName.padEnd(20), totalInPounds);
  console.log(quantity.toString().padEnd(5), itemName.padEnd(20), totalInPounds);
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padEnd
  // to convert number into string I can use both String() and .toString. 

    itemTotalPounds += itemTotalPence;
}

    
console.log(`Total: ${(itemTotalPounds/100).toFixed(2)}`);