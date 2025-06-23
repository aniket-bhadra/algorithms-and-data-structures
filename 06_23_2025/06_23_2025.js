// //pow
// function pow(x, n) {
//   let result = 1;
//   let count = 0;
//   for (let i = 1; i <= n; i++) {
//     result = result * x;
//     count++;
//   }
//   console.log(count);
//   return result;
// }
// console.log(pow(2, 222));

// function pow2(x, n) {
//   let result = 1;
//   let count = 0;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = Math.floor(n / 2);
//     count++;
//   }
//   console.log(count);
//   return result;
// }
// console.log(pow2(2, 222));

//practice
// function pow(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = Math.floor(n / 2);
//   }
//   return result;
// }
// console.log(pow(2,18))

//better linear search
// function search(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     if (target === array[s]) return s;
//     if (target === array[e]) return e;
//     s++;
//     e--;
//   }
//   return -1;
// }

//recursive
// function search(array, target, s = 0, e = array.length - 1) {
//    if (s > e) return -1;
//   if (target === array[s]) return s;
//   if (target === array[e]) return e;
//   return search(array, target, s + 1, e - 1);
// }
// const target = 119
// console.log(search(a,target))

//insert
// function insert(array, index, elem) {
//    for (let i = array.length - 1; i >= 0; i--) {
//     if (i >= index) {
//        array[i + 1] = array[i];
//        if (i === index) {
//           array[index] = elem;
//          }
//       }
//    }
// }

//recursive
// function insert(array, i = array.length - 1, index, elem) {
//   if (i < 0) return;
//   if (i >= index) {
//     array[i + 1] = array[i];
//     if (i === index) {
//       array[index] = elem;
//     }
//   }
//   return insert(array, i - 1, index, elem);
// }
// insert(a, 9, 98989);
// console.log(a);

//delete
// function deleteX(array, index) {
//    for (let i = 0; i < array.length; i++) {
//       if (i >= index) {
//          array[i] = array[i + 1];
//       }
//   }
//   array.length = array.length - 1;
// }

// //recursive
// function deleteX(array, index, i = 0) {
//    if (i === array.length) {
//     array.length = array.length - 1;
//     return;
//    }
//    if (i >= index) {
//     array[i] = array[i + 1];
//    }
//    deleteX(array, index, i + 1);
// }

// deleteX(a,1)
// console.log(a)

