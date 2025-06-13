// function bubbleSort(arrA) {
//   const lastIndex = arrA.length - 1;
//   for (let i = 0; i <= lastIndex - 1; i++) {
//     for (let j = 0; j <= lastIndex - 1 - i; j++) {
//       if (arrA[j] > arrA[j + 1]) {
//         let temp = arrA[j];
//         arrA[j] = arrA[j + 1];
//         arrA[j + 1] = temp;
//       }
//     }
//   }
// }
// const a=[30,29,28,27,26]
// bubbleSort(a);
// console.log(a)

// //stack
// const stack = [];
// const maxSize = 5;
// let currentLength = stack.length;
// function push(newElement) {
//   if (currentLength > maxSize) {
//     console.log("stack overflow");
//   } else {
//     stack[currentLength] = newElement;
//     currentLength++;
//   }
// }
// function pop() {
//   if (stack.length === 0) {
//     console.log("stack already empty");
//     return undefined;
//   } else {
//     const topElement = stack[stack.length - 1];
//     stack.length = stack.length - 1;
//     currentLength--;
//     return topElement;
//   }
// }

// function peek() {
//   if (stack.length === 0) {
//     console.log("Stack empty");
//     return undefined;
//   } else {
//     const pop = stack[stack.length - 1];
//     return pop;
//   }
// }
// push(5)
// push(10)
// console.log(stack)
// pop()
// console.log(stack)
// push(25)
// console.log(stack)
// console.log(peek())

// function reverseStr(str){
//    return str.split("").reverse().join("")
// }
// console.log(reverseStr("hello"))

//reverse a string using stack
// function reverseStr(str) {
//   let strArray = str.split("");
//   const stack = [];
//   const maxSize = strArray.length;
//   let currentLength = stack.length;
//   function push(newElem) {
//     if (stack.length > maxSize) {
//       console.log("stack overflow");
//     } else {
//       stack[currentLength] = newElem;
//       currentLength++;
//     }
//   }
//   function pop() {
//     if (stack.length === 0) {
//       console.log("stack empty");
//       return undefined;
//     } else {
//       const top = stack[currentLength - 1];
//       stack.length = stack.length - 1;
//       currentLength--;
//       return top;
//     }
//   }
//   for (let i = 0; i <= strArray.length - 1; i++) {
//     push(strArray[i]);
//   }
//   for (let i = 0; i <= strArray.length - 1; i++) {
//     strArray[i] = pop();
//   }
//   return strArray.join("");
// }
// console.log(reverseStr("hello"));
//merge with recursion

// function merge(arrA, arrB, i = 0, mergedA = []) {
//   const totalLength = arrA.length + arrB.length;
//   if (i > totalLength - 1) return mergedA;
//   if (i <= arrA.length - 1) {
//     mergedA[i] = arrA[i];
//   } else {
//     mergedA[i] = arrB[i - arrA.length];
//   }
//   return merge(arrA, arrB, i + 1, mergedA);
// }
// const a=[1,2,3,4,5,6]
// const b=[25,26,27,28,29]
// console.log(merge(a,b))

//merge into nums1 array
// function merge(nums1, m, nums2, n) {
//   let p = m + n - 1,
//     p1 = m - 1,
//     p2 = n - 1;
//   while (p1 >= 0 && p2 >= 0) {
//     if (nums1[p1] > nums2[p2]) {
//       nums1[p] = nums1[p1];
//       p--;
//       p1--;
//     } else {
//       nums1[p] = nums2[p2];
//       p--;
//       p2--;
//     }
//   }
//   while (p2 >= 0) {
//     nums1[p] = nums2[p2];
//     p--;
//     p2--;
//   }
// }
// let nums1 = [1, 2, 3, 0, 0, 0];
// let m = 3;
// let nums2 = [2, 5, 6];
// let n=3
// merge(nums1,m,nums2,n);
// console.log(nums1)

//two sum
// // function twoSum(nums,target){
// //    for(let i=0; i<=nums.length-1; i++){

// //       for(j=i+1; j<=nums.length-1; j++){
// //          if(nums[i]+nums[j]===target){
// //             return [i, j]
// //          }
// //       }
// //    }
// // }

// //optimized
// function twoSum(nums, target) {
//   let obj = {};
//   for (let i = 0; i <= nums.length - 1; i++) {
//     if (obj[target - nums[i]] !== undefined) {
//       return [ obj[target - nums[i]],i];
//     }
//     obj[nums[i]] = i;
//   }
// }

// console.log(twoSum([3, 2, 3], 6));

// count frequency of each element in the array
// function countFrequency(arrA) {
//   let obj = {};
//   for (let i = 0; i <= arrA.length - 1; i++) {
//     if (obj[arrA[i]] !== undefined) {
//       obj[arrA[i]] = obj[arrA[i]] + 1;
//     } else {
//       obj[arrA[i]] = 1;
//     }
//   }
//   return obj;
// }
// console.log(countFrequency([10,5,10,15,10,5]))

//return the most frequent number inside an array
// function mostFrequent(arrA) {
//   let obj = {};
//   for (let i = 0; i <= arrA.length - 1; i++) {
//     if (obj[arrA[i]] !== undefined) {
//       obj[arrA[i]] = obj[arrA[i]] + 1;
//     } else {
//       obj[arrA[i]] = 1;
//     }
//   }
//   let maxSize = {
//     size: 0,
//     number: 0,
//   };
//   for (key in obj) {
//     if (obj[key] > maxSize.size) {
//       maxSize.size = obj[key];
//       maxSize.number = key;
//     }
//   }
//   return maxSize;
// }
// console.log(mostFrequent([10, 5, 10, 15, 10, 5]));

// Remove Duplicates from Sorted Array
// function remove(arrA) {
//   let pos = 1;
//   for (let i = 1; i <= arrA.length - 1; i++) {
//     if (arrA[i] !== arrA[i - 1]) {
//       arrA[pos] = arrA[i];
//       pos++;
//     }
//   }
//   return pos;
// }
// console.log(remove([0,0,1,1,1,2,2,3,3,4]))

// Pow(x, n)
// function pow(x, n) {
//   let result = 1,
//     originalN = n;
//   if (n < 0) {
//     n = -n;
//   }

//   for (let i = 1; i <= n; i++) {
//     result = result * x;
//   }
//   if (originalN < 0) {
//     return 1 / result;
//   } else {
//     return result;
//   }
// }
// console.log(pow(2, 2));

function pow(x, n) {
  let result = 1;
  if (n < 0) {
    x = 1 / x;
    n = -n;
  }
  while (n > 0) {
    if (n % 2 !== 0) result = result * x;
    x = x * x;
    n = (n / 2) | 0;
  }
  return result;
}
console.log(pow(2, -4));
