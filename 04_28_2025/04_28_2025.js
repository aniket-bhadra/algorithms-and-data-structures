//sqrt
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

// console.log(sqrt(16))

//recursive
// function sqrt(n, s = 1, e = 0, result = 0) {
//   if (e === 0) e = n;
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

// console.log(sqrt(64))

//binary search
// function search(array1, target) {
//   let s = 0,
//     e = array1.length - 1;
//   while (s <= e) {
//     let m = Math.floor((e - s) / 2) + s;
//     if (array1[m] === target) return m;
//     if (target > array1[m]) {
//       s = m + 1;
//     }
//     if (target < array1[m]) {
//       e = m - 1;
//     }
//   }
//   return -1;
// }

//recursive
// function search(array1, target, s = 0, e = 0) {
//    if (e === 0) e = array1.length - 1;
//    if (s > e) return -1;
//   let m = Math.floor((e - s) / 2) + s;
//   if (target === array1[m]) return m;
//   if (target > array1[m]) {
//      return search(array1, target, m + 1, e);
//    }
//    if (target < array1[m]) {
//       return search(array1, target, s, m - 1);
//    }
// }

//Max Consecutive Ones
//[1,1,0,1,1,1]
// function maxCosecutive1(array1) {
//   let count = 0,
//     result = 0;
//   for (let i = 0; i <= array1.length - 1; i++) {
//     if (array1[i] !== 0) {
//       count++;
//       console.log(count);
//     } else {
//       result = result > count ? result : count;
//       count = 0;
//     }
//   }
//   result = result > count ? result : count;
//   return result;
// }

// console.log(maxCosecutive1([1, 1, 0, 1, 1, 1]));

//insert
// function insert(array1, newIndex, newElement) {
//   for (let i = array1.length - 1; i >= 0; i--) {
//     if (i >= newIndex) {
//       array1[i + 1] = array1[i];
//       if (i === newIndex) {
//         array1[i] = newElement;
//       }
//     }
//   }
//   return array1;
// }

//delete
// function deleteA(array1, index) {
//   for (let i = 0; i <= array1.length - 1; i++) {
//     if (i >= index) {
//       array1[i] = array1[i + 1];
//     }
//   }
//   array1.length = array1.length - 1;
//   return array1;
// }

//insert--recursive
// function insert(array1, newIndex, newElement, i = false) {
//   if (i === false) i = array1.length - 1;
//   if (i < 0) return array1;
//   if (i >= newIndex) {
//     array1[i + 1] = array1[i];
//     if (i === newIndex) {
//       array1[i] = newElement;
//     }
//   }
//   return insert(array1, newIndex, newElement, i - 1);
// }

// const array1 = [22, 33, 44, 55, 66, 77, 88, 99];
// const elm = 999;
// console.log(insert(array1, 4, elm));

//delete-recursive
// function deleteA(array1, index, i = 0) {
//   if (i > array1.length - 1) {
//     array1.length = array1.length - 1;
//     return array1;
//   }
//   if (i >= index) {
//     array1[i] = array1[i + 1];
//   }
//   return deleteA(array1, index, i + 1);
// }

// const array1 = [22, 33, 44, 55, 66, 77, 88, 99, 109];
// console.log(deleteA(array1, 7));

//reverse
// function reverse(array1) {
//   let reversedArray = [];
//   const lastIndex = array1.length - 1;
//   for (let i = 0; i <= array1.length - 1; i++) {
//     reversedArray[i] = array1[lastIndex-i];
//   }
//   return reversedArray;
// }

//reverse originalArray
// function reverse(array1) {
//    let s = 0,
//    e = array1.length - 1;
//    while (s < e) {
//       let temp = array1[s];
//       array1[s] = array1[e];
//       array1[e] = temp;
//       s++;
//       e--;
//    }
// }

//reverse originalArray--recursion
// function reverse(array1, s = 0, e = 0) {
//    if (e === 0) e = array1.length - 1;
//    if (s > e) return;
//    const temp = array1[s];
//    array1[s] = array1[e];
//    array1[e] = temp;
//    return reverse(array1, s + 1, e - 1);
// }

// const arr=[22, 55, 66, 77, 88]
// console.log(reverse(arr));
// console.log(arr)

//move zeros at the end
// function move0s(array1) {
//   let pos = 0;
//   for (let i = 0; i <= array1.length - 1; i++) {
//     if (array1[i] !== 0) {
//       const temp = array1[i];
//       array1[i] = array1[pos];
//       array1[pos] = temp;
//       pos++;
//     }
//   }
// }

//move zeros at the end--recursive
// function move0s(array1, s = 0, pos = 0, e = 0) {
//   if (e === 0) e = array1.length - 1;
//   if (s > e) return array1;
//   if (array1[s] !== 0) {
//     const temp = array1[s];
//     array1[s] = array1[pos];
//     array1[pos] = temp;
//     pos++;
//    }
//    return move0s(array1, s + 1, pos);
// }

// const nums = [0, 1, 0, 3, 12];
// move0s(nums);
// console.log(nums)

//fib-recursive
// function fib(n, memory = {}) {
//   if (n === 1 || n === 0) return n;
//   if (memory[n]) {
//     return memory[n];
//   }
//   memory[n] = fib(n - 1, memory) + fib(n - 2, memory);
//   return memory[n];
// }

