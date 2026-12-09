//////////////// 1.

function doubleLength<T extends { length: number }>(value: T): number {
  return value.length * 2;
}

console.log(doubleLength("Hello"));
// 10

console.log(doubleLength([1, 2, 3]));
// 6

console.log(doubleLength([]));
// 0

console.log(doubleLength({ length: 10 }));
// 20

console.log(" ");

//////////////// 2.

const user = {
  id: 1,
  name: "Anna",
  age: 22,
};

const product = {
  id: 25,
  name: "MacBook",
  price: 15000,
};

interface HasId {
  id: number;
}

function getId<T extends HasId>(value: T): number {
  return value.id;
}

console.log(getId(user));
// 1

console.log(getId(product));
// 25

console.log(" ");

////////// 3.

interface User {
  id: number;
  name: string;
  age: number;
}

interface Product5 {
  id: number;
  name: string;
  price: number;
}

const users: User[] = [
  { id: 1, name: "Anna", age: 22 },
  { id: 2, name: "Erik", age: 25 },
];

const products5: Product5[] = [
  { id: 10, name: "MacBook", price: 15000 },
  { id: 20, name: "iPhone", price: 10000 },
];

function findById<T extends { id: number }>(
  array: T[],
  value: number,
): T | undefined {
  return array.find((item) => item.id === value);
}

console.log(findById(users, 2));
// { id: 2, name: "Erik", age: 25 }

console.log(findById(products, 10));
// { id: 10, name: "MacBook", price: 15000 }

console.log(findById(users, 999));
// undefined

console.log(" ");

////////// 4.

const car = {
  brand: "Volvo",
  model: "XC60",
  year: 2024,
  electric: false,
};

function getObjectProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

console.log(getObjectProperty(car, "brand"));
// Volvo

console.log(getObjectProperty(car, "year"));
// 2024

console.log(getObjectProperty(car, "electric"));
// false

console.log(" ");

////////// 5.

interface Employee {
  id: number;
  name: string;
  salary: number;
  active: boolean;
}

const employees: Employee[] = [
  { id: 1, name: "Anna", salary: 32000, active: true },
  { id: 2, name: "Erik", salary: 35000, active: false },
  { id: 3, name: "Sara", salary: 38000, active: true },
];

function pluck<T, K extends keyof T>(array: T[], value: K): T[K][] {
  const startArr: T[K][] = [];

  for (const item of array) {
    startArr.push(item[value]);
  }

  return startArr;
}

console.log(pluck(employees, "name"));
// ["Anna", "Erik", "Sara"]

console.log(pluck(employees, "salary"));
// [32000, 35000, 38000]

console.log(pluck(employees, "active"));
// [true, false, true]

console.log(pluck(employees, "id"));
// [1, 2, 3]
