//count odd numbers in range
// function odd(low, high) {
//   return (
//     Math.floor((high - low) / 2) + (high % 2 !== 0 || low % 2 !== 0 ? 1 : 0)
//   );
// }
// console.log(odd(8, 10));

//missing numbers
// function missing(array) {
//   let totalSum = 0;
//   for (let i = 0; i <= array.length - 1; i++) {
//     totalSum = array[i] + totalSum;
//   }
//   const length = array.length;
//   const expectedSum = ((length * (length + 1)) / 2) | 0;
//   return expectedSum - totalSum;
// }
// console.log(missing([9,6,4,2,3,5,7,0,1]))

//move zeros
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
// }
// const a=[0,1,0,3,12,0,2,6,0]
// moveZeros(a)
// console.log(a)

//max consecutive ones
// function ones(array) {
//   let result = 0,
//     count = 0;
//   for (let i = 0; i < array.length; i++) {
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
// console.log(ones([1,0,1,1,0,1]));

//reverse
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
// console.log(reverse([1,2, 3, 4, 5, 6, 7, 8, 9]));

//reverse original array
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
// function reverse(array, s = 0, e = false) {
//    if (e === false) e = array.length - 1;
//    if (s > e) return;
//    let temp = array[s];
//    array[s] = array[e];
//    array[e] = temp;
//   reverse(array, s + 1, e - 1);
// }
// reverse(a)
// console.log(a)

//right rotation with k
// function rightR(array, k) {
//    reverse(array, 0, array.length - 1);
//    reverse(array, 0, k - 1);
//    reverse(array, k, array.length - 1);
// }
// function reverse(array, s, e) {
//    while (s < e) {
//       let temp = array[s];
//       array[s] = array[e];
//       array[e] = temp;
//       s++;
//       e--;
//    }
// }
// const a=[-1,-100,3,99]
// rightR(a,2);
// console.log(a)

//left rotation
//[1,2,3,4,5,6,7],k=3 => [4,5,6,7,1,2,3]
// function leftR(array, k) {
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
// const a=[1,2,3,4,5,6,7]
// leftR(a,3)
// console.log(a)

// -------
//merge
// function merge(arrA, arrB) {
//   const mergedA = [];
//   for (let i = 0; i < arrA.length; i++) {
//     mergedA[i] = arrA[i];
//   }
//   for (let j = 0; j < arrB.length; j++) {
//     mergedA[arrA.length + j] = arrB[j];
//   }
//   return mergedA;
// }

// function merge(arrA, arrB, mergedA = [], i = 0) {
//    const totalLength = arrA.length + arrB.length;
//    if (i === totalLength) return mergedA;
//    if (i <= arrA.length - 1) {
//       mergedA[i] = arrA[i];
//    } else {
//       mergedA[i] = arrB[i - arrA.length];
//    }
//    return merge(arrA, arrB, mergedA, i + 1);
// }
// const a=[1,2,3,4,5,6,7]
// const b=[8,9,10,11]
// console.log(merge(a,b))

//sorted merge
// function sortedMerge(arrA, arrB) {
//   let i = 0,
//     j = 0,
//     k = 0;
//   const mergeA = [];
//   while (i <= arrA.length - 1 && j <= arrB.length - 1) {
//     if (arrA[i] > arrB[j]) {
//       mergeA[k] = arrB[j];
//       k++;
//       j++;
//     } else {
//       mergeA[k] = arrA[i];
//       k++;
//       i++;
//     }
//   }
//   while (i <= arrA.length - 1) {
//     mergeA[k] = arrA[i];
//     k++;
//     i++;
//   }
//   while (j <= arrB.length - 1) {
//     mergeA[k] = arrB[j];
//     k++;
//     j++;
//   }
//   return mergeA;
// }

//recursive
// function sortedMerge(arrA, arrB, i = 0, j = 0, k = 0, mergeA = []) {
//    if (k === arrA.length + arrB.length) return mergeA;
//    if (i <= arrA.length - 1 && j <= arrB.length - 1) {
//       if (arrA[i] > arrB[j]) {
//          mergeA[k] = arrB[j];
//          return sortedMerge(arrA, arrB, i, j + 1, k + 1, mergeA);
//       } else {
//          mergeA[k] = arrA[i];
//          return sortedMerge(arrA, arrB, i + 1, j, k + 1, mergeA);
//       }
//    } else {
//       if (i <= arrA.length - 1) {
//          mergeA[k] = arrA[i];
//          return sortedMerge(arrA, arrB, i + 1, j, k + 1, mergeA);
//       }
//       if (j <= arrB.length - 1) {
//          mergeA[k] = arrB[j];
//          return sortedMerge(arrA, arrB, i, j + 1, k + 1, mergeA);
//       }
//    }
// }

// const a=[22,24,26,27]
// const b=[23,25,28,29,30]
// console.log(sortedMerge(a,b))

