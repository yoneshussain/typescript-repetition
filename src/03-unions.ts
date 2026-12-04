export {};

// 8. Union types
// Skapa typen PaymentMethod så att ett värde endast får vara
// "card", "swish" eller "cash". Detta ska inte vara en objekttyp.
// Skapa variabeln payment av typen och testa alla tre giltiga värden.
// Testa även "paypal" och kommentera sedan bort den ogiltiga raden.
// TODO

type PaymentMethod = "card" | "swish" | "cash";

const payment: PaymentMethod = "card";
const payment2: PaymentMethod = "swish";
const payment3: PaymentMethod = "cash";
// const payment4: PaymentMethod = "paypal"; -- funkar ej

// 9. Union med grundtyper
// Skapa en funktion formatId som tar ett id som kan vara string eller number.
// Funktionen ska alltid returnera en string.
// TODO

function formatId(id: string | number): string {
  return `${id}`;
}

console.log(formatId(123)); // "123"
console.log(formatId("abc")); // "abc"

// 10. Narrowing
// Skapa en funktion formatValue som tar string eller number och returnerar string.
// Om värdet är en string: returnera den med stora bokstäver.
// Om värdet är ett tal: returnera det med två decimaler.
// Använd typeof för att avgöra vilken typ värdet har.
// TODO

function formatValue(value: string | number): string {
  return typeof value === "string" ? value.toUpperCase() : value.toFixed(2);
}

console.log(formatValue("hej")); // HEJ
console.log(formatValue(12)); // 12.00
