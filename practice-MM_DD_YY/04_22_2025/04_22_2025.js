// function squareRoot(n, s = 1, e = 0, result = 0) {
//   if (e === 0) e = n;
//   if (s > e) return result;
//   const m = (((e - s) / 2) | 0) + s;
//   if (m * m === n) return m;
//   if (m * m > n) {
//     return squareRoot(n, s, m - 1, result);
//   }
//   if (m * m < n) {
//     result = m;
//     return squareRoot(n, m + 1, e, result);
//   }
// }

// console.log(squareRoot(28))
// function squareRoot(n) {
//   let s = 1,
//     e = n,
//     result = 0;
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

// console.log(squareRoot(20))

// function search(array1, target, s = 0, e = 0) {
//   if (e === 0) e = array1.length - 1;
//   const m = Math.floor((e - s) / 2) + s;
//   if (s > e) return -1;
//   if (target === array1[m]) return m;
//   if (target > array1[m]) {
//     return search(array1, target, m + 1, e);
//   }
//   if (target < array1[m]) {
//     return search(array1, target, s, m - 1);
//   }
// }

// function search(array1, target) {
//   let s = 0,
//   e = array1.length - 1,
//   m = 0;
//   while (s <= e) {
//     m = Math.floor((e - s) / 2) + s;
//     if (target === array1[m]) return m;
//     if (target > array1[m]) s = m + 1;
//     if (target < array1[m]) e = m - 1;
//   }
//   return -1;
// }

// function search(array1, target) {
//   let s = 0,
//   e = array1.length - 1;
//   while (s <= e) {
//     if (target === array1[s]) return s;
//     if (target === array1[e]) return e;
//     s++;
//     e--;
//   }
//   return -1;
// }

// function search(array1, target, s = 0, e = 0) {
//   if (e === 0) e = array1.length - 1;
//   if (s > e) return -1;
//   if (target === array1[s]) return s;
//   if (target === array1[e]) return e;
//   return search(array1, target, s + 1, e - 1);
// }

// const target=33
// console.log(search(array,target))

//reverse the original array
// function reverse(array1) {
//   let s = 0,
//   e = array1.length - 1;
//   while (s < e) {
//     let temp = array1[s];
//     array1[s] = array1[e];
//     array1[e] = temp;
//     s++;
//     e--;
//   }
//   return array1;
// }

// function reverse(array1, s = 0, e = 0) {
//   if (e === 0) e = array1.length - 1;
//   if (s > e) return array1;
//   const temp = array1[s];
//   array1[s] = array1[e];
//   array1[e] = temp;
//   return reverse(array1, s + 1, e - 1);
// }

// console.log(reverse(array))

// rotate the array to the right by k steps
// function rotate(array1, k) {
//   let s = 0,
//     e = array1.length - 1;
//   reverseArray(array1, s, e);
//   reverseArray(array1, s, k - 1);
//   reverseArray(array1, k, e);
// }
// function reverseArray(array, s, e) {
//   while (s < e) {
//     let temp = array[s];
//     array[s] = array[e];
//     array[e] = temp;
//     s++;
//     e--;
//   }
// }
// console.log(rotate(array, 3));
// console.log(array);

// rotate the array to the left by k steps
// function rotate(array1, k) {
//   const length = array1.length;
//   if (k === 0 || length <= 1) return;
//   k = k % length;
//   reverse(array1, 0, k - 1);
//   reverse(array1, k, length - 1);
//   reverse(array1, 0, length - 1);
// }
// function reverse(array, s, e) {
//   while (s < e) {
//     const temp = array[s];
//     array[s] = array[e];
//     array[e] = temp;
//     s++;
//     e--;
//   }
// }
// const array = [1, 2, 3, 4, 5, 6, 7];
// rotate(array, 2);
// console.log(array);

// const array2 = [1, 2, 3, 4, 5, 6, 7,8,9];

//Reverse Integer,range [-2^31, 2^31 - 1], then return 0.
// function reverse(n) {
//   let reverse = 0;
//   const max = 2147483647,
//     min = -2147483648;
//   const truncatedMax = (max / 10) | 0;
//   const truncatedMin = (min / 10) | 0;
//   while (n !== 0) {
//     let lastDigit = n % 10;
//     n = (n / 10) | 0;
//     if (
//       reverse > truncatedMax ||
//       (reverse === truncatedMax) & (lastDigit >= max % 10)
//     ) {
//       return 0;
//     }
//     if (
//       reverse < truncatedMin ||
//       (reverse === truncatedMin && lastDigit <= min % 10)
//     ) {
//       return 0;
//     }
//     reverse = reverse * 10 + lastDigit;
//   }
//   return reverse;
// }

// console.log(reverse(1534236469));


