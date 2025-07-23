//max subarray
// function maxSub(array) {
//   let curr = array[0];
//   let max = array[0];
//   for (let i = 1; i < array.length; i++) {
//     curr = Math.max(array[i], curr + array[i]);
//     max = Math.max(curr, max);
//   }
//   return max;
// }

// console.log(maxSub([5,4,-1,7,8]))

//pratice -II

// function max(array) {
//   let curr = array[0];
//   let max = array[0];
//   for (let i = 1; i < array.length; i++) {
//     curr = Math.max(array[i], curr + array[i]);
//     max = Math.max(curr, max);
//   }
//   return max;
// }

// console.log(max([-2,1,-3,4,-1,2,1,-5,4]))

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
// console.log(pow(2, 8));

//subArray practice-III

// function sub(array) {
//   let curr = array[0];
//   let max = array[0];
//   for (let i = 1; i < array.length; i++) {
//     curr = Math.max(array[i], curr + array[i]);
//     max = Math.max(curr, max);
//   }
//   return max;
// }
// console.log(sub([5,-2,3,4,-1,2,-2,3]))

//find the biggest element on array
function biggest(array) {
  let max = array[0];
  for (let i = 1; i < array.length; i++) {
    if (array[i] > max) {
      max = array[i];
    }
  }
  return max;
}
console.log(biggest([5, 1, 3, 55, 6, 88, 999, 44, 5577, 66]));

//find the second biggest element on array
// function second(array) {
//   let largest = array[0];
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > largest) {
//       largest = array[i];
//     }
//   }
//   let second = array[0];
//   for (let j = 1; j < array.length; j++) {
//     if (array[j] > second && array[j] < largest) {
//       second = array[j];
//     }
//   }
//   return second;
// }

// console.log(second([1,6,89,4,55,66,88]))

//optimal way

// function secondLargest(array) {
//   let largest = array[0],
//     slargest = null;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > largest) {
//       slargest = largest;
//       largest = array[i];
//     } else if (array[i] < largest && array[i] > slargest) {
//       slargest = array[i];
//     }
//   }
//   return slargest;
// }
// console.log(secondLargest([1, 2, 55, 66, 88, 99, 102]));




//practice -- better way
