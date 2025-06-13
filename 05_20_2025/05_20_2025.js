//bubble sort
// function bubbleSort(array) {
//   const lastIndex = array.length - 1;
//   for (let i = 0; i <= lastIndex - 1; i++) {
//     for (j = 0; j <= lastIndex - 1 - i; j++) {
//       if (array[j] > array[j + 1]) {
//         let temp = array[j];
//         array[j] = array[j + 1];
//         array[j + 1] = temp;
//       }
//     }
//   }
// }
// bubbleSort(a)
// console.log(a)

///linear search
// function linearSearch(array, target) {
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (array[i] === target) {
//       return i;
//     }
//   }
//   return -1;
// }

//recursion
// function linearSearch(array, target, i = 0) {
//   if (i > array.length - 1) return -1;
//   if (array[i] === target) {
//     return i;
//   }
//   return linearSearch(array, target, i + 1);
// }

// console.log(linearSearch(a, 277));

//better linear search
// function betterLinearSearch(array, target) {
//   let s = 0,
//   e = array.length - 1;
//   while (s <= e) {
//     if (array[s] == target) {
//       return s;
//     }
//     if (array[e] == target) {
//       return e;
//     }
//     s++;
//     e--;
//   }
//   return -1;
// }

//recursion
// function betterLinearSearch(array, target, s = 0, e = 0) {
//   if (!e) e = array.length - 1;
//   if (s > e) return -1;
//   if (array[s] === target) return s;
//   if (array[e] === target) return e;
//   return betterLinearSearch(array, target, s + 1, e - 1);
// }

//   console.log(betterLinearSearch(a,29))

//binary search
// function binarySearch(array, target) {
//   let s = 0,
//   e = array.length - 1,
//   m = 0;
//   while (s <= e) {
//     m = Math.floor((e - s) / 2) + s;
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

//recursion
// function binarySearch(arrA, target, s = 0, e = undefined) {
//   if (e === undefined) e = arrA.length - 1;
//   if (s > e) return -1;
//   let m = Math.floor((e - s) / 2) + s;
//   if (target === arrA[m]) return m;

//   if (target < arrA[m]) {
//     return binarySearch(arrA, target, m + 1, e);
//   }
//   if (target > arrA[m]) {
//     return binarySearch(arrA, target, s, m - 1);
//   }
// }
// const b = [25, 26, 27, 28, 29, 30, 31];
// console.log(binarySearch(b, 25));
// console.log(binarySearch(a,25))

//sqrt
// function sqrt(n) {
//   let s = 0,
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
// console.log(sqrt(9))

//recursion
// function sqrt(n, s = 0, e = undefined, result=1) {
//   if (e === undefined) e = n;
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
// console.log(sqrt(25))

//bubble sort using recursion
//   function bubbleSort(array, i = 0, j = 0, lastIndex = undefined) {
//   if (lastIndex === undefined) {
//     lastIndex = array.length - 1;
//   }
//   if (array[j] > array[j + 1]) {
//     let temp = array[j];
//     array[j] = array[j + 1];
//     array[j + 1] = temp;
//   }

//   if (i <= lastIndex - 1) {
//     if (j <= lastIndex - 1 - i) {
//       j = j + 1;
//       bubbleSort(array, i, j, lastIndex);
//     } else {
//       j = 0;
//       i = i + 1;
//       bubbleSort(array, i, j, lastIndex);
//     }
//   } else {
//     return;
//   }
// }

// bubbleSort(a)
// console.log(a)

//insert
// function insert(array, newElem, index) {
//   for (let i = array.length-1; i >= 0; i--) {
//     if (i >= index) {
//       array[i + 1] = array[i];
//       if (i === index) {
//         array[index] = newElem;
//       }
//     }
//   }
// }

//recursion
// function insert(array, newElem, index, i = undefined) {
//   if (i === undefined) i = array.length - 1;
//   if (i < 0) return array;

//   if (i >= index) {
//     array[i + 1] = array[i];
//     if (i === index) {
//       array[index] = newElem;
//     }
//   }
//   return insert(array, newElem, index, i - 1);
// }

// console.log(insert(a, 6598, 2));
// console.log(a);

//delete
// function deleteE(array, index) {
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (i >= index) {
//       array[i] = array[i + 1];
//     }
//   }
//   array.length = array.length - 1;
//   return array;
// }

//recursion
// function deleteE(array, index, i = 0) {
//   if (i > array.length - 1) {
//     array.length = array.length - 1;
//     return array;
//   }
//   if (i >= index) {
//     array[i] = array[i + 1];
//   }

//   return deleteE(array, index, i + 1);
// }

// const a = [30, 29, 28, 27, 26, 25, 24, 23, 22, 21];
// console.log(deleteE(a,2))

//move zeros at the end of array
// function moveZeros(array) {
//   let pos = 0;
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (array[i] !== 0) {
//       let temp = array[i];
//       array[i] = array[pos];
//       array[pos] = temp;
//       pos++;
//     }
//   }
//   return array;
// }
// console.log(moveZeros([0,1,0,3,12]))

//reverse an array space complexity->O(n)
// function reverse(array) {
//   const reversedArray = [];
//   for (let i = 0; i <= array.length - 1; i++) {
//     reversedArray[i] = array[array.length - 1 - i];
//   }
//   return reversedArray;
// }

//recursive
// function reverse(array, reversedArray = [], i = 0) {
//   if (i > array.length - 1) return reversedArray;
//   reversedArray[i] = array[array.length - 1 - i];
//   return reverse(array, reversedArray, i + 1);
// }

// console.log(reverse([25,66,88,99,102,77,88]))

//reverse the original array
// function reverse(array) {
//   let s = 0,
//     e = array.length - 1;
//   while (s < e) {
//     let temp = array[s];
//     array[s] = array[e];
//     array[e] = temp;
//     s++;
//     e--;
//   }
// }

//recursive
// function reverse(array, s = 0, e = undefined) {
//   if (e === undefined) e = array.length - 1;
//   if (s > e) return;
//   let temp = array[s];
//   array[s] = array[e];
//   array[e] = temp;
//   reverse(array, s + 1, e - 1);
// }
// const a=[30,29,28,27,26,25]
// reverse(a)
// console.log(a)

//fibon
// function fibon(n) {
//   let prev = 0,
//     curr = 1,
//     next = 0;
//   for (let i = 0; i < n; i++) {
//     next = prev + curr;
//     prev = curr;
//     curr = next;
//   }
//   return prev;
// }

// console.log(fibon(5))

// function fibon(n) {
//   const array = [0, 1];
//   for (let i = 2; i <= n; i++) {
//     array[i] = array[i - 1] + array[i - 2];
//   }
//   return array[n];
// }

//recursive
// function fibon(n) {
//   if (n === 1 || n === 0) return n;
//   return fibon(n - 1) + fibon(n - 2);
// }

// function fibon(n, memory = {}) {
//   if (n === 1 || n === 0) return n;
//   if (memory[n] !== undefined) {
//     return memory[n];
//   }
//   memory[n] = fibon(n - 1) + fibon(n - 2);
//   return memory[n];
// }

// console.log(fibon(5))

//right rotation
// function rightRotation(array, k) {
//   k = k % array.length;
//   reverse(array, 0, array.length - 1);
//   reverse(array, 0, k - 1);
//   reverse(array, k, array.length - 1);
// }
// function reverse(array, s, e) {
//   while (s < e) {
//     let temp = array[s];
//     array[s] = array[e];
//     array[e] = temp;
//     s++;
//     e--;
//   }
// }
// const nums = [1, 2, 3, 4, 5, 6, 7];
// rightRotation(nums,3);
// console.log(nums)

//left rotation
// function leftRotation(array, k) {
//   reverse(array, 0, k - 1);
//   reverse(array, k, array.length - 1);
//   reverse(array, 0, array.length - 1);
// }
// function reverse(array, s, e) {
//   while (s < e) {
//     let temp = array[s];
//     array[s] = array[e];
//     array[e] = temp;
//     s++;
//     e--;
//   }
// }
// const nums=[1,2,3,4,5,6]
// leftRotation(nums,2)
// console.log(nums)

//merge 2 arrays
// function merge(arrA, arrB) {
//   let newArray = [];
//   for (let i = 0; i <= arrA.length - 1; i++) {
//     newArray[i] = arrA[i];
//   }
//   for (let j = 0; j <= arrB.length - 1; j++) {
//     newArray[arrA.length + j] = arrB[j];
//   }
//   return newArray;
// }

//recursive
// function merge(arrA, arrB, i = 0, mergedA = []) {
//   const totalLength = arrA.length + arrB.length;
//   if (i > totalLength - 1) return mergedA;
//   if (i <= arrA.length - 1) {
//     mergedA[i] = arrA[i];
//   } else {
//     mergedA[i] = arrB[i-arrA.length];
//   }
//   return merge(arrA, arrB, i + 1, mergedA);
// }

// const a = [55, 66, 77, 88,66,88,99,99];
// const b = [99, 102, 103, 104];
// console.log(merge(a,b))

// function sortedMerge(arrA, arrB) {
//   let i = 0,
//     j = 0,
//     k = 0;
//   const mergedA = [];
//   while (i <= arrA.length - 1 && j <= arrB.length - 1) {
//     if (arrA[i] > arrB[j]) {
//       mergedA[k] = arrB[j];
//       k++;
//       j++;
//     } else {
//       mergedA[k] = arrA[i];
//       k++;
//       i++;
//     }
//   }
//   while (i <= arrA.length - 1) {
//     mergedA[k] = arrA[i];
//     k++;
//     i++;
//   }
//   while (j <= arrB.length - 1) {
//     mergedA[k] = arrB[j];
//     k++;
//     j++;
//   }
//   return mergedA;
// }

// //recursion
// function sortedMerge(arrA, arrB, mergedA = [], i = 0, j = 0, k = 0) {
//   const totalLength = arrA.length + arrB.length;
//   if (k === totalLength) return mergedA;
//   if (i <= arrA.length - 1 && j <= arrB.length - 1) {
//     if (arrA[i] > arrB[j]) {
//       mergedA[k] = arrB[j];
//       return sortedMerge(arrA, arrB, mergedA, i, j + 1, k + 1);
//     } else {
//       mergedA[k] = arrA[i];
//       return sortedMerge(arrA, arrB, mergedA, i + 1, j, k + 1);
//     }
//   } else {
//     if (i <= arrA.length - 1) {
//       mergedA[k] = arrA[i];
//       return sortedMerge(arrA, arrB, mergedA, i + 1, j, k + 1);
//     }
//     if (j <= arrB.length - 1) {
//       mergedA[k] = arrB[j];
//       return sortedMerge(arrA, arrB, mergedA, i, j + 1, k + 1);
//     }
//   }
// }

//practice--
// function sortedMerge(arrA, arrB, mergedA = [], i = 0, j = 0, k = 0) {
//   const totalLength = arrA.length + arrB.length;
//   if (k === totalLength) {
//     return mergedA;
//   }

//   if (i <= arrA.length - 1 && j <= arrB.length - 1) {
//     if (arrA[i] > arrB[j]) {
//       mergedA[k] = arrB[j];
//       return sortedMerge(arrA, arrB, mergedA, i, j + 1, k + 1);
//     } else {
//       mergedA[k] = arrA[i];
//       return sortedMerge(arrA, arrB, mergedA, i + 1, j, k + 1);
//     }
//   } else {
//     if (i <= arrA.length - 1) {
//       mergedA[k] = arrA[i];
//       return sortedMerge(arrA, arrB, mergedA, i + 1, j, k + 1);
//     }
//     if (j <= arrB.length - 1) {
//       mergedA[k] = arrB[j];
//       return sortedMerge(arrA, arrB, mergedA, i, j + 1, k + 1);
//     }
//   }
// }

// const a = [22, 23, 27, 29, 30, 31];
// const b = [24, 25, 26, 28];
// console.log(sortedMerge(b, b));

//merge in same array

// function merge(nums1, m, nums2, n) {
//   let p1 = m - 1,
//     p2 = n - 1,
//     p = m + n - 1;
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

// //practice
// function merge(nums1, m, nums2, n) {
//   let p1 = m - 1,
//   p2 = n - 1,
//   p = m + n - 1;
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
//     p2--;
//     p--;
//   }
// }

// const nums1 = [56, 57, 58, 0, 0, 0];
// const m = 3,
//   nums2 = [2, 3, 60],
//   n = 3;
// console.log(merge(nums1, m, nums2, n));
// console.log(nums1);

//two sum
// function twoSum(nums, target) {
//   let obj = {};
//   for (let i = 0; i <= nums.length - 1; i++) {
//     if (obj[target - nums[i]] !== undefined) {
//       return [obj[target - nums[i]], i];
//     }
//     obj[nums[i]] = i;
//   }
// }

// let nums = [0,3,1,2,3], target = 6
// console.log(twoSum(nums,target))

//Max Consecutive Ones
// function max1s(array) {
//   let count = 0,
//     result = 0;
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (array[i] !== 0) {
//       count++;
//     } else {
//       result = result > count ? result : count;
//       count = 0;
//     }
//   }
//   result = result > count ? result : count;
//   return result;
// }

// console.log(max1s([1,0,1,1,0,1]))

//find missing numbers in array
// function missingNumbers(array) {
//   let result = 0;
//   const length = array.length;
//   for (let i = 0; i <= length - 1; i++) {
//     result = array[i] + result;
//   }
//   const expectedSum = Math.floor((length * (length + 1)) / 2);
//   return expectedSum - result;
// }
// console.log(missingNumbers([9,6,4,2,3,5,7,0,1]))

//return the frequency of each element in the given array
// function freq(array) {
//   let obj = {};
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (obj[array[i]] !== undefined) {
//       obj[array[i]]++;
//     } else {
//       obj[array[i]] = 1;
//     }
//   }
//   return obj;
// }
// console.log(freq([1, 3, 2, 1, 4, 1]));

//return the most frequent number
// function frequency(array) {
//   let obj = {};
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (obj[array[i]] !== undefined) {
//       obj[array[i]]++;
//     } else {
//       obj[array[i]] = 1;
//     }
//   }
//   const result = {
//     total: 0,
//     number: 0,
//   };
//   for (key in obj) {
//     if (obj[key] > result.total) {
//       result.total = obj[key];
//       result.number = +key;
//     }
//   }
//   return result;
// }

//practice
// function frequency(array) {
//   const obj = {};
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (obj[array[i]] !== undefined) {
//       obj[array[i]]++;
//     } else {
//       obj[array[i]] = 1;
//     }
//   }
//   const result = {
//     total: 0,
//     number: 0,
//   };
//   for (key in obj) {
//     if (obj[key] > result.total) {
//       result.total = obj[key];
//       result.number = +key;
//     }
//   }
//   return result;
// }

// console.log(frequency([1, 3, 2, 1, 4, 1]));

//  Count Elements With Maximum Frequency

// function count(nums) {
//   let obj = {};
//   for (let i = 0; i <= nums.length - 1; i++) {
//     if (obj[nums[i]] !== undefined) {
//       obj[nums[i]]++;
//     } else {
//       obj[nums[i]] = 1;
//     }
//   }
//   let result = 0;
//   for (key in obj) {
//     if (obj[key] > result) {
//       result = obj[key];
//     }
//   }
//   let total=0;
//   for (key in obj) {
//     if (obj[key] === result) {
//       total = total + result;
//     }
//   }
//   return total;
// }
// console.log(count([1,1,1,1,1]))

//  Remove Duplicates from Sorted Array
// function removeDuplicates(array) {
//   let pos = 1;
//   for (let i = 1; i <= array.length - 1; i++) {
//     if (array[i] !== array[i - 1]) {
//       array[pos] = array[i];
//       pos++;
//     }
//   }
//   return pos;
// }
// let nums = [0,0,1,1,1,2,2,3,3,4]
// console.log(removeDuplicates(nums))
// console.log(nums)

//pow
function pow(x,n){
  
}