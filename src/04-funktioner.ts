export {};

interface Student {
  name: string;
  age: number;
  grade: number;
}

const students: Student[] = [
  { name: "Anna", age: 22, grade: 85 },
  { name: "Erik", age: 25, grade: 92 },
  { name: "Sara", age: 21, grade: 78 },
];

// 11. Map: namn
// Skapa getStudentNames som tar emot arrayen students och returnerar
// en array med enbart namnen. Använd map och ange parameter- och returtyp.
// TODO

function getStudentNames(students: Student[]): string[] {
  return students.map((student) => student.name);
}

console.log(getStudentNames(students)); // ['Anna', 'Erik', 'Sara']

// 12. Map: poäng
// Skapa getStudentGrades som tar emot samma sorts array och returnerar
// en array med enbart elevernas poäng. Ange typerna.
// TODO

function getStudentGrades(students: Student[]): number[] {
  return students.map((student) => student.grade);
}

console.log(getStudentGrades(students)); // [85, 92, 78]

// 13. Returtyp: objekt
// Skapa getUserInfo som tar name (string) och age (number).
// Returnera ett objekt med name, age och status.
// status ska vara "adult" om age är minst 18, annars "minor".
// Skapa en typ eller ett interface för returvärdet. Begränsa status med en union.
// TODO

interface User {
  name: string;
  age: number;
  status: status;
}

type status = "minor" | "adult";

function getUserInfo(name: string, age: number): User {
  return { name: name, age: age, status: age > 18 ? "adult" : "minor" };
}

console.log(getUserInfo('Anna', 22)); // { name: 'Anna', age: 22, status: 'adult' }
console.log(getUserInfo('Max', 16)); // { name: 'Max', age: 16, status: 'minor' }
