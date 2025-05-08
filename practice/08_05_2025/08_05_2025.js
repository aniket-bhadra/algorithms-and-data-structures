//sqrt of x
// function sqrt(n) {
//   let s = 1,
//     e = n,
//     result = 0;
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
// console.log(sqrt(8))

//recursive
// function sqrt(n, s = 1, e = 0, result = 0) {
//   if (!e) e = n;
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
// console.log(sqrt(20))

//binary search
// function search(array1, target) {
//   let s = 0,
//     e = array1.length - 1;
//   while (s <= e) {
//     let m = Math.floor((e - s) / 2) + s;
//     if ((target === array1[m])) return m;
//     if (target < array1[m]) {
//       e = m - 1;
//     }
//     if (target > array1[m]) {
//       s = m + 1;
//     }
//   }
//   return -1;
// }
//recursive
// function search(array1, target, s = 0, e = 0) {
//    if (!e) e = array1.length - 1;
//    if (s > e) return -1;
//    let m = Math.floor((e - s) / 2) + s;
//    if (target === array1[m]) return m;
//    if (target > array1[m]) {
//       return search(array1, target, m + 1, e);
//    }
//    if (target < array1[m]) {
//       return search(array1, target, s, m - 1);
//    }
// }

//betterLinearSearch
// function search(array1, target) {
//    let s = 0,
//    e = array1.length - 1;
//    while (s <= e) {
//       if (target === array1[s]) return s;
//       if (target === array1[e]) return e;
//       s++;
//       e--;
//    }
//    return -1;
// }
//recursive
// function search(array1, target, s = 0, e = 0) {
//    if (!e) e = array1.length - 1;
//    if (s > e) return -1;
//    if (target === array1[s]) return s;
//    if (target === array1[e]) return e;
//    return search(array1, target, s + 1, e - 1);
// }

//linear search
// function search(array1, target) {
//    for (let i = 0; i <= array1.length - 1; i++) {
//       if (target === array1[i]) return i;
//    }
//    return -1;
// }

//recursive
// function search(array1, target, s = 0, e = 0) {
//    if (!e) e = array1.length - 1;
//    if (s > e) return -1;
//    if (target === array1[s]) return s;
//    return search(array1, target, s + 1, e);
// }
// const target=54
// console.log(search(arr,target))

//insert element
// function addNewElem(array1, newElem, index) {
//   for (let i = array1.length - 1; i >= 0; i--) {
//     if (i >= index) {
//       array1[i + 1] = array1[i];
//       if (i === index) {
//         array1[index] = newElem;
//       }
//     }
//   }
//   return array1;
// }
//delete element
// function deleteElem(array1, index) {
//    for (let i = 0; i <= array1.length - 1; i++) {
//       if (i >= index) {
//          array1[i] = array1[i + 1];
//       }
//    }
//    array1.length = array1.length - 1;
//    return array1;
// }
// console.log(deleteElem(arry,4))

//recursive
// function addNewElem(array1, index, newElem, i = false) {
//   if (i === false) i = array1.length - 1;
//   if (i < index) {
//     array1[index] = newElem;
//     return array1;
//   }
//   array1[i + 1] = array1[i];
//   return addNewElem(array1, index, newElem, i - 1);
// }
// console.log(addNewElem([22,33,44,55,88],1,50))

// function deleteElem(array1, index, i = 0, e = 0) {
//   if (!e) e = array1.length - 1;
//   if (i < index) {
//     array1[i] = array1[i + 1];
//   }
//   if (i > e) {
//     array1.length = array1.length - 1;
//     return array1;
//   }
//   return deleteElem(array1,index,i+1,e)
// }

// console.log(deleteElem(arr,1))

// function insert(array1, index, newElem) {
//   for (let i = array1.length - 1; i >= 0; i--) {
//     if (i >= index) {
//       array1[i + 1] = array1[i];
//       if (i === index) {
//         array1[index] = newElem;
//       }
//     }
//   }
//   return array1;
// }

