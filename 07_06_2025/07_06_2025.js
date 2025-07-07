// //sqrt
// function sqrt(n) {
//   let s = 1,
//     e = n,
//     result = 1;
//   while (s <= e) {
//     let m = Math.floor((e - s) / 2) + s;
//     if (m * m === n) return m;
//     if (m * m < n) {
//       result = m;
//       s = m + 1;
//     }
//     if (m * m > n) {
//       e = m - 1;
//     }
//   }
//   return result;
// }

// console.log(sqrt(20))

//recursive
// function sqrt(n, s = 1, e = n, result = 1) {
//   let m = Math.floor((e - s) / 2) + s;
//   if (s > e) return result;
//   if (m * m === n) return m;
//   if (m * m < n) {
//      result = m;
//      return sqrt(n, m + 1, e, result);
//    }
//   if (m * m > n) {
//      return sqrt(n, s, m - 1, result);
//    }
// }

// console.log(sqrt(256))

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
// console.log(pow(2,5))

//recursive
// function pow(x, n, result = 1) {
//    if (n <= 0) return result;
//    if (n % 2 !== 0) result = result * x;
//    x = x * x;
//    n = Math.floor(n / 2);
//    return pow(x, n, result);
// }

// console.log(pow(2,5))

//recursive with -ve power
// function pow(x, n, result = 1) {
//   if (n < 0) {
//     n = -n;
//   }
//   if (n % 2 !== 0) result = result * x;
//   if (n === 0) return 1 / result;
//   x = x * x;
//   n = Math.floor(n / 2);
//   return pow(x, n, result);
// }

// console.log(pow(2, 5));

//recursive practice--once more
// function pow(x, n, result = 1) {
//    if (n === 0) return result;
//    if (n % 2 !== 0) result = result * x;
//    x = x * x;
//    n = Math.floor(n / 2);
//    return pow(x, n, result);
// }

// console.log(pow(2, 5));

//practice one more
// function pow(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = Math.floor(n / 2);
//   }
//   return result;
// }
// console.log(pow(2,3))

//recursive
// function pow(x, n, result = 1) {
//    if (n === 0) return result;
//   if (n % 2 !== 0) result = result * x;
//   x = x * x;
//   n = Math.floor(n / 2);
//   return pow(x, n, result);
// }

// console.log(pow(5,4))

// function moveZeros(array) {
//   let pointer = 0;
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] !== 0) {
//       let temp = array[i];
//       array[i] = array[pointer];
//       array[pointer] = temp;
//       pointer++;
//     }
//   }
// }
// const a=[0,1,0,3,12]
// moveZeros(a);
// console.log(a)

//two sum
// function twoSum(array, target) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[target - array[i]] !== undefined) {
//       return [map[target - array[i]], i];
//     }
//     map[array[i]] = i;
//   }
// }

// console.log(twoSum([3, 1, 2, 6, 4, 5, 9, 4], 8));

//merge sorted array
// function merge(arrA, arrB) {
//   let i = 0,
//     j = 0,
//     k = 0;
//   const mergeA = [];
//   while (i < arrA.length && j < arrB.length) {
//     if (arrA[i] > arrB[j]) {
//       mergeA[k] = arrB[j];
//       j++;
//       k++;
//     } else {
//       mergeA[k] = arrA[i];
//       i++;
//       k++;
//     }
//   }
//   while (i < arrA.length) {
//     mergeA[k] = arrA[i];
//     i++;
//     k++;
//   }
//   while (j < arrB.length) {
//     mergeA[k] = arrB[j];
//     j++;
//     k++;
//   }
//   return mergeA;
// }
// const a = [21, 26, 28];
// const b = [22, 23, 24, 25, 26, 27];
// console.log(merge(a,b))

//recursive
// function merge(arrA, arrB, mergeA = [], i = 0, j = 0, k = 0) {
//   if (k === arrA.length + arrB.length) return mergeA;
//   if (i < arrA.length && j < arrB.length) {
//     if (arrA[i] > arrB[j]) {
//       mergeA[k] = arrB[j];
//       return merge(arrA, arrB, mergeA, i, j + 1, k + 1);
//     } else {
//       mergeA[k] = arrA[i];
//       return merge(arrA, arrB, mergeA, i + 1, j, k + 1);
//     }
//   } else {
//     if (i < arrA.length) {
//       mergeA[k] = arrA[i];
//       return merge(arrA, arrB, mergeA, i + 1, j, k + 1);
//     } else {
//       mergeA[k] = arrB[j];
//       return merge(arrA, arrB, mergeA, i, j + 1, k + 1);
//     }
//   }
// }

// const a = [21, 26, 28];
// const b = [22, 23, 24, 25, 26, 27];
// console.log(merge(a,b))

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
// let  nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
// merge(nums1,m,nums2,n)
// console.log(nums1)

//stack
const stack = [];
let currentSize = stack.length;
const max = 5;

// function push(value) {
//   if (currentSize === max) {
//     console.log("Stack overflow");
//     return;
//   }
//   stack[currentSize] = value;
//   currentSize++;
// }

// function pop() {
//   if (currentSize === 0) {
//     console.log("stack is empty");
//     return;
//   }
//   const removed = stack[currentSize - 1];
//   stack.length = stack.length - 1;
//   currentSize--;
//   return removed;
// }
// console.log(stack)
// push(20)
// push(30)
// push(40)
// push(50)
// push(60)
// console.log(pop())
// console.log(pop())
// console.log(pop())
// push(70)
// console.log(stack)

//reverse an string with stack
function reverseStr(str) {
  const strArray = str.split("");
  const stack = [];
  const max = strArray.length;
  let currentSize = 0;
  function push(value) {
    if (currentSize === max) {
      console.log("Stack overflow");
      return;
    }
    stack[currentSize] = value;
    currentSize++;
  }
  function pop() {
    if (currentSize === 0) {
      console.log("Stack is empty");
      return;
    }
    const removed = stack[currentSize - 1];
    stack.length = stack.length - 1;
    currentSize--;
    return removed;
  }
  for (let i = 0; i < strArray.length; i++) {
    push(strArray[i]);
  }

  for (let i = 0; i < strArray.length; i++) {
    strArray[i] = pop();
  }
  return strArray.join("");
}

console.log(reverseStr("hi"))