// console.log(fib(5))
//fib
// function fib(n) {
//   let prev = 0,
//     cur = 1,
//     next = 0;
//   for (let i = 2; i <= n; i++) {
//     next = prev + cur;
//     prev = cur;
//     cur = next;
//   }
//   return next;
// }
// console.log(fib(8))
// function fib(n) {
//   const fibA = [0, 1];
//   for (let i = 2; i <= n; i++) {
//     fibA[i] = fibA[i - 1] + fibA[i - 2];
//   }
//   return fibA;
// }
// console.log(fib(8))

//right rotation with k
// function rotate(array1, k) {
//   reverse(array1, 0, array1.length - 1);
//   reverse(array1, 0, k - 1);
//   reverse(array1, k, array1.length - 1);
// }
// function reverse(array1, s, e) {
//   let temp = 0;
//   while (s < e) {
//     temp = array1[s];
//     array1[s] = array1[e];
//     array1[e] = temp;
//     s++;
//     e--;
//   }
// }

//left rotation with k
// function rotate(array1, k) {
//    reverse(array1, 0, k - 1);
//    reverse(array1, k, array1.length - 1);
//    reverse(array1, 0, array1.length - 1);
// }

// function reverse(array1, s, e) {
//    let temp = 0;
//    while (s < e) {
//       temp = array1[s];
//       array1[s] = array1[e];
//       array1[e] = temp;
//       s++;
//       e--;
//    }
// }
// const arr=[22,33,44,55,66,77,88,99,102]
// rotate(arr,2)
// console.log(arr)

//merge the array
// function merge(arrA, arrB) {
//   const mergedArray = [];
//   for (let i = 0; i <= arrA.length - 1; i++) {
//     mergedArray[i] = arrA[i];
//   }
//   for (let i = 0; i <= arrB.length - 1; i++) {
//     mergedArray[arrA.length + i] = arrB[i];
//   }
//   return mergedArray;
// }

//recursive merge
// function merge(arrA, arrB, mergedArray = [], i = 0) {
//    const totalLength = arrA.length + arrB.length;
//    if (i > totalLength - 1) return mergedArray;
//    if (mergedArray.length <= arrA.length-1) {
//       mergedArray[i] = arrA[i];
//    } else {
//       mergedArray[i] = arrB[i-arrA.length];
//    }
//    return merge(arrA, arrB, mergedArray, i + 1);
// }

// const arrA=[22,23,34,35,36]
// const arrB=[1,2,3,46,]
// console.log(merge(arrA,arrB))

//merge--->sorted array,result array also be sorted
// function merge(arrA, arrB) {
//   const totalLength = arrA.length + arrB.length;
//   let i = 0,
//     mergedArray = [];
//   while (i < totalLength - 1) {
//     if (arrA[i] < arrB[i]) {
//       mergedArray[i] = arrA[i];
//       if(arrA[i]>arrB[i+1]){
//          mergedArray[i+1]=arrB[i+1]
//       }else{
//          mergedArray[i+1]=arrA[i+1]
//       }
//     } else {
//       mergedArray[i] = arrB[i];
//     }
//     i++;
//   }
//   return mergedArray;
// }
// const a=[22,25,27,28]
// const b=[23,24,29,30]
// console.log(merge(a,b));

// const a= new Array(5)
// console.log(a)

// function merge(a, b) {
//   let mergedArray = new Array(a.length + b.length);
//   let i = 0,
//     j = 0;
//   k = 0;
//   while (i <= a.length - 1 || j <= b.length - 1) {
//     if (a[i] < b[j]) {
//       mergedArray[k] = a[i];
//       i++;
//     } else {
//       mergedArray[k] = b[j];
//       j++;
//     }
//     k++;
//   }
//   while (i <= a.length - 1) {
//     mergedArray[k] = a[i];
//     i++;
//     k++;
//   }
//   while (j <= b.length - 1) {
//     mergedArray[k] = b[j];
//     j++;
//     k++;
//   }
//   return mergedArray;
// }

//one more practice --
// function merge(arrA, arrB) {
//   let i = 0,
//     j = 0,
//     k = 0;
//   let mergedArray = new Array(arrA.length + arrB.length);
//   while (i <= arrA.length - 1 && j <= arrB.length - 1) {
//     if (arrA[i] < arrB[j]) {
//       mergedArray[k] = arrA[i];
//       i++;
//     } else {
//       mergedArray[k] = arrB[j];
//       j++;
//     }
//     k++;
//   }
//   while (i <= arrA.length - 1) {
//     mergedArray[k] = arrA[i];
//     i++;
//     k++;
//   }
//   while (j <= arrB.length - 1) {
//     mergedArray[k] = arrB[j];
//     j++;
//     k++;
//   }
//   return mergedArray;
// }

// const b = [23, 24, 29, 30];
// console.log(merge(a, b));

//sorting
function bubbleSort(array1) {
  let temp = 0;
  for (let i = 0; i <= array1.length - 1; i++) {
    for (let j = 0; j <= array1.length - 1; j++) {
      if (array1[i] < array1[j]) {
         
        temp = array1[j];
        array1[j] = array1[i];
        array1[i] = temp;
      }
    }
  }
  console.log(array1)
}
const a = [28, 65, 48, 24];
bubbleSort(a);
