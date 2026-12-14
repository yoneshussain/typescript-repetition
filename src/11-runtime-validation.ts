import { z } from "zod";

// interface Product {
//   id: number;
//   name: string;
//   price: number;
// }

// const validProduct: unknown = {
//   id: 1,
//   name: "MacBook",
//   price: 15000,
// };

// const invalidProduct: unknown = {
//   id: 2,
//   name: "iPhone",
//   price: "10000",
// };

// const incompleteProduct: unknown = {
//   id: 3,
//   name: "iPad",
// };

// function formatValue(value: unknown): string {
//   return typeof value === "string"
//     ? value.toUpperCase()
//     : typeof value === "number"
//       ? value.toFixed(2)
//       : "unsupported type";
// }

// console.log(formatValue("hello"));
// // HELLO

// console.log(formatValue(25));
// // 25.00

// console.log(formatValue(true));
// // unsupported type

// console.log(formatValue(null));
// // unsupported type

// console.log(" ");

// ///////////// 2.

// function isProduct(value: unknown): value is Product {
//   return (
//     typeof value === "object" &&
//     value !== null &&
//     "id" in value &&
//     typeof value.id === "number" &&
//     "name" in value &&
//     typeof value.name === "string" &&
//     "price" in value &&
//     typeof value.price === "number"
//   );
// }

// console.log(isProduct(validProduct));
// // true

// console.log(isProduct(invalidProduct));
// // false

// console.log(isProduct(incompleteProduct));
// // false

// console.log(isProduct(null));
// // false

// console.log(isProduct("MacBook"));
// // false

// if (isProduct(validProduct)) {
//   console.log(validProduct.name.toUpperCase());
//   console.log(validProduct.price.toFixed(2));
// }

// console.log(" ");

// //////////// 3.

// function isProductArray(value: unknown): value is Product[] {
//   return Array.isArray(value) && value.every(isProduct);
// }

// const validProducts: unknown = [
//   { id: 1, name: "MacBook", price: 15000 },
//   { id: 2, name: "iPhone", price: 10000 },
// ];

// const invalidProducts: unknown = [
//   { id: 1, name: "MacBook", price: 15000 },
//   { id: 2, name: "iPhone", price: "10000" },
// ];

// console.log(isProductArray(validProducts));
// // true

// console.log(isProductArray(invalidProducts));
// // false

// console.log(isProductArray([]));
// // true

// console.log(isProductArray(null));
// // false

// console.log(" ");

// //////// 4.

// function parseProducts(value: unknown): Product[] {
//   if (isProductArray(value)) {
//     return value;
//   } else {
//     throw new Error("Invalid product data");
//   }
// }

// try {
//   const products = parseProducts(validProducts);

//   products.forEach((product) => {
//     console.log(product.name);
//     console.log(product.price.toFixed(2));
//   });
// } catch (error) {
//   console.error(error);
// }

// // try {
// //   parseProducts(invalidProducts);
// // } catch (error) {
// //   console.error(error);
// // }

// console.log(" ");

// ///// 5.

// const ProductSchema = z.object({
//   id: z.number().int().positive(),
//   name: z.string().min(1),
//   price: z.number().int().nonnegative(),
// });

// type ZodProduct = z.infer<typeof ProductSchema>;

// const ProductArraySchema = z.array(ProductSchema);

// function parseProductsWithZod(value: unknown): ZodProduct[] {
//   return ProductArraySchema.parse(value);
// }

// const result = ProductSchema.safeParse(parseProductsWithZod);

// if (result.success) {
//   console.log(result.data);
// } else {
//   console.log(result.error);
// }

// console.log(" ");

// ///////// 6.

// const NameSchema = z.string().min(3);

// console.log(NameSchema.safeParse("Anna"));
// console.log(NameSchema.safeParse("An"));
// console.log(NameSchema.safeParse(2));

// console.log(" ");

// ////////// 7.

// const UserSchema = z.object({
//   username: z.string().min(3),
//   age: z.number().int().positive(),
//   active: z.boolean(),
// });

// type User = z.infer<typeof UserSchema>;

// const user: unknown = {
//   username: "Anna",
//   age: 22,
//   active: true,
// };

// // const resultat = UserSchema.safeParse(user);

// // if (resultat.success) {
// //   console.log(resultat.data.username);
// // } else {
// //   console.log(resultat.error);
// // }

