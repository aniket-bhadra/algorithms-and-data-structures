//linear search
// function linearSearch(array, target) {
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (array[i] === target) return i;
//   }
//   return -1;
// }

//recursively
// function linearSearch(array, target, i = 0) {
//    if (i === array.length) return -1;
//    if (array[i] === target) return i;
//    return linearSearch(array, target, i + 1);
// }

// console.log(linearSearch(a,target))

//binary search
// function binarySearch(array, target) {
//    let s = 0,
//    e = array.length - 1,
//    m = 0;
//   while (s <= e) {
//     m = Math.floor((e - s) / 2) + s;
//     if (target === array[m]) return m;
//     if (target > array[m]) {
//       s = m + 1;
//    }
//    if (target < array[m]) {
//       e = m - 1;
//    }
// }
// return -1;
// }

//recursive
// function binarySearch(array, target, s = 0, e = false) {
//    if (e === false) e = array.length - 1;
//    if (s > e) return -1;
//    let m = Math.floor((e - s) / 2) + s;
//    if (target === array[m]) return m;
//   if (target > array[m]) {
//      return binarySearch(array, target, m + 1, e);
//   }
//   if (target < array[m]) {
//     return binarySearch(array, target, s, m - 1);
//    }
// }
// const a = [22, 33, 44, 55, 66, 77, 88];
// const target = 888;
// console.log(binarySearch(a,target))

//sqrt
//1,n
// function sqrt(n) {
//   let s = 1,
//     e = n,
//     result = 1;
//   while (s <= e) {
//     let m = Math.floor((e - s) / 2) + s;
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

//recursive
// function sqrt(n, s = 1, e = n, result = 1) {
//   if (s > e) return result;
//   let m = Math.floor((e - s) / 2) + s;
//   if (m * m === n) return m;
//   if (m * m > n) {
//     return sqrt(n, s, m - 1, result);
//   }
//   if (m * m < n) {
//     result = m;
//     return sqrt(n, m + 1, e, result);
//   }
// }

// console.log(sqrt(10))

//pow
function pow(x, n) {
  let result = 1;
  let count = 0;
  while (n > 0) {
    if (n % 2 !== 0) result = result * x;
    x = x * x;
    n = Math.floor(n / 2);
    count++;
  }
  console.log(count);
  return result;
}
console.log(pow(2, 18));

function pow2(x, n) {
  let result = 1;
  let count = 0;
  for (let i = 1; i <= n; i++) {
    result = result * x;
    count++;
  }
  console.log(count);
  return result;
}
console.log(pow2(2, 18));