//recursion
// function insert(array1, index, newElem, i = false) {
//    if (i === false) i = array1.length - 1;
//    if (i < index) {
//       array1[index] = newElem;
//       return array1;
//    }
//    array1[i + 1] = array1[i];
//    return insert(array1, index, newElem, i - 1);
// }
// console.log(insert(arr, 1, 101));

//delete
// function deleteE(array1, index) {
//    for (let i = 0; i <= array1.length - 1; i++) {
//       if (i >= index) {
//          array1[i] = array1[i + 1];
//       }
//    }
//    array1.length = array1.length - 1;
//    return array1;
// }

// function deleteE(array1, index, i = index) {
//   if (i === array1.length - 1) {
//     array1.length = array1.length - 1;
//     return array1;
//   }

//   array1[i] = array1[i + 1];

//   return deleteE(array1, index, i + 1);
// }

// const arr = [22, 33, 44, 55, 66, 77, 88, 54];
// console.log(deleteE(arr, 2));

//move 0s to end of the array
// function move0s(array) {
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

//recursive
// function move0s(array, pos = 0, i = 0) {
//    if (i > array.length - 1) {
//       return array;
//    }
//    if (array[i] !== 0) {
//       let temp = array[i];
//       array[i] = array[pos];
//       array[pos] = temp;
//       pos++;
//    }
//    return move0s(array, pos, i + 1);
// }

// console.log(move0s([1,0, 1, 0,1,1,1,0]));

// reverse array
// function reverse(array){
//    const newAr=[];
//    const lastIndex=array.length-1
//    for(let i=0; i<=array.length-1; i++){
//       newAr[i]=array[lastIndex-i]
//    }
//    return newAr;
// }

//recursive
// function reverse(array, newA = [], i = 0) {
//    if (i > array.length - 1) return newA;
//    newA[i] = array[array.length - 1 - i];

//    return reverse(array, newA, i + 1);
// }

//reverse original array
// function reverse(array) {
//    let s = 0,
//    e = array.length - 1;
//    while (s < e) {
//     let temp = array[s];
//     array[s] = array[e];
//     array[e] = temp;
//     s++;
//     e--;
//    }
//    return array
// }

//recursive
// function reverse(array, s = 0, e = 0) {
//    if (!e) e = array.length - 1;
//    if (s > e) return array;
//    let temp = array[s];
//    array[s] = array[e];
//    array[e] = temp;
//    return reverse(array, s + 1, e - 1);
// }
// const array=[22,33,44,55,66,77,88,99]
// console.log(reverse(array))

//right rotation
//[22,33,44,55,66,77,88,99]
//result-[77,88,99,22,33,44,55,66], when k=3

// function rightRotation(array1, k) {
//   reverse(0, array1.length - 1, array1);
//   reverse(0, k - 1, array1);
//   reverse(k, array1.length - 1, array1);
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
// let r=[22,33,44,55,66,77,88,99]
// rightRotation(r,3)
// console.log(r)

//left rotation
//[22,33,44,55,66,77,88,99]
//result-[55,66,77,88,99,22,33,44] when k=3

// function leftRotation(array,k) {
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
// let r= [22,33,44,55,66,77,88,99]
// leftRotation(r,3)
// console.log(r)

