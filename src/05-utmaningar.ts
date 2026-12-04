export {};

// 14. Webbutik
// Skapa ett interface Product med readonly id (number), name (string),
// price (number), valfri description (string).
// Skapa en typad array med tre produkter, varav minst en utan description.
// Skapa en funktion getProductNames som returnerar produktnamnen med map.
// Skapa en funktion getDiscountedPrices som tar en produktarray och en rabatt
// i procent (number), och returnerar en array med de nya priserna med map.
// Exempel: priser [100, 200, 300] och rabatt 10 ger [90, 180, 270].
// Ange parameter- och returtyper för båda funktionerna.
// TODO

interface Product {
  readonly id: number;
  name: string;
  price: number;
  description?: string;
}

const products: Product[] = [
  { id: 1, name: "Bread", price: 33, description: "Pågen" },
  { id: 2, name: "Pineapple", price: 46 },
  { id: 3, name: "Milk", price: 17, description: "Arla" },
];

function getProductNames(products: Product[]): string[] {
  return products.map((product) => product.name);
}

function getDiscountedPrices(products: Product[], amount: number): number[] {
  const discount = 1 - amount / 100;

  return products.map((product) => product.price * discount);
}

console.log(getProductNames(products));
console.log(getDiscountedPrices(products, 50));

// 15. Betalning
// Skapa uniontypen PaymentMethod med "card", "swish", "cash".
// Skapa uniontypen PaymentStatus med "success", "error".
// Skapa ett interface Payment med readonly id (number), method (PaymentMethod),
// amount (number), status (PaymentStatus) och valfri reference (string).
// Skapa createPayment som tar id, method och amount och returnerar ett Payment.
// status ska vara "success" om amount är större än 0, annars "error".
// Skapa en array med minst tre betalningar genom att anropa funktionen.
// Skapa getPaymentMethods som tar en sådan array och returnerar betalningsmetoderna.
// Testa både positiva och negativa belopp. Ange alla relevanta typer.
// TODO

type PaymentMethod = "card" | "swish" | "cash";
type PaymentStatus = "success" | "error";

interface Payment {
  readonly id: number;
  method: PaymentMethod;
  amount: number;
  status: PaymentStatus;
  reference?: string;
}

function createPayment(
  id: number,
  method: PaymentMethod,
  amount: number,
  reference?: string,
): Payment {
  return {
    id: id,
    method: method,
    amount: amount,
    status: amount > 0 ? "success" : "error",
    reference: reference ? reference : "No reference",
  };
}

const payments: Payment[] = [
  createPayment(0o61231773, "swish", 3000, "För fotbollen"),
  createPayment(0o1330, "card", 200),
  createPayment(832713103, "card", 0),
  createPayment(3139, "swish", -23),
  createPayment(412139331, "cash", 12000, "Kläderna"),
];

console.log(payments);

function getPaymentMethods(payments: Payment[]): string[] {
  return payments.map((payment) => payment.method);
}

console.log(getPaymentMethods(payments));
