export {};

function identity<T>(value: T): T {
  return value;
}

console.log(identity("Hello")); // Hello
console.log(identity(100)); // 100
console.log(identity(false)); // false
console.log("hi");

///

const names = ["Anna", "Erik", "Sara"];
const numbers = [10, 20, 30];

function getLastItem<Global>(array: Global[]): Global | undefined {
  return array[array.length - 1];
}

console.log(getLastItem(names)); // Sara
console.log(getLastItem(numbers)); // 30
console.log(getLastItem([])); // undefined

///

function wrapInArray<G>(value: G): G[] {
  return [value];
}

console.log(wrapInArray("Hello")); // ["Hello"]
console.log(wrapInArray(25)); // [25]
console.log(wrapInArray(true)); // [true]

///

interface Product {
  id: number;
  name: string;
  price: number;
}

interface Student {
  name: string;
  age: number;
}

const products: Product[] = [
  { id: 1, name: "MacBook", price: 15000 },
  { id: 2, name: "iPhone", price: 10000 },
];

const students: Student[] = [
  { name: "Anna", age: 22 },
  { name: "Erik", age: 25 },
];

function getItemAtIndex<G>(array: G[], index: number): G | undefined {
  return array[index];
}

console.log(getItemAtIndex(products, 0));
// { id: 1, name: "MacBook", price: 15000 }

console.log(getItemAtIndex(students, 1));
// { name: "Erik", age: 25 }

console.log(getItemAtIndex(students, 10));
// undefined

///

function reverseArray<G>(array: G[]): G[] {
  return [...array].reverse();
}

const values = [1, 2, 3, 4];

console.log(reverseArray(values));
// [4, 3, 2, 1]

console.log(values);
// [1, 2, 3, 4]

console.log(reverseArray(["Anna", "Erik", "Sara"]));
// ["Sara", "Erik", "Anna"]