// function greetUser(user: User): string {
//   const resultat = UserSchema.safeParse(user);
//   return resultat.success ? `Hello ${resultat.data.username}` : "Invalid user";
// }

// console.log(
//   greetUser({
//     username: "Anna",
//     age: 22,
//     active: true,
//   }),
// );

// const ArrayScheme = z.array(UserSchema);

// function parseUsers(data: unknown): User[] {
//   const resultaten = ArrayScheme.safeParse(data);
//   if (!resultaten.success) {
//     throw new Error("Invalid data");
//   }

//   return resultaten.data;
// }

// console.log(
//   parseUsers([
//     {
//       username: "Anna",
//       age: 22,
//       active: true,
//     },
//   ]),
// );

// console.log(" ")

//////////////// last one

const validProducts: unknown = [
  {
    id: 1,
    name: "MacBook",
    price: 14999.99,
    stock: 5,
    category: "electronics",
    active: true,
  },
  {
    id: 2,
    name: "iPhone",
    price: 9999,
    stock: 0,
    category: "electronics",
    active: true,
  },
  {
    id: 3,
    name: "Desk",
    price: 2000,
    stock: 8,
    category: "furniture",
    active: false,
  },
];

const invalidProducts: unknown = [
  {
    id: 4,
    name: "AirPods",
    price: "2500",
    stock: 10,
    category: "electronics",
    active: true,
  },
];

const incompleteProducts: unknown = [
  {
    id: 5,
    name: "Chair",
    price: 999,
  },
];

const negativeProducts: unknown = [
  {
    id: 6,
    name: "Monitor",
    price: -500,
    stock: -2,
    category: "electronics",
    active: true,
  },
];

const singleProduct: unknown = {
  id: 7,
  name: "Keyboard",
  price: 499,
  stock: 10,
  category: "electronics",
  active: true,
};

const emptyProducts: unknown = [];

const nullProducts: unknown = null;

/////////// MANUAL TYPE GUARD

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
  active: boolean;
}

function isProduct(value: unknown): value is Product {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    value.id > 0 &&
    Number.isInteger(value.id) &&
    "name" in value &&
    typeof value.name === "string" &&
    value.name.length > 2 &&
    "price" in value &&
    typeof value.price === "number" &&
    value.price >= 0 &&
    "stock" in value &&
    typeof value.stock === "number" &&
    Number.isInteger(value.stock) &&
    value.stock >= 0 &&
    "category" in value &&
    typeof value.category === "string" &&
    (value.category === "electronics" || value.category === "furniture") &&
    "active" in value &&
    typeof value.active === "boolean" &&
    (value.active === true || value.active === false)
  );
}

// console.log(isProduct(singleProduct));
// console.log(isProduct(null));
// console.log(isProduct("MacBook"));
// console.log(isProduct({ id: 1 }));
// console.log(isProduct(validProducts));

// if (isProduct(singleProduct)) {
//   console.log(singleProduct.name.toUpperCase());
//   console.log(singleProduct.price.toFixed(2));
// }

//////////////

function isProductArray(value: unknown): value is Product[] {
  return Array.isArray(value) && value.every(isProduct);
}

// console.log(isProductArray(validProducts));
// console.log(isProductArray(invalidProducts));
// console.log(isProductArray(incompleteProducts));
// console.log(isProductArray(negativeProducts));
// console.log(isProductArray(singleProduct));
// console.log(isProductArray(emptyProducts));
// console.log(isProductArray(nullProducts));

////////////////

function parseProducts(value: unknown): Product[] {
  if (!isProductArray(value)) {
    throw new Error("Invalid product data");
  }

  return value;
}

// try {
//   const products = parseProducts(validProducts);

//   products.forEach((product) => {
//     console.log(product.name);
//   });
// } catch (error) {
//   console.error(error);
// }

// try {
//   parseProducts(invalidProducts);
// } catch (error) {
//   console.error(error);
// }

///////////// ZOD TYPE GUARD

const ProductSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(2),
  price: z.number().positive(),
  stock: z.number().positive().int(),
  category: z.literal(["electronics", "furniture"]),
  active: z.boolean(),
});

type ZodProduct = z.infer<typeof ProductSchema>;

const ProductArraySchema = z.array(ProductSchema);

console.log(ProductSchema.safeParse(singleProduct));

console.log(ProductArraySchema.safeParse(validProducts));

console.log(ProductArraySchema.safeParse(invalidProducts));

console.log(ProductArraySchema.safeParse(negativeProducts));
