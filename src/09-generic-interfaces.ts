///// 1.

interface Box<T> {
  value: T;
  label: string;
}

const stringBox: Box<string> = {
  value: "Hello",
  label: "text",
};

const numberBox: Box<number> = {
  value: 100,
  label: "score",
};

const booleanBox: Box<boolean> = {
  value: true,
  label: "active",
};

console.log(stringBox.value.toUpperCase());
console.log(numberBox.value.toFixed(2));
console.log(booleanBox.value);

console.log(" ");

////// 2.

interface Pair<T, K> {
  first: T;
  second: K;
}

function makePair<T, K>(value1: T, value2: K): Pair<T, K> {
  return { first: value1, second: value2 };
}

console.log(makePair("Anna", 22));
// { first: "Anna", second: 22 }

console.log(makePair(true, "active"));
// { first: true, second: "active" }

console.log(makePair(10, [1, 2, 3]));
// { first: 10, second: [1, 2, 3] }

const pair = makePair("Anna", 22);

console.log(pair.first.toUpperCase());
console.log(pair.second.toFixed(2));

console.log(" ");

//////// 3.

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  statusCode: number;
}

function createApiResponse<T>(
  data: T,
  success: boolean,
  message: string,
  statusCode: number,
): ApiResponse<T> {
  return {
    success: success,
    data: data,
    message: message,
    statusCode: statusCode,
  };
}

const user2 = {
  id: 1,
  name: "Anna",
  age: 22,
};

console.log(createApiResponse(user2, true, "user2 found", 200));

// {
//   success: true,
//   data: {
//     id: 1,
//     name: "Anna",
//     age: 22
//   },
//   message: "user2 found",
//   statusCode: 200
// }

const products2 = ["MacBook", "iPhone", "iPad"];

console.log(createApiResponse(products2, true, "products2 found", 200));

console.log(createApiResponse(null, false, "user2 not found", 404));

console.log(" ");

/////////// 4.

interface HasId2 {
  id: number;
}

interface User {
  id: number;
  name: string;
  age: number;
}

interface Product2 {
  id: number;
  name: string;
  price: number;
}

interface Repository<T extends HasId2> {
  items: T[];
  total: number;
}

function createRepository<T extends HasId2>(array: T[]): Repository<T> {
  return { items: array, total: array.length };
}

const users2: User[] = [
  { id: 1, name: "Anna", age: 22 },
  { id: 2, name: "Erik", age: 25 },
];

const userRepo = createRepository(users2);

console.log(userRepo);

// {
//   items: [
//     { id: 1, name: "Anna", age: 22 },
//     { id: 2, name: "Erik", age: 25 }
//   ],
//   total: 2
// }

function findInRepository<T extends HasId2>(
  repo: Repository<T>,
  value: number,
): T | undefined {
  return repo.items.find((item) => item.id === value);
}

console.log(findInRepository(userRepo, 2));
// { id: 2, name: "Erik", age: 25 }

console.log(findInRepository(userRepo, 999));
// undefined

console.log(" ");

////// 5.

interface PaginatedResult<T> {
  items: T[];
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

function paginate<T>(
  array: T[],
  page: number,
  pageSize: number,
): PaginatedResult<T> {
  const totPages: number = Math.ceil(array.length / pageSize);
  const startIndex = page === 1 ? 0 : page >= 2 ? (page - 1) * pageSize : 0;
  const endIndex = startIndex + pageSize;
  const slicedArray = array.slice(startIndex, endIndex);

  return {
    items: slicedArray,
    currentPage: page,
    pageSize: pageSize,
    totalItems: array.length,
    totalPages: totPages,
    hasNextPage: page < totPages ? true : false,
    hasPreviousPage: page === 1 ? false : true,
  };
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log(paginate(numbers, 1, 3));

console.log(paginate(numbers, 4, 3));

const names3 = ["Anna", "Erik", "Sara", "David", "Emma"];

console.log(paginate(names3, 2, 2));