//---------------------
//merge sorted array into original array
// function merge(nums1, m, nums2, n) {
//   let p1 = m - 1,
//     p2 = n - 1;
//   p = m + n - 1;
//   while (p1 >= 0 && p2 >= 0) {
//     if (nums1[p1] > nums2[p2]) {
//       nums1[p] = nums1[p1];
//       p1--;
//       p--;
//     } else {
//       nums1[p] = nums2[p2];
//       p2--;
//       p--;
//     }
//   }
//   while (p2 >= 0) {
//     nums1[p] = nums2[p2];
//     p--;
//     p2--;
//   }
// }
// const nums1 = [6, 57, 58, 0, 0, 0];
// const m = 3;
// const nums2 = [2, 5, 59];
// const n = 3;
// merge(nums1,m,nums2,n);
// console.log(nums1)

//bubble sort
// function bubbleSort(array) {
//   const lastIndex = array.length - 1;
//   for (let i = 0; i <= lastIndex - 1; i++) {
//     for (let j = 0; j <= lastIndex - 1 - i; j++) {
//       if (array[j] > array[j + 1]) {
//         let temp = array[j];
//         array[j] = array[j + 1];
//         array[j + 1] = temp;
//       }
//     }
//   }
// }
// const a=[30,29,28,27,26,25,25,21,22,19,4,6]
// bubbleSort(a)
// console.log(a)

//buble sort
// function bubbleSort(array) {
//   const lastIndex = array.length - 1;
//   for (let i = 0; i <= lastIndex - 1; i++) {
//     let alreadySwapped = false;
//     for (let j = 0; j <= lastIndex - 1 - i; j++) {
//       if (array[j] > array[j + 1]) {
//         let temp = array[j];
//         array[j] = array[j + 1];
//         array[j + 1] = temp;
//         alreadySwapped = true;
//       }
//     }
//     if (!alreadySwapped) break;
//   }
// }

//two sum
// function twoS(array, target) {
//   const map = {};
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (map[target - array[i]] !== undefined) {
//       return [map[target - array[i]], i];
//     }
//     map[array[i]] = i;
//   }
// }
// console.log(twoS([5,2,1,4,3,5],10))

//remove duplicates from sorted array and return the count of unique elements
// function Rduplicates(array) {
//   let pos = 1;
//   for (let i = 1; i <= array.length - 1; i++) {
//     if (array[i] !== array[i - 1]) {
//       array[pos] = array[i];
//       pos++;
//     }
//   }
//   return pos;
// }
// console.log(Rduplicates([0,0,1,1,1,2,2,3,3,4]))

//return the most frequent number in the array
// function mostFrequent(array) {
//   const map = {};
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]] = map[array[i]] + 1;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   const max = {
//     number: 0,
//     total: 0,
//   };
//   for (key in map) {
//     if (map[key] > max.total) {
//       max.total = map[key];
//       max.number = +key;
//     }
//   }

//   return max;
// }
// console.log(mostFrequent([0, 1, 1, 2, 6, 5, 6, 6, 6, 5]));

//count element with max frequency - give total of the max frequency
// function totalMaxFrequency(array) {
//   const map = {};
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]] = map[array[i]] + 1;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   let max = 0;
//   for (key in map) {
//     max = map[key] > max ? map[key] : max;
//   }
//   let result = 0;
//   for (key in map) {
//     if (map[key] === max) {
//       result += max;
//     }
//   }
//   return result;
// }
// console.log(totalMaxFrequency([1,2,3,4,5]))

//pow
// function pow(x, n) {
//   let result = 1;
//   for (let i = 1; i <= n; i++) {
//     result = result * x;
//   }
//   return result;
// }

// function pow2(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = Math.floor(n / 2);
//   }
//   console.log(result)
// }
// pow2(2,11)

//practice
// function pow(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = (n / 2) | 0;
//   }
//   console.log(result)
// }

//practice-II
// function pow(x, n) {
//    let result = 1;
//    while (n > 0) {
//       if (n % 2 !== 0) result = result * x;
//       x = x * x;
//       n = Math.floor(n / 2);
//   }
//   console.log(result)
// }

// pow(2,9)

//practice-III

// function pow(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = Math.floor(n / 2);
//   }
//   console.log(result);
// }
// pow(2, 14);

//practice-|||
// function pow(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = Math.floor(n / 2);
//   }
//   console.log(result);
// }
// pow(2,16)

// Top K Frequent Elements
function topKFreq(array, k) {
  const map = {};
  for (let i = 0; i <= array.length - 1; i++) {
    if (map[array[i]] !== undefined) {
      map[array[i]] = map[array[i]] + 1;
    } else {
      map[array[i]] = 1;
    }
  }
  console.log(map);
  const buckets = Array(array.length + 1)
    .fill(null)
    .map(() => []);
  console.log(buckets);

  for (key in map) {
    buckets[map[key]].push(parseInt(key));
  }
  console.log(buckets);
  const result = [];
  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    console.log(buckets[i]);

    if (buckets[i].length > 0) {
      for (elem of buckets[i]) {
        if (result.length < k) {
          result.push(elem);
        }
      }
    }
  }
  return result;
}
console.log(topKFreq([1, 1, 1, 2, 2, 3, 4, 4, 4, 4], 2));
