// function betterLinearSearch(array1, target) {
//   let s = 0,
//     e = array1.length - 1;
//   while (s <= e) {
//     if (array1[s] === target) {
//       return s;
//     }
//     if (array1[e] === target) {
//       return e;
//     }
//     s++;
//     e--;
//   }
//   return -1;
// }

//recursive
// function betterLinearSearch(array1, target, s = 0, e = 0) {
//    if (e === 0) e = array1.length - 1;
//    if (s > e) return -1;
//    if (array1[s] === target) return s;
//    if (array1[e] === target) return e;
//    return betterLinearSearch(array1, target, s + 1, e - 1);
// }
// const array=[22,66,55,8844,44,60,555,28]
// console.log(betterLinearSearch(array,60))

//binary search
// function binarySearch(array1, target, s = 0, e = 0) {
//   if (e === 0) e = array1.length - 1;
//   if (s > e) return -1;
//   const m = (((e - s) / 2) | 0) + s;
//   if (target === array1[m]) {
//     return m;
//   }

//   if (target > array1[m]) {
//     return binarySearch(array1, target, m + 1, e);
//   }
//   if (target < array1[m]) {
//     return binarySearch(array1, target, s, m - 1);
//   }
// }
// console.log(binarySearch(array, 66));
//iterative
// function binarySearch(array1, target) {
//    let s = 0,
//    e = array1.length - 1;
//    while (s <= e) {
//       let m = (((e - s) / 2) | 0) + s;
//       if (target === array1[m]) return m;
//       else if (target > array1[m]) {
//          s = m + 1;
//       } else {
//          e = m - 1;
//       }
//    }
//    return -1;
// }
// const array = [22, 33, 44, 55, 66, 77];
// console.log(binarySearch(array,66))

//sqrt
// function findingSquareRoot(n) {
//   for (let i = 1; i <= n; i++) {
//     if (i * i > n) {
//       return i - 1;
//     }
//   }
// }
// console.log(findingSquareRoot(25))
// function betterFindingSquareRoot(n) {
//   if (n === 0) return 0;
//   let s = 1,
//     e = n,
//     result = 0;
//   while (s <= e) {
//     let m = s + Math.floor((e - s) / 2);
//     if (m * m === n) return m;
//     else if (m * m > n) {
//       e = m - 1;
//     } else {
//       result = m;
//       s = m + 1;
//     }
//   }
//   return result;
// }
// console.log(betterFindingSquareRoot(9));
//recursive
// function betterFindingSquareRoot(n, s = 0, e = 0, result = 0) {
//   if (e === 0) e = n;
//   let m = s + Math.floor((e - s) / 2);
//   if (s > e) return result;
//   if (m * m === n) return m;
//   if (m * m > n) {
//     return betterFindingSquareRoot(n, s, m - 1, result);
//   }
//   if (m * m < n) {
//     result = m;
//     return betterFindingSquareRoot(n, m + 1, e, result);
//   }
// }
// console.log(betterFindingSquareRoot(68))

//finding the biggest number inside an array
// function findingBiggestNumber(array1) {
//   let result = 0;

//   for (let i = 0; i <= array1.length - 1; i++) {
//     if (result < array1[i]) {
//       result = array1[i];
//     }
//   }
//   return result;
// }
// console.log(findingBiggestNumber([2, 34, 566, 88, 444, 66, 99, 88, 44]));
//recursive
// function findingBiggestNumber(array1, i = 0, result = 0) {
//   if (i > array1.length - 1) return result;

//   if (array1[i] > result) {
//     result = array1[i];
//   }
//   return findingBiggestNumber(array1, i + 1, result);
// }

// function findingBiggestNumber(array1) {
//    let result = 0;
//    for (let i = 0; i <= array1.length - 1; i++) {
//       if (array1[i] > result) {
//          result = array1[i];
//       }
//    }
//    return result;
// }

// function findingBiggestNumber(array1, i = 0, result = 0) {
//    if (result === 0) result = array1[0];
//    if (i > array1.length - 1) return result;
//    if (array1[0] > result) {
//       result = array1[0];
//    }
//    return findingBiggestNumber(array1, i + 1, result);
// }

//finding smallest number
// function findingSmallestNumber(array1) {
//    let result = array1[0];
//    for (let i = 1; i <= array1.length - 1; i++) {
//       if (result > array1[i]) {
//          result = array1[i];
//       }
//    }
//    return result;
// }
// console.log(findingSmallestNumber([-2,-34,566,-88,444,-66,-99,88,4]))

// function findingMissingNumber(array1) {
//   let sum = 0;
//   for (let i = 0; i <= array1.length - 1; i++) {
//     sum = sum + array1[i];
//   }
//   const length = array1.length;
//   const expectedSum = ((length * (length + 1)) / 2) | 0;
//   return expectedSum - sum;
// }

