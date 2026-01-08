// linear search
// function LinearSearch(array, target) {
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] === target) return i;
//   }
//   return -1;
// }

// const a = [25, 62, 568, 9, 7, 33, 66, 77, 68, 91, 4];

//recursion
// function LinearSearch(array, target, i = 0) {
//    if (i === array.length) return -1;
//    if (array[i] === target) return i;
//    return LinearSearch(array, target, i + 1);
// }

// console.log(LinearSearch(a, 77));

//binary search

// function binarySearch(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     let m = ((s + e) / 2) | 0;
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
// const a=[24,25,55,57,59,60,65,68,70,80,89]
// console.log(binarySearch(a,70))

//recursion

// function binarySearch(array, target, s = 0, e = array.length - 1) {
//   if (s > e) return -1;
//   const m = ((s + e) / 2) | 0;
//   if (target === array[m]) return m;
//   if (target > array[m]) {
//     return binarySearch(array, target, m + 1, e);
//   }
//   if (target < array[m]) {
//     return binarySearch(array, target, s, m - 1);
//   }
// }

// const a=[24,25,55,57,59,60,65,68,70,80,89]
// console.log(binarySearch(a,60))

//sqrt
// function sqrt(n) {
//   let s = 1,
//     e = n;
//   let result = 1;
//   while (s <= e) {
//     let m = ((s + e) / 2) | 0;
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
// console.log(sqrt(9));

//p2

// function sqrt(n) {
//   let s = 1,
//     e = n;
//   let result = 1;
//   while (s <= e) {
//     const m = ((s + e) / 2) | 0;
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

// console.log(sqrt(25))

//recursive
// function sqrt(n, s = 1, e = n, result = 1) {
//   if (s > e) return result;
//   const m = ((s + e) / 2) | 0;
//   if (m * m === n) return m;
//   if (m * m > n) {
//     return sqrt(n, s, m - 1, result);
//   }
//   if (m * m < n) {
//     result = m;
//     return sqrt(n, m + 1, e, result);
//   }
// }

// console.log(sqrt(20))

//p2

// function sqrt(n, s = 1, e = n, result = 0) {
//   if (s > e) return result;
//   const m = ((s + e) / 2) | 0;
//   if (m * m === n) return m;
//   if (m * m > n) {
//     return sqrt(n, s, m - 1, result);
//   }
//   if (m * m < n) {
//     result = m;
//     return sqrt(n, m + 1, e, result);
//   }
// }

// console.log(sqrt(20))

//pow
// function pow(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = (n / 2) | 0;
//   }
//   return result;
// }

// console.log(pow(2,19))

//p2

function pow(x, n) {
  let result = 1;
  while (n > 0) {
    if (n % 2 !== 0) result = result * x;
    x = x * x;
    n = (n / 2) | 0;
  }
  return result;
}

console.log(pow(2,19))