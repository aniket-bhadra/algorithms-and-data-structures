//reverse integer problem:7
// function reverse(n) {
//   const max = 2147483647,
//     min = -2147483648,
//     truncatedMax = (max / 10) | 0,
//     truncatedMin = (min / 10) | 0;
//   let rev = 0;
//   while (n !== 0) {
//     const lastDigit = n % 10;
//     n = (n / 10) | 0;
//     if (rev > truncatedMax || (rev === truncatedMax && lastDigit > max % 10))
//       return 0;
//     if (rev < truncatedMin || (rev === truncatedMin && lastDigit < min % 10))
//       return 0;
//     rev = rev * 10 + lastDigit;
//   }
//   return rev;
// }

// console.log(reverse(-56912345678))

//fizzbuzz
// function fizzbuzz(n) {
//   const result = [];
//   for (let i = 1; i <= n; i++) {
//     if (i % 5 === 0 && i % 3 === 0) {
//       result[i - 1] = "fizzbuzz";
//     } else if (i % 3 === 0) {
//       result[i - 1] = "fizz";
//     } else if (i % 5 === 0) {
//       result[i - 1] = "buzz";
//     } else {
//       result[i-1] = i + "";
//     }
//   }
//   return result;
// }

// console.log(fizzbuzz(15));

// recursive pow
// function pow(x, n, result = 1) {
//   if (n === 0) return result;
//   if (n < 0) {
//     x = 1 / x;
//     n = -n;
//   }
//   if (n % 2 !== 0) result = result * x;
//   x = x * x;
//   n = (n / 2) | 0;
//   return pow(x, n, result);
// }

// console.log(pow(2,-2))

//move zeros at the end
// function moveZeros(array) {
//   let r = 0;
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] !== 0) {
//       let temp = array[i];
//       array[i] = array[r];
//       array[r] = temp;
//       r++;
//     }
//   }
// }
// const a=[0,1,0,3,1,2]
// moveZeros(a)
// console.log(a)

//reverse array
// function reverseArray(array) {
//   const reversed = [];
//   for (let i = 0; i < array.length; i++) {
//     reversed[i] = array[array.length - 1 - i];
//   }
//   return reversed;
// }
// const a=[1,2,3,4,5,6,7,8,9]
// console.log(reverseArray(a))

//reverse original array
// function reverseArray(array) {
//   let s = 0,
//     e = array.length - 1;
//   while (s < e) {
//     const temp = array[s];
//     array[s] = array[e];
//     array[e] = temp;
//     s++;
//     e--;
//   }
// }

//recursive

// function reverseArray(array, s = 0, e = array.length - 1) {
//   if (s > e) return;
//   let temp = array[s];
//   array[s] = array[e];
//   array[e] = temp;
//   reverseArray(array, s + 1, e - 1);
// }

// const a = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// reverseArray(a);
// console.log(a);

//better linear search
// function betterLinearSearch(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     if (target === array[s]) return s;
//     if (target === array[e]) return e;
//     s++;
//     e--;
//    }
//    return -1;
// }

// const a = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// console.log(betterLinearSearch(a,55))

//right rotation
//[1,2,3,4,5,6],k=2 => [5,6,1,2,3,4]

// function rightRotation(array, k) {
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
// rightRotation(a,3)
// console.log(a)

//left rotation
// function leftRotation(array, k) {
//    reverse(array, 0, k - 1);
//    reverse(array, k, array.length - 1);
//    reverse(array, 0, array.length - 1);
// }

// function reverse(array, s, e) {
//    while (s < e) {
//       [array[e], array[s]] = [array[s], array[e]];
//       s++;
//       e--;
//    }
// }

// const a=[1,2,3,4,5,6,7,8]
// leftRotation(a,2)
// console.log(a)

// the maximum number of consecutive 1's in the array.

// function max1(array) {
//   let result = 0,
//     count = 0;
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] === 1) {
//       count++;
//     } else {
//       result = count > result ? count : result;
//       count = 0;
//     }
//   }
//   result = count > result ? count : result;
//   return result;
// }

// console.log(max1([1, 1, 0, 1, 1, 1]));

//remove duplicates from sorted array
// function removeDuplicates(array) {
//   let pos = 1;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] !== array[i - 1]) {
//       array[pos] = array[i];
//       pos++;
//     }
//   }
//   return {
//    number:pos,
//    array:array.slice(0,pos)
//   }
// }

// console.log(removeDuplicates([0,0,1,1,1,2,2,3,3,4]))

//merge sorted array
// function mergeArray(arrA, arrB) {
//   let i = 0,
//     j = 0,
//     k = 0;
//   const mergedA = [];
//   while (i < arrA.length && j < arrB.length) {
//     if (arrA[i] > arrB[j]) {
//       mergedA[k] = arrB[j];
//       j++;
//       k++;
//     } else {
//       mergedA[k] = arrA[i];
//       i++;
//       k++;
//     }
//   }
//   while (i < arrA.length) {
//     mergedA[k] = arrA[i];
//     i++;
//     k++;
//   }
//   while (j < arrB.length) {
//     mergedA[k] = arrB[j];
//     j++;
//     k++;
//   }
//   return mergedA;
// }
const a = [20, 24, 25, 26];
const b = [21, 22, 23, 27, 28, 29, 999];
// console.log(mergeArray(a,b))

//recursive
// function mergeArray(arrA, arrB, i = 0, j = 0, k = 0, result = []) {
//   if (result.length === arrA.length + arrB.length) return result;

//   if (i < arrA.length && j < arrB.length) {
//     if (arrA[i] > arrB[j]) {
//       result[k] = arrB[j];
//       return mergeArray(arrA, arrB, i, j + 1, k + 1, result);
//     } else {
//       result[k] = arrA[i];
//       return mergeArray(arrA, arrB, i + 1, j, k + 1, result);
//     }
//   } else {
//     if (i < arrA.length) {
//       result[k] = arrA[i];
//       return mergeArray(arrA, arrB, i + 1, j, k + 1, result);
//     } else {
//       result[k] = arrB[j];
//       return mergeArray(arrA, arrB, i, j + 1, k + 1, result);
//     }
//   }
// }
// console.log(mergeArray(a,b))

//modern way

// function mergeArray(arrA, arrB) {
//   let i = 0,
//     j = 0;
//   const result = [];
//   while (i < arrA.length && j < arrB.length) {
//     if (arrA[i] >= arrB[j]) {
//       result.push(arrB[j]);
//       j++;
//     } else {
//       result.push(arrA[i]);
//       i++;
//     }
//   }
//   return [...result, ...arrA.slice(i), ...arrB.slice(j)];
// }
// console.log(mergeArray(a, b));

//merge in place
// function merge(nums1, m, nums2, n) {
//   let p1 = m - 1,
//     p2 = n - 1,
//     p = m + n - 1;
//   while (p1 >= 0 && p2 >= 0) {
//     if (nums1[p1] >= nums2[p2]) {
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
// const nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
// merge(nums1,m,nums2,n)
// console.log(nums1)