//recursive
// function findingMissingNumber(array1, i = 0, result = 0) {
//   if (i > array1.length - 1) {
//     const length = array1.length;
//     const expectedSum = Math.floor((length * (length + 1)) / 2);
//     return expectedSum - result;
//   }
//   result = array1[i] + result;
//   return findingMissingNumber(array1, i + 1, result);
// }
// console.log(findingMissingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]));

//COUNT ODD numbers
// function count(low, high) {
//   return (
//     Math.floor((high - low) / 2) + (low % 2 !== 0 || high % 2 !== 0 ? 1 : 0)
//   );
// }

// console.log(count(8,10))

//fibonacci
// function fiboRange(n) {
//   const initial = [0, 1];
//   for (let i = 2; i <= n; i++) {
//     initial[i] = initial[i - 1] + initial[i - 2];
//   }
//   return initial[n];
// }
// console.log(fiboRange(8))

//recursive
// function fibon(n, memory = {}) {
//   if (n === 1 || n === 0) return n;
//   if (memory[n]) {
//     return memory[n];
//   }
//   memory[n] = fibon(n - 1, memory) + fibon(n - 2, memory);
//   return memory[n];
// }
// console.log(fibon(8))

// function fibon(n) {
//   let prev = 0,
//     curr = 1,
//     result = 0;
//   for (let i = 2; i <= n; i++) {
//     result = prev + curr;
//     prev = curr;
//     curr = result;
//   }
//   return result;
// }
// console.log(fibon(8))

// function isPalindrome(n) {
//   let reverse = 0;
//   const original = n;
//   while (n > 0) {
//     let lastDigit = n % 10;
//     reverse = reverse * 10 + lastDigit;
//     // console.log(reverse);
//     n = Math.floor(n / 10);
//   }
//   return original === reverse;
// }
// console.log(isPalindrome(1223));

//recursive
// function isPalindrome(n, original = 0, reverse = 0) {
//   if (original === 0) original = n;
//   if (n <= 0) {
//     return reverse === original;
//   }
//   let lastDigit = n % 10;
//   reverse = reverse * 10 + lastDigit;
//   return isPalindrome(Math.floor(n / 10), original, reverse);
// }

// console.log(isPalindrome(1234));
//compare array element
// function compare(array1, array2) {
//   if (array1.length !== array2.length) return false;
//   for (let i = 0; i <= array1.length - 1; i++) {
//     if (array1[i] !== array2[i]) return false;
//   }
//   return true;
// }
//recursive
// function compare(array1, array2, i = 0) {
//   if (array1.length !== array2.length) return false;
//   if (array1[i] !== array2[i]) return false;
//   if (i > array1.length - 1) return true;
//   return compare(array1, array2, i + 1);
// }

// console.log(compare([1,2,3],[1,2,3]))

//reverse an array
// function reverse(array1) {
//   const lastIndex = array1.length - 1;
//   const reversedArray = [];
//   for (let i = 0; i <= lastIndex; i++) {
//     reversedArray[i] = array1[lastIndex - i];
//   }
//   return reversedArray;
// }
// console.log(reverse([1,2,3,4,5,6,7]))

// function reverse(array1, i = 0, reversedArray = [], lastIndex = 0) {
//   if (lastIndex === 0) lastIndex = array1.length - 1;
//   if (i > lastIndex) return reversedArray;
//   reversedArray[i] = array1[lastIndex - i];
//   return reverse(array1, i + 1, reversedArray, lastIndex);
// }

//rotate an array with k
// function rotate(array1, k = 1) {
//   let lastIndex = array1.length - 1;
//   let startRotating = array1.length - k;
//   let start = startRotating;
//   const rotateArray = [];
//   count = 0;

//   for (let i = 0; i <= lastIndex; i++) {
//     rotateArray[i] = array1[start];
//     if (startRotating + 1 > lastIndex) {
//       start = count;
//       count++;
//     } else {
//       start = startRotating + 1;
//       startRotating++;
//     }
//   }
//   return rotateArray;
// }
// console.log(rotate([1,2,3,4,5,6,7],3));

// function reverse(array1, k) {
//   const lastIndex = array1.length - 1;
//   let startRotating = array1.length - k;
//   let start = startRotating;
//   const originalArray = array1;
//   count = 0;
//   for (let i = 0; i <= lastIndex; i++) {
//     array1[i] = originalArray[start];
//     if (startRotating + 1 > lastIndex) {
//       start = count;
//       count++;
//     } else {
//       start = startRotating + 1;
//       startRotating++;
//     }
//   }
// }

// console.log(reverse([1,2,3,4,5,6,7],3))



function reverse(arr, start, end) {
   while (start < end) {
     const temp = arr[start];
     arr[start] = arr[end];
     arr[end] = temp;
     start++;
     end--;
   }
   console.log(arr)
 }
const array=[22,33,44,55,66,77]
console.log(reverse(array,0,5))

