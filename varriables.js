// Qn.1(varriable declaration)
const storeName = "NYONDEOG General Hardware LTD"
const minimumStock = 5
let isStoreOpen = true;
let currentManagerName;
let closedDepartments = null;

// Qn.2(data type)
console.log("storeName is type of:" + typeof storeName)
console.log("minimumStock is type of:" + typeof minimumStock)
console.log("isStoreOpen is type of:" + typeof isStoreOpen)
console.log("currentManagerName is type of:" + typeof currentManagerName)
console.log("closedDepartments is type of:" + typeof closedDepartments)

// qn.3( explaining why i choosed let or const)

// const = {for values that should not be reassigned e.g store name, minimum stock level}
// let = {for values that may change or be assigned later (store open status, manager name, closed departments.)}



// Qn.4
let supplierInput = " john HARDWARE ";

let trimmed = supplierInput.trim();

let words = trimmed.toLowerCase().split(" ");
let cleanSupplierName = words.map(
  word => word.charAt(0).toUpperCase() + word.slice(1)
).join(" ");

console.log(`Supplier Name: ${cleanSupplierName}`);


// Qn.5
if (cleanSupplierName.length >= 2 && cleanSupplierName !== "") {
  console.log("Valid supplier name");
} else {
  console.log("Invalid supplier name");
}


// Qn.6
let phoneNumber = "0756123456";

if (
  (phoneNumber.startsWith("07") && phoneNumber.length === 10) ||
  (phoneNumber.startsWith("256") && phoneNumber.length === 12)
) {
  console.log("Valid Ugandan phone number");
} else {
  console.log("Invalid phone number");
}


// Qn.7
let productDescription = " iron sheets — box of 20 ";
let formattedDescription = productDescription.trim().toUpperCase().replace("—", ":");

console.log(formattedDescription);


// Qn.8
const category = 'ROOFING';
const itemId = 204;
const branchCode = 'KLA';
const stockCode = `NYD-${category}-${branchCode}-${itemId}`;
console.log(stockCode);


// Qn.9
let userRole = 'Sales Attendant';
let quantityOrdered = 30;
let sellingPriceUgx = '45000';
let costPriceUgx = 38000;

if (userRole === 'Sales Attendant') {
  console.log("Error: Sales Attendant cannot register new stock");
} else if (quantityOrdered >= 10) {
  let sellingPrice = Number(sellingPriceUgx);
  if (sellingPrice > costPriceUgx) {
    console.log("Stock entry passed rules");
  } else {
    console.log("Error: Selling price must be greater than cost price");
  }
} else {
  console.log("Error: Minimum order is 10 units");
}


// Qn.10
let sellingPrice = Number(sellingPriceUgx);
if (quantityOrdered >= 10 && sellingPrice > costPriceUgx) {
  console.log("Stock entry valid");
} else {
  console.log("Stock entry invalid");
}


// Qn.11
let hardwareStock = ['Iron Sheets', 'Cement Bags', 'Steel Rods', 'Paint (20L)', 'PVC Pipes'];

hardwareStock.push("Binding Wire");
hardwareStock.shift();

if (hardwareStock.includes("Cement Bags")) {
  console.log("Cement Bags are in stock");
}
console.log(hardwareStock);
console.log("Total items: " + hardwareStock.length);
let branchStock = ['Nails', 'Bolts'];
let allStock = hardwareStock.concat(branchStock);

console.log(allStock);


// Qn.12
function calculateSaleAmount(quantityInUnits, pricePerUnit) {
  if (typeof quantityInUnits !== "number" || typeof pricePerUnit !== "number" ||
    quantityInUnits < 0 || pricePerUnit < 0) {
    return "Invalid input";
  }
  return quantityInUnits * pricePerUnit;
}
console.log(calculateSaleAmount(10, 5000));


// Qn.13

const validateNIN = (nin) => nin.length === 14 && nin !== "";
console.log(validateNIN("CF123456789012"));


// Qn 14
function getUserPermissions(role) {
  switch (role) {
    case 'Store Manager':
      return "stock_and_pricing";
    case 'Sales Attendant':
      return "sales_and_receipts";
    case 'Accounts/Admin':
      return "full_reports";
    default:
      return "unauthorized";
  }
}

console.log(getUserPermissions("Sales Attendant"));


// Qn.15
function createSaleRecord(itemName, quantity, buyerContact, amountPaid) {
  return {
    receiptId: Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000,
    itemName: itemName,
    quantityInUnits: quantity,
    buyerContact: buyerContact,
    amountPaid: amountPaid,
    saleDate: new Date(),
    isCredit: false
  };
}
let sale = createSaleRecord("Iron Sheets", 20, "0756123456", 900000);

