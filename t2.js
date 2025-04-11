// function betterLinearSearch(array1, target, s, e) {
//   if (s > e) return -1;
//   if (target === array1[s]) return s;
//   if (target === array1[e]) return e;
//   return betterLinearSearch(array, target, s + 1, e - 1);
// }

// console.log(betterLinearSearch(array,target,0,array.length-1))

// function betterLinearSearch(array1, target) {
//   let s = 0;
//   let e = array1.length - 1;
//   while (s <= e) {
//     if (array1[s] === target) return s;
//     if (array1[e] === target) return e;
//     s++;
//     e--;
//   }
//   return -1;
// }
// console.log(betterLinearSearch(array,target))
// const array = [22, 33, 44, 55, 66, 77, 99];
// const target = 77;
// const target3 = 569;
// function binarySearch(array1, target, s, e) {
//   if (s > e) return -1;
//   const m = s + ((e - s) >> 1);
//   if (target === array1[m]) return m;
//   if (target > array1[m]) {
//     return binarySearch(array, target, m + 1, e);
//   }
//   if (target < array1[m]) {
//     return binarySearch(array1, target, s, m - 1);
//   }
// }
// console.log(binarySearch(array,target,0,array.length-1))

// function factorial(n) {
//   if (n === 1) return 1;
//   return factorial(n - 1) * n;
// }
// console.log(factorial(5))

// function isPrime(n, i = 2) {
//   if (n <= 3) return n > 1;
//   if (n % i === 0) return false;
//   if (i * i > n) return true;
//   return isPrime(n, i + 1);
// }

// console.log(isPrime(5))

// function fibon(n, memory = {}) {
//   if (n === 1 || n === 0) return n;
//   if (memory[n]) return memory[n];
//   memory[n] = fibon(n - 1,memory) + fibon(n - 2,memory);
//   return memory[n];
// }
// console.log(fibon(8))

// function combinationFinder(array1, s = 0, combination = []) {
//   if (s > array.length - 1) return combination;

//   combinationFinder(array1, s + 1,combination);
// }

const array = [22, 33, 44, 5555, 66, 7777, 88888, 99];
const target = 77;
const target3 = 569;

// function findingBiggestNumber(array1) {
//   let biggestNumber = array1[0];
//   for (let i = 1; i <= array1.length - 1; i++) {
//     if (biggestNumber < array1[i]) {
//       biggestNumber = array1[i];
//     } else {
//       biggestNumber = biggestNumber;
//     }
//   }
//   return biggestNumber;
// }
// console.log(findingBiggestNumber(array));

function findingBiggestNumber(array1, i = 0, biggestNumber = 0) {
  if (i > array1.length - 1) return biggestNumber;
  if (biggestNumber > array1[i]) {
    return findingBiggestNumber(array1, i + 1, biggestNumber);
  } else {
    return findingBiggestNumber(array1, i + 1, array1[i]);
  }
}
console.log(findingBiggestNumber(array))
