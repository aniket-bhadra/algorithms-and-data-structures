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

// console.log(pow(2,12))

// p2

// function pow(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = (n / 2) | 0;
//   }
//   return result;
// }

// console.log(pow(2,5))

//recursive
// function pow(x, n, result = 1) {
//   if (n === 0) return result;
//   if (n % 2 !== 0) result = result * x;
//   x = x * x;
//   n = (n / 2) | 0;
//   return pow(x, n, result);
// }

// console.log(pow(2,5))


//merge sort
// function mergeSort(array) {
//   if (array.length <= 1) return array;
//   const mid = (array.length / 2) | 0;
//   const left = mergeSort(array.slice(0, mid));
//   const right = mergeSort(array.slice(mid));
//   return merge(left, right);
// }

// function merge(left, right) {
//   let i = 0,
//     j = 0;
//   const result = [];
//   while (i < left.length && j < right.length) {
//     if (left[i] < right[j]) {
//       result.push(left[i]);
//       i++;
//     } else {
//       result.push(right[j]);
//       j++;
//     }
//   }
//   return [...result, ...left.slice(i), ...right.slice(j)];
// }



//reverse array in place

function reverse(){}