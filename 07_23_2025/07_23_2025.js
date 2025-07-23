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

function sub(array) {
  let curr = array[0];
  let max = array[0];
  for (let i = 1; i < array.length; i++) {
    curr = Math.max(array[i], curr + array[i]);
    max = Math.max(curr, max);
  }
  return max;
}
console.log(sub([5,-2,3,4,-1,2,-2,3]))