// Max Consecutive Ones
// [1,1,0,1,1,1]
// function countingMax1(array) {
//   let count = 0,
//     result = 0;
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (array[i] !== 0) {
//       count++;
//     } else {
//       result = count > result ? count : result;
//       count = 0;
//     }
//   }
//   result = result > count ? result : count;
//   return result;
// }

// console.log(countingMax1([1,1,0,1,1,1]))

//find missing numbers in array
// function missingNumbers(array1) {
//   let sum = 0;
//   for (let i = 0; i <= array1.length - 1; i++) {
//     sum = sum + array1[i];
//   }
//   const length = array1.length;
//   const expectedResult = ((length * (length + 1)) / 2) | 0;
//   return expectedResult - sum;
// }
// console.log(missingNumbers([9,6,4,2,3,5,7,0,1]))

//fibon
// function fibon(n, memory = {}) {
//   if (n === 1 || n === 0) return n;
//   if (memory[n]) return memory[n];
//   memory[n] = fibon(n - 1, memory) + fibon(n - 2, memory);
//   return memory[n];
// }

// console.log(fibon(8))

//merge sorted array

// function mergeSortedArray(array1, array2) {
//   let i = 0,
//     j = 0,
//     k = 0;
//   let merged = [];
//   while (i <= array1.length - 1 && j <= array2.length - 1) {
//     if (array1[i] > array2[j]) {
//       merged[k] = array2[j];
//       j++;
//     } else {
//       merged[k] = array1[i];
//       i++;
//     }
//     k++;
//   }
//   while (i <= array1.length - 1) {
//     merged[k] = array1[i];
//     k++;
//     i++;
//   }

//   while (j <= array2.length - 1) {
//     merged[k] = array2[j];
//     k++;
//     j++;
//   }
//   return merged;
// }

// const array1 = [22, 24, 26, 28, 29];
// const array2 = [23, 25, 27, 30, 31];

//recursive

// function mergeSortedArray(array1, array2, merged = [], i = 0, j = 0, k = 0) {
//    if (k > array1.length + array2.length - 1) return merged;
//    if (
//       i <= array1.length - 1 &&
//       j <= array2.length - 1 &&
//       array1[i] > array2[j]
//   ) {
//     merged[k] = array2[j];
//     return mergeSortedArray(array1, array2, merged, i, j + 1, k + 1);
//   } else {
//     merged[k] = array1[i];
//     return mergeSortedArray(array1, array2, merged, i + 1, j, k + 1);
//   }
//   if (i <= array1.length - 1) {
//     merged[k] = array1[i];
//     return mergeSortedArray(array1, array2, merged, i + 1, j, k + 1);
//    }
//    if (j <= array2.length - 1) {
//     merged[k] = array2[j];
//     return mergeSortedArray(array1, array2, merged, i, j + 1, k + 1);
//    }
// }

// console.log(mergeSortedArray(array1, array2));

// Merge Sorted Array into nums1 array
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
// nums1=[1,2,3,0,0,0]
// m =3
// nums2=[2,5,6]
// n=3
// merge(nums1,m,nums2,n);
// console.log(nums1)

//gcd
// function gcd(n1, n2) {
//   const minNumber = Math.min(n1, n2);
//   let gcd = 1;
//   for (let i = 1; i <= minNumber; i++) {
//     if (n1 % i === 0 && n2 % i === 0) {
//       gcd = i;
//     }
//   }
//   return gcd;
// }

// function gcd(n1, n2) {
//    const minNumber = Math.min(n1, n2);
//    let result = 1;
//    for (let i = 1; i <= minNumber; i++) {
//       if (n1 % i === 0 && n2 % i === 0) {
//       result = i;
//    }
// }
// return result;
// }

// console.log(gcd(12,20))

//merge
// function merge(a, b) {
   //   const newA = [];
   //   for (let i = 0; i <= a.length - 1; i++) {
      //     newA[i] = a[i];
      //   }
      //   for (let i = 0; i <= b.length - 1; i++) {
//     newA[a.length + i] = b[i];
//   }
//   return newA;
// }
//recursive

// function merge(ar1, ar2, i = 0, newA = []) {
//    const totalLength = ar1.length + ar2.length;
//    if (i > totalLength - 1) return newA;
//    if (i <= ar1.length - 1) {
//       newA[i] = ar1[i];
//    } else {
//       newA[i] = ar2[i-ar1.length];
//    }
//   return merge(ar1, ar2, i + 1, newA);
// }

// const a = [22, 66, 8824, 66, 77];
// const b = [1, 2, 3, 4, 5, 6];
// console.log(merge(a,b))

