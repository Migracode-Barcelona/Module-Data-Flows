let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

const quantity = 
console.log("QTY    ITEM                   TOTAL"); 

let total=0

for (const entry of order){
  const {itemName,quantity,unitPricePence} = entry
  const pound = Math.floor((unitPricePence*quantity)/100)
  const penceRemaining = ((unitPricePence*quantity)%100)
  const penceString = penceRemaining.toString();
  const pencePadded = penceString.padEnd(2,"0")
  const unitPricePounds = `${pound}.${pencePadded}`
  const quantityString=quantity.toString()
  const quantityPadded = quantityString.padEnd(5," ")
  const itemNamePadded = itemName.padEnd(22," ")
  
  console.log(`${quantityPadded}  ${itemNamePadded} ${unitPricePounds}`)
}


const space='\n'

console.log(space)

function addTotal(){
  let total = 0
  for (let i=0;i<=order.length-1;i++) {
    total=total+((order[i].unitPricePence)*order[i].quantity);
  }
  return total


}

  const totalInPounds = addTotal(order)
  const pound = Math.floor((totalInPounds)/100)
  const penceRemaining = ((totalInPounds)%100)
  const penceString = penceRemaining.toString();
  const pencePadded = penceString.padEnd(2,"0")
  const unitPricePounds = `${pound}.${pencePadded}`


console.log(`Total: ${unitPricePounds}`)