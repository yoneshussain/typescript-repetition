export {};

// 1. Grundtyper
// Skapa variablerna username, age och isStudent med explicita typer.
// Ge dem valfria giltiga värden och skriv ut dem.
// TODO

const username: string = "yones123";
const age: number = 19;
const isStudent: boolean = true;

console.log(username, age, isStudent);

// 2. Arrayer
// Skapa en array med tre namn och en array med tre poäng.
// Ange respektive typ uttryckligen. Lägg till ett värde i varje array.
// Skriv ut arrayerna.
// TODO

const names: string[] = ["Yones", "Anna", "Karin"];
const points: number[] = [2, 4, 10];
console.log(names, points);

// 3. Funktion med grundtyper
// Skapa add som tar två tal och returnerar deras summa.
// Ange typer för parametrarna och returvärdet.
// TODO

function add(a: number, b: number): number {
  return a + b;
}

console.log(add(4, 6)); // 10