sale.branch = "Kampala Main";
sale.isCredit = true;
sale["dueDate"] = "2026-05-01";
console.log(Object.keys(sale));



// Qn.16(a)
let weeklyDeposits = [10000, 20000, 15000, 30000, 25000, 18000, 22000];
let total = 0;
for (let i = 0; i < weeklyDeposits.length; i++) {
  total += weeklyDeposits[i];
}

let average = total / weeklyDeposits.length;
console.log("Total deposits: " + total);
console.log("Average daily deposit: " + average);


// Qn.16 (b)
let sales = [
  createSaleRecord("Cement Bags", 10, "0700000000", 200000),
  createSaleRecord("Paint", 5, "0701111111", 150000),
  createSaleRecord("Steel Rods", 15, "0702222222", 450000)
];

sales[1].isCredit = true;
sales[2].isCredit = true;

let creditCount = 0;
for (let sale of sales) {
  if (sale.isCredit === true) {
    creditCount++;
  }
}

console.log("Total credit sales: " + creditCount);



// Qn.16-c
let inventory = [
  { itemName: "Iron Sheets", quantity: 10 },
  { itemName: "Cement Bags", quantity: 0 },
  { itemName: "Paint", quantity: 5 }
];

for (let i = 0; i < inventory.length; i++) {
  if (inventory[i].quantity === 0) {
    console.log("Alert: " + inventory[i].itemName + " is out of stock");
    break;
  }
}


// qn.17
let procurementRecords = [
  { id: 1, supplierName: "John Hardware", itemName: "Iron Sheets", quantityInUnits: 100, costInUgx: 500000, deliveryDate: new Date("2026-04-01") },
  { id: 2, supplierName: "Mary Supplies", itemName: "Cement Bags", quantityInUnits: 40, costInUgx: 320000, deliveryDate: new Date("2026-04-02") },
  { id: 3, supplierName: "Peter Traders", itemName: "Steel Rods", quantityInUnits: 60, costInUgx: 600000, deliveryDate: new Date("2026-04-03") },
  { id: 4, supplierName: "Grace Hardware", itemName: "Paint", quantityInUnits: 20, costInUgx: 200000, deliveryDate: new Date("2026-04-04") },
  { id: 5, supplierName: "Sam Supplies", itemName: "PVC Pipes", quantityInUnits: 80, costInUgx: 400000, deliveryDate: new Date("2026-04-05") },
  { id: 6, supplierName: "Jane Traders", itemName: "Binding Wire", quantityInUnits: 50, costInUgx: 250000, deliveryDate: new Date("2026-04-06") }
];

let withCostPerUnit = procurementRecords.map(record => ({
  ...record,
  costPerUnit: record.costInUgx / record.quantityInUnits
}));

console.log(withCostPerUnit);


// Qn.18
let bulkOrders = procurementRecords.filter(record => record.quantityInUnits >= 50);
console.log(bulkOrders);
console.log("Bulk orders count: " + bulkOrders.length);



// Qn.19
let totals = procurementRecords.reduce((acc, record) => {
  acc.totalQuantity += record.quantityInUnits;
  acc.totalCost += record.costInUgx;
  return acc;
}, { totalQuantity: 0, totalCost: 0 });

console.log(`Total quantity procured: ${totals.totalQuantity}`);
console.log(`Total cost procured: ${totals.totalCost}`);



// Qn.20(a)
function getUniqueSuppliers(records) {
  return [...new Set(records.map(record => record.supplierName))];
}

console.log(getUniqueSuppliers(procurementRecords));

let authorizedRoles = new Set(['Store Manager', 'Accounts/Admin']);

function canRegisterStock(role) {
  return authorizedRoles.has(role);
}

console.log(canRegisterStock("Store Manager"));
console.log(canRegisterStock("Sales Attendant"));



// Qn.20(b)
let nyondoPriceList = new Map([
  ["Iron Sheets", 5000],
  ["Cement Bags", 8000],
  ["Steel Rods", 12000],
  ["Paint (20L)", 45000],
  ["PVC Pipes", 6000]
]);

function calculateSaleTotal(itemName, quantityInUnits) {
  if (nyondoPriceList.has(itemName)) {
    return nyondoPriceList.get(itemName) * quantityInUnits;
  } else {
    return "Item not found";
  }
}

console.log(calculateSaleTotal("Iron Sheets", 10));

for (let [item, price] of nyondoPriceList) {
  console.log(`${item}: ${price}`);
}

let highestPrice = [...nyondoPriceList.values()].reduce((a, b) => Math.max(a, b));
console.log("Highest priced item: " + highestPrice);

