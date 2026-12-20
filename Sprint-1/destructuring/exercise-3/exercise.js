let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

const toTitleCase = (text) =>
  text
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

console.log(`${"QTY".padEnd(8)}${"ITEM".padEnd(20)}TOTAL`);

let totalPenceSum = 0;

for (const { itemName, quantity, unitPricePence } of order) {
  const totalPence = quantity * unitPricePence;
  totalPenceSum += totalPence;

  const qtyCol = String(quantity).padEnd(8);
  const itemCol = toTitleCase(itemName).padEnd(20);
  const totalCol = (totalPence / 100).toFixed(2);

  console.log(`${qtyCol}${itemCol}${totalCol}`);
}

console.log(`\nTotal: ${(totalPenceSum / 100).toFixed(2)}`);
