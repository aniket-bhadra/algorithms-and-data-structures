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
// merge(nums1, m, nums2, n);

// console.log(nums1)

// let nu=[55,56,57,0,0,0],o=3,nu2=[1,2,3],o2=3
// merge(nu,o,nu2,o2)
// console.log(nu)

//bubble sort
// function bubbleSort(array) {
//   const lastIndex = array.length - 1;
//   let alreadySorted;
//   for (let i = 0; i <= lastIndex - 1; i++) {
//     alreadySorted = true;
//     for (let j = 0; j <= lastIndex - 1 - i; j++) {
//       if (array[j] > array[j + 1]) {
//         let temp = array[j];
//         array[j] = array[j + 1];
//         array[j + 1] = temp;
//         alreadySorted = false;
//       }
//     }
//     if (alreadySorted) break;
//   }
// }
// const a = [20, 19, 18, 17, 16, 15, 14];
// bubbleSort(a);
// console.log(a);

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
// console.log(twoSum([2,4,6,3,7],9))

//remove duplicates from an sorted array
// function removeDuplicates(array) {
//   let pos = 1;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] !== array[i - 1]) {
//       array[pos] = array[i];
//       pos++;
//     }
//   }
//   console.log(array);
//   return pos;
// }
// console.log(removeDuplicates([0,0,1,1,1,2,2,3,3,4]));

//return the most frequent number in array
// function mostFrequentNumber(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   let total = 0;
//   for (key in map) {
//     total = map[key] > total ? map[key] : total;
//   }
//   let number = 0;
//   for (key in map) {
//     if (total === map[key]) {
//       number = +key;
//     }
//   }
//   return number;
// }

// function mostFrequent(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map);
//   const freq = {
//     total: 0,
//     number: 0,
//   };
//   for (key in map) {
//     if (map[key] > freq.total) {
//       freq.total = map[key];
//       freq.number = +key;
//     }
//   }
//   return freq.number;
// }

// console.log(mostFrequent(a));

//count element with max frequency - give total
// function totalMaxFrequency(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map);
//   let max = 0;
//   for (key in map) {
//     max = map[key] > max ? map[key] : max;
//   }
//   let total = 0;
//   for (key in map) {
//     if (max === map[key]) {
//       total += max;
//     }
//   }
//   return total;
// }

//practice --once more
// function total(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map);
//   let max = 0;
//   for (key in map) {
//     max = map[key] > max ? map[key] : max;
//   }
//   let total = 0;
//   for (key in map) {
//     if (max === map[key]) {
//       total = total + max;
//     }
//   }
//   return total;
// }

// const a = [1, 2, 3, 4, 5];
// console.log(total(a));

// //top K elements
// function topK(array, k) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map);
//   const bucketsArray = new Array(array.length + 1)
//     .fill(undefined)
//     .map(() => []);
//   console.log(bucketsArray);

//   for (key in map) {
//     bucketsArray[map[key]].push(parseInt(key));
//   }
//   console.log(bucketsArray);

//   const result = [];
//   for (let i = bucketsArray.length - 1; i >= 0 && result.length < k; i--) {
//     console.log(bucketsArray[i]);
//     if (bucketsArray[i].length > 0) {
//       for (elem of bucketsArray[i]) {
//         if (result.length < k) {
//           result.push(elem);
//         }
//       }
//     }
//   }
//   return result;
// }

//practice-- once more
// function topK(array, k) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map);
//   const buckets = new Array(array.length + 1).fill(null).map(() => []);
//   console.log(buckets);

//   for (const key in map) {
//     buckets[map[key]].push(parseInt(key));
//   }
//   console.log(buckets);
//   const result = [];
//   for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
//     if (buckets[i].length > 0) {
//       for (const elem of buckets[i]) {
//         if (result.length < k) {
//           result.push(elem);
//         }
//       }
//     }
//   }
//   return result;
// }

// console.log(topK([1, 1, 1, 2, 2, 3], 2));
