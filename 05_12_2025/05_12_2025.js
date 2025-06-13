//remove duplicates from sorted Array and return the count of unique element
// function duplicates(arrA) {
//   let pos = 1;
//   for (let i = 1; i <= arrA.length - 1; i++) {
//     if (arrA[i] != arrA[i - 1]) {
//       arrA[pos] = arrA[i];
//       pos++;
//     }
//   }
//   return pos;
// }
// let arr = [0,1,2,3,4,5];
// console.log(duplicates(arr))
// console.log(arr);
//two sum

// function twoSum(arrA, target) {
//   let obj = {};
//   for (let i = 0; i <= arrA.length - 1; i++) {
//     if (obj[target - arrA[i]]!== undefined) {
//       return [obj[arrA[i]], i]
//     }
//     obj[arrA[i]] = i;
//   }
// }

// function twoSum2(nums, target) {
//    let obj = {};
//    for (let i = 0; i <= nums.length - 1; i++) {
//       if (obj[target - nums[i]] !== undefined) {
//          return [ obj[target - nums[i]],i];
//       }
//       obj[nums[i]] = i;
//    }
// }

// console.log(twoSum2([3,1,2,4,3],6))


