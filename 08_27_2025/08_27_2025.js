//binary search
// function binaryS(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const m = Math.floor((s + e) / 2);
//     if (target === array[m]) return m;
//     if (target > array[m]) {
//       s = m + 1;
//     }
//     if (target < array[m]) {
//       e = m - 1;
//     }
//   }
//   return -1;
// }
const c = [22, 33, 44, 55, 66, 77, 88];
const target = 88;

// console.log(binaryS(c,target))

//recursion
// function binarySearch(array, target,s = 0, e = array.length - 1) {
//   if (s > e) return -1;
//   const m = Math.floor((s + e) / 2);
//   if (target === array[m]) return m;
//   if (target > array[m]) {
//     return binarySearch(array,target, m + 1, e);
//   }
//   if (target < array[m]) {
//     return binarySearch(array,target, s, m - 1);
//   }
// }
// console.log(binarySearch(c,target))

//linear search
// function linearSearch(array, target) {
//   for (let i = 0; i < array.length; i++) {
//     if (target === array[i]) {
//       return i;
//     }
//   }
//   return -1;
// }
// console.log(linearSearch(c,target))

//recursive
function linearSearch(array, target, i = 0) {
  if (i === array.length) return -1;
  if (array[i] === target) return i;
  return linearSearch(array, target, i + 1);
}
console.log(linearSearch(c, target));

//sqrt
// function sqrt(n) {
//   let s = 1,
//     e = n;
//   let result;
//   while (s <= e) {
//     const m = Math.floor((s + e) / 2);
//     if (m * m === n) return m;
//     if (m * m > n) {
//       e = m - 1;
//     }
//     if (m * m < n) {
//       result = m;
//       s = m + 1;
//     }
//   }
//   return result;
// }
// console.log(sqrt(30))

//ceil sqrt
// function sqrt(n) {
//   let s = 1,
//     e = n;
//   let result;
//   while (s <= e) {
//     const m = Math.floor((s + e) / 2);
//     if (m * m === n) return m;
//     if (m * m > n) {
//       result = m;
//       e = m - 1;
//     }
//     if (m * m < n) {
//       s = m + 1;
//     }
//   }
//   return result;
// }

// console.log(sqrt(8))

//recursion
// function sqrt(n, s = 1, e = n, result = 1) {
//   if (s > e) return result;
//   const m = Math.floor((s + e) / 2);
//   if (m * m === n) return m;
//   if (m * m > n) {
//     return sqrt(n, s, m - 1, result);
//   }
//   if (m * m < n) {
//     result = m;
//     return sqrt(n, m + 1, n, result);
//   }
// }

// console.log(sqrt(9))

//ceil sqrt

// function sqrt(n, s = 1, e = n, result = 1) {
//   if (s > e) return result;
//   const m = Math.floor((s + e) / 2);
//   if (m * m === n) return m;
//   if (m * m > n) {
//     result = m;
//     return sqrt(n, s, m - 1, result);
//   }
//   if (m * m < n) {
//     return sqrt(n, m + 1, e, result);
//   }
// }

// console.log(sqrt(30));

//pow
// function pow(x, n) {
//   let result = 1;
//   while (n !== 0) {
//     if (n % 2 !== 0) {
//       result = result * x;
//     }
//     x = x * x;
//     n = Math.floor(n / 2);
//   }
//   return result;
// }
// console.log(pow(2, 19));

//recursion
function pow(x, n, result = 1) {
  if (n === 0) return result;
  if (n % 2 !== 0) result = result * x;
  x = x * x;
  n = Math.floor(n / 2);
  return pow(x, n, result);
}

console.log(pow(2,16))