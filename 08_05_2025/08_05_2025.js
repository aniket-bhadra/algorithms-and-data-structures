//print the max sum subarray
// function printSubArray(array) {
//   let curr = array[0],
//     max = array[0],
//     temp = 0,
//     s = 0,
//     e = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > array[i] + curr) {
//       temp = i;
//       curr = array[i];
//     } else {
//       curr = array[i] + curr;
//     }
//     if (curr > max) {
//       max = curr;
//       s = temp;
//       e = i;
//     }
//   }
//   return {
//     maxSum: max,
//     subArray: array.slice(s, e + 1),
//   };
// }
// console.log(printSubArray([1, 2, 3, -2, 5]));
// console.log(printSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
// console.log(printSubArray([-2, -3, 4, -1, -2, 1, 5, -3]));

//practice-II
// function print(array) {
//   let curr = array[0],
//     max = array[0],
//     temp = 0,
//     s = 0,
//     e = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > array[i] + curr) {
//       temp = i;
//       curr = array[i];
//     } else {
//       curr = array[i] + curr;
//     }
//     if (curr > max) {
//       max = curr;
//       s = temp;
//       e = i;
//     }
//   }
//   return {
//     max: max,
//     subArray: array.slice(s, e + 1),
//   };
// }
// console.log(print([1, 2, 3, -2, 5]));
// console.log(print([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
// console.log(print([-2, -3, 4, -1, -2, 1, 5, -3]));

//practice-III
function print(array) {
  let curr = array[0],
    max = array[0],
    temp = 0,
    s = 0,
    e = 0;
  for (let i = 1; i < array.length; i++) {
    if (array[i] > array[i] + curr) {
      curr = array[i];
      temp = i;
    } else {
      curr = array[i] + curr;
    }
    if (curr > max) {
      max = curr;
      s = temp;
      e = i;
    }
  }
  return {
    max: max,
    SubArray: array.slice(s, e + 1),
  };
}


console.log(print([1, 2, 3, -2, 5]));
console.log(print([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
console.log(print([-2, -3, 4, -1, -2, 1, 5, -3]));
