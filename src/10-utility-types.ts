interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  stock: number;
  category: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "MacBook",
    price: 15000,
    description: "Apple laptop",
    stock: 5,
    category: "electronics",
  },
  {
    id: 2,
    name: "iPhone",
    price: 10000,
    description: "Apple smartphone",
    stock: 12,
    category: "electronics",
  },
  {
    id: 3,
    name: "Desk",
    price: 2000,
    description: "Office desk",
    stock: 8,
    category: "furniture",
  },
];

////// 1.

type ProductPreview = Pick<Product, "id" | "name" | "price">;

function getProductPreview(product: Product): ProductPreview {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
  };
}

console.log(getProductPreview(products[0]));

console.log(" ");

//////// 2.

type NewProduct = Omit<Product, "id">;

function createProduct(data: NewProduct, id: number): Product {
  return { id: id, ...data };
}

const newProduct: NewProduct = {
  name: "AirPods",
  price: 2500,
  description: "Wireless headphones",
  stock: 15,
  category: "electronics",
};

console.log(createProduct(newProduct, 4));
console.log(" ");

/////////////// 3.

type ProductUpdate = Partial<Omit<Product, "id">>;

function updateProduct(product: Product, changes: ProductUpdate): Product {
  return { ...product, ...changes };
}

const updatedMacBook = updateProduct(products[0], {
  price: 13000,
  stock: 3,
});

console.log(updatedMacBook);
console.log(products[0]);
console.log(" ");

//////////////// 4.

type ProtectedProduct = Readonly<Product>;

function protectProduct(product: Product): ProtectedProduct {
  const newObj = { ...product };
  return newObj;
}

console.log(products[0].price);

const protectedProduct = protectProduct(products[0]);

console.log(protectedProduct.name);
console.log(protectedProduct.price);

const oldProd = (products[0].price = 14000);
console.log(oldProd);

console.log(protectedProduct.price);

console.log(" ");

/////////////// 5.

type Inventory = Record<string, number>;

function getInventory(products: Product[]): Inventory {
  const inv: Inventory = {};

  products.forEach((product) => {
    inv[product.category] = (inv[product.category] ?? 0) + product.stock;
  });

  return inv;
}

console.log(getInventory(products));

// {
//   electronics: 17,
//   furniture: 8
// }
