//check the array sorted or not
// function check(array) {
//   for (let i = 1; i < array.length; i++) {
//     if (array[i - 1] > array[i]) {
//       return false;
//     }
//   }
//   return true;
// }

// console.log(check([1,2,3,4,5,6,7,7,8,8,10,15,15]))

//check the array sorted and rotated or not

// function check(array) {
//   count = 1;
//   const len = array.length;
//   for (let i = 1; i < len * 2; i++) {
//     if (array[(i - 1) % len] <= array[i % len]) {
//       count++;
//       if (count === array.length) return true;
//     } else {
//       count = 1;
//     }
//   }
//   return false;
// }

// console.log(check([3, 4, 5, 1, 2]));
// console.log(check([2,1,3,4]));

//find the duplicate number in the array
// function findDup(array) {
//   for (let i = 0; i < array.length; i++) {
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[i] === array[j]) {
//         return array[i];
//       }
//     }
//   }
// }

// console.log(findDup([1,3,4,2,2]))

//Find the maximum sum subarray (Kadane’s Algorithm)
// function maxSumSubArray(array) {
//   let curr = array[0];
//   let max = array[0];
//   for (let i = 1; i < array.length; i++) {
//     curr = Math.max(array[i], curr + array[i]);
//     max = Math.max(curr, max);
//   }
//   return max;
// }

// console.log(maxSumSubArray([-2,1,-3,4,-1,2,1,-5,4]))

// practice -II

// function maxSub(array) {
//   let curr = array[0];
//   let max = array[0];
//   for (let i = 1; i < array.length; i++) {
//     curr = Math.max(array[i], curr + array[i]);
//     max = Math.max(curr, max);
//   }
//   return max;
// }

// console.log(maxSub([-2,1,-3,4,-1,2,1,-5,4]))

// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[j] < array[minIndex]) {
//         minIndex = j;
//       }
//     }
//     if (i !== minIndex) {
//       let temp = array[i];
//       array[i] = array[minIndex];
//       array[minIndex] = temp;
//     }
//   }
//   return array
// }

// console.log(selectionSort([1,5,3,4,6,10,8,9]))

//quick sort
// function QuickSort(array) {
//   if (array.length <= 1) return array;
//   const left = [];
//   const right = [];
//   const pivot = array[0];
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > pivot) {
//       right.push(array[i]);
//     } else {
//       left.push(array[i]);
//     }
//   }
//   return [...QuickSort(left), pivot, ...QuickSort(right)];
// }

// console.log(QuickSort([8, 9, 6, 10, 5, 1, 1, 3]));

