export {};

// 4. Type
// Skapa en objekttyp User med name (string), age (number), isAdmin (boolean).
// Skapa ett objekt user av typen User och skriv ut namnet.
// TODO

type User = {
  name: string;
  age: number;
  isAdmin: boolean;
};

const user1: User = {
  name: "Yones",
  age: 20,
  isAdmin: false,
};

console.log(user1.name);

// 5. Interface
// Skapa ett interface Student med name, age och grade (number).
// Skapa en typad array med följande tre objekt:
// Anna, 22, 85; Erik, 25, 92; Sara, 21, 78.
// TODO

interface Student {
  name: string;
  age: number;
  grade: number;
}

const studentsInfo: Student[] = [
  {
    name: "Anna",
    age: 22,
    grade: 85,
  },
  {
    name: "Erik",
    age: 25,
    grade: 92,
  },
  {
    name: "Sara",
    age: 21,
    grade: 78,
  },
];

// 6. Optional
// Skapa ett interface Product med id (number), name (string), price (number)
// och en valfri description (string).
// Skapa två produkter, en med description och en utan.
// TODO

interface Product {
  id: number;
  name: string;
  price: number;
  descrption?: string;
}

const item1: Product = {
  id: 3124,
  name: "Potatis",
  price: 55,
  sku: "2323",
};

const item2: Product = {
  id: 9382,
  name: "Socker",
  price: 232,
  descrption: "Ett sött medel",
  sku: "232",
};

// 7. Readonly
// Utöka Product från uppgift 6 med readonly sku (string).
// Uppdatera båda objekten så att de har sku.
// Testa att ändra sku och observera felet. Kommentera bort den felaktiga raden.
// Testa sedan att ändra price. Varför fungerar det?
// TODO

interface Product {
  readonly sku: string;
}

// item2.sku = "232"
item2.price = 83298;

// Eftersom att SKU är readonly.
