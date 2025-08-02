//linear search
// function linearSearch(array, target) {
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] === target) {
//       return i;
//     }
//   }
//   return -1;
// }
// const a=[22,33,44,55,66,67,87,89,100]
// console.log(linearSearch(a,100))

//recursively
// function linearSearch(array, target, i = 0) {
//   if (i === array.length) return -1;
//   if (array[i] === target) return i;
//   return linearSearch(array, target, i + 1);
// }

//better linear search

// function betterLinearSearch(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     if (array[s] === target) return s;
//     if (array[e] === target) return e;
//     s++;
//     e--;
//    }
//   return -1;
// }

// const a=[22,33,44,55,66,67,87,89,100]
// console.log(betterLinearSearch(a,444))

//recursive
// function betterLinearSearch(array, target, s = 0, e = array.length - 1) {
//   if (s > e) return -1;
//   if (array[s] === target) return s;
//   if (array[e] === target) return e;
//   return betterLinearSearch(array, target, s + 1, e - 1);
// }

// const a=[22,33,44,55,66,67,87,89,100]
// console.log(betterLinearSearch(a,666))

//binary search
// function binarySearch(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     let m = Math.floor((e - s) / 2) + s;
//     if (array[m] === target) return m;
//     if (target > array[m]) {
//       s = m + 1;
//     }
//     if (target < array[m]) {
//       e = m - 1;
//     }
//   }
//   return -1;
// }
// const b=[22,33,44,55,66,77,88,99]
// console.log(binarySearch(b,333))

//recursive
// function binarySearch(array, target, s = 0, e = array.length - 1) {
//   if (s > e) return -1;
//   let m = Math.floor((e - s) / 2) + s;
//   if (target === array[m]) return m;
//   if (target > array[m]) {
//     return binarySearch(array, target, m + 1, e);
//   }
//   if (target < array[m]) {
//     return binarySearch(array, target, s, m - 1);
//   }
// }
// const b = [22, 33, 44, 55, 66, 77, 88, 99];
// console.log(binarySearch(b, 44));

//sqrt
// function sqrt(n) {
//   let s = 1,
//     e = n,
//     result;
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
// console.log(sqrt(20))

//recursive
// function sqrt(n, s = 1, e = n, result = 1) {
//   if (s > e) return result;
//   let m = Math.floor((e - s) / 2) + s;
//   if (m * m === n) return m;
//   if (m * m > n) {
//     return sqrt(n, s, m - 1,result);
//   }
//   if (m * m < n) {
//     result = m;
//     return sqrt(n, m + 1, e,result);
//   }
// }
// console.log(sqrt(25))

//ceil sqrt
// function sqrt(n, s = 1, e = n, result = 1) {
//   if (s > e) return result;
//   let m = Math.floor((e - s) / 2) + s;
//   if (m * m === n) return m;
//   if (m * m > n) {
//     result = m;
//     return sqrt(n, s, m - 1,result);
//   }
//   if (m * m < n) {
//     return sqrt(n, m + 1, e,result);
//   }
// }
// console.log(sqrt(20))

//iterative
// function sqrt(n) {
//   let s = 1,
//     e = n,
//     result = 1;
//   while (s <= e) {
//     let m = Math.floor((e - s) / 2) + s;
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
// console.log(sqrt(20))

//pow
// function pow(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = Math.floor(n / 2);
//   }
//   return result;
// }
// console.log(pow(2, 18));

//recursive
// function pow(x, n, result = 1) {
//   if (n <= 0) return result;
//   if (n % 2 !== 0) {
//     result = result * x;
//   }
//   x = x * x;
//   n = Math.floor(n / 2);
//   return pow(x, n, result);
// }

//pow for -ve numbers
// function pow(x, n) {
//   if (n < 0) {
//     n = -n;
//     x=1/x
//   }
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) {
//       result = result * x;
//     }
//     x = x * x;
//     n = Math.floor(n / 2);
//   }
//   return result;
// }
// console.log(pow(2,-3))

//recursive
// function pow(x, n, result = 1) {
//   if (n === 0) return result;
//   if (n < 0) {
//     n = -n;
//     x = 1 / x;
//   }
//   if (n % 2 !== 0) result = result * x;
//   x = x * x;
//   n = Math.floor(n / 2);
//   return pow(x, n, result);
// }
// console.log(pow(2,-4))

//fibonacci
// function fibon(n) {
//   const arr = [0, 1];
//   for (let i = 2; i <= n; i++) {
//     arr[i] = arr[i - 1] + arr[i - 2];
//   }
//   return {
//     arr,
//     number: arr[n],
//   };
// }
// console.log(fibon(8))

//recursive
// function fibon(n) {
//   if (n === 1 || n === 0) return n;
//   return fibon(n - 1) + fibon(n - 2);
// }
// console.log(fibon(8))

//optimized recursive
// function fibon(n, memory = {}) {
//   if (n === 1 || n === 0) return n;
//   if (memory[n] !== undefined) return memory[n];
//   memory[n] = fibon(n - 1, memory) + fibon(n - 2, memory);
//   return memory[n];
// }

// console.log(fibon(8))

//old way
// function fibon(n) {
//   let prev = 0,
//     curr = 1,
//     next;
//   for (let i = 2; i <= n; i++) {
//     next = prev + curr;
//     prev = curr;
//     curr = next;
//   }
//   return curr;
// }

// console.log(fibon(8))

//insert element
// function insert(array, elem, index) {
//   for (let i = array.length - 1; i >= 0; i--) {
//     if (i >= index) {
//       array[i + 1] = array[i];
//       if (i === index) {
//         array[i] = elem;
//       }
//     }
//   }
// }
// insert(a,999,5)
// console.log(a)

//delete
// function deleteE(array, index) {
//    for (let i = 0; i < array.length; i++) {
//     if (i >= index) {
//        array[i] = array[i + 1];
//       }
//    }
//    array.length = array.length - 1;
// }

// deleteE(a,6)
// console.log(a)

//recursive
// function insert(array, index, elem, i = array.length - 1) {
//    if (i < 0) return;
//    if (i >= index) {
//       array[i + 1] = array[i];
//     if (i === index) {
//       array[i] = elem;
//    }
//   }
//   insert(array, index, elem, i - 1);
// }

// insert(a,0,9999)
// console.log(a)

//delete
// function deleteE(array, index, i = 0) {
//    if (i === array.length) {
//       array.length = array.length - 1;
//       return;
//    }
//    if (i >= index) {
//       array[i] = array[i + 1];
//   }
//   deleteE(array, index, i + 1);
// }

// const a=[22,23,24,25,26,27,28,29]
// deleteE(a,7)
// console.log(a)

//max sub array sum

function maxSum(array) {
  let curr = array[0];
  let max = array[0];
  for (let i = 1; i < array.length; i++) {
    curr = Math.max(array[i], curr + array[i]);
    max = Math.max(curr, max);
  }
  return max;
}
console.log(maxSum([-2,1,-3,4,-1,2,1,-5,4]))
