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
// console.log(twoSum([9,1,2,3,4,5,9],18))

//sqrt
// function sqrt(n) {
//   let s = 1,
//     e = n,
//     result = 1;
//   while (s <= e) {
//     let m = Math.floor((e - s) / 2) + s;
//     if (m * m === n) return m;
//     if (m * m > n) {
//       e = m - 1;
//     }
//     if (m * m < n) {
//       s = m + 1;
//       result = m;
//     }
//   }
//   return result;
// }

//recursive
// function sqrt(n, s = 1, e = n, result = 1) {
//   if (s > e) return result;
//   let m = Math.floor((e - s) / 2) + s;
//   if (m * m === n) return m;
//   if (m * m > n) {
//     return sqrt(n, s, m - 1, result);
//    }
//    if (m * m < n) {
//       result = m;
//       return sqrt(n, m + 1, e, result);
//    }
// }

// console.log(sqrt(20));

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

//recursive
// function pow(x, n, result = 1) {
//   if (n === 0) return result;
//   if (n % 2 !== 0) result = result * x;
//   x = x * x;
//   n = Math.floor(n / 2);
//   return pow(x, n,result);
// }

// console.log(pow(2, 18));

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
// const a=[0,1,0,3,12]
// moveZeros(a)
// console.log(a)

//sortedMerge
// function sortedMerge(arr1, arr2) {
//   const mergeA = [];
//   let i = 0,
//     j = 0,
//     k = 0;
//   while (i < arr1.length && j < arr2.length) {
//     if (arr1[i] > arr2[j]) {
//       mergeA[k] = arr2[j];
//       k++;
//       j++;
//     } else {
//       mergeA[k] = arr1[i];
//       k++;
//       i++;
//     }
//   }
//   while (i < arr1.length) {
//     mergeA[k] = arr1[i];
//     k++;
//     i++;
//   }
//   while (j < arr2.length) {
//     mergeA[k] = arr2[j];
//     k++;
//     j++;
//   }
//   return mergeA;
// }

//recursive
function sortedMerge(arr1, arr2, i = 0, j = 0, k = 0, mergeA = []) {
   if (k === arr1.length + arr2.length) return mergeA;
  if (i < arr1.length && j < arr2.length) {
     if (arr1[i] > arr2[j]) {
      mergeA[k] = arr2[j];
      return sortedMerge(arr1, arr2, i, j + 1, k + 1, mergeA);
   } else {
      mergeA[k] = arr1[i];
      return sortedMerge(arr1, arr2, i + 1, j, k + 1, mergeA);
   }
} else {
   if (i < arr1.length) {
      mergeA[k] = arr1[i];
      return sortedMerge(arr2, arr2, i + 1, j, k + 1, mergeA);
    }
    if (j < arr2.length) {
      mergeA[k] = arr2[j];
      return sortedMerge(arr1, arr2, i, j + 1, k + 1, mergeA);
   }
  }
}
const a=[21,25,26]
const b=[22,23,24]
console.log(sortedMerge(a,b))
