/// 1.

function swap<A, B>(first: A, second: B): [B, A] {
  return [second, first];
}

console.log(swap("Anna", 22));
// [22, "Anna"]

console.log(swap(true, "Hello"));
// ["Hello", true]

console.log(swap(10, 20));
// [20, 10]

console.log(" ");

/// 2.

function createObject<A, B>(obj1: A, obj2: B): { first: A; second: B } {
  return { first: obj1, second: obj2 };
}

console.log(createObject("Anna", 22));
// { first: "Anna", second: 22 }

console.log(createObject(true, 100));
// { first: true, second: 100 }

console.log(createObject(10, "Hello"));
// { first: 10, second: "Hello" }

console.log(" ");

//// 3.

function mergeArrays<A, B>(firstArr: A[], secondArr: B[]): (A | B)[] {
  return [...firstArr, ...secondArr];
}

console.log(mergeArrays([1, 2, 3], ["Anna", "Erik"]));
// [1, 2, 3, "Anna", "Erik"]

console.log(mergeArrays([true, false], [10, 20]));
// [true, false, 10, 20]

console.log(mergeArrays(["a", "b"], ["c", "d"]));
// ["a", "b", "c", "d"]

console.log(" ");

/// 4.

function transformArray<A, B>(array: A[], callback: (item: A) => B): B[] {
  return array.map(callback);
}
// const numbers = [1, 2, 3];

const strings = transformArray(numbers, (number) => number.toString());

console.log(strings);
// ["1", "2", "3"]

const names = ["Anna", "Erik", "Sara"];

const lengths = transformArray(names, (name) => name.length);

console.log(lengths);
// [4, 4, 4]

console.log(" ");

/// 5.

function zipArrays<A, B>(firstArr: A[], secondArr: B[]): [A, B][] {
  const minLength: number = Math.min(firstArr.length, secondArr.length);

  const result: [A, B][] = [];

  for (let i: number = 0; i < minLength; i++) {
    const firstItem: A = firstArr[i];
    const secondItem: B = secondArr[i];
    result.push([firstItem, secondItem]);
  }

  return result;
}

const names2 = ["Anna", "Erik", "Sara"];
const ages = [22, 25, 21];

console.log(zipArrays(names2, ages));