//moveZeros
// function moveZeros(array) {
//   let pos = 0;
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] !== 0) {
//       let temp = array[i];
//       array[i] = array[pos];
//       array[pos] = temp;
//       pos++;
//     }
//   }
// }
// let nums = [0,1,0,3,12]
// moveZeros(nums)
// console.log(nums)

//reverse array
// function reverse(array) {
//   const reversedA = [];
//   for (let i = 0; i < array.length; i++) {
//     reversedA[i] = array[array.length - 1 - i];
//   }
//   return reversedA;
// }

//recursive
// function reverse(array, i = 0, reversedA = []) {
//   if (i === array.length) return reversedA;
//   reversedA[i] = array[array.length - 1 - i];
//   return reverse(array, i + 1, reversedA);
// }

//reverse original array
// function reverse(array) {
//    let s = 0,
//    e = array.length - 1;
//    while (s < e) {
//       let temp = array[s];
//       array[s] = array[e];
//       array[e] = temp;
//       s++;
//       e--;
//    }
// }

//recursive
// function reverse(array, s = 0, e = array.length - 1) {
//    if (s > e) return;
//    let temp = array[s];
//    array[s] = array[e];
//    array[e] = temp;
//    reverse(array, s + 1, e - 1);
// }

// const a = [22, 33, 44, 55, 66, 77, 88, 99, 109, 119];
// console.log(reverse(a));
// console.log(a)

//right rotation with k
//[1,2,3,4,5,6,7,8] => [6,7,8,1,2,3,4,5]
// function rightRotation(array, k) {
//   reverse(0, array.length - 1, array);
//   reverse(0, k - 1, array);
//   reverse(k, array.length - 1, array);
// }
// function reverse(s, e, array) {
//   while (s < e) {
//     let temp = array[s];
//     array[s] = array[e];
//     array[e] = temp;
//     s++;
//     e--;
//   }
// }

// function leftRotation(array, k) {
//    reverse(array, 0, k - 1);
//    reverse(array, k, array.length - 1);
//    reverse(array, 0, array.length - 1);
// }
// function reverse(array, s, e) {
//    while (s < e) {
//       let temp = array[s];
//       array[s] = array[e];
//     array[e] = temp;
//     s++;
//     e--;
//    }
// }

// const a=[1,2,3,4,5,6,7,8]
// leftRotation(a,4)
// console.log(a)

//merge
// function merge(arr1, arr2) {
//   const m = [];
//   for (let i = 0; i < arr1.length; i++) {
//     m[i] = arr1[i];
//   }
//   for (let j = 0; j < arr2.length; j++) {
//     m[arr1.length + j] = arr2[j];
//   }
//   return m;
// }

//recursive
// function merge(arr1, arr2, i = 0, mergedA = []) {
//    const totalLength = arr1.length + arr2.length;

//    if (i === totalLength) return mergedA;
//    if (i < arr1.length) {
//       mergedA[i] = arr1[i];
//   } else {
//      mergedA[i] = arr2[i - arr1.length];
//    }
//    return merge(arr1, arr2, i + 1, mergedA);
// }
// const a=[1,2,3,4,5]
// const b=[8,9,10,11,25,26,87,89]
// console.log(merge(a,b))

//sorted merge
// function sortedMerge(arr1, arr2) {
//   let i = 0,
//     j = 0,
//     k = 0;
//   const mergedA = [];
//   while (i < arr1.length && j < arr2.length) {
//     if (arr1[i] > arr2[j]) {
//       mergedA[k] = arr2[j];
//       k++;
//       j++;
//     } else {
//       mergedA[k] = arr1[i];
//       k++;
//       i++;
//     }
//   }
//   while (i < arr1.length) {
//     mergedA[k] = arr1[i];
//     k++;
//     i++;
//   }
//   while (j < arr2.length) {
//     mergedA[k] = arr2[j];
//     k++;
//     j++;
//   }
//   return mergedA;
// }

//recursive
// function sortedMerge(arr1, arr2, i = 0, j = 0, k = 0, mergedA = []) {
//   if (k === arr1.length + arr2.length) return mergedA;

//   if (i < arr1.length && j < arr2.length) {
//     if (arr1[i] > arr2[j]) {
//       mergedA[k] = arr2[j];
//       return sortedMerge(arr1, arr2, i, j + 1, k + 1, mergedA);
//     } else {
//       mergedA[k] = arr1[i];
//       return sortedMerge(arr1, arr2, i + 1, j, k + 1, mergedA);
//     }
//   } else {
//     if (i < arr1.length) {
//       mergedA[k] = arr1[i];
//       return sortedMerge(arr1, arr2, i + 1, j, k + 1, mergedA);
//     }
//     if (j < arr2.length) {
//       mergedA[k] = arr2[j];
//       return sortedMerge(arr1, arr2, i, j + 1, k + 1, mergedA);
//     }
//   }
// }
// const a = [1, 2, 5, 7, 9, 10, 14, 999];
// const b = [3, 4, 5, 6, 8, 11, 12, 13];
// console.log(sortedMerge(a, b));

//merge in place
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
// let nums1 = [1, 2, 3, 0, 0, 0],
//   m = 3,
//   nums2 = [2, 5, 6],
//   n = 3;
// merge(nums1,m,nums2,n);
// console.log(nums1)

//bubble sort
// function bubbleSort(array) {
//   const lastIndex = array.length - 1;
//   let sorted;
//   for (let i = 0; i <= lastIndex - 1; i++) {
//     sorted = true;
//     for (let j = 0; j <= lastIndex - 1 - i; j++) {
//       if (array[j] > array[j + 1]) {
//         let temp = array[j];
//         array[j] = array[j + 1];
//         array[j + 1] = temp;
//         sorted = false;
//       }
//     }
//     if (sorted) break;
//   }
// }
// const a = [56, 55, 54, 53, 52, 51];
// bubbleSort(a);
// console.log(a